import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, Max, Min } from 'class-validator';

export class LikedVideosQueryDto {
  @IsOptional()
  @IsIn(['video', 'short', 'audio', 'all'])
  type?: 'video' | 'short' | 'audio' | 'all';

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;
}
