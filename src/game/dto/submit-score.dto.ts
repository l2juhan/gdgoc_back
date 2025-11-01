import { IsString, IsEnum, IsNumber, Min, Length } from 'class-validator';
import { Difficulty } from '../interfaces/game.interfaces';

export class SubmitScoreDto {
  @IsString()
  @Length(1, 16)
  name: string;

  @IsEnum(['easy', 'medium', 'hard'])
  difficulty: Difficulty;

  @IsNumber()
  @Min(0)
  score: number;

  @IsNumber()
  @Min(0)
  elapsedMs: number;
}

