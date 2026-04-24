import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

@Injectable()
export class BlacklistService implements OnModuleDestroy {
  private readonly redis: Redis | null;
  private readonly memory = new Map<string, number>();

  constructor(private readonly config: ConfigService) {
    const url = this.config.get<string>('REDIS_URL', 'redis://127.0.0.1:6379');
    if (url === 'memory') {
      this.redis = null;
    } else {
      this.redis = new Redis(url, { maxRetriesPerRequest: 2 });
    }
  }

  async add(jti: string, ttlSeconds: number): Promise<void> {
    if (ttlSeconds <= 0) return;
    if (this.redis) {
      await this.redis.set(`jwt:bl:${jti}`, '1', 'EX', ttlSeconds);
      return;
    }
    const expAt = Date.now() + ttlSeconds * 1000;
    this.memory.set(jti, expAt);
  }

  async has(jti: string): Promise<boolean> {
    if (this.redis) {
      return (await this.redis.exists(`jwt:bl:${jti}`)) === 1;
    }
    const expAt = this.memory.get(jti);
    if (expAt == null) return false;
    if (expAt <= Date.now()) {
      this.memory.delete(jti);
      return false;
    }
    return true;
  }

  async onModuleDestroy() {
    if (this.redis) {
      await this.redis.quit();
    }
  }
}
