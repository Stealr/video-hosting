import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { BlacklistService } from '../blacklist.service';
import { UsersService } from '../../users/users.service';

type AccessPayload = {
  sub: string;
  jti: string;
  typ?: string;
};

@Injectable()
export class JwtAccessStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(
    config: ConfigService,
    private readonly blacklist: BlacklistService,
    private readonly users: UsersService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.getOrThrow<string>('JWT_SECRET'),
    });
  }

  async validate(payload: AccessPayload) {
    if (payload.typ !== 'access') {
      throw new UnauthorizedException();
    }
    if (await this.blacklist.has(payload.jti)) {
      throw new UnauthorizedException();
    }
    const user = await this.users.findById(BigInt(payload.sub));
    if (!user) throw new UnauthorizedException();
    const publicUser = this.users.toPublicUser(user);
    return { ...publicUser, jti: payload.jti };
  }
}
