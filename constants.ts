
import { Accessory } from './types';

export const CANVAS_WIDTH = 400;
export const CANVAS_HEIGHT = 600;
export const CAR_WIDTH = 60;
export const CAR_HEIGHT = 90;
export const INITIAL_SPEED = 5;
export const SPEED_INCREMENT = 0.0005;
export const MAX_SPEED = 15;
export const OBSTACLE_SPAWN_RATE = 0.02;
export const COLLECTIBLE_SPAWN_RATE = 0.01;
export const QUIZ_CHECKPOINT_INTERVAL = 200;
export const QUESTIONS_PER_QUIZ = 10;

export const ACCESSORIES: Accessory[] = [
  // HATS
  { id: 'hat_none', name: 'No Hat', category: 'hat', cost: 0, emoji: '💨' },
  { id: 'hat_bow', name: 'Pink Bow', category: 'hat', cost: 150, emoji: '🎀' },
  { id: 'hat_cap', name: 'Cool Cap', category: 'hat', cost: 400, emoji: '🧢' },
  { id: 'hat_crown', name: 'Royal Crown', category: 'hat', cost: 1000, emoji: '👑' },
  { id: 'hat_flower', name: 'Daisy', category: 'hat', cost: 300, emoji: '🌼' },
  { id: 'hat_wizard', name: 'Magic Hat', category: 'hat', cost: 1500, emoji: '🧙' },

  // CLOTHES
  { id: 'shirt_white', name: 'Plain White', category: 'clothes', cost: 0, emoji: '👕', color: '#FFFFFF', pattern: 'none' },
  { id: 'shirt_stripes', name: 'Striped Tee', category: 'clothes', cost: 250, emoji: '🦓', color: '#81D4FA', pattern: 'stripes' },
  { id: 'shirt_dots', name: 'Polka Dots', category: 'clothes', cost: 500, emoji: '🔴', color: '#FFAB91', pattern: 'dots' },
  { id: 'shirt_stars', name: 'Starry Night', category: 'clothes', cost: 1200, emoji: '✨', color: '#3F51B5', pattern: 'stars' },
  { id: 'shirt_heart', name: 'Heart Print', category: 'clothes', cost: 800, emoji: '❤️', color: '#F06292', pattern: 'heart' },
];

export const THEME = {
  background: '#E0F7FA',
  road: '#F2F2F2',
  text: '#4A4A4A',
  accent: '#FF80AB',
};

export const OBSTACLE_VARIATIONS = [
  { type: 'cone', emoji: '🍦', width: 40, height: 40, pattern: 'stationary' as const },
  { type: 'duck', emoji: '🦆', width: 45, height: 45, pattern: 'stationary' as const },
  { type: 'candy', emoji: '🍬', width: 50, height: 40, pattern: 'horizontal' as const },
  { type: 'ghost', emoji: '👻', width: 50, height: 50, pattern: 'pulse' as const },
  { type: 'cookie', emoji: '🍪', width: 80, height: 60, pattern: 'heavy' as const },
] as const;

export const COLLECTIBLE_VARIATIONS = [
  { type: 'coin', emoji: '🪙', width: 30, height: 30 },
  { type: 'shield', emoji: '🛡️', width: 35, height: 35 },
  { type: 'boost', emoji: '⚡', width: 35, height: 35 },
  { type: 'magnet', emoji: '🧲', width: 35, height: 35 },
] as const;
