import { Module } from '@nestjs/common';
import { PrismaModule } from '../../database/prisma.module';
import { AuthModule } from '../auth/auth.module';
import { ArticlesController } from './articles.controller';
import { ArticlesService } from './articles.service';
import { RootMediaController } from './root-media.controller';
import { VideoCommentsController } from './video-comments.controller';
import { VideoCommentsService } from './video-comments.service';
import { VideoReactionsController } from './video-reactions.controller';
import { VideoReactionsService } from './video-reactions.service';
import { VideosService } from './videos.service';
import { VideosVisibilityService } from './videos-visibility.service';

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [
    RootMediaController,
    ArticlesController,
    VideoReactionsController,
    VideoCommentsController,
  ],
  providers: [
    VideosService,
    ArticlesService,
    VideosVisibilityService,
    VideoReactionsService,
    VideoCommentsService,
  ],
})
export class ContentModule {}
