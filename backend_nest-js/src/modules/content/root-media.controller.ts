import { Controller, Get, Param, ParseIntPipe, Query, UseGuards } from '@nestjs/common';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { OptionalJwtAuthGuard } from '../auth/guards/optional-jwt-auth.guard';
import { VideoListQueryDto } from './dto/video-list-query.dto';
import { VideosService } from './videos.service';

@Controller()
export class RootMediaController {
  constructor(private readonly videos: VideosService) {}

  @Get('videos')
  listVideos(@Query() q: VideoListQueryDto) {
    return this.videos.index(q);
  }

  @Get('videos/:id')
  @UseGuards(OptionalJwtAuthGuard)
  showVideo(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user?: AuthUser,
  ) {
    return this.videos.showByType(id, 'video', user?.id);
  }

  @Get('shorts/:id')
  @UseGuards(OptionalJwtAuthGuard)
  showShort(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user?: AuthUser,
  ) {
    return this.videos.showByType(id, 'short', user?.id);
  }

  @Get('audios/:id')
  @UseGuards(OptionalJwtAuthGuard)
  showAudio(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user?: AuthUser,
  ) {
    return this.videos.showByType(id, 'audio', user?.id);
  }
}
