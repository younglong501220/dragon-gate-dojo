import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  drawDojo,
  drawFighter,
  drawProjectiles,
  drawSparks,
  drawFloatingTexts,
  drawHUD,
} from '../game/renderer';
import { Fighter } from '../game/Fighter';
import { BOSS_DATA, CANVAS_HEIGHT, CANVAS_WIDTH, GROUND_Y } from '../game/constants';
import { FloatingText, GameState, HitSpark, Projectile } from '../types';
import { retroAudio } from '../audio/retroAudio';
import { CRTOverlay } from './CRTOverlay';
import { VirtualGamepad } from './VirtualGamepad';

interface GameCanvasProps {
  crtEnabled: boolean;
  soundMuted: boolean;
  bgmEnabled: boolean;
  showGamepad: boolean;
  onScoreChange?: (score: number, high: number) => void;
  onOpenHelp?: () => void;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  crtEnabled,
  soundMuted,
  bgmEnabled,
  showGamepad,
  onScoreChange,
  onOpenHelp,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(() => {
    const saved = (localStorage.getItem('dragon_gate_dojo_highscore') ?? localStorage.getItem('yie_ar_kungfu_highscore'));
    return saved ? parseInt(saved, 10) : 5000;
  });
  const [gameState, setGameState] = useState<GameState>('INTRO');
  const [currentStage, setCurrentStage] = useState<number>(0);
  const [activeKeys, setActiveKeys] = useState<Record<string, boolean>>({});

  // Refs for real-time game loop state to avoid closure staleness
  const keysRef = useRef<Record<string, boolean>>({});
  const playerRef = useRef<Fighter>(new Fighter(true));
  const bossRef = useRef<Fighter>(new Fighter(false));
  const projectilesRef = useRef<Projectile[]>([]);
  const hitSparksRef = useRef<HitSpark[]>([]);
  const floatingTextsRef = useRef<FloatingText[]>([]);
  const currentStageRef = useRef<number>(0);
  const gameStateRef = useRef<GameState>('INTRO');
  const stateTimerRef = useRef<number>(100);
  const scoreRef = useRef<number>(0);
  const highScoreRef = useRef<number>(highScore);
  const screenShakeRef = useRef<number>(0);
  const nextEntityIdRef = useRef<number>(1);

  // Sync mute and bgm to retroAudio
  useEffect(() => {
    retroAudio.setMuted(soundMuted);
  }, [soundMuted]);

  useEffect(() => {
    if (bgmEnabled && !soundMuted && gameStateRef.current === 'FIGHT') {
      retroAudio.startBgm();
    } else {
      retroAudio.stopBgm();
    }
  }, [bgmEnabled, soundMuted]);

