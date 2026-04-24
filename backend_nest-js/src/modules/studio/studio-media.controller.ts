import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Express } from 'express';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { studioUploadMulterOptions } from './studio-media.multer';
import { UpdateStudioMediaDto } from './studio-media.dto';
import { StudioMediaService } from './studio-media.service';

@Controller('studio/media')
@UseGuards(AuthGuard('jwt'))
export class StudioMediaController {
  constructor(private readonly studioMedia: StudioMediaService) {}

  @Post('init')
  init(@CurrentUser() user: AuthUser) {
    return this.studioMedia.init(user);
  }

  @Post(':id/upload')
  @UseInterceptors(FileInterceptor('file', studioUploadMulterOptions()))
  upload(
    @CurrentUser() user: AuthUser,
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.studioMedia.upload(user, id, file);
  }

  @Patch(':id')
  update(
    @CurrentUser() user: AuthUser,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateStudioMediaDto,
  ) {
    return this.studioMedia.update(user, id, dto);
  }

  @Get(':id/status')
  status(
    @CurrentUser() user: AuthUser,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.studioMedia.status(user, id);
  }
}
