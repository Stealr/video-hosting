import type { users } from '@prisma/client';

declare global {
  namespace Express {
    interface Request {
      refreshContext?: {
        userId: bigint;
        user: users;
      };
    }
  }
}

export {};
