import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { OptionalJwtAuthGuard } from '../auth/guards/optional-jwt-auth.guard';
import { CommentsQueryDto } from './dto/comments-query.dto';
import { CreateCommentDto } from './dto/create-comment.dto';
import { VideoCommentsService } from './video-comments.service';

@Controller('videos/:videoId/comments')
export class VideoCommentsController {
  constructor(private readonly comments: VideoCommentsService) {}

  @Get()
  @UseGuards(OptionalJwtAuthGuard)
  index(
    @Param('videoId', ParseIntPipe) videoId: number,
    @Query() q: CommentsQueryDto,
    @CurrentUser() user?: AuthUser,
  ) {
    return this.comments.index(videoId, user?.id, q);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  store(
    @Param('videoId', ParseIntPipe) videoId: number,
    @CurrentUser() user: AuthUser,
    @Body() dto: CreateCommentDto,
  ) {
    return this.comments.store(videoId, user.id, dto);
  }
}
