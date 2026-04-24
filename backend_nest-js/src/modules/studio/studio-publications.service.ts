import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import type { PublicationStorage } from './publication-storage.port';
import { PUBLICATION_STORAGE } from './publication-storage.port';

@Injectable()
export class StudioPublicationsService {
  constructor(
    private readonly prisma: PrismaService,
    @Inject(PUBLICATION_STORAGE)
    private readonly storage: PublicationStorage,
  ) {}

  async index(userId: number) {
    const items = await this.prisma.videos.findMany({
      where: { user_id: BigInt(userId) },
      orderBy: { created_at: 'desc' },
    });
    return {
      data: items.map((video) => ({
        id: Number(video.id),
        title: video.title,
        type: video.type,
        status: video.status,
        createdAt: video.created_at?.toISOString() ?? null,
        publishedAt: video.published_at?.toISOString() ?? null,
        thumbnailUrl: video.thumbnail_path,
      })),
    };
  }

  async destroy(userId: number, id: number) {
    const vid = BigInt(id);
    const uid = BigInt(userId);
    const video = await this.prisma.videos.findFirst({
      where: { id: vid, user_id: uid },
    });
    if (!video) {
      throw new NotFoundException({ message: 'Not found.' });
    }
    await this.storage.deletePublicationMedia(video.id);
    await this.prisma.videos.delete({ where: { id: video.id } });
    return { ok: true as const };
  }
}
