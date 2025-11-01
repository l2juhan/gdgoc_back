import { Injectable } from '@nestjs/common';
import { RankingStore, RecordItem, Difficulty, GameConfig } from './interfaces/game.interfaces';
import { gameConfig } from '../config/game.config';

@Injectable()
export class GameService {
  private rankingStore: RankingStore = {
    easy: [],
    medium: [],
    hard: [],
  };

  getConfig(): GameConfig {
    return gameConfig;
  }

  submitScore(record: RecordItem, difficulty: Difficulty): { saved: boolean; rank: number; yourRecord: RecordItem } {
    // 유효성 검증
    if (!this.validateScore(record, difficulty)) {
      throw new Error('INVALID_PAYLOAD');
    }

    // 랭킹에 추가
    this.rankingStore[difficulty].push(record);

    // 정렬: score DESC, elapsedMs ASC, ts ASC
    this.rankingStore[difficulty].sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      if (a.elapsedMs !== b.elapsedMs) {
        return a.elapsedMs - b.elapsedMs;
      }
      return a.ts - b.ts;
    });

    // Top N만 유지
    const topN = gameConfig.ranking.topN;
    if (this.rankingStore[difficulty].length > topN) {
      this.rankingStore[difficulty] = this.rankingStore[difficulty].slice(0, topN);
    }

    // 현재 기록의 랭크 찾기
    const rank = this.rankingStore[difficulty].findIndex((r) => r.ts === record.ts) + 1;

    return {
      saved: true,
      rank: rank > 0 ? rank : this.rankingStore[difficulty].length,
      yourRecord: record,
    };
  }

  getRanking(difficulty: Difficulty): { difficulty: Difficulty; top: RecordItem[] } {
    return {
      difficulty,
      top: this.rankingStore[difficulty].slice(0, gameConfig.ranking.topN),
    };
  }

  private validateScore(record: RecordItem, difficulty: Difficulty): boolean {
    // 플레이 시간 범위 체크 (60초 ± 10초 버퍼)
    const expectedTime = gameConfig.round.durationSec * 1000;
    const timeBuffer = 10000; // 10초
    if (Math.abs(record.elapsedMs - expectedTime) > timeBuffer) {
      return false;
    }

    // 비정상 점수 상한선 체크
    // 이론적 최대 점수: 60초 동안 벌만 잡는 경우
    // 스폰 주기로 계산하면 최대 점수는 대략 (60000 / intervalMs) * maxScore
    const interval = gameConfig.spawn.intervalMs[difficulty];
    const maxPossible = Math.ceil((expectedTime / interval) * 5) * 2; // 여유를 두고 2배
    if (record.score > maxPossible) {
      return false;
    }

    // 이름 길이 체크
    if (record.name.length === 0 || record.name.length > 16) {
      return false;
    }

    return true;
  }
}

