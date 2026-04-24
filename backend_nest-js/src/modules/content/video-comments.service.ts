import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { VideosVisibilityService } from './videos-visibility.service';
import type { CreateCommentDto } from './dto/create-comment.dto';
import type { CommentsQueryDto } from './dto/comments-query.dto';

@Injectable()
export class VideoCommentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly visibility: VideosVisibilityService,
  ) {}

  async index(videoId: number, viewerUserId: number | undefined, q: CommentsQueryDto) {
    const video = await this.visibility.resolveVisibleVideo(
      videoId,
      viewerUserId,
    );
    if (!video) {
      throw new NotFoundException({ message: 'Not found.' });
    }

    const limit = q.limit ?? 20;
    const cursor = q.cursor;

    const total = await this.prisma.video_comments.count({
      where: { video_id: video.id },
    });

    const items = await this.prisma.video_comments.findMany({
      where: {
        video_id: video.id,
        ...(cursor != null ? { id: { lt: BigInt(cursor) } } : {}),
      },
      orderBy: { id: 'desc' },
      take: limit + 1,
      include: {
        users: { select: { id: true, name: true, avatar_path: true } },
      },
    });

    const hasNext = items.length > limit;
    const page = hasNext ? items.slice(0, limit) : items;
    const nextCursor =
      hasNext && page.length > 0 ? Number(page[page.length - 1]!.id) : null;

    const data = page.map((comment) => ({
      id: Number(comment.id),
      text: comment.text,
      publishedAt: comment.created_at?.toISOString() ?? null,
      author: {
        name: comment.users?.name ?? null,
        avatarUrl: comment.users?.avatar_path ?? null,
      },
    }));

    return {
      data,
      meta: { nextCursor, hasNext },
      total,
    };
  }

  async store(
    videoId: number,
    viewerUserId: number,
    dto: CreateCommentDto,
  ) {
    const video = await this.visibility.resolveVisibleVideo(
      videoId,
      viewerUserId,
    );
    if (!video) {
      throw new NotFoundException({ message: 'Not found.' });
    }

    const comment = await this.prisma.video_comments.create({
      data: {
        video_id: video.id,
        user_id: BigInt(viewerUserId),
        text: dto.text,
      },
      include: {
        users: { select: { id: true, name: true, avatar_path: true } },
      },
    });

    return {
      id: Number(comment.id),
      text: comment.text,
      publishedAt: comment.created_at?.toISOString() ?? null,
      author: {
        name: comment.users?.name ?? null,
        avatarUrl: comment.users?.avatar_path ?? null,
      },
    };
  }
}
