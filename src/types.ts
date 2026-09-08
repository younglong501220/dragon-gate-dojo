export type GameState = 'MENU' | 'INTRO' | 'FIGHT' | 'STAGE_CLEAR' | 'GAME_OVER' | 'VICTORY_ALL';

export type AttackLevel = 'high' | 'mid' | 'low';

export type ActionType =
  | 'idle'
  | 'walk'
  | 'jump'
  | 'crouch'
  | 'punch_mid'
  | 'punch_high'
  | 'punch_low'
  | 'kick_mid'
  | 'kick_low'
  | 'kick_air'
  | 'hit'
  | 'chain_thrust';

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface BossData {
  name: string;
  title: string;
  stageNumber: number;
  color: string;
  skin: string;
  pantsColor: string;
  hp: number;
  special: 'fireball' | 'fan' | 'chain';
  desc: string;
  tip: string;
}

export interface Projectile {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy?: number;
  type: 'fire' | 'fan';
  radius: number;
  rotation?: number;
}

export interface HitSpark {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
  maxLife: number;
}

export interface FloatingText {
  id: number;
  text: string;
  x: number;
  y: number;
  vy: number;
  color: string;
  alpha: number;
}
