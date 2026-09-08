import { Fighter } from './Fighter';
import { BossData, FloatingText, HitSpark, Projectile } from '../types';
import { CANVAS_HEIGHT, CANVAS_WIDTH, GROUND_Y } from './constants';

export function drawDojo(ctx: CanvasRenderingContext2D) {
  // 1. Deep timber dojo wall
  ctx.fillStyle = '#26150c';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // 2. Ornate lattice windows (Chinese temple wooden frame)
  ctx.fillStyle = '#3e1319';
  ctx.fillRect(40, 36, 560, 160);

  // Outer gold borders
  ctx.strokeStyle = '#c59b27';
  ctx.lineWidth = 4;
  ctx.strokeRect(40, 36, 560, 160);

  // Lattice grid pattern
  ctx.strokeStyle = '#6b2029';
  ctx.lineWidth = 1.5;
  for (let x = 60; x < 580; x += 26) {
    ctx.beginPath();
    ctx.moveTo(x, 38);
    ctx.lineTo(x, 194);
    ctx.stroke();
  }
  for (let y = 52; y < 190; y += 24) {
    ctx.beginPath();
    ctx.moveTo(42, y);
    ctx.lineTo(598, y);
    ctx.stroke();
  }

  // 3. Central Martial Inscription Plaque "功夫"
  ctx.fillStyle = '#110505';
  ctx.fillRect(256, 48, 128, 48);
  ctx.fillStyle = '#991b1b';
  ctx.fillRect(260, 52, 120, 40);

  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 3;
  ctx.strokeRect(260, 52, 120, 40);

  ctx.fillStyle = '#fef08a';
  ctx.font = "bold 26px 'Courier New', monospace";
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('功 夫', 320, 72);

  // 4. Heavy Red Pillars
  const drawPillar = (x: number) => {
    // Column body
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(x, 15, 34, GROUND_Y - 15);
    // Shadow bevel
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(x + 5, 15, 20, GROUND_Y - 15);
    ctx.fillStyle = '#450a0a';
    ctx.fillRect(x + 28, 15, 6, GROUND_Y - 15);

    // Golden Capital and Base
    ctx.fillStyle = '#d97706';
    ctx.fillRect(x - 4, 15, 42, 10);
    ctx.fillRect(x - 4, GROUND_Y - 12, 42, 12);
  };
  drawPillar(20);
  drawPillar(CANVAS_WIDTH - 54);

  // 5. Traditional Red Silk Hanging Lanterns with Tassels
  const drawLantern = (cx: number, cy: number) => {
    // Hanging cord
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, 15);
    ctx.lineTo(cx, cy - 24);
    ctx.stroke();

    // Glow aura
    const grad = ctx.createRadialGradient(cx, cy, 5, cx, cy, 40);
    grad.addColorStop(0, 'rgba(239, 68, 68, 0.35)');
    grad.addColorStop(1, 'rgba(239, 68, 68, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 40, 0, Math.PI * 2);
    ctx.fill();

    // Lantern body
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.ellipse(cx, cy, 18, 24, 0, 0, Math.PI * 2);
    ctx.fill();

    // Gold rings
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#b45309';
    ctx.fillRect(cx - 10, cy - 24, 20, 4);
    ctx.fillRect(cx - 10, cy + 20, 20, 4);

    // Tassel
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy + 24);
    ctx.lineTo(cx, cy + 42);
    ctx.stroke();
  };
  drawLantern(105, 100);
  drawLantern(CANVAS_WIDTH - 105, 100);

  // 6. Polished Dojo Wooden Planks Floor
  ctx.fillStyle = '#854d0e';
  ctx.fillRect(0, GROUND_Y, CANVAS_WIDTH, CANVAS_HEIGHT - GROUND_Y);

  // Floor planks and reflections
  ctx.strokeStyle = '#5a3106';
  ctx.lineWidth = 2;
  for (let i = 0; i < CANVAS_WIDTH; i += 38) {
    ctx.beginPath();
    ctx.moveTo(i, GROUND_Y);
    ctx.lineTo(i - 15, CANVAS_HEIGHT);
    ctx.stroke();
  }

  // Golden baseboard trim line
  ctx.fillStyle = '#eab308';
  ctx.fillRect(0, GROUND_Y - 2, CANVAS_WIDTH, 4);
}

