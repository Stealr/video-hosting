import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  email_verified_at: Date | null;
  created_at: Date | null;
  updated_at: Date | null;
  slug: string | null;
  channel_description: string | null;
  avatar_path: string | null;
};

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthUser | undefined => {
    const req = ctx.switchToHttp().getRequest<{ user?: AuthUser & { jti?: string } }>();
    const u = req.user;
    if (!u) return undefined;
    const { jti: _jti, ...rest } = u as AuthUser & { jti?: string };
    return rest;
  },
);
