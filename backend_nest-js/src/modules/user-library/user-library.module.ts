import { Module } from '@nestjs/common';
import { PrismaModule } from '../../database/prisma.module';
import { AuthModule } from '../auth/auth.module';
import { UserLibraryController } from './user-library.controller';
import { UserLibraryService } from './user-library.service';

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [UserLibraryController],
  providers: [UserLibraryService],
})
export class UserLibraryModule {}