  const addSparks = (x: number, y: number, color: string = '#facc15', count: number = 8) => {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5);
      const speed = 2 + Math.random() * 4;
      hitSparksRef.current.push({
        id: nextEntityIdRef.current++,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color,
        size: 3 + Math.random() * 3,
        life: 14,
        maxLife: 14,
      });
    }
  };

  const addFloatingText = (text: string, x: number, y: number, color: string = '#fbbf24') => {
    floatingTextsRef.current.push({
      id: nextEntityIdRef.current++,
      text,
      x,
      y,
      vy: -1.2,
      color,
      alpha: 1.0,
    });
  };

  const loadStage = useCallback((stageIdx: number) => {
    currentStageRef.current = stageIdx;
    setCurrentStage(stageIdx);

    const bData = BOSS_DATA[stageIdx];
    playerRef.current.reset();
    bossRef.current.reset();
    bossRef.current.hp = bData.hp;
    bossRef.current.maxHp = bData.hp;

    projectilesRef.current = [];
    hitSparksRef.current = [];
    floatingTextsRef.current = [];

    gameStateRef.current = 'INTRO';
    setGameState('INTRO');
    stateTimerRef.current = 100;

    retroAudio.play('gong');
    retroAudio.stopBgm();
  }, []);

  const restartGame = useCallback(() => {
    scoreRef.current = 0;
    setScore(0);
    loadStage(0);
  }, [loadStage]);

  // Input Handlers
  const handleKeyChange = useCallback((code: string, isPressed: boolean) => {
    retroAudio.activate();
    keysRef.current[code] = isPressed;
    setActiveKeys((prev) => ({ ...prev, [code]: isPressed }));

    // Restart game when pressing Space on GameOver or Victory
    if (isPressed && code === 'Space') {
      if (gameStateRef.current === 'GAME_OVER' || gameStateRef.current === 'VICTORY_ALL') {
        restartGame();
      }
    }
  }, [restartGame]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }
      handleKeyChange(e.code, true);
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      handleKeyChange(e.code, false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyChange]);

  // Update Game Logic
  useEffect(() => {
    let animFrameId: number;

    const updatePlayer = () => {
      const player = playerRef.current;
      const boss = bossRef.current;
      const keys = keysRef.current;

      if (player.hitStun > 0) {
        player.hitStun--;
        player.x += player.vx;
        player.vx *= 0.82;
        return;
      }

      const left = keys['ArrowLeft'] || keys['KeyA'];
      const right = keys['ArrowRight'] || keys['KeyD'];
      const up = keys['ArrowUp'] || keys['KeyW'];
      const down = keys['ArrowDown'] || keys['KeyS'];
      const punch = keys['KeyJ'];
      const kick = keys['KeyK'];

      // Always turn to face opponent
      player.facing = player.x < boss.x ? 1 : -1;

      // Jump physics & Gravity
      if (!player.isGrounded) {
        player.vy += 0.82;
        player.y += player.vy;
        player.x += player.vx;

        if (player.y >= GROUND_Y - player.height) {
          player.y = GROUND_Y - player.height;
          player.vy = 0;
          player.vx = 0;
          player.isGrounded = true;
          player.action = 'idle';
        }
      }

      // Attack duration update
      if (player.attackTimer > 0) {
        player.attackTimer--;
        if (player.attackTimer > 4 && player.attackTimer < 14) {
          let bx = player.x + (player.facing === 1 ? 20 : -52);
          let by = player.y + 25;
          let bw = 38;
          let bh = 20;

          if (player.action === 'kick_air') {
            by = player.y + 12;
            bw = 48;
          } else if (player.action === 'kick_low') {
            by = GROUND_Y - 20;
            bw = 52;
            bh = 18;
          } else if (player.action === 'punch_high') {
            by = player.y - 4;
            bw = 42;
          } else if (player.action === 'punch_low') {
            by = GROUND_Y - 32;
            bw = 40;
          }

          player.attackBox = { x: bx, y: by, w: bw, h: bh };
        } else {
          player.attackBox = null;
        }
        return;
      }

      // Crouching
      if (player.isGrounded && down) {
        player.isCrouching = true;
        player.action = 'crouch';
        player.vx = 0;
      } else {
        player.isCrouching = false;
      }

      // Jump takeoff
      if (player.isGrounded && up) {
        player.isGrounded = false;
        player.vy = -14.2;
        player.action = 'jump';
        retroAudio.play('jump');
        if (left) player.vx = -4.2;
        else if (right) player.vx = 4.2;
        else player.vx = 0;
        return;
      }

      // Attacks
      if (punch) {
        if (!player.isGrounded) {
          player.startAttack('punch_high', 'high');
        } else if (player.isCrouching) {
          player.startAttack('punch_low', 'low');
        } else {
          player.startAttack('punch_mid', 'mid');
        }
        return;
      }

      if (kick) {
        if (!player.isGrounded) {
          player.startAttack('kick_air', 'high');
        } else if (player.isCrouching) {
          player.startAttack('kick_low', 'low');
        } else {
          player.startAttack('kick_mid', 'mid');
        }
        return;
      }

      // Horizontal ground movement
      if (player.isGrounded && !player.isCrouching) {
        if (left) {
          player.x -= 3.6;
          player.action = 'walk';
        } else if (right) {
          player.x += 3.6;
          player.action = 'walk';
        } else {
          player.action = 'idle';
        }
      }

      // Arena boundary limits
      player.x = Math.max(50, Math.min(CANVAS_WIDTH - 50, player.x));
    };

    const updateBoss = () => {
      const boss = bossRef.current;
      const player = playerRef.current;
      const bData = BOSS_DATA[currentStageRef.current];

      boss.facing = boss.x < player.x ? 1 : -1;

      if (boss.hitStun > 0) {
        boss.hitStun--;
        boss.x += boss.vx;
        boss.vx *= 0.82;
        return;
      }

      // Gravity
      if (!boss.isGrounded) {
        boss.vy += 0.82;
        boss.y += boss.vy;
        boss.x += boss.vx;

        if (boss.y >= GROUND_Y - boss.height) {
          boss.y = GROUND_Y - boss.height;
          boss.vy = 0;
          boss.vx = 0;
          boss.isGrounded = true;
          boss.action = 'idle';
        }
      }

      // Attack timer
      if (boss.attackTimer > 0) {
        boss.attackTimer--;
        if (boss.action === 'chain_thrust') {
          boss.chainExtend =
            boss.facing === 1
              ? boss.x + Math.sin(((26 - boss.attackTimer) / 26) * Math.PI) * 135
              : boss.x - Math.sin(((26 - boss.attackTimer) / 26) * Math.PI) * 135;

          const minX = Math.min(boss.x, boss.chainExtend);
          const chainW = Math.abs(boss.x - boss.chainExtend);
          boss.attackBox = {
            x: minX,
            y: boss.y + 28,
            w: chainW,
            h: 22,
          };
        } else if (boss.attackTimer > 4 && boss.attackTimer < 14) {
          let bx = boss.x + (boss.facing === 1 ? 15 : -50);
          boss.attackBox = { x: bx, y: boss.y + 24, w: 42, h: 26 };
        } else {
          boss.attackBox = null;
        }
        return;
      }

      boss.aiTimer++;
      const dist = Math.abs(boss.x - player.x);

      // Unique AI per boss
      if (bData.special === 'fireball') {
        // Stage 1: Wang
        if (boss.aiTimer % 130 === 0) {
          boss.startAttack('punch_mid', 'mid');
          retroAudio.play('fire');
          projectilesRef.current.push({
            id: nextEntityIdRef.current++,
            x: boss.x + boss.facing * 28,
            y: GROUND_Y - 45,
            vx: boss.facing * 4.6,
            type: 'fire',
            radius: 13,
          });
        } else if (dist > 90) {
          boss.x += boss.facing * 1.65;
          boss.action = 'walk';
        } else {
          if (Math.random() < 0.035) {
            boss.startAttack('kick_mid', 'mid');
          }
        }
      } else if (bData.special === 'fan') {
        // Stage 2: Lang
        if (boss.aiTimer % 140 === 0 && boss.isGrounded) {
          boss.isGrounded = false;
          boss.vy = -14.8;
          boss.vx = boss.facing * 5.2;
          boss.action = 'jump';
          retroAudio.play('jump');
        } else if (boss.aiTimer % 90 === 0) {
          boss.startAttack('punch_high', 'high');
          retroAudio.play('fire');
          projectilesRef.current.push({
            id: nextEntityIdRef.current++,
            x: boss.x + boss.facing * 24,
            y: boss.y + 22,
            vx: boss.facing * 5.2,
            type: 'fan',
            radius: 12,
            rotation: 0,
          });
        } else if (boss.isGrounded) {
          if (dist > 80) {
            boss.x += boss.facing * 2.2;
            boss.action = 'walk';
          } else {
            if (Math.random() < 0.04) {
              boss.startAttack('kick_mid', 'mid');
            }
          }
        }
      } else if (bData.special === 'chain') {
        // Stage 3: Chen
        if (boss.aiTimer % 95 === 0 && dist < 210) {
          boss.action = 'chain_thrust';
          boss.attackTimer = 26;
          boss.attackLevel = 'mid';
          retroAudio.play('punch');
        } else if (dist > 140) {
          boss.x += boss.facing * 1.9;
          boss.action = 'walk';
        } else if (dist < 75) {
          boss.x -= boss.facing * 2.1;
          boss.action = 'walk';
        }
      }

      boss.x = Math.max(50, Math.min(CANVAS_WIDTH - 50, boss.x));
    };

    const updateProjectiles = () => {
      const projectiles = projectilesRef.current;
      const player = playerRef.current;
      const pBox = player.getHurtBox();

      for (let i = projectiles.length - 1; i >= 0; i--) {
        const p = projectiles[i];
        p.x += p.vx;

        // Check if player attacked the projectile (Kung-Fu deflection!)
        if (player.attackBox) {
          const ab = player.attackBox;
          if (
            p.x + p.radius > ab.x &&
            p.x - p.radius < ab.x + ab.w &&
            p.y + p.radius > ab.y &&
            p.y - p.radius < ab.y + ab.h
          ) {
            retroAudio.play('deflect');
            scoreRef.current += 200;
            setScore(scoreRef.current);
            addSparks(p.x, p.y, '#f59e0b', 12);
            addFloatingText('+200', p.x, p.y - 10, '#f59e0b');
            screenShakeRef.current = 4;
            projectiles.splice(i, 1);
            continue;
          }
        }

        // Check collision with player hurtbox
        if (
          p.x + p.radius > pBox.x &&
          p.x - p.radius < pBox.x + pBox.w &&
          p.y + p.radius > pBox.y &&
          p.y - p.radius < pBox.y + pBox.h
        ) {
          player.takeDamage(12, 'mid');
          addSparks(p.x, p.y, '#ef4444', 10);
          screenShakeRef.current = 6;
          projectiles.splice(i, 1);
          continue;
        }

        // Offscreen check
        if (p.x < -30 || p.x > CANVAS_WIDTH + 30) {
          projectiles.splice(i, 1);
        }
      }
    };

    const checkHit = (attacker: Fighter, defender: Fighter) => {
      if (!attacker.attackBox || attacker.hasHitThisAttack) return;
      const ab = attacker.attackBox;
      const db = defender.getHurtBox();

      if (
        ab.x < db.x + db.w &&
        ab.x + ab.w > db.x &&
        ab.y < db.y + db.h &&
        ab.y + ab.h > db.y
      ) {
        attacker.hasHitThisAttack = true;

        let dmg = 10;
        if (attacker.action.includes('kick')) dmg = 15;
        if (attacker.action === 'kick_air') dmg = 18;

        defender.takeDamage(dmg, attacker.attackLevel);

        const sparkX = (ab.x + db.x + db.w / 2) / 2;
        const sparkY = (ab.y + db.y + db.h / 2) / 2;
        addSparks(sparkX, sparkY, attacker.isPlayer ? '#fde047' : '#ef4444', 12);

        screenShakeRef.current = attacker.isPlayer ? 5 : 7;

        if (attacker.isPlayer) {
          const pts = dmg * 20;
          scoreRef.current += pts;
          setScore(scoreRef.current);
          addFloatingText(`+${pts}`, sparkX, sparkY - 10, '#fde047');
        }
      }
    };

    const updateParticles = () => {
      // Sparks
      for (let i = hitSparksRef.current.length - 1; i >= 0; i--) {
        const s = hitSparksRef.current[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.2; // gravity
        s.life--;
        if (s.life <= 0) {
          hitSparksRef.current.splice(i, 1);
        }
      }

      // Floating Texts
      for (let i = floatingTextsRef.current.length - 1; i >= 0; i--) {
        const t = floatingTextsRef.current[i];
        t.y += t.vy;
        t.alpha -= 0.025;
        if (t.alpha <= 0) {
          floatingTextsRef.current.splice(i, 1);
        }
      }

      // Screen shake decay
      if (screenShakeRef.current > 0) {
        screenShakeRef.current--;
      }
    };

    // Main Canvas Render & Step
    const loop = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        animFrameId = requestAnimationFrame(loop);
        return;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        animFrameId = requestAnimationFrame(loop);
        return;
      }

      ctx.save();
      // Apply screen shake
      if (screenShakeRef.current > 0) {
        const sx = (Math.random() - 0.5) * screenShakeRef.current * 2;
        const sy = (Math.random() - 0.5) * screenShakeRef.current * 2;
        ctx.translate(sx, sy);
      }

      ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      drawDojo(ctx);

      const bData = BOSS_DATA[currentStageRef.current];

      // Game state machine
      if (gameStateRef.current === 'INTRO') {
        stateTimerRef.current--;
        updatePlayer();

        // Banner box
        ctx.fillStyle = 'rgba(10, 5, 5, 0.85)';
        ctx.fillRect(70, 110, 500, 130);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 3;
        ctx.strokeRect(70, 110, 500, 130);

        ctx.fillStyle = '#fef08a';
        ctx.font = "bold 22px 'Courier New', monospace";
        ctx.textAlign = 'center';
        ctx.fillText(bData.title, 320, 150);

        ctx.fillStyle = '#e2e8f0';
        ctx.font = "14px 'Courier New', monospace";
        ctx.fillText(bData.desc, 320, 185);

        ctx.fillStyle = '#f97316';
        ctx.font = "bold 16px 'Courier New', monospace";
        ctx.fillText('準備... FIGHT!', 320, 218);

        if (stateTimerRef.current <= 0) {
          gameStateRef.current = 'FIGHT';
          setGameState('FIGHT');
          if (bgmEnabled && !soundMuted) {
            retroAudio.startBgm();
          }
        }
      } else if (gameStateRef.current === 'FIGHT') {
        updatePlayer();
        updateBoss();
        updateProjectiles();

        checkHit(playerRef.current, bossRef.current);
        checkHit(bossRef.current, playerRef.current);

        // Win check
        if (bossRef.current.hp <= 0) {
          retroAudio.stopBgm();
          retroAudio.play('win');
          const stageBonus = (currentStageRef.current + 1) * 3000;
          scoreRef.current += stageBonus;
          setScore(scoreRef.current);
          addFloatingText(`STAGE BONUS +${stageBonus}`, 320, 150, '#fde047');

          gameStateRef.current = 'STAGE_CLEAR';
          setGameState('STAGE_CLEAR');
          stateTimerRef.current = 130;
        } else if (playerRef.current.hp <= 0) {
          retroAudio.stopBgm();
          retroAudio.play('gameover');
          gameStateRef.current = 'GAME_OVER';
          setGameState('GAME_OVER');

          // Check High Score
          if (scoreRef.current > highScoreRef.current) {
            highScoreRef.current = scoreRef.current;
            setHighScore(scoreRef.current);
            localStorage.setItem('dragon_gate_dojo_highscore', scoreRef.current.toString());
          }
        }
      } else if (gameStateRef.current === 'STAGE_CLEAR') {
        stateTimerRef.current--;
        // Victory jump celebration
        const player = playerRef.current;
        player.action = 'jump';
        if (player.y > 200) player.vy = -6;
        player.y += player.vy;
        player.vy += 0.5;

        ctx.fillStyle = '#fef08a';
        ctx.font = "bold 32px 'Courier New', monospace";
        ctx.textAlign = 'center';
        ctx.shadowColor = '#000000';
        ctx.shadowBlur = 8;
        ctx.fillText('STAGE CLEAR!!', 320, 175);
        ctx.shadowBlur = 0;

        if (stateTimerRef.current <= 0) {
          if (currentStageRef.current + 1 < BOSS_DATA.length) {
            loadStage(currentStageRef.current + 1);
          } else {
            gameStateRef.current = 'VICTORY_ALL';
            setGameState('VICTORY_ALL');
            if (scoreRef.current > highScoreRef.current) {
              highScoreRef.current = scoreRef.current;
              setHighScore(scoreRef.current);
              localStorage.setItem('dragon_gate_dojo_highscore', scoreRef.current.toString());
            }
          }
        }
      } else if (gameStateRef.current === 'GAME_OVER') {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.78)';
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        ctx.fillStyle = '#ef4444';
        ctx.font = "bold 38px 'Courier New', monospace";
        ctx.textAlign = 'center';
        ctx.shadowColor = '#991b1b';
        ctx.shadowBlur = 10;
        ctx.fillText('GAME OVER', 320, 170);
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#f8fafc';
        ctx.font = "bold 15px 'Courier New', monospace";
        ctx.fillText(`最終得分: ${scoreRef.current.toString().padStart(6, '0')}`, 320, 210);

        ctx.fillStyle = '#fde047';
        ctx.font = "14px 'Courier New', monospace";
        ctx.fillText('點擊下方按鈕或按 [ SPACE 空白鍵 ] 重新挑戰', 320, 250);
      } else if (gameStateRef.current === 'VICTORY_ALL') {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.82)';
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        ctx.fillStyle = '#facc15';
        ctx.font = "bold 30px 'Courier New', monospace";
        ctx.textAlign = 'center';
        ctx.shadowColor = '#b45309';
        ctx.shadowBlur = 10;
        ctx.fillText('★ 龍門擂臺新霸主誕生！★', 320, 145);
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#ffffff';
        ctx.font = "16px 'Courier New', monospace";
        ctx.fillText(`最終榮譽得分: ${scoreRef.current.toString().padStart(6, '0')}`, 320, 190);

        ctx.fillStyle = '#cbd5e1';
        ctx.font = "14px 'Courier New', monospace";
        ctx.fillText('你擊敗了所有怪異武術奇才，登頂武林！', 320, 225);

        ctx.fillStyle = '#fde047';
        ctx.fillText('點擊下方按鈕或按 [ SPACE 空白鍵 ] 再次歷練', 320, 265);
      }

      // Draw active actors
      drawFighter(ctx, playerRef.current, bData);
      drawFighter(ctx, bossRef.current, bData);
      drawProjectiles(ctx, projectilesRef.current);
      drawSparks(ctx, hitSparksRef.current);
      drawFloatingTexts(ctx, floatingTextsRef.current);
      drawHUD(
        ctx,
        playerRef.current,
        bossRef.current,
        bData,
        scoreRef.current,
        highScoreRef.current
      );

      updateParticles();
      ctx.restore();

      animFrameId = requestAnimationFrame(loop);
    };

    animFrameId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animFrameId);
      retroAudio.stopBgm();
    };
  }, [bgmEnabled, soundMuted, loadStage]);

  // Notify parent of score updates
  useEffect(() => {
    if (onScoreChange) {
      onScoreChange(score, highScore);
    }
  }, [score, highScore, onScoreChange]);

  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto">
      {/* Game Screen Container */}
      <div
        id="arcade-cabinet-screen"
        className="relative w-full aspect-[16/10] max-h-[560px] bg-black rounded-lg border-4 border-amber-800 shadow-[0_0_35px_rgba(234,88,12,0.35)] overflow-hidden cursor-crosshair"
        onClick={() => retroAudio.activate()}
      >
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          className="w-full h-full block image-pixelated object-contain"
        />

        {/* CRT Scanline Filter */}
        <CRTOverlay enabled={crtEnabled} />

        {/* Floating Quick Action Overlay when Game Over or Victory */}
        {(gameState === 'GAME_OVER' || gameState === 'VICTORY_ALL') && (
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-8 pointer-events-auto">
            <button
              id="btn-restart-game"
              type="button"
              onClick={restartGame}
              className="px-6 py-2.5 bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-black text-sm rounded-full shadow-lg border border-amber-300 transform transition active:scale-95"
            >
              再戰江湖 (Restart)
            </button>
          </div>
        )}
      </div>

      {/* Virtual Touch Gamepad */}
      {showGamepad && (
        <VirtualGamepad
          onKeyChange={handleKeyChange}
          activeKeys={activeKeys}
        />
      )}
    </div>
  );
};
