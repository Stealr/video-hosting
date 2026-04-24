import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import type { Request } from 'express';
import { UsersService } from '../../users/users.service';

@Injectable()
export class RefreshCookieGuard implements CanActivate {
  constructor(
    private readonly config: ConfigService,
    private readonly users: UsersService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<Request>();
    const name = this.config.get<string>('REFRESH_COOKIE_NAME', 'refresh_token');
    const raw = req.cookies?.[name] as string | undefined;
    if (!raw || typeof raw !== 'string') {
      throw new UnauthorizedException();
    }
    const dot = raw.indexOf('.');
    if (dot <= 0) throw new UnauthorizedException();
    const userIdStr = raw.slice(0, dot);
    const opaque = raw.slice(dot + 1);
    if (!userIdStr || !opaque) throw new UnauthorizedException();

    let userId: bigint;
    try {
      userId = BigInt(userIdStr);
    } catch {
      throw new UnauthorizedException();
    }

    const user = await this.users.findById(userId);
    if (!user?.refresh_token_hash) throw new UnauthorizedException();

    const ok = await bcrypt.compare(opaque, user.refresh_token_hash);
    if (!ok) throw new UnauthorizedException();

    req.refreshContext = { userId, user };
    return true;
  }
}
