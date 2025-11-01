import { IsEnum, IsOptional } from 'class-validator';
import { Difficulty } from '../interfaces/game.interfaces';

export class GetRankingQueryDto {
  @IsEnum(['easy', 'medium', 'hard'])
  @IsOptional()
  difficulty?: Difficulty;
}

