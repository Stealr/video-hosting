import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Body,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { OptionalJwtAuthGuard } from '../auth/guards/optional-jwt-auth.guard';
import { SetReactionDto } from './dto/set-reaction.dto';
import { VideoReactionsService } from './video-reactions.service';

@Controller('videos/:videoId/reactions')
export class VideoReactionsController {
  constructor(private readonly reactions: VideoReactionsService) {}

  @Get()
  @UseGuards(OptionalJwtAuthGuard)
  show(
    @Param('videoId', ParseIntPipe) videoId: number,
    @CurrentUser() user?: AuthUser,
  ) {
    return this.reactions.show(videoId, user?.id);
  }

  @Post()
  @UseGuards(AuthGuard('jwt'))
  set(
    @Param('videoId', ParseIntPipe) videoId: number,
    @CurrentUser() user: AuthUser,
    @Body() dto: SetReactionDto,
  ) {
    return this.reactions.set(videoId, user.id, dto);
  }
}
