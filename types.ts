
export enum GameStatus {
  START = 'START',
  PLAYING = 'PLAYING',
  QUIZ = 'QUIZ',
  GAME_OVER = 'GAME_OVER',
  VICTORY = 'VICTORY'
}

export type QuizMode = 'FILL_IN' | 'REARRANGE' | 'MATCHING';

export interface Question {
  id: string;
  type: QuizMode;
  zone: string;
  prompt: string;
  answer: string;
  options?: string[];
  displayPrompt?: string;
}

export type ObstaclePattern = 'stationary' | 'horizontal' | 'vertical' | 'pulse' | 'heavy';

export interface Obstacle {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  type: string;
  emoji: string;
  pattern: ObstaclePattern;
  phase?: number;
}

export type CollectibleType = 'coin' | 'shield' | 'boost' | 'magnet';

export interface Collectible {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  type: CollectibleType;
  emoji: string;
}

export interface PowerUpTimers {
  boost: number;
  magnet: number;
  shield: boolean;
}

export type AccessoryCategory = 'hat' | 'clothes';

export interface Accessory {
  id: string;
  name: string;
  category: AccessoryCategory;
  cost: number;
  emoji: string; // Used for icon and rendering
  color?: string; // For clothes/textures
  pattern?: 'none' | 'stripes' | 'dots' | 'stars' | 'heart';
}

export interface GameState {
  status: GameStatus;
  score: number;
  highScore: number;
  totalCoins: number;
  speed: number;
  carX: number;
  level: number;
}
