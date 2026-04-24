import {
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { randomUUID } from 'node:crypto';
import { PrismaService } from '../../database/prisma.service';
import { slugifyBase } from '../../common/slug.util';
import type {
  ChannelArticlesQueryDto,
  ChannelVideosQueryDto,
} from './dto/channel-feed-query.dto';

@Injectable()
export class ChannelsService {
  constructor(private readonly prisma: PrismaService) {}

  private async findChannelUser(slugOrName: string) {
    const decoded = decodeURIComponent(slugOrName);
    let user = await this.prisma.users.findFirst({
      where: { slug: decoded },
    });
    if (!user) {
      user = await this.prisma.users.findFirst({
        where: { name: decoded },
      });
    }
    return user;
  }

  async show(slug: string) {
    const user = await this.findChannelUser(slug);
    if (!user) {
      throw new NotFoundException({ message: 'Not found.' });
    }

    const videoWhere = {
      user_id: user.id,
      status: 'ready' as const,
      published_at: { not: null },
    };
    const articleWhere = {
      user_id: user.id,
      published_at: { not: null },
    };

    const [videoViews, articleViews, videoCount, articleCount, subscribersCount] =
      await Promise.all([
        this.prisma.videos.aggregate({
          where: videoWhere,
          _sum: { views_count: true },
        }),
        this.prisma.articles.aggregate({
          where: articleWhere,
          _sum: { views_count: true },
        }),
        this.prisma.videos.count({ where: videoWhere }),
        this.prisma.articles.count({ where: articleWhere }),
        this.prisma.channel_subscriptions.count({
          where: { channel_id: user.id },
        }),
      ]);

    const vSum = videoViews._sum.views_count;
    const aSum = articleViews._sum.views_count;

    return {
      id: Number(user.id),
      username:
        user.slug && user.slug !== '' ? user.slug : slugifyBase(user.name),
      displayName: user.name,
      description: user.channel_description,
      avatarUrl: user.avatar_path,
      totalViews: Number(vSum ?? 0n) + Number(aSum ?? 0n),
      publicationsCount: videoCount + articleCount,
      subscribersCount,
      createdAt: user.created_at?.toISOString() ?? null,
    };
  }

  async subscription(slug: string, subscriberId: number) {
    const channel = await this.findChannelUser(slug);
    if (!channel) {
      throw new NotFoundException({ message: 'Not found.' });
    }
    const subId = BigInt(subscriberId);
    const row = await this.prisma.channel_subscriptions.findUnique({
      where: {
        subscriber_id_channel_id: {
          subscriber_id: subId,
          channel_id: channel.id,
        },
      },
    });
    return { isSubscribed: row != null };
  }

  async subscribe(slug: string, subscriberId: number) {
    const channel = await this.findChannelUser(slug);
    if (!channel) {
      throw new NotFoundException({ message: 'Not found.' });
    }
    const subId = BigInt(subscriberId);
    if (subId === channel.id) {
      throw new UnprocessableEntityException({
        message: 'Cannot subscribe to your own channel.',
      });
    }
    await this.prisma.channel_subscriptions.upsert({
      where: {
        subscriber_id_channel_id: {
          subscriber_id: subId,
          channel_id: channel.id,
        },
      },
      create: {
        subscriber_id: subId,
        channel_id: channel.id,
      },
      update: {},
    });
    const subscribersCount = await this.prisma.channel_subscriptions.count({
      where: { channel_id: channel.id },
    });
    return { subscribersCount };
  }

  async unsubscribe(slug: string, subscriberId: number) {
    const channel = await this.findChannelUser(slug);
    if (!channel) {
      throw new NotFoundException({ message: 'Not found.' });
    }
    await this.prisma.channel_subscriptions.deleteMany({
      where: {
        subscriber_id: BigInt(subscriberId),
        channel_id: channel.id,
      },
    });
    const subscribersCount = await this.prisma.channel_subscriptions.count({
      where: { channel_id: channel.id },
    });
    return { subscribersCount };
  }

  async channelVideos(slug: string, q: ChannelVideosQueryDto) {
    const user = await this.findChannelUser(slug);
    if (!user) {
      throw new NotFoundException({ message: 'Not found.' });
    }

    const type = q.type ?? 'video';
    const sort = q.sort ?? 'popular';
    const limit = q.limit ?? 10;

    if (sort === 'newest') {
      const items = await this.prisma.videos.findMany({
        where: {
          user_id: user.id,
          type,
          status: 'ready',
          published_at: { not: null },
        },
        orderBy: { published_at: 'desc' },
        take: limit,
        include: { users: { select: { id: true, name: true } } },
      });
      const data = items.map((video) => ({
        id: Number(video.id),
        title: video.title,
        thumbnailUrl: video.thumbnail_path,
        createdAt: video.created_at?.toISOString() ?? null,
        pageViews: Number(video.views_count),
        channelUsername: video.users?.name ?? null,
        duration: video.duration,
        type: video.type,
      }));
      return {
        data,
        meta: { nextCursor: randomUUID(), hasNext: true },
      };
    }

    const idRows = await this.prisma.$queryRaw<{ id: bigint }[]>(
      Prisma.sql`
        SELECT id FROM videos
        WHERE user_id = ${user.id}
          AND type = ${type}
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
    const items = await this.prisma.videos.findMany({
      where: { id: { in: ids } },
      include: { users: { select: { id: true, name: true } } },
    });
    const order = new Map(ids.map((id, i) => [id.toString(), i]));
    items.sort(
      (a, b) =>
        (order.get(a.id.toString()) ?? 0) - (order.get(b.id.toString()) ?? 0),
    );
    const data = items.map((video) => ({
      id: Number(video.id),
      title: video.title,
      thumbnailUrl: video.thumbnail_path,
      createdAt: video.created_at?.toISOString() ?? null,
      pageViews: Number(video.views_count),
      channelUsername: video.users?.name ?? null,
      duration: video.duration,
      type: video.type,
    }));
    return {
      data,
      meta: { nextCursor: randomUUID(), hasNext: true },
    };
  }

  async channelArticles(slug: string, q: ChannelArticlesQueryDto) {
    const user = await this.findChannelUser(slug);
    if (!user) {
      throw new NotFoundException({ message: 'Not found.' });
    }

    const sort = q.sort ?? 'popular';
    const limit = q.limit ?? 10;

    if (sort === 'newest') {
      const items = await this.prisma.articles.findMany({
        where: {
          user_id: user.id,
          published_at: { not: null },
        },
        orderBy: { published_at: 'desc' },
        take: limit,
        include: { users: { select: { id: true, name: true } } },
      });
      const data = items.map((article) => ({
        id: Number(article.id),
        title: article.title,
        thumbnailUrl: article.thumbnail,
        createdAt: article.created_at?.toISOString() ?? null,
        pageViews: Number(article.views_count),
        authorUsername: article.users?.name ?? null,
        summary: this.articleSummary(article.content),
      }));
      return {
        data,
        meta: { nextCursor: randomUUID(), hasNext: true },
      };
    }

    const idRows = await this.prisma.$queryRaw<{ id: bigint }[]>(
      Prisma.sql`
        SELECT id FROM articles
        WHERE user_id = ${user.id}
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
    const items = await this.prisma.articles.findMany({
      where: { id: { in: ids } },
      include: { users: { select: { id: true, name: true } } },
    });
    const order = new Map(ids.map((id, i) => [id.toString(), i]));
    items.sort(
      (a, b) =>
        (order.get(a.id.toString()) ?? 0) - (order.get(b.id.toString()) ?? 0),
    );
    const data = items.map((article) => ({
      id: Number(article.id),
      title: article.title,
      thumbnailUrl: article.thumbnail,
      createdAt: article.created_at?.toISOString() ?? null,
      pageViews: Number(article.views_count),
      authorUsername: article.users?.name ?? null,
      summary: this.articleSummary(article.content),
    }));
    return {
      data,
      meta: { nextCursor: randomUUID(), hasNext: true },
    };
  }

  private articleSummary(content: string | null): string | null {
    if (!content || content === '') return null;
    const text = content
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/gu, ' ')
      .trim();
    return text.length > 180 ? text.slice(0, 180) : text;
  }
}
