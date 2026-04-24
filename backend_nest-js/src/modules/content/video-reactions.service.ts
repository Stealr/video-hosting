import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { VideosVisibilityService } from './videos-visibility.service';
import type { SetReactionDto } from './dto/set-reaction.dto';

@Injectable()
export class VideoReactionsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly visibility: VideosVisibilityService,
  ) {}

  async show(videoId: number, viewerUserId: number | undefined) {
    const video = await this.visibility.resolveVisibleVideo(
      videoId,
      viewerUserId,
    );
    if (!video) {
      throw new NotFoundException({ message: 'Not found.' });
    }

    const [likes, dislikes] = await Promise.all([
      this.prisma.video_reactions.count({
        where: { video_id: video.id, reaction: 'like' },
      }),
      this.prisma.video_reactions.count({
        where: { video_id: video.id, reaction: 'dislike' },
      }),
    ]);

    let myReaction: string | null = null;
    if (viewerUserId != null) {
      const row = await this.prisma.video_reactions.findUnique({
        where: {
          video_id_user_id: {
            video_id: video.id,
            user_id: BigInt(viewerUserId),
          },
        },
        select: { reaction: true },
      });
      myReaction = row?.reaction ?? null;
    }

    return { likes, dislikes, myReaction };
  }

  async set(videoId: number, viewerUserId: number, dto: SetReactionDto) {
    const video = await this.visibility.resolveVisibleVideo(
      videoId,
      viewerUserId,
    );
    if (!video) {
      throw new NotFoundException({ message: 'Not found.' });
    }

    const uid = BigInt(viewerUserId);
    const reaction = dto.reaction ?? null;

    if (reaction === null) {
      await this.prisma.video_reactions.deleteMany({
        where: { video_id: video.id, user_id: uid },
      });
    } else {
      await this.prisma.video_reactions.upsert({
        where: {
          video_id_user_id: { video_id: video.id, user_id: uid },
        },
        create: {
          video_id: video.id,
          user_id: uid,
          reaction,
        },
        update: { reaction },
      });
    }

    const [likes, dislikes] = await Promise.all([
      this.prisma.video_reactions.count({
        where: { video_id: video.id, reaction: 'like' },
      }),
      this.prisma.video_reactions.count({
        where: { video_id: video.id, reaction: 'dislike' },
      }),
    ]);

    return { likes, dislikes, myReaction: reaction };
  }
}
