import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { randomBytes, randomUUID } from 'node:crypto';
import type { Response } from 'express';
import { UsersService } from '../users/users.service';
import { BlacklistService } from './blacklist.service';
import type { RegisterDto } from './dto/register.dto';
import type { LoginDto } from './dto/login.dto';
import type { AuthUser } from '../../common/decorators/current-user.decorator';

function slugifyBase(name: string): string {
  const s = name
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
  return s;
}

@Injectable()
export class AuthService {
  private readonly bcryptRounds: number;
  private readonly accessTtlSec: number;
  private readonly refreshTtlSec: number;
  private readonly cookieName: string;
  private readonly cookieSameSite: 'lax' | 'strict' | 'none';
  private readonly cookieSecure: boolean;

  constructor(
    private readonly config: ConfigService,
    private readonly jwt: JwtService,
    private readonly users: UsersService,
    private readonly blacklist: BlacklistService,
  ) {
    this.bcryptRounds = parseInt(
      this.config.get<string>('BCRYPT_ROUNDS', '10'),
      10,
    );
    this.accessTtlSec = parseInt(
      this.config.get<string>('JWT_ACCESS_TTL_SEC', '900'),
      10,
    );
    this.refreshTtlSec = parseInt(
      this.config.get<string>('JWT_REFRESH_TTL_SEC', '604800'),
      10,
    );
    this.cookieName = this.config.get<string>(
      'REFRESH_COOKIE_NAME',
      'refresh_token',
    );
    const sameSite = this.config.get<string>('REFRESH_COOKIE_SAMESITE', 'lax');
    this.cookieSameSite =
      sameSite === 'none' || sameSite === 'strict' ? sameSite : 'lax';
    this.cookieSecure =
      this.config.get<string>('REFRESH_COOKIE_SECURE', 'false') === 'true';
  }

  private cookieOptions(maxAgeMs: number) {
    return {
      httpOnly: true,
      path: '/',
      maxAge: maxAgeMs,
      sameSite: this.cookieSameSite,
      secure: this.cookieSecure,
    } as const;
  }

  async issueAccessToken(userId: bigint): Promise<string> {
    return this.jwt.signAsync({
      sub: userId.toString(),
      jti: randomUUID(),
      typ: 'access',
    });
  }

  async setRefreshCookie(res: Response, userId: bigint): Promise<void> {
    const opaque = randomBytes(48).toString('base64url');
    const hash = await bcrypt.hash(opaque, this.bcryptRounds);
    await this.users.setRefreshTokenHash(userId, hash);
    const value = `${userId.toString()}.${opaque}`;
    res.cookie(
      this.cookieName,
      value,
      this.cookieOptions(this.refreshTtlSec * 1000),
    );
  }

  async clearRefreshCookie(res: Response, userId: bigint): Promise<void> {
    await this.users.setRefreshTokenHash(userId, null);
    res.clearCookie(this.cookieName, {
      path: '/',
      sameSite: this.cookieSameSite,
      secure: this.cookieSecure,
    });
  }

  private authResponse(accessToken: string, user: AuthUser) {
    return {
      accessToken,
      tokenType: 'bearer' as const,
      expiresIn: this.accessTtlSec,
      user,
    };
  }

  async register(dto: RegisterDto, res: Response) {
    if (dto.password !== dto.password_confirmation) {
      throw new BadRequestException('Password confirmation does not match.');
    }
    const existing = await this.users.findByEmail(dto.email);
    if (existing) {
      throw new BadRequestException('Email is already registered.');
    }
    const passwordHash = await bcrypt.hash(dto.password, this.bcryptRounds);
    const created = await this.users.createUser({
      name: dto.name,
      email: dto.email,
      passwordHash,
      slug: null,
    });
    let base = slugifyBase(dto.name);
    if (!base) base = `user-${created.id.toString()}`;
    let slug = base;
    if (await this.users.isSlugTakenByOther(slug, created.id)) {
      slug = `${base}-${created.id.toString()}`;
    }
    await this.users.updateSlug(created.id, slug);

    const access = await this.issueAccessToken(created.id);
    await this.setRefreshCookie(res, created.id);
    const row = await this.users.findById(created.id);
    return this.authResponse(access, this.users.toPublicUser(row!));
  }

  async login(dto: LoginDto, res: Response) {
    const user = await this.users.findByEmail(dto.email);
    if (!user) throw new UnauthorizedException('Invalid credentials.');
    const ok = await bcrypt.compare(dto.password, user.password);
    if (!ok) throw new UnauthorizedException('Invalid credentials.');
    const access = await this.issueAccessToken(user.id);
    await this.setRefreshCookie(res, user.id);
    return this.authResponse(access, this.users.toPublicUser(user));
  }

  async refresh(userId: bigint, res: Response) {
    const access = await this.issueAccessToken(userId);
    await this.setRefreshCookie(res, userId);
    const row = await this.users.findById(userId);
    return this.authResponse(access, this.users.toPublicUser(row!));
  }

  async logout(
    accessToken: string | undefined,
    userId: bigint,
    res: Response,
  ) {
    if (accessToken) {
      try {
        const decoded = this.jwt.decode(accessToken) as {
          jti?: string;
          exp?: number;
        } | null;
        if (decoded?.jti && decoded.exp) {
          const ttl = Math.max(0, decoded.exp - Math.floor(Date.now() / 1000));
          await this.blacklist.add(decoded.jti, ttl);
        }
      } catch {
        /* ignore */
      }
    }
    await this.clearRefreshCookie(res, userId);
    return { success: true as const };
  }
}
