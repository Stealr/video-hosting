import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { slugifyBase } from '../../common/slug.util';
import type { LikedVideosQueryDto } from './dto/liked-videos-query.dto';

@Injectable()
export class UserLibraryService {
  constructor(private readonly prisma: PrismaService) {}

  async subscriptions(userId: number) {
    const subs = await this.prisma.channel_subscriptions.findMany({
      where: { subscriber_id: BigInt(userId) },
      orderBy: { created_at: 'desc' },
      include: {
        users_channel_subscriptions_channel_idTousers: {
          select: {
            id: true,
            name: true,
            slug: true,
            channel_description: true,
            avatar_path: true,
            _count: {
              select: {
                channel_subscriptions_channel_subscriptions_channel_idTousers: true,
              },
            },
          },
        },
      },
    });

    const data = subs.map((s) => {
      const ch = s.users_channel_subscriptions_channel_idTousers;
      return {
        id: Number(ch.id),
        username:
          ch.slug != null && ch.slug !== '' ? ch.slug : slugifyBase(ch.name),
        displayName: ch.name,
        description: ch.channel_description,
        avatarUrl: ch.avatar_path,
        subscribersCount:
          ch._count.channel_subscriptions_channel_subscriptions_channel_idTousers,
      };
    });

    return { data };
  }

  private async reactionCommentCounts(videoIds: bigint[]) {
    const empty = {
      likes: new Map<string, number>(),
      dislikes: new Map<string, number>(),
      comments: new Map<string, number>(),
    };
    if (videoIds.length === 0) return empty;
    const [likes, dislikes, comments] = await Promise.all([
      this.prisma.video_reactions.groupBy({
        by: ['video_id'],
        where: { video_id: { in: videoIds }, reaction: 'like' },
        _count: { id: true },
      }),
      this.prisma.video_reactions.groupBy({
        by: ['video_id'],
        where: { video_id: { in: videoIds }, reaction: 'dislike' },
        _count: { id: true },
      }),
      this.prisma.video_comments.groupBy({
        by: ['video_id'],
        where: { video_id: { in: videoIds } },
        _count: { id: true },
      }),
    ]);
    const likesMap = new Map<string, number>();
    const dislikesMap = new Map<string, number>();
    const commentsMap = new Map<string, number>();
    for (const r of likes) {
      likesMap.set(r.video_id.toString(), r._count.id);
    }
    for (const r of dislikes) {
      dislikesMap.set(r.video_id.toString(), r._count.id);
    }
    for (const r of comments) {
      commentsMap.set(r.video_id.toString(), r._count.id);
    }
    return { likes: likesMap, dislikes: dislikesMap, comments: commentsMap };
  }

  async likedVideos(userId: number, q: LikedVideosQueryDto) {
    const type = q.type ?? 'all';
    const limit = q.limit ?? 50;
    const uid = BigInt(userId);

    const idRows =
      type === 'all'
        ? await this.prisma.$queryRaw<{ id: bigint }[]>(
            Prisma.sql`
              SELECT v.id FROM videos v
              INNER JOIN video_reactions vr ON v.id = vr.video_id
              WHERE vr.user_id = ${uid}
                AND vr.reaction = 'like'
                AND v.status = 'ready'
                AND v.published_at IS NOT NULL
              ORDER BY vr.updated_at DESC
              LIMIT ${limit}
            `,
          )
        : await this.prisma.$queryRaw<{ id: bigint }[]>(
            Prisma.sql`
              SELECT v.id FROM videos v
              INNER JOIN video_reactions vr ON v.id = vr.video_id
              WHERE vr.user_id = ${uid}
                AND vr.reaction = 'like'
                AND v.status = 'ready'
                AND v.published_at IS NOT NULL
                AND v.type = ${type}
              ORDER BY vr.updated_at DESC
              LIMIT ${limit}
            `,
          );

    const ids = idRows.map((r) => r.id);
    if (ids.length === 0) {
      return {
        data: [],
        meta: { hasNext: false, nextCursor: null },
      };
    }

    const videos = await this.prisma.videos.findMany({
      where: { id: { in: ids } },
      include: { users: { select: { id: true, name: true } } },
    });
    const order = new Map(ids.map((id, i) => [id.toString(), i]));
    videos.sort(
      (a, b) =>
        (order.get(a.id.toString()) ?? 0) - (order.get(b.id.toString()) ?? 0),
    );

    const counts = await this.reactionCommentCounts(ids);

    const data = videos.map((video) => ({
      id: Number(video.id),
      title: video.title,
      thumbnailUrl: video.thumbnail_path,
      createdAt: video.created_at?.toISOString() ?? null,
      pageViews: Number(video.views_count),
      channelUsername: video.users?.name ?? null,
      duration: video.duration,
      type: video.type,
      likes: counts.likes.get(video.id.toString()) ?? 0,
      dislikes: counts.dislikes.get(video.id.toString()) ?? 0,
      commentsCount: counts.comments.get(video.id.toString()) ?? 0,
    }));

    return {
      data,
      meta: { hasNext: false, nextCursor: null },
    };
  }
}
