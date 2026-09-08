import { ActionType, AttackLevel, Box } from '../types';
import { GROUND_Y } from './constants';
import { retroAudio } from '../audio/retroAudio';

export class Fighter {
  public isPlayer: boolean;
  public width: number = 44;
  public height: number = 80;
  public groundY: number = GROUND_Y;
  public x: number = 0;
  public y: number = 0;
  public vx: number = 0;
  public vy: number = 0;
  public facing: number = 1;
  public isGrounded: boolean = true;
  public isCrouching: boolean = false;
  public hp: number = 100;
  public maxHp: number = 100;

  public action: ActionType = 'idle';
  public attackTimer: number = 0;
  public attackBox: Box | null = null;
  public attackLevel: AttackLevel = 'mid';
  public hitStun: number = 0;
  public hasHitThisAttack: boolean = false;

  // Boss specific AI
  public aiTimer: number = 0;
  public chainExtend: number = 0;

  constructor(isPlayer: boolean) {
    this.isPlayer = isPlayer;
    this.reset();
  }

  public reset() {
    this.width = 44;
    this.height = 80;
    this.groundY = GROUND_Y;
    this.x = this.isPlayer ? 140 : 480;
    this.y = this.groundY - this.height;
    this.vx = 0;
    this.vy = 0;
    this.facing = this.isPlayer ? 1 : -1;
    this.isGrounded = true;
    this.isCrouching = false;
    this.hp = 100;
    this.maxHp = 100;
    this.action = 'idle';
    this.attackTimer = 0;
    this.attackBox = null;
    this.attackLevel = 'mid';
    this.hitStun = 0;
    this.hasHitThisAttack = false;
    this.aiTimer = 0;
    this.chainExtend = 0;
  }

  public getHurtBox(): Box {
    let h = this.height;
    let y = this.y;
    if (this.isCrouching) {
      h = 45;
      y = this.groundY - h;
    }
    return {
      x: this.x - this.width / 2,
      y: y,
      w: this.width,
      h: h,
    };
  }

  public startAttack(type: ActionType, level: AttackLevel) {
    if (this.attackTimer > 0 || this.hitStun > 0) return;
    this.action = type;
    this.attackTimer = 16;
    this.hasHitThisAttack = false;
    this.attackLevel = level;

    if (type.startsWith('punch')) {
      retroAudio.play('punch');
    } else {
      retroAudio.play('kick');
    }
  }

  public takeDamage(amount: number, _level: AttackLevel) {
    this.hp -= amount;
    this.hitStun = 15;
    this.attackTimer = 0;
    this.attackBox = null;
    this.action = 'hit';
    this.vx = -this.facing * 4.5;
    retroAudio.play('hit');
    if (this.hp <= 0) {
      this.hp = 0;
    }
  }
}
