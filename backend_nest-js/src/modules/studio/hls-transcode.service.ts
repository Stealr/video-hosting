import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { spawn } from 'node:child_process';
import { access, mkdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { resolveStoragePath } from '../../common/storage-path.util';
import { PrismaService } from '../../database/prisma.service';

type LadderTier = {
  lw: number;
  lh: number;
  pw: number;
  ph: number;
  bitrate: string;
  audio_bitrate: string;
  codecs: string;
};

type ResolutionCfg = {
  width: number;
  height: number;
  bitrate: string;
  audio_bitrate: string;
  codecs: string;
};

const LADDER: Record<string, LadderTier> = {
  '240': {
    lw: 426,
    lh: 240,
    pw: 240,
    ph: 426,
    bitrate: '400k',
    audio_bitrate: '64k',
    codecs: 'avc1.42c00d,mp4a.40.2',
  },
  '360': {
    lw: 640,
    lh: 360,
    pw: 360,
    ph: 640,
    bitrate: '800k',
    audio_bitrate: '96k',
    codecs: 'avc1.42c01e,mp4a.40.2',
  },
  '480': {
    lw: 854,
    lh: 480,
    pw: 480,
    ph: 854,
    bitrate: '1200k',
    audio_bitrate: '128k',
    codecs: 'avc1.4d401e,mp4a.40.2',
  },
  '720': {
    lw: 1280,
    lh: 720,
    pw: 720,
    ph: 1280,
    bitrate: '3000k',
    audio_bitrate: '128k',
    codecs: 'avc1.4d401f,mp4a.40.2',
  },
  '1080': {
    lw: 1920,
    lh: 1080,
    pw: 1080,
    ph: 1920,
    bitrate: '6000k',
    audio_bitrate: '128k',
    codecs: 'avc1.640028,mp4a.40.2',
  },
};

function toFfmpegPath(p: string): string {
  return p.replace(/\\/g, '/');
}

function bitrateToBandwidth(bitrate: string): number {
  const m = bitrate.match(/^(\d+)/);
  return (m ? Number(m[1]) : 0) * 1000;
}

function formatThrowableChain(e: unknown): string {
  const parts: string[] = [];
  let current: unknown = e;
  let depth = 0;
  while (current != null && depth < 8) {
    if (current instanceof Error) {
      const msg = current.message;
      parts.push(
        current.constructor.name + (msg !== '' ? `: ${msg}` : ': (no message)'),
      );
      current = current.cause;
    } else {
      parts.push(String(current));
      break;
    }
    depth++;
  }
  return parts.join(' ← ');
}

@Injectable()
export class HlsTranscodeService {
  private readonly log = new Logger(HlsTranscodeService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {}

  private ffmpegBin(): string {
    return this.config.get<string>('FFMPEG_BIN', 'ffmpeg')!.trim() || 'ffmpeg';
  }

  private ffprobeBin(): string {
    return this.config.get<string>('FFPROBE_BIN', 'ffprobe')!.trim() || 'ffprobe';
  }

  private requireMediaRoot(): string {
    const root = resolveStoragePath(
      this.config.get<string>('STORAGE_MEDIA_ROOT'),
    );
    if (!root) {
      throw new Error('STORAGE_MEDIA_ROOT is not configured');
    }
    return root;
  }

  private requireHlsRoot(): string {
    const root = resolveStoragePath(this.config.get<string>('STORAGE_HLS_ROOT'));
    if (!root) {
      throw new Error('STORAGE_HLS_ROOT is not configured');
    }
    return root;
  }

  async transcode(videoId: bigint): Promise<void> {
    const video = await this.prisma.videos.findUnique({
      where: { id: videoId },
    });

    if (!video?.source_path) {
      return;
    }

    await this.prisma.videos.update({
      where: { id: videoId },
      data: { status: 'processing', processing_progress: 0 },
    });

    try {
      await this.assertSourceExists(video.source_path);
      await this.assertFfmpegAvailable();

      const hlsRoot = this.requireHlsRoot();
      const outDir = join(hlsRoot, videoId.toString());
      await rm(outDir, { recursive: true, force: true });
      await mkdir(outDir, { recursive: true });

      if (video.type === 'audio') {
        await this.processAudio(videoId, video.source_path, outDir);
      } else {
        await this.processVideo(videoId, video.source_path, outDir);
      }

      await this.generateThumbnail(videoId, video.type, video.source_path, outDir);

      await this.prisma.videos.update({
        where: { id: videoId },
        data: {
          path_to_m3u8: `/storage/hls/${videoId}/master.m3u8`,
          status: 'ready',
          processing_progress: 100,
        },
      });

      const refreshed = await this.prisma.videos.findUnique({
        where: { id: videoId },
      });
      if (
        refreshed?.publish_after_processing &&
        refreshed.published_at === null
      ) {
        await this.prisma.videos.update({
          where: { id: videoId },
          data: { published_at: new Date() },
        });
      }
    } catch (e) {
      const message = formatThrowableChain(e);
      this.log.error(`HLS processing failed for video ${videoId}: ${message}`);

      await this.prisma.videos.update({
        where: { id: videoId },
        data: {
          status: 'failed',
          error_message: message.slice(0, 2000),
        },
      });
      throw e;
    }
  }

  async markJobFailed(videoId: bigint, err: unknown): Promise<void> {
    const video = await this.prisma.videos.findUnique({
      where: { id: videoId },
    });
    if (!video || video.status === 'ready' || video.status === 'failed') {
      return;
    }
    const message =
      err != null ? formatThrowableChain(err) : 'Processing job failed';
    await this.prisma.videos.update({
      where: { id: videoId },
      data: {
        status: 'failed',
        error_message: message.slice(0, 1000),
      },
    });
  }

  private async assertSourceExists(sourcePath: string): Promise<void> {
    const abs = join(this.requireMediaRoot(), sourcePath);
    try {
      await access(abs);
    } catch {
      throw new Error(
        `Source file not found: ${sourcePath} (root: ${this.requireMediaRoot()})`,
      );
    }
  }

  private async assertFfmpegAvailable(): Promise<void> {
    await this.assertBinaryWorks(this.ffmpegBin(), 'ffmpeg');
    await this.assertBinaryWorks(this.ffprobeBin(), 'ffprobe');
  }

  private assertBinaryWorks(binary: string, label: string): Promise<void> {
    return this.runCommand(binary, ['-version'], {
      timeoutMs: 15_000,
      mergeOutput: true,
    }).catch((e) => {
      throw new Error(
        `${label} is not available (configured as '${binary}'): ${e instanceof Error ? e.message : String(e)}`,
      );
    });
  }

  private runCommand(
    cmd: string,
    args: string[],
    opts: { timeoutMs: number; mergeOutput?: boolean },
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      const child = spawn(cmd, args, {
        stdio: opts.mergeOutput ? ['ignore', 'pipe', 'pipe'] : 'pipe',
      });
      let out = '';
      let timer: ReturnType<typeof setTimeout> | undefined = setTimeout(() => {
        child.kill('SIGKILL');
        reject(new Error(`Timeout running ${cmd}`));
      }, opts.timeoutMs);

      const onData = (d: Buffer) => {
        out += d.toString();
      };
      child.stdout?.on('data', onData);
      child.stderr?.on('data', onData);

      child.on('error', (err) => {
        if (timer) clearTimeout(timer);
        reject(err);
      });
      child.on('close', (code) => {
        if (timer) clearTimeout(timer);
        if (code === 0) resolve();
        else reject(new Error(out.trim() || `Exit ${code}`));
      });
    });
  }

  private runFfmpeg(
    args: string[],
    opts: {
      timeoutMs: number;
      onStderrChunk?: (chunk: string) => void;
    },
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      const child = spawn(this.ffmpegBin(), args, { stdio: 'pipe' });
      let stderr = '';
      const timer = setTimeout(() => {
        child.kill('SIGKILL');
        reject(new Error('FFmpeg timeout'));
      }, opts.timeoutMs);

      child.stderr?.on('data', (d: Buffer) => {
        const s = d.toString();
        stderr += s;
        opts.onStderrChunk?.(s);
      });
      child.stdout?.on('data', () => {});

      child.on('error', (err) => {
        clearTimeout(timer);
        reject(err);
      });
      child.on('close', (code) => {
        clearTimeout(timer);
        if (code === 0) resolve();
        else reject(new Error(stderr.trim() || `FFmpeg exit ${code}`));
      });
    });
  }

  private async probeVideo(inputPath: string): Promise<{
    width: number;
    height: number;
    duration: number;
  }> {
    const out = await new Promise<string>((resolve, reject) => {
      const child = spawn(
        this.ffprobeBin(),
        [
          '-v',
          'error',
          '-select_streams',
          'v:0',
          '-show_entries',
          'stream=width,height',
          '-show_entries',
          'format=duration',
          '-of',
          'json',
          inputPath,
        ],
        { stdio: ['ignore', 'pipe', 'pipe'] },
      );
      let stdout = '';
      let stderr = '';
      const timer = setTimeout(() => {
        child.kill('SIGKILL');
        reject(new Error('ffprobe timeout'));
      }, 30_000);
      child.stdout.on('data', (d) => {
        stdout += d.toString();
      });
      child.stderr.on('data', (d) => {
        stderr += d.toString();
      });
      child.on('error', (e) => {
        clearTimeout(timer);
        reject(e);
      });
      child.on('close', (code) => {
        clearTimeout(timer);
        if (code === 0) resolve(stdout);
        else reject(new Error(stderr || `ffprobe exit ${code}`));
      });
    });

    const data = JSON.parse(out) as {
      streams?: Array<{ width?: number; height?: number }>;
      format?: { duration?: string };
    };
    const stream0 = data.streams?.[0];
    const w = stream0?.width != null ? Number(stream0.width) : 0;
    const h = stream0?.height != null ? Number(stream0.height) : 0;
    const duration = data.format?.duration != null ? Number(data.format.duration) : 0;
    return { width: w, height: h, duration };
  }

  private async updateProgress(
    videoId: bigint,
    percentage: number,
  ): Promise<void> {
    const pct = Math.min(99, Math.max(0, Math.floor(percentage)));
    await this.prisma.videos.update({
      where: { id: videoId },
      data: { processing_progress: pct },
    });
  }

  private async processVideo(
    videoId: bigint,
    sourcePath: string,
    outputDir: string,
  ): Promise<void> {
    const inputPath = join(this.requireMediaRoot(), sourcePath);
    const info = await this.probeVideo(inputPath);
    const isPortrait = info.height > info.width && info.width > 0;
    const duration = info.duration;

    const sourceShortSide = isPortrait
      ? info.width > 0
        ? info.width
        : Number.MAX_SAFE_INTEGER
      : info.height > 0
        ? info.height
        : Number.MAX_SAFE_INTEGER;

    const resolutions: Record<string, ResolutionCfg> = {};
    for (const [label, tier] of Object.entries(LADDER)) {
      const tierShortSide = isPortrait ? tier.pw : tier.lh;
      if (tierShortSide <= sourceShortSide || Object.keys(resolutions).length === 0) {
        resolutions[label] = {
          width: isPortrait ? tier.pw : tier.lw,
          height: isPortrait ? tier.ph : tier.lh,
          bitrate: tier.bitrate,
          audio_bitrate: tier.audio_bitrate,
          codecs: tier.codecs,
        };
      }
    }

    const entries = Object.entries(resolutions);
    const total = entries.length;
    let completed = 0;

    for (const [res, cfg] of entries) {
      const vf = `scale=w=${cfg.width}:h=${cfg.height}:force_original_aspect_ratio=decrease,pad=${cfg.width}:${cfg.height}:(ow-iw)/2:(oh-ih)/2:color=black,setsar=1`;
      const segPattern = toFfmpegPath(join(outputDir, `${res}p_%03d.ts`));
      const playlistOut = toFfmpegPath(join(outputDir, `${res}p.m3u8`));

      const baseProgress = (completed / total) * 100;
      const rangeProgress = 100 / total;

      await this.runFfmpeg(
        [
          '-i',
          toFfmpegPath(inputPath),
          '-vf',
          vf,
          '-c:v',
          'libx264',
          '-preset',
          'fast',
          '-b:v',
          cfg.bitrate,
          '-c:a',
          'aac',
          '-b:a',
          cfg.audio_bitrate,
          '-g',
          '48',
          '-keyint_min',
          '48',
          '-sc_threshold',
          '0',
          '-hls_time',
          '10',
          '-hls_playlist_type',
          'vod',
          '-hls_segment_filename',
          segPattern,
          '-hls_flags',
          'independent_segments',
          '-f',
          'hls',
          playlistOut,
        ],
        {
          timeoutMs: 3_600_000,
          onStderrChunk: (buffer) => {
            if (duration <= 0) return;
            const m = buffer.match(/time=(\d+):(\d+):([\d.]+)/);
            if (!m) return;
            const elapsed =
              Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
            const resPct = Math.min(99, (elapsed / duration) * 100);
            const overall = Math.floor(
              baseProgress + (resPct * rangeProgress) / 100,
            );
            void this.updateProgress(videoId, overall);
          },
        },
      );

      completed++;
      await this.updateProgress(videoId, (completed / total) * 99);
    }

    let master = '#EXTM3U\n#EXT-X-VERSION:3\n\n';
    for (const [res, cfg] of Object.entries(resolutions)) {
      const bw = bitrateToBandwidth(cfg.bitrate);
      master += `#EXT-X-STREAM-INF:BANDWIDTH=${bw},RESOLUTION=${cfg.width}x${cfg.height},CODECS="${cfg.codecs}"\n${res}p.m3u8\n\n`;
    }
    await writeFile(join(outputDir, 'master.m3u8'), master, 'utf8');
  }

  private async probeFormatDuration(inputPath: string): Promise<number> {
    const out = await new Promise<string>((resolve, reject) => {
      const child = spawn(
        this.ffprobeBin(),
        [
          '-v',
          'error',
          '-show_entries',
          'format=duration',
          '-of',
          'json',
          inputPath,
        ],
        { stdio: ['ignore', 'pipe', 'pipe'] },
      );
      let stdout = '';
      let stderr = '';
      const timer = setTimeout(() => {
        child.kill('SIGKILL');
        reject(new Error('ffprobe timeout'));
      }, 30_000);
      child.stdout.on('data', (d) => {
        stdout += d.toString();
      });
      child.stderr.on('data', (d) => {
        stderr += d.toString();
      });
      child.on('error', (e) => {
        clearTimeout(timer);
        reject(e);
      });
      child.on('close', (code) => {
        clearTimeout(timer);
        if (code === 0) resolve(stdout);
        else reject(new Error(stderr || `ffprobe exit ${code}`));
      });
    });
    const data = JSON.parse(out) as { format?: { duration?: string } };
    return data.format?.duration != null ? Number(data.format.duration) : 0;
  }

  private async processAudio(
    videoId: bigint,
    sourcePath: string,
    outputDir: string,
  ): Promise<void> {
    const inputPath = join(this.requireMediaRoot(), sourcePath);
    const duration = await this.probeFormatDuration(inputPath);
    const segPattern = toFfmpegPath(join(outputDir, 'audio_%03d.ts'));
    const masterOut = toFfmpegPath(join(outputDir, 'master.m3u8'));

    await this.runFfmpeg(
      [
        '-i',
        toFfmpegPath(inputPath),
        '-c:a',
        'aac',
        '-b:a',
        '192k',
        '-hls_time',
        '10',
        '-hls_playlist_type',
        'vod',
        '-hls_segment_filename',
        segPattern,
        '-hls_flags',
        'independent_segments',
        '-f',
        'hls',
        masterOut,
      ],
      {
        timeoutMs: 3_600_000,
        onStderrChunk: (buffer) => {
          if (duration <= 0) return;
          const m = buffer.match(/time=(\d+):(\d+):([\d.]+)/);
          if (!m) return;
          const elapsed =
            Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
          void this.updateProgress(
            videoId,
            Math.min(99, (elapsed / duration) * 99),
          );
        },
      },
    );
  }

  private async generateThumbnail(
    videoId: bigint,
    type: string,
    sourcePath: string,
    outputDir: string,
  ): Promise<void> {
    if (type === 'audio') {
      return;
    }
    try {
      const inputPath = join(this.requireMediaRoot(), sourcePath);
      const thumbAbs = join(outputDir, 'thumb.jpg');
      await mkdir(outputDir, { recursive: true });
      await this.runFfmpeg(
        [
          '-ss',
          '00:00:01',
          '-i',
          toFfmpegPath(inputPath),
          '-vframes',
          '1',
          '-q:v',
          '2',
          '-y',
          toFfmpegPath(thumbAbs),
        ],
        { timeoutMs: 60_000 },
      );
      await this.prisma.videos.update({
        where: { id: videoId },
        data: { thumbnail_path: `/storage/hls/${videoId}/thumb.jpg` },
      });
    } catch (e) {
      this.log.warn(
        `Thumbnail generation failed for video ${videoId}: ${e instanceof Error ? e.message : String(e)}`,
      );
    }
  }
}
