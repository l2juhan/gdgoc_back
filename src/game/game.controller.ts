import { Controller, Get, Post, Body, Query, BadRequestException } from '@nestjs/common';
import { GameService } from './game.service';
import { SubmitScoreDto } from './dto/submit-score.dto';
import { GetRankingQueryDto } from './dto/get-ranking-query.dto';
import { Difficulty, RecordItem } from './interfaces/game.interfaces';

@Controller('api')
export class GameController {
  constructor(private readonly gameService: GameService) {}

  @Get('config')
  getConfig() {
    return this.gameService.getConfig();
  }

  @Post('score/submit')
  submitScore(@Body() submitScoreDto: SubmitScoreDto) {
    try {
      const record: RecordItem = {
        name: submitScoreDto.name,
        score: submitScoreDto.score,
        elapsedMs: submitScoreDto.elapsedMs,
        ts: Date.now(),
      };

      const result = this.gameService.submitScore(record, submitScoreDto.difficulty);
      return result;
    } catch (error) {
      if (error.message === 'INVALID_PAYLOAD') {
        throw new BadRequestException({ error: 'INVALID_PAYLOAD' });
      }
      throw error;
    }
  }

  @Get('ranking')
  getRanking(@Query() query: GetRankingQueryDto) {
    const difficulty = query.difficulty || 'easy';
    return this.gameService.getRanking(difficulty as Difficulty);
  }
}

