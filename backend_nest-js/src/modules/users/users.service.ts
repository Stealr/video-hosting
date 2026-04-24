import { Injectable } from '@nestjs/common';
import type { users } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type { AuthUser } from '../../common/decorators/current-user.decorator';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  toPublicUser(user: users): AuthUser {
    return {
      id: Number(user.id),
      name: user.name,
      email: user.email,
      email_verified_at: user.email_verified_at,
      created_at: user.created_at,
      updated_at: user.updated_at,
      slug: user.slug,
      channel_description: user.channel_description,
      avatar_path: user.avatar_path,
    };
  }

  async findByEmail(email: string) {
    return this.prisma.users.findUnique({ where: { email } });
  }

  async findById(id: bigint) {
    return this.prisma.users.findUnique({ where: { id } });
  }

  async createUser(data: {
    name: string;
    email: string;
    passwordHash: string;
    slug?: string | null;
  }) {
    return this.prisma.users.create({
      data: {
        name: data.name,
        email: data.email,
        password: data.passwordHash,
        slug: data.slug ?? null,
      },
    });
  }

  async updateSlug(id: bigint, slug: string) {
    await this.prisma.users.update({ where: { id }, data: { slug } });
  }

  async setRefreshTokenHash(userId: bigint, hash: string | null) {
    await this.prisma.users.update({
      where: { id: userId },
      data: { refresh_token_hash: hash },
    });
  }

  async slugExists(slug: string, excludeUserId?: bigint) {
    const row = await this.prisma.users.findFirst({
      where: {
        slug,
        ...(excludeUserId != null ? { NOT: { id: excludeUserId } } : {}),
      },
      select: { id: true },
    });
    return row != null;
  }

  /** True if another user already uses this slug. */
  async isSlugTakenByOther(slug: string, userId: bigint) {
    const row = await this.prisma.users.findFirst({
      where: { slug, NOT: { id: userId } },
      select: { id: true },
    });
    return row != null;
  }
}
