import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export class ChannelVideosQueryDto {
  @IsOptional()
  @IsIn(['video', 'short', 'audio'])
  type?: 'video' | 'short' | 'audio';

  @IsOptional()
  @IsIn(['popular', 'newest'])
  sort?: 'popular' | 'newest';

  @IsOptional()
  @IsString()
  cursor?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number;
}

export class ChannelArticlesQueryDto {
  @IsOptional()
  @IsIn(['popular', 'newest'])
  sort?: 'popular' | 'newest';

  @IsOptional()
  @IsString()
  cursor?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number;
}
