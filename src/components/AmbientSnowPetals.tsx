import { useEffect, useRef } from 'react';

export interface PetalBurstEvent {
  id: number;
  x?: number;
  y?: number;
  direction?: -1 | 0 | 1;
  count?: number;
}

interface AmbientSnowPetalsProps {
  enabled: boolean;
  burstEvent: PetalBurstEvent | null;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  rotation: number;
  vRot: number;
  kind: 'snow' | 'petal' | 'sparkle' | 'heart-petal';
  swayPhase: number;
  swaySpeed: number;
  color: string;
  ephemeral?: boolean;
  life?: number;
  maxLife?: number;
}

const PETAL_COLORS = [
  '#F6B8D0',
  '#EDA0BE',
  '#FAD2E1',
  '#E580A8',
  '#F9C6D9',
  '#DF6996',
  '#F4A7C5',
];

const MAX_EPHEMERAL = 140;

export function AmbientSnowPetals({ enabled, burstEvent }: AmbientSnowPetalsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;

  // Respond to explicit celebration or swipe petal bursts
  useEffect(() => {
    if (!burstEvent || burstEvent.id === 0) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const count = burstEvent.count ?? 32;
    const hasOrigin = typeof burstEvent.x === 'number' && typeof burstEvent.y === 'number';
    const dir = burstEvent.direction ?? 0;

    for (let i = 0; i < count; i++) {
      const spreadAngle = hasOrigin
        ? Math.random() * Math.PI * 2
        : 0;
      const speed = hasOrigin ? 1.5 + Math.random() * 4.2 : 0;

      particlesRef.current.push({
        x: hasOrigin ? burstEvent.x! + (Math.random() - 0.5) * 44 : Math.random() * width,
        y: hasOrigin ? burstEvent.y! + (Math.random() - 0.5) * 44 : -20 - Math.random() * 140,
        vx: hasOrigin
          ? Math.cos(spreadAngle) * speed + dir * (2.2 + Math.random() * 2.5)
          : (Math.random() - 0.5) * 1.6 + dir * 1.4,
        vy: hasOrigin
          ? Math.sin(spreadAngle) * speed - 1.2
          : 1.4 + Math.random() * 1.9,
        size: 5.5 + Math.random() * 7.5,
        alpha: 0.78 + Math.random() * 0.22,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.08,
        kind: i % 5 === 0 ? 'sparkle' : i % 7 === 0 ? 'heart-petal' : 'petal',
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.025 + Math.random() * 0.03,
        color:
          i % 5 === 0
            ? '#D9AB62'
            : PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        ephemeral: true,
        life: 0,
        maxLife: 110 + Math.random() * 75,
      });
    }

    // Trim oldest ephemeral particles if burst pushed over budget
    const list = particlesRef.current;
    let ephemeralCount = list.filter((p) => p.ephemeral).length;
    if (ephemeralCount > MAX_EPHEMERAL) {
      for (let i = 0; i < list.length && ephemeralCount > MAX_EPHEMERAL; i++) {
        if (list[i].ephemeral) {
          list.splice(i, 1);
          i--;
          ephemeralCount--;
        }
      }
    }
    void height;
  }, [burstEvent]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const makeBaseParticle = (randomY: boolean): Particle => {
      const r = Math.random();
      const kind: Particle['kind'] = r < 0.55 ? 'snow' : r < 0.88 ? 'petal' : 'sparkle';
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -20,
        vx: (Math.random() - 0.5) * 0.35,
        vy: kind === 'snow' ? 0.35 + Math.random() * 0.65 : 0.45 + Math.random() * 0.75,
        size:
          kind === 'snow'
            ? 1.8 + Math.random() * 2.8
            : kind === 'petal'
              ? 4.8 + Math.random() * 5.6
              : 2 + Math.random() * 2.4,
        alpha: kind === 'snow' ? 0.35 + Math.random() * 0.45 : 0.42 + Math.random() * 0.38,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.02,
        kind,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.008 + Math.random() * 0.015,
        color:
          kind === 'snow'
            ? '#FFFFFF'
            : kind === 'sparkle'
              ? '#D9AB62'
              : PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        ephemeral: false,
      };
    };

    const baseCount = Math.min(54, Math.max(26, Math.floor(width / 28)));
    particlesRef.current = Array.from({ length: baseCount }, () => makeBaseParticle(true));

    // Interactive drag / touch petal trail & wind-swirl state
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let lastSpawnTime = 0;

    const spawnDragPetals = (x: number, y: number, dx: number, dy: number, intensity: number) => {
      const list = particlesRef.current;
      const now = performance.now();
      const minInterval = intensity > 1 ? 18 : 34;
      if (now - lastSpawnTime < minInterval) return;
      lastSpawnTime = now;

      const speed = Math.hypot(dx, dy);
      const count = Math.min(4, Math.max(1, Math.round((speed / 12) * intensity)));

      for (let i = 0; i < count; i++) {
        const isSparkle = Math.random() < 0.24;
        const isHeart = !isSparkle && Math.random() < 0.14;
        const jitterX = (Math.random() - 0.5) * 18;
        const jitterY = (Math.random() - 0.5) * 18;
        list.push({
          x: x + jitterX,
          y: y + jitterY,
          vx: dx * 0.14 + (Math.random() - 0.5) * 2.2,
          vy: dy * 0.1 + (Math.random() - 0.65) * 1.8,
          size: isSparkle ? 2.4 + Math.random() * 2.8 : 5 + Math.random() * 6.5,
          alpha: 0.85 + Math.random() * 0.15,
          rotation: Math.atan2(dy, dx) + (Math.random() - 0.5) * 1.4,
          vRot: (Math.random() - 0.5) * 0.11 + (dx > 0 ? 0.03 : -0.03),
          kind: isSparkle ? 'sparkle' : isHeart ? 'heart-petal' : 'petal',
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.035 + Math.random() * 0.035,
          color: isSparkle
            ? '#D9AB62'
            : PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
          ephemeral: true,
          life: 0,
          maxLife: 75 + Math.random() * 65,
        });
      }

      // Swirl existing nearby petals & snow along the drag wake!
      const swirlRadius = intensity > 1 ? 145 : 95;
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        const rx = p.x - x;
        const ry = p.y - y;
        const distSq = rx * rx + ry * ry;
        if (distSq < swirlRadius * swirlRadius && distSq > 4) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / swirlRadius) * (intensity > 1 ? 0.22 : 0.09);
          // Blend tangential breeze + gentle outward flutter
          p.vx += dx * force * 0.32 + (rx / dist) * force * 2.1;
          p.vy += dy * force * 0.24 + (ry / dist) * force * 1.5 - force * 0.6;
          p.vRot += (dx >= 0 ? 1 : -1) * force * 0.12;
        }
      }

      // Cap dynamic particles cleanly
      let ephemeralCount = list.filter((p) => p.ephemeral).length;
      if (ephemeralCount > MAX_EPHEMERAL) {
        for (let i = 0; i < list.length && ephemeralCount > MAX_EPHEMERAL; i++) {
          if (list[i].ephemeral) {
            list.splice(i, 1);
            i--;
            ephemeralCount--;
          }
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      // Soft blossom puff where she touches/presses
      spawnDragPetals(e.clientX, e.clientY, (Math.random() - 0.5) * 8, -8, 1.4);
    };

    const onPointerMove = (e: PointerEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      const dx = x - lastX;
      const dy = y - lastY;
      lastX = x;
      lastY = y;

      const moved = Math.hypot(dx, dy);
      if (moved < 2) return;

      // Full lush petal ribbon when dragging (mouse button held OR touch swipe)
      if (isDragging || e.buttons > 0 || e.pointerType === 'touch') {
        spawnDragPetals(x, y, dx, dy, 1.8);
      } else if (moved > 8 && enabledRef.current) {
        // Subtle delicate whisper of petals when sweeping cursor across desktop
        spawnDragPetals(x, y, dx, dy, 0.55);
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    // Dedicated touchmove listener so mobile finger drags while scrolling/swiping always bloom petals
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const t = e.touches[0];
      isDragging = true;
      lastX = t.clientX;
      lastY = t.clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const t = e.touches[0];
      const dx = t.clientX - lastX;
      const dy = t.clientY - lastY;
      lastX = t.clientX;
      lastY = t.clientY;
      if (Math.hypot(dx, dy) > 2) {
        spawnDragPetals(t.clientX, t.clientY, dx, dy, 1.85);
      }
    };

    const onTouchEnd = () => {
      isDragging = false;
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const list = particlesRef.current;

      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];

        // If ambient snowfall is paused, still render interactive ephemeral drag petals!
        if (!p.ephemeral && !enabledRef.current) {
          continue;
        }

        p.swayPhase += p.swaySpeed;

        if (p.ephemeral) {
          p.life = (p.life ?? 0) + 1;
          // Air resistance + gentle floating gravity so dragged petals curve gracefully downward
          p.vx *= 0.965;
          p.vy = p.vy * 0.96 + 0.045;
          p.vRot *= 0.985;
          p.x += p.vx + Math.sin(p.swayPhase) * 0.7;
          p.y += p.vy;
          p.rotation += p.vRot;
        } else {
          // Ambient particles smoothly relax back to gentle drift after being swirled
          p.vx *= 0.96;
          const targetVy = p.kind === 'snow' ? 0.55 : 0.75;
          p.vy += (targetVy - p.vy) * 0.03;
          p.vRot *= 0.97;
          p.x += p.vx + Math.sin(p.swayPhase) * 0.45;
          p.y += p.vy;
          p.rotation += p.vRot + (p.kind === 'petal' ? 0.01 : 0);
        }

        let currentAlpha = p.alpha;
        if (p.ephemeral && p.maxLife) {
          const progress = (p.life ?? 0) / p.maxLife;
          if (progress >= 1) {
            list.splice(i, 1);
            continue;
          }
          // Smooth fade-in and graceful fade-out
          const fadeIn = Math.min(1, progress * 7);
          const fadeOut = progress > 0.62 ? 1 - (progress - 0.62) / 0.38 : 1;
          currentAlpha = p.alpha * fadeIn * fadeOut;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, Math.min(1, currentAlpha));

        if (p.kind === 'snow') {
          ctx.fillStyle = '#FFFFFF';
          ctx.shadowColor = 'rgba(236, 146, 181, 0.45)';
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'petal') {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(
            p.size * 0.95,
            -p.size * 0.55,
            p.size * 0.85,
            p.size * 0.68,
            0,
            p.size,
          );
          ctx.bezierCurveTo(
            -p.size * 0.85,
            p.size * 0.68,
            -p.size * 0.95,
            -p.size * 0.55,
            0,
            -p.size,
          );
          ctx.fill();
          // Subtle inner rose vein highlight
          ctx.fillStyle = 'rgba(255, 245, 249, 0.35)';
          ctx.beginPath();
          ctx.ellipse(0, -p.size * 0.1, p.size * 0.22, p.size * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'heart-petal') {
          const s = p.size * 0.72;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.moveTo(0, s * 0.85);
          ctx.bezierCurveTo(s * 1.4, -s * 0.1, s * 0.9, -s * 1.25, 0, -s * 0.4);
          ctx.bezierCurveTo(-s * 0.9, -s * 1.25, -s * 1.4, -s * 0.1, 0, s * 0.85);
          ctx.fill();
        } else {
          ctx.fillStyle = p.color;
          const s = p.size * 1.45;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.quadraticCurveTo(0, 0, s, 0);
          ctx.quadraticCurveTo(0, 0, 0, s);
          ctx.quadraticCurveTo(0, 0, -s, 0);
          ctx.quadraticCurveTo(0, 0, 0, -s);
          ctx.fill();
        }
        ctx.restore();

        if (!p.ephemeral && (p.y > height + 30 || p.x < -60 || p.x > width + 60)) {
          list[i] = makeBaseParticle(false);
        }
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  );
}