export function drawFighter(
  ctx: CanvasRenderingContext2D,
  f: Fighter,
  bossData: BossData
) {
  ctx.save();
  ctx.translate(f.x, f.y);
  if (f.facing === -1) {
    ctx.scale(-1, 1);
  }

  // Hit flash effect
  if (f.hitStun > 0 && Math.floor(f.hitStun / 2) % 2 === 0) {
    ctx.filter = 'brightness(2.8) contrast(1.5)';
  }

  const isCrouch = f.isCrouching;
  const isPlayer = f.isPlayer;

  // Costume Palette
  const tunicColor = isPlayer ? '#f8fafc' : bossData.color;
  const skinColor = isPlayer ? '#fed7aa' : bossData.skin;
  const pantsColor = isPlayer ? '#1e3a8a' : bossData.pantsColor;

  // 1. Shadow beneath fighter
  ctx.save();
  ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.beginPath();
  const shadowY = isCrouch ? 76 : 80;
  const shadowW = isCrouch ? 38 : 30;
  ctx.ellipse(0, shadowY, shadowW, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. TORSO & TUNIC
  ctx.fillStyle = tunicColor;
  if (isCrouch) {
    // Crouching torso
    ctx.fillRect(-18, 32, 36, 28);
  } else if (!isPlayer && bossData.special === 'fireball') {
    // Wang (heavier build)
    ctx.fillRect(-22, 20, 44, 40);
  } else if (!isPlayer && bossData.special === 'chain') {
    // Chen (tall massive frame)
    ctx.fillRect(-20, 16, 40, 44);
  } else {
    // Standard athletic frame (Oolong & Lang)
    ctx.fillRect(-17, 20, 34, 38);
  }

  // Belt / Sash
  ctx.fillStyle = isPlayer ? '#dc2626' : '#ffffff';
  const beltY = isCrouch ? 44 : 40;
  ctx.fillRect(-19, beltY, 38, 6);

  // 3. HEAD & HAIR
  ctx.fillStyle = skinColor;
  const headY = isCrouch ? 22 : 12;
  const headRadius = (!isPlayer && bossData.special === 'fireball') ? 14 : 12;
  ctx.beginPath();
  ctx.arc(0, headY, headRadius, 0, Math.PI * 2);
  ctx.fill();

  // Oolong Headband & Braided Pigtail
  if (isPlayer) {
    // Red headband
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(-10, headY - 10, 20, 5);
    // Black topknot
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-8, headY - 14, 16, 6);
    // Pigtail queue flying behind
    const swing = f.action === 'walk' ? Math.sin(Date.now() / 90) * 4 : 0;
    ctx.fillRect(-16, headY - 6, 8, 5);
    ctx.fillRect(-22 + swing, headY - 2, 7, 18);
  } else {
    // Boss head decorations
    if (bossData.special === 'fireball') {
      // Wang top hairknot & beard
      ctx.fillStyle = '#1c1917';
      ctx.fillRect(-6, headY - 16, 12, 6);
      // Whiskers
      ctx.fillRect(4, headY + 5, 8, 3);
    } else if (bossData.special === 'fan') {
      // Lang twin Chinese buns
      ctx.fillStyle = '#1c1917';
      ctx.beginPath();
      ctx.arc(-11, headY - 7, 6, 0, Math.PI * 2);
      ctx.arc(11, headY - 7, 6, 0, Math.PI * 2);
      ctx.fill();
      // Ribbons
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(-13, headY - 4, 4, 10);
      ctx.fillRect(9, headY - 4, 4, 10);
    } else if (bossData.special === 'chain') {
      // Chen bald with fierce brow
      ctx.fillStyle = '#1c1917';
      ctx.fillRect(-8, headY - 13, 16, 4);
      // Metal necklace
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-10, headY + 11, 20, 4);
    }
  }

  // 4. LEGS & PANTS
  ctx.fillStyle = pantsColor;
  if (isCrouch) {
    // Crouching deep stance
    ctx.fillRect(-24, 58, 22, 18);
    ctx.fillRect(2, 62, 30, 14);
    // Shoes
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-26, 74, 18, 6);
    ctx.fillRect(22, 74, 18, 6);
  } else if (!f.isGrounded) {
    if (f.action === 'kick_air') {
      // Air flying kick!
      ctx.fillRect(-16, 54, 16, 14);
      ctx.fillRect(2, 48, 34, 15); // Stretched out front foot
      // White socks & black kung fu shoe
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(32, 49, 8, 13);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(40, 48, 14, 15);
    } else {
      // Air jump pose
      ctx.fillRect(-14, 52, 14, 18);
      ctx.fillRect(2, 52, 14, 18);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-16, 68, 16, 8);
      ctx.fillRect(0, 68, 16, 8);
    }
  } else if (f.action === 'walk') {
    // Walking leg cycle
    const walkSwing = Math.sin(Date.now() / 70) * 12;
    ctx.fillRect(-16 + walkSwing, 58, 13, 20);
    ctx.fillRect(2 - walkSwing, 58, 13, 20);
    // Shoes
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-16 + walkSwing, 74, 13, 4);
    ctx.fillRect(2 - walkSwing, 74, 13, 4);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-18 + walkSwing, 78, 16, 4);
    ctx.fillRect(0 - walkSwing, 78, 16, 4);
  } else if (f.action === 'kick_mid') {
    // Standing side kick
    ctx.fillRect(-15, 58, 14, 22); // Support leg
    ctx.fillRect(8, 42, 34, 15); // Extended kicking leg
    // Shoe
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(36, 43, 8, 13);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(44, 42, 14, 15);
  } else if (f.action === 'kick_low') {
    // Low sweeping leg
    ctx.fillRect(-20, 56, 18, 18);
    ctx.fillRect(0, 68, 40, 12);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(34, 68, 8, 12);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(42, 68, 15, 12);
  } else {
    // Idle stance
    ctx.fillRect(-16, 58, 13, 20);
    ctx.fillRect(3, 58, 13, 20);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-16, 74, 13, 4);
    ctx.fillRect(3, 74, 13, 4);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-18, 78, 16, 4);
    ctx.fillRect(1, 78, 16, 4);
  }

  // 5. ARMS & ATTACKS
  ctx.fillStyle = skinColor;
  if (f.action.startsWith('punch')) {
    let armY = 26;
    let fistY = 24;
    if (f.action === 'punch_high') {
      armY = 10;
      fistY = 8;
    } else if (f.action === 'punch_low') {
      armY = 46;
      fistY = 44;
    }

    // Rear arm chambered
    ctx.fillRect(-14, armY + 6, 10, 10);
    // Extended striking arm
    ctx.fillRect(8, armY, 28, 11);
    // Fist with wrap
    ctx.fillStyle = '#fde047';
    ctx.fillRect(32, fistY, 13, 14);
  } else if (f.action === 'hit') {
    // Stagger recoil
    ctx.fillRect(-18, 22, 12, 12);
    ctx.fillRect(10, 16, 10, 12);
  } else if (f.action.startsWith('kick')) {
    // Guarding arms during kick
    ctx.fillRect(4, 22, 12, 12);
    ctx.fillRect(-10, 26, 10, 12);
  } else {
    // Martial Arts Ready Guard
    ctx.fillRect(10, headY + 12, 14, 10);
    ctx.fillRect(-8, headY + 16, 12, 10);
    // Closed fists
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(20, headY + 10, 8, 9);
    ctx.fillRect(-12, headY + 15, 7, 9);
  }

  // 6. BOSS WEAPON ACCESSORIES
  if (!isPlayer) {
    if (bossData.special === 'fan') {
      // Lang's Golden Decorative Fan in Hand
      ctx.save();
      ctx.translate(18, headY + 14);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(0, 0, 14, -0.6, 1.4);
      ctx.fill();
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    } else if (bossData.special === 'chain' && f.action === 'chain_thrust') {
      // Chen's extending iron spiked chain
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(12, 38);
      ctx.lineTo(f.chainExtend, 38);
      ctx.stroke();

      // Spiked heavy meteor iron ball
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.arc(f.chainExtend, 38, 14, 0, Math.PI * 2);
      ctx.fill();

      // Steel spikes
      ctx.fillStyle = '#f8fafc';
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
        const sx = f.chainExtend + Math.cos(a) * 16;
        const sy = 38 + Math.sin(a) * 16;
        ctx.fillRect(sx - 2, sy - 2, 4, 4);
      }
    }
  }

  ctx.restore();
}

