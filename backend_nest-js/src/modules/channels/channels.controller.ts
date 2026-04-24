import {
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import {
  ChannelArticlesQueryDto,
  ChannelVideosQueryDto,
} from './dto/channel-feed-query.dto';
import { ChannelsService } from './channels.service';

@Controller('channels')
export class ChannelsController {
  constructor(private readonly channels: ChannelsService) {}

  @Get(':slug')
  show(@Param('slug') slug: string) {
    return this.channels.show(slug);
  }

  @Get(':slug/videos')
  videos(@Param('slug') slug: string, @Query() q: ChannelVideosQueryDto) {
    return this.channels.channelVideos(slug, q);
  }

  @Get(':slug/articles')
  articles(@Param('slug') slug: string, @Query() q: ChannelArticlesQueryDto) {
    return this.channels.channelArticles(slug, q);
  }

  @Get(':slug/subscription')
  @UseGuards(AuthGuard('jwt'))
  subscription(@Param('slug') slug: string, @CurrentUser() user: AuthUser) {
    return this.channels.subscription(slug, user.id);
  }

  @Post(':slug/subscribe')
  @UseGuards(AuthGuard('jwt'))
  subscribe(@Param('slug') slug: string, @CurrentUser() user: AuthUser) {
    return this.channels.subscribe(slug, user.id);
  }

  @Delete(':slug/subscribe')
  @UseGuards(AuthGuard('jwt'))
  unsubscribe(@Param('slug') slug: string, @CurrentUser() user: AuthUser) {
    return this.channels.unsubscribe(slug, user.id);
  }
}
