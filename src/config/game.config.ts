import { GameConfig } from '../game/interfaces/game.interfaces';

export const gameConfig: GameConfig = {
  spawn: {
    weights: {
      normal: parseInt(process.env.WEIGHT_NORMAL || '70'),
      malaria: parseInt(process.env.WEIGHT_MALARIA || '20'),
      bee: parseInt(process.env.WEIGHT_BEE || '10'),
    },
    intervalMs: {
      easy: parseInt(process.env.EASY_INTERVAL_MS || '800'),
      medium: parseInt(process.env.MEDIUM_INTERVAL_MS || '600'),
      hard: parseInt(process.env.HARD_INTERVAL_MS || '450'),
    },
    maxConcurrent: {
      easy: parseInt(process.env.EASY_CONCURRENT || '3'),
      medium: parseInt(process.env.MEDIUM_CONCURRENT || '5'),
      hard: parseInt(process.env.HARD_CONCURRENT || '7'),
    },
    speedScale: {
      easy: parseFloat(process.env.EASY_SPEED_SCALE || '0.8'),
      medium: parseFloat(process.env.MEDIUM_SPEED_SCALE || '1.0'),
      hard: parseFloat(process.env.HARD_SPEED_SCALE || '1.3'),
    },
  },
  round: {
    durationSec: parseInt(process.env.ROUND_DURATION_SEC || '60'),
  },
  ranking: {
    topN: parseInt(process.env.TOP_N || '10'),
  },
};

