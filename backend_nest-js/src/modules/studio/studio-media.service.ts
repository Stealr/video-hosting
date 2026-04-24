import { InjectQueue } from '@nestjs/bullmq';
import {
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Express } from 'express';
import { Queue } from 'bullmq';
import { resolveStoragePath } from '../../common/storage-path.util';
import { PrismaService } from '../../database/prisma.service';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { MEDIA_HLS_QUEUE } from './media-hls.constants';
import { STUDIO_ALLOWED_MIMES } from './studio-media.constants';
import type { UpdateStudioMediaDto } from './studio-media.dto';

@Injectable()
export class StudioMediaService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
    @InjectQueue(MEDIA_HLS_QUEUE) private readonly mediaQueue: Queue,
  ) {}

  private requireMediaRoot(): string {
    const root = resolveStoragePath(
      this.config.get<string>('STORAGE_MEDIA_ROOT'),
    );
    if (!root) {
      throw new ServiceUnavailableException(
        'Upload storage is not configured (STORAGE_MEDIA_ROOT).',
      );
    }
    return root;
  }

  async init(user: AuthUser) {
    this.requireMediaRoot();
    const video = await this.prisma.videos.create({
      data: {
        title: 'Untitled',
        user_id: BigInt(user.id),
        status: 'uploading',
        type: 'video',
      },
    });
    return { mediaId: Number(video.id) };
  }

  async upload(
    user: AuthUser,
    mediaId: number,
    file: Express.Multer.File | undefined,
  ) {
    this.requireMediaRoot();
    if (!file) {
      throw new UnprocessableEntityException({ message: 'File is required.' });
    }
    if (!STUDIO_ALLOWED_MIMES.has(file.mimetype)) {
      throw new UnprocessableEntityException({ message: 'Invalid file type.' });
    }

    const video = await this.prisma.videos.findFirst({
      where: { id: BigInt(mediaId), user_id: BigInt(user.id) },
    });
    if (!video) {
      throw new NotFoundException();
    }
    if (!['uploading', 'failed'].includes(video.status)) {
      throw new UnprocessableEntityException({
        message: 'File already uploaded.',
      });
    }

    const relativePath = `${mediaId}/${file.filename}`;

    await this.prisma.videos.update({
      where: { id: video.id },
      data: {
        source_path: relativePath,
        status: 'processing',
        processing_progress: 0,
        error_message: null,
      },
    });

    await this.mediaQueue.add(
      'transcode',
      { videoId: video.id.toString() },
      {
        attempts: 1,
        removeOnComplete: true,
      },
    );

    const refreshed = await this.prisma.videos.findUnique({
      where: { id: video.id },
    });
    return {
      mediaId: Number(video.id),
      status: refreshed?.status ?? 'processing',
    };
  }

  async update(user: AuthUser, mediaId: number, dto: UpdateStudioMediaDto) {
    const video = await this.prisma.videos.findFirst({
      where: { id: BigInt(mediaId), user_id: BigInt(user.id) },
    });
    if (!video) {
      throw new NotFoundException();
    }

    await this.prisma.videos.update({
      where: { id: video.id },
      data: {
        ...(dto.title !== undefined ? { title: dto.title } : {}),
        ...(dto.description !== undefined
          ? { description: dto.description }
          : {}),
        ...(dto.type !== undefined ? { type: dto.type } : {}),
        ...(dto.publish_after_processing !== undefined
          ? { publish_after_processing: dto.publish_after_processing }
          : {}),
      },
    });

    const refreshed = await this.prisma.videos.findUnique({
      where: { id: video.id },
    });

    if (
      dto.publish_after_processing === true &&
      refreshed &&
      refreshed.status === 'ready' &&
      refreshed.published_at === null
    ) {
      await this.prisma.videos.update({
        where: { id: video.id },
        data: { published_at: new Date() },
      });
    }

    const final = await this.prisma.videos.findUnique({
      where: { id: video.id },
    });
    return {
      mediaId: Number(video.id),
      status: final?.status ?? refreshed?.status ?? video.status,
    };
  }

  async status(user: AuthUser, mediaId: number) {
    const video = await this.prisma.videos.findFirst({
      where: { id: BigInt(mediaId), user_id: BigInt(user.id) },
    });
    if (!video) {
      throw new NotFoundException();
    }
    return {
      status: video.status,
      processingProgress: video.processing_progress,
      playbackUrl: video.path_to_m3u8,
      thumbnailUrl: video.thumbnail_path,
      error: video.error_message,
    };
  }
}
