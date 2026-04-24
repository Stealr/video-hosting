import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { randomUUID } from 'node:crypto';
import { PrismaService } from '../../database/prisma.service';

export type ArticleFeedQuery = {
  sort?: 'popular' | 'newest';
  limit?: number;
};

function articleSummary(content: string | null): string | null {
  if (!content || content === '') return null;
  const text = content
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/gu, ' ')
    .trim();
  return text.length > 180 ? text.slice(0, 180) : text;
}

@Injectable()
export class ArticlesService {
  constructor(private readonly prisma: PrismaService) {}

  async index(q: ArticleFeedQuery) {
    const limit = q.limit ?? 10;

    const idRows = await this.prisma.$queryRaw<{ id: bigint }[]>(
      Prisma.sql`
        SELECT id FROM articles
        WHERE published_at IS NOT NULL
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
      summary: articleSummary(article.content),
    }));

    return {
      data,
      meta: { nextCursor: randomUUID(), hasNext: true },
    };
  }

  async show(id: number) {
    const article = await this.prisma.articles.findUnique({
      where: { id: BigInt(id) },
      include: { users: { select: { id: true, name: true } } },
    });

    if (!article || article.published_at === null) {
      throw new NotFoundException({ message: 'Not found.' });
    }

    await this.prisma.articles.update({
      where: { id: article.id },
      data: { views_count: { increment: 1 } },
    });
    const refreshed = await this.prisma.articles.findUniqueOrThrow({
      where: { id: article.id },
      include: { users: { select: { id: true, name: true } } },
    });

    return {
      id: Number(refreshed.id),
      title: refreshed.title,
      content: refreshed.content,
      thumbnailUrl: refreshed.thumbnail,
      createdAt: refreshed.created_at?.toISOString() ?? null,
      pageViews: Number(refreshed.views_count),
      authorUsername: refreshed.users?.name ?? null,
    };
  }
}
