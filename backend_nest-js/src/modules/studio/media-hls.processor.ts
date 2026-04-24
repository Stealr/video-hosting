import { OnWorkerEvent, Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { MEDIA_HLS_QUEUE } from './media-hls.constants';
import { HlsTranscodeService } from './hls-transcode.service';

export type MediaHlsJobPayload = {
  videoId: string;
};

@Processor(MEDIA_HLS_QUEUE, {
  concurrency: 1,
  lockDuration: 3_600_000,
})
export class MediaHlsProcessor extends WorkerHost {
  private readonly log = new Logger(MediaHlsProcessor.name);

  constructor(private readonly hls: HlsTranscodeService) {
    super();
  }

  async process(job: Job<MediaHlsJobPayload>): Promise<void> {
    const videoId = BigInt(job.data.videoId);
    await this.hls.transcode(videoId);
  }

  @OnWorkerEvent('failed')
  async onFailed(
    job: Job<MediaHlsJobPayload> | undefined,
    err: Error,
  ): Promise<void> {
    this.log.error(
      `media-hls job failed: ${job?.id ?? 'unknown'} ${err.message}`,
    );
    if (!job?.data?.videoId) return;
    try {
      await this.hls.markJobFailed(BigInt(job.data.videoId), err);
    } catch (e) {
      this.log.warn(`markJobFailed: ${String(e)}`);
    }
  }
}
