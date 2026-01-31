import React, { useRef, useEffect, useCallback } from 'react';
import { 
  CANVAS_WIDTH, CANVAS_HEIGHT, CAR_WIDTH, CAR_HEIGHT, 
  INITIAL_SPEED, SPEED_INCREMENT, MAX_SPEED, 
  OBSTACLE_SPAWN_RATE, COLLECTIBLE_SPAWN_RATE,
  OBSTACLE_VARIATIONS, COLLECTIBLE_VARIATIONS, THEME 
} from '../constants';
import { GameStatus, Obstacle, Collectible, PowerUpTimers, Accessory } from '../types';

// 1. UPDATE INTERFACE to accept the new Shop items from App.tsx
interface GameCanvasProps {
  status: GameStatus;
  onGameOver: (score: number) => void;
  onScoreUpdate: (score: number) => void;
  onPowerUpUpdate?: (timers: PowerUpTimers) => void;
  isInvincible: boolean;      // <--- New
  equippedHat: Accessory;     // <--- New
  equippedClothes: Accessory; // <--- New
}

const GameCanvas: React.FC<GameCanvasProps> = ({ 
  status, 
  onGameOver, 
  onScoreUpdate, 
  onPowerUpUpdate, 
  isInvincible,     // Destructure these
  equippedHat, 
  equippedClothes 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>();
  
  const stateRef = useRef({
    carX: CANVAS_WIDTH / 2 - CAR_WIDTH / 2,
    obstacles: [] as Obstacle[],
    collectibles: [] as Collectible[],
    speed: INITIAL_SPEED,
    score: 0,
    distance: 0,
    level: 1,
    keys: { Left: false, Right: false },
    powerUps: { boost: 0, magnet: 0, shield: false } as PowerUpTimers,
    frameCount: 0
  });

  const resetGameState = useCallback(() => {
    stateRef.current = {
      carX: CANVAS_WIDTH / 2 - CAR_WIDTH / 2,
      obstacles: [],
      collectibles: [],
      speed: INITIAL_SPEED,
      score: 0,
      distance: 0,
      level: 1,
      keys: { Left: false, Right: false },
      powerUps: { boost: 0, magnet: 0, shield: false },
      frameCount: 0
    };
  }, []);

  // ... (Keep existing useEffect for KeyDown/KeyUp exactly as is) ...
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') stateRef.current.keys.Left = true;
      if (e.key === 'ArrowRight' || e.key === 'd') stateRef.current.keys.Right = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') stateRef.current.keys.Left = false;
      if (e.key === 'ArrowRight' || e.key === 'd') stateRef.current.keys.Right = false;
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // ... (Keep existing Update logic exactly as is) ...
  const update = useCallback(() => {
    if (status !== GameStatus.PLAYING) return;
    const s = stateRef.current;
    s.frameCount++;
    
    // Powerups handling
    if (s.powerUps.boost > 0) s.powerUps.boost--;
    if (s.powerUps.magnet > 0) s.powerUps.magnet--;
    if (onPowerUpUpdate) onPowerUpUpdate({ ...s.powerUps });

    // Movement
    const moveSpeed = s.powerUps.boost > 0 ? 10 : 7;
    if (s.keys.Left) s.carX -= moveSpeed;
    if (s.keys.Right) s.carX += moveSpeed;
    s.carX = Math.max(20, Math.min(CANVAS_WIDTH - CAR_WIDTH - 20, s.carX));

    // Speed & Spawning
    const effectiveSpeed = s.speed * (s.powerUps.boost > 0 ? 1.5 : 1);
    s.speed = Math.min(MAX_SPEED, s.speed + SPEED_INCREMENT);
    const spawnModifier = 1 + (s.level - 1) * 0.1;

    // Spawn Obstacles
    if (Math.random() < OBSTACLE_SPAWN_RATE * spawnModifier) {
      const v = OBSTACLE_VARIATIONS[Math.floor(Math.random() * OBSTACLE_VARIATIONS.length)];
      s.obstacles.push({
        id: Date.now() + Math.random(),
        x: 30 + Math.random() * (CANVAS_WIDTH - 100),
        y: -100,
        ...v,
        phase: Math.random() * Math.PI * 2
      });
    }

    // Spawn Collectibles
    if (Math.random() < COLLECTIBLE_SPAWN_RATE) {
      const v = COLLECTIBLE_VARIATIONS[Math.floor(Math.random() * COLLECTIBLE_VARIATIONS.length)];
      s.collectibles.push({
        id: Date.now() + Math.random(),
        x: 30 + Math.random() * (CANVAS_WIDTH - 60),
        y: -50,
        ...v
      });
    }

    // Collision Logic: Obstacles
    s.obstacles = s.obstacles.filter(obs => {
      obs.y += effectiveSpeed;
      if (obs.pattern === 'horizontal') obs.x += Math.sin(s.frameCount * 0.05 + (obs.phase || 0)) * 3;
      else if (obs.pattern === 'vertical') obs.y += Math.sin(s.frameCount * 0.1) * 2;

      // Collision Box
      const pad = 12;
      const carY = CANVAS_HEIGHT - 120;
      if (
        s.carX + pad < obs.x + obs.width - pad &&
        s.carX + CAR_WIDTH - pad > obs.x + pad &&
        carY + pad < obs.y + obs.height - pad &&
        carY + CAR_HEIGHT - pad > obs.y + pad
      ) {
        // CHECK INVINCIBILITY HERE (From Prop)
        if (isInvincible) return true; // Pass through ghosts
        if (s.powerUps.shield) {
          s.powerUps.shield = false;
          return false;
        }
        onGameOver(s.score);
        return false;
      }
      return obs.y < CANVAS_HEIGHT + 100;
    });

    // Collision Logic: Collectibles
    s.collectibles = s.collectibles.filter(col => {
      // Magnet Logic
      if (s.powerUps.magnet > 0) {
        const dx = (s.carX + CAR_WIDTH / 2) - (col.x + col.width / 2);
        const dy = (CANVAS_HEIGHT - 120 + CAR_HEIGHT / 2) - (col.y + col.height / 2);
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          col.x += (dx / dist) * 8;
          col.y += (dy / dist) * 8;
        }
      }
      col.y += effectiveSpeed;
      
      const carY = CANVAS_HEIGHT - 120;
      if (
        s.carX < col.x + col.width &&
        s.carX + CAR_WIDTH > col.x &&
        carY < col.y + col.height &&
        carY + CAR_HEIGHT > col.y
      ) {
        if (col.type === 'coin') s.score += 50;
        else if (col.type === 'shield') s.powerUps.shield = true;
        else if (col.type === 'boost') s.powerUps.boost = 300;
        else if (col.type === 'magnet') s.powerUps.magnet = 600;
        return false;
      }
      return col.y < CANVAS_HEIGHT;
    });

    s.distance += effectiveSpeed;
    s.score = Math.floor(s.distance / 10) + Math.floor(s.speed * 2);
    s.level = Math.floor(s.score / 1000) + 1;
    // Calculate estimated coins (road coins)
    const roadCoins = s.collectibles.filter(c => c.type === 'coin').length; 
    // Just pass score for now, coin logic is handled by specific pickups
    onScoreUpdate(s.score);

  }, [status, onGameOver, onScoreUpdate, onPowerUpUpdate, isInvincible]); // Add isInvincible dependency

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const s = stateRef.current;

    // Clear
    ctx.fillStyle = THEME.background;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    // Road
    ctx.fillStyle = THEME.road;
    ctx.fillRect(20, 0, CANVAS_WIDTH - 40, CANVAS_HEIGHT);
    
    // Lines
    ctx.strokeStyle = '#E0E0E0';
    ctx.setLineDash([30, 30]);
    ctx.lineDashOffset = -s.distance % 60;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(CANVAS_WIDTH / 2, 0);
    ctx.lineTo(CANVAS_WIDTH / 2, CANVAS_HEIGHT);
    ctx.stroke();

    // Draw Items
    ctx.font = '24px serif';
    ctx.textAlign = 'center';
    s.collectibles.forEach(col => {
      ctx.fillText(col.emoji, col.x + col.width / 2, col.y + col.height / 2);
    });
    s.obstacles.forEach(obs => {
      ctx.globalAlpha = obs.pattern === 'pulse' ? 0.3 + Math.abs(Math.sin(s.frameCount * 0.1)) * 0.7 : 1.0;
      ctx.font = obs.pattern === 'heavy' ? '60px serif' : '40px serif';
      ctx.fillText(obs.emoji, obs.x + obs.width / 2, obs.y + obs.height / 2);
    });
    ctx.globalAlpha = 1.0;

    // --- DRAW PUFF (THE CAR) ---
    const carY = CANVAS_HEIGHT - 120;
    const cx = s.carX + CAR_WIDTH / 2;
    const squish = Math.sin(s.frameCount * 0.15) * 2;

    // 2. APPLY INVINCIBILITY (Flash Effect)
    if (isInvincible) {
       ctx.globalAlpha = Math.floor(Date.now() / 100) % 2 === 0 ? 0.4 : 1.0;
    }

    // Shield Visual
    if (s.powerUps.shield) {
      ctx.strokeStyle = 'rgba(129, 212, 250, 0.8)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx, carY + 45, 62, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Ears
    ctx.fillStyle = '#FFC1E3'; 
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx - 22, carY + 25 + squish, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 22, carY + 25 + squish, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 3. APPLY CLOTHES COLOR (Body)
    // Use the color from the equippedClothes prop
    ctx.fillStyle = equippedClothes.color || '#FFFFFF';
    
    ctx.beginPath();
    ctx.arc(cx, carY + 55, 38 + squish, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#333';
    const blink = Math.sin(s.frameCount * 0.05) > 0.98 ? 0.1 : 1;
    ctx.beginPath();
    ctx.ellipse(cx - 14, carY + 45, 4, 6 * blink, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 14, carY + 45, 4, 6 * blink, 0, 0, Math.PI * 2);
    ctx.fill();

    // Nose
    ctx.fillStyle = '#FF80AB';
    ctx.beginPath();
    ctx.arc(cx, carY + 52, 4, 0, Math.PI * 2);
    ctx.fill();

    // Whiskers
    ctx.strokeStyle = '#CCC';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - 8, carY + 52); ctx.lineTo(cx - 28, carY + 50);
    ctx.moveTo(cx - 8, carY + 55); ctx.lineTo(cx - 28, carY + 58);
    ctx.moveTo(cx + 8, carY + 52); ctx.lineTo(cx + 28, carY + 50);
    ctx.moveTo(cx + 8, carY + 55); ctx.lineTo(cx + 28, carY + 58);
    ctx.stroke();

    // Blush
    ctx.fillStyle = 'rgba(255, 193, 227, 0.4)';
    ctx.beginPath();
    ctx.ellipse(cx - 20, carY + 56, 7, 5, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 20, carY + 56, 7, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // 4. DRAW HAT (Accessory)
    if (equippedHat.id !== 'hat_none') {
       ctx.font = '40px serif';
       // Position hat slightly above center head
       ctx.fillText(equippedHat.emoji, cx, carY + 15 + squish);
    }
    
    // Draw Clothes Pattern (Simple Overlay)
    if (equippedClothes.pattern !== 'none') {
       ctx.font = '20px serif';
       ctx.globalAlpha = 0.3;
       ctx.fillText(equippedClothes.emoji, cx, carY + 70 + squish);
       ctx.globalAlpha = 1.0;
    }

    ctx.globalAlpha = 1.0; // Reset alpha after invincibility/patterns

  }, [equippedHat, equippedClothes, isInvincible]); // Dependencies for draw

  const loop = useCallback(() => {
    update();
    draw();
    requestRef.current = requestAnimationFrame(loop);
  }, [update, draw]);

  useEffect(() => {
    if (status === GameStatus.START || (status === GameStatus.PLAYING && stateRef.current.score === 0)) {
      resetGameState();
    }
    requestRef.current = requestAnimationFrame(loop);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [status, loop, resetGameState]);

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-pink-50">
      <canvas
        ref={canvasRef}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        className={`rounded-3xl shadow-2xl border-[10px] border-white ${status === GameStatus.PLAYING ? 'cursor-none' : 'cursor-default'}`}
      />
    </div>
  );
};

export default GameCanvas;