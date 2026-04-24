import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class VideosVisibilityService {
  constructor(private readonly prisma: PrismaService) {}

  async resolveVisibleVideo(videoId: number, viewerUserId: number | undefined) {
    const video = await this.prisma.videos.findUnique({
      where: { id: BigInt(videoId) },
      include: { users: { select: { id: true, name: true } } },
    });
    if (!video) return null;
    const viewer = viewerUserId != null ? BigInt(viewerUserId) : null;
    const isOwner = viewer !== null && viewer === video.user_id;
    if (!isOwner && (video.status !== 'ready' || video.published_at === null)) {
      return null;
    }
    return video;
  }
}
