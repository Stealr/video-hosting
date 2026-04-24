import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from '../../database/prisma.module';
import { AuthModule } from '../auth/auth.module';
import { HlsTranscodeService } from './hls-transcode.service';
import { LocalPublicationStorage } from './local-publication.storage';
import { MEDIA_HLS_QUEUE } from './media-hls.constants';
import { MediaHlsProcessor } from './media-hls.processor';
import { PUBLICATION_STORAGE } from './publication-storage.port';
import { StudioMediaController } from './studio-media.controller';
import { StudioMediaService } from './studio-media.service';
import { StudioPublicationsController } from './studio-publications.controller';
import { StudioPublicationsService } from './studio-publications.service';

@Module({
  imports: [
    PrismaModule,
    ConfigModule,
    AuthModule,
    BullModule.registerQueue({ name: MEDIA_HLS_QUEUE }),
  ],
  controllers: [StudioPublicationsController, StudioMediaController],
  providers: [
    StudioPublicationsService,
    StudioMediaService,
    HlsTranscodeService,
    MediaHlsProcessor,
    LocalPublicationStorage,
    {
      provide: PUBLICATION_STORAGE,
      useExisting: LocalPublicationStorage,
    },
  ],
})
export class StudioModule {}