export function drawProjectiles(
  ctx: CanvasRenderingContext2D,
  projectiles: Projectile[]
) {
  projectiles.forEach((p) => {
    if (p.type === 'fire') {
      // Blazing fireball with core
      ctx.save();
      const grad = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, p.radius);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.3, '#facc15');
      grad.addColorStop(0.7, '#f97316');
      grad.addColorStop(1, 'rgba(220, 38, 38, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * 1.4, 0, Math.PI * 2);
      ctx.fill();

      // Flaming sparks trailing behind
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(p.x - p.vx * 2, p.y - 4, 6, 6);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(p.x - p.vx * 3.5, p.y + 2, 5, 5);
      ctx.restore();
    } else if (p.type === 'fan') {
      // Rotating sharp iron fan
      ctx.save();
      ctx.translate(p.x, p.y);
      const rot = (p.rotation || 0) + Date.now() / 40;
      ctx.rotate(rot);

      // 4-leaf spinning fan blades
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(-12, -4, 24, 8);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(-4, -12, 8, 24);

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-12, -4, 24, 8);
      ctx.restore();
    }
  });
}

export function drawSparks(ctx: CanvasRenderingContext2D, sparks: HitSpark[]) {
  sparks.forEach((s) => {
    const alpha = s.life / s.maxLife;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = s.color;
    ctx.fillRect(s.x - s.size / 2, s.y - s.size / 2, s.size, s.size);
    ctx.restore();
  });
}

