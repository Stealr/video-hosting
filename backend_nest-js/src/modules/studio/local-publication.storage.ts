import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { rm } from 'node:fs/promises';
import { join } from 'node:path';
import { resolveStoragePath } from '../../common/storage-path.util';
import type { PublicationStorage } from './publication-storage.port';

/**
 * Deletes per-video directories under configurable roots (no Laravel paths in code).
 * Example: STORAGE_HLS_ROOT=/data/hls → removes /data/hls/{videoId}
 *          STORAGE_MEDIA_ROOT=/data/media → removes /data/media/{videoId}
 */
@Injectable()
export class LocalPublicationStorage implements PublicationStorage {
  private readonly log = new Logger(LocalPublicationStorage.name);

  constructor(private readonly config: ConfigService) {}

  async deletePublicationMedia(videoId: bigint): Promise<void> {
    const id = videoId.toString();
    const hlsRoot = resolveStoragePath(this.config.get<string>('STORAGE_HLS_ROOT'));
    const mediaRoot = resolveStoragePath(
      this.config.get<string>('STORAGE_MEDIA_ROOT'),
    );

    const tasks: { label: string; path: string }[] = [];
    if (hlsRoot) tasks.push({ label: 'hls', path: join(hlsRoot, id) });
    if (mediaRoot) tasks.push({ label: 'media', path: join(mediaRoot, id) });

    for (const { label, path } of tasks) {
      try {
        await rm(path, { recursive: true, force: true });
      } catch (e) {
        this.log.warn(`Failed to remove ${label} dir ${path}: ${String(e)}`);
      }
    }
  }
}
