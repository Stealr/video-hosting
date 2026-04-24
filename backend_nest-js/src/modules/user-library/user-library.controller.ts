import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { LikedVideosQueryDto } from './dto/liked-videos-query.dto';
import { UserLibraryService } from './user-library.service';

@Controller('user')
@UseGuards(AuthGuard('jwt'))
export class UserLibraryController {
  constructor(private readonly library: UserLibraryService) {}

  @Get('subscriptions')
  subscriptions(@CurrentUser() user: AuthUser) {
    return this.library.subscriptions(user.id);
  }

  @Get('liked-videos')
  likedVideos(@CurrentUser() user: AuthUser, @Query() q: LikedVideosQueryDto) {
    return this.library.likedVideos(user.id, q);
  }
}
