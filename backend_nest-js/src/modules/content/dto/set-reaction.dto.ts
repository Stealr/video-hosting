import { IsIn, IsOptional } from 'class-validator';

export class SetReactionDto {
  @IsOptional()
  @IsIn(['like', 'dislike'])
  reaction?: 'like' | 'dislike' | null;
}