export function drawFloatingTexts(
  ctx: CanvasRenderingContext2D,
  texts: FloatingText[]
) {
  texts.forEach((t) => {
    ctx.save();
    ctx.globalAlpha = t.alpha;
    ctx.fillStyle = t.color;
    ctx.font = "bold 16px 'Courier New', monospace";
    ctx.textAlign = 'center';
    ctx.shadowColor = '#000000';
    ctx.shadowBlur = 4;
    ctx.fillText(t.text, t.x, t.y);
    ctx.restore();
  });
}

export function drawHUD(
  ctx: CanvasRenderingContext2D,
  player: Fighter,
  boss: Fighter,
  bossData: BossData,
  score: number,
  highScore: number
) {
  // 1. Top scoreboard row
  ctx.fillStyle = '#ffffff';
  ctx.font = "bold 15px 'Courier New', monospace";
  ctx.textAlign = 'left';
  ctx.fillText(`1P SCORE: ${score.toString().padStart(6, '0')}`, 32, 24);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#fbbf24';
  ctx.fillText(`HIGH: ${Math.max(score, highScore).toString().padStart(6, '0')}`, 320, 24);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(`STAGE ${bossData.stageNumber}: ${bossData.name}`, CANVAS_WIDTH - 32, 24);

  // 2. Health Bar: Player (OOLONG)
  ctx.fillStyle = '#cbd5e1';
  ctx.font = "bold 13px 'Courier New', monospace";
  ctx.textAlign = 'left';
  ctx.fillText('1P OOLONG', 32, 46);

  // Outer Bar Container
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(125, 34, 160, 16);
  // Health fill
  const playerHpRatio = Math.max(0, player.hp / player.maxHp);
  ctx.fillStyle = playerHpRatio > 0.3 ? '#22c55e' : '#ef4444';
  ctx.fillRect(125, 34, playerHpRatio * 160, 16);
  // Frame
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.strokeRect(125, 34, 160, 16);
  // Ticks
  ctx.strokeStyle = 'rgba(0,0,0,0.5)';
  for (let t = 125 + 32; t < 125 + 160; t += 32) {
    ctx.beginPath();
    ctx.moveTo(t, 34);
    ctx.lineTo(t, 50);
    ctx.stroke();
  }

  // VS text
  ctx.fillStyle = '#eab308';
  ctx.font = "italic bold 18px 'Courier New', monospace";
  ctx.textAlign = 'center';
  ctx.fillText('VS', 320, 48);

  // 3. Health Bar: Boss
  ctx.fillStyle = '#cbd5e1';
  ctx.textAlign = 'right';
  ctx.fillText('ENEMY', CANVAS_WIDTH - 32, 46);

  ctx.fillStyle = '#1e293b';
  ctx.fillRect(355, 34, 160, 16);
  const bossHpRatio = Math.max(0, boss.hp / boss.maxHp);
  ctx.fillStyle = bossHpRatio > 0.3 ? '#ec4899' : '#ef4444';
  const bossW = bossHpRatio * 160;
  // Deplete inwards towards center
  ctx.fillRect(515 - bossW, 34, bossW, 16);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.strokeRect(355, 34, 160, 16);
  ctx.strokeStyle = 'rgba(0,0,0,0.5)';
  for (let t = 355 + 32; t < 355 + 160; t += 32) {
    ctx.beginPath();
    ctx.moveTo(t, 34);
    ctx.lineTo(t, 50);
    ctx.stroke();
  }
}
