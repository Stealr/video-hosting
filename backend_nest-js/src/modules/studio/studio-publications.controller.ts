import {
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { StudioPublicationsService } from './studio-publications.service';

@Controller('studio/publications')
@UseGuards(AuthGuard('jwt'))
export class StudioPublicationsController {
  constructor(private readonly publications: StudioPublicationsService) {}

  @Get()
  index(@CurrentUser() user: AuthUser) {
    return this.publications.index(user.id);
  }

  @Delete(':id')
  destroy(
    @CurrentUser() user: AuthUser,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.publications.destroy(user.id, id);
  }
}
