export type Difficulty = 'easy' | 'medium' | 'hard';

export interface RecordItem {
  name: string;
  score: number;
  elapsedMs: number;
  ts: number; // submittedAt epoch ms
}

export type RankingStore = {
  easy: RecordItem[];
  medium: RecordItem[];
  hard: RecordItem[];
};

export interface GameConfig {
  spawn: {
    weights: {
      normal: number;
      malaria: number;
      bee: number;
    };
    intervalMs: {
      easy: number;
      medium: number;
      hard: number;
    };
    maxConcurrent: {
      easy: number;
      medium: number;
      hard: number;
    };
    speedScale: {
      easy: number;
      medium: number;
      hard: number;
    };
  };
  round: {
    durationSec: number;
  };
  ranking: {
    topN: number;
  };
}

