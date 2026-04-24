import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { randomUUID } from 'node:crypto';
import { PrismaService } from '../../database/prisma.service';
import { slugifyBase } from '../../common/slug.util';

export type VideoFeedQuery = {
  type?: 'video' | 'short' | 'audio';
  sort?: 'popular' | 'newest';
  limit?: number;
};

@Injectable()
export class VideosService {
  constructor(private readonly prisma: PrismaService) {}

  private async channelSubscribersCount(
    channelUserId: bigint,
  ): Promise<number> {
    try {
      // Avoid Prisma aggregation aliases that can exceed Postgres identifier limits.
      return await this.prisma.channel_subscriptions.count({
        where: { channel_id: channelUserId },
      });
    } catch {
      return 0;
    }
  }

  private async reactionCommentCounts(videoIds: bigint[]) {
    const empty = {
      likes: new Map<string, number>(),
      dislikes: new Map<string, number>(),
      comments: new Map<string, number>(),
    };
    if (videoIds.length === 0) return empty;
    let likes: { video_id: bigint; _count: { id: number } }[] = [];
    let dislikes: { video_id: bigint; _count: { id: number } }[] = [];
    let comments: { video_id: bigint; _count: { id: number } }[] = [];
    try {
      [likes, dislikes, comments] = await Promise.all([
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
    } catch {
      // If reaction/comment tables are missing (e.g. DB not initialized yet),
      // keep API usable by returning zero counts.
      return empty;
    }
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

  async index(q: VideoFeedQuery) {
    const type = q.type ?? 'video';
    const limit = q.limit ?? 10;

    const idRows = await this.prisma.$queryRaw<{ id: bigint }[]>(
      Prisma.sql`
        SELECT id FROM videos
        WHERE type = ${type}
          AND status = 'ready'
          AND published_at IS NOT NULL
        ORDER BY RANDOM()
        LIMIT ${limit}
      `,
    );
    const ids = idRows.map((r) => r.id);
    if (ids.length === 0) {
      return {
        data: [],
        meta: { nextCursor: randomUUID(), hasNext: true },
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
      meta: { nextCursor: randomUUID(), hasNext: true },
    };
  }

  async showByType(
    id: number,
    type: 'video' | 'short' | 'audio',
    viewerUserId: number | undefined,
  ) {
    const video = await this.prisma.videos.findUnique({
      where: { id: BigInt(id) },
      include: {
        users: {
          select: {
            id: true,
            name: true,
            slug: true,
            avatar_path: true,
          },
        },
      },
    });

    if (!video || video.type !== type) {
      throw new NotFoundException({ message: 'Not found.' });
    }

    const viewer = viewerUserId != null ? BigInt(viewerUserId) : null;
    const isOwner = viewer !== null && viewer === video.user_id;
    if (!isOwner && (video.status !== 'ready' || video.published_at === null)) {
      throw new NotFoundException({ message: 'Not found.' });
    }

    await this.prisma.videos.update({
      where: { id: video.id },
      data: { views_count: { increment: 1 } },
    });
    const refreshed = await this.prisma.videos.findUniqueOrThrow({
      where: { id: video.id },
      include: {
        users: {
          select: {
            id: true,
            name: true,
            slug: true,
            avatar_path: true,
          },
        },
      },
    });

    const c = await this.reactionCommentCounts([refreshed.id]);
    const likes = c.likes.get(refreshed.id.toString()) ?? 0;
    const dislikes = c.dislikes.get(refreshed.id.toString()) ?? 0;
    const commentsCount = c.comments.get(refreshed.id.toString()) ?? 0;

    let myReaction: string | null = null;
    if (viewer !== null) {
      try {
        const row = await this.prisma.video_reactions.findUnique({
          where: {
            video_id_user_id: { video_id: refreshed.id, user_id: viewer },
          },
          select: { reaction: true },
        });
        myReaction = row?.reaction ?? null;
      } catch {
        myReaction = null;
      }
    }

    const authorUser = refreshed.users;
    const subscribersCount =
      authorUser != null
        ? await this.channelSubscribersCount(authorUser.id)
        : 0;
    const authorPayload = authorUser
      ? {
          id: Number(authorUser.id),
          username:
            authorUser.slug != null && authorUser.slug !== ''
              ? authorUser.slug
              : slugifyBase(authorUser.name),
          displayName: authorUser.name,
          avatarUrl: authorUser.avatar_path,
          subscribersCount,
        }
      : null;

    const base = {
      id: Number(refreshed.id),
      title: refreshed.title,
      thumbnailUrl: refreshed.thumbnail_path,
      createdAt: refreshed.created_at?.toISOString() ?? null,
      pageViews: Number(refreshed.views_count),
      channelUsername: refreshed.users?.name ?? null,
      duration: refreshed.duration,
      type: refreshed.type,
      description: refreshed.description,
      likes,
      dislikes,
      commentsCount,
      myReaction,
      author: authorPayload,
    };

    if (type === 'audio') {
      return { ...base, audioUrl: refreshed.path_to_m3u8 };
    }
    return { ...base, hlsUrl: refreshed.path_to_m3u8 };
  }
}
