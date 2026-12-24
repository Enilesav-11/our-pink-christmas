import { useEffect, useRef } from 'react';

interface AmbientSnowPetalsProps {
  enabled: boolean;
  burstTrigger: number;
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
  kind: 'snow' | 'petal' | 'sparkle';
  swayPhase: number;
  swaySpeed: number;
  color: string;
}

const PETAL_COLORS = ['#F6B8D0', '#EDA0BE', '#FAD2E1', '#E580A8', '#F9C6D9'];

export function AmbientSnowPetals({ enabled, burstTrigger }: AmbientSnowPetalsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    if (burstTrigger === 0) return;
    const width = window.innerWidth;
    for (let i = 0; i < 36; i++) {
      particlesRef.current.push({
        x: Math.random() * width,
        y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 1.4,
        vy: 1.4 + Math.random() * 1.8,
        size: 6 + Math.random() * 8,
        alpha: 0.72 + Math.random() * 0.25,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.04,
        kind: i % 4 === 0 ? 'sparkle' : 'petal',
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.02 + Math.random() * 0.02,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      });
    }
  }, [burstTrigger]);

  useEffect(() => {
    if (!enabled) return;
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
      const kind: Particle['kind'] = r < 0.58 ? 'snow' : r < 0.88 ? 'petal' : 'sparkle';
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -20,
        vx: (Math.random() - 0.5) * 0.35,
        vy: kind === 'snow' ? 0.35 + Math.random() * 0.65 : 0.45 + Math.random() * 0.75,
        size: kind === 'snow' ? 1.8 + Math.random() * 2.8 : kind === 'petal' ? 4.5 + Math.random() * 5.5 : 2 + Math.random() * 2.2,
        alpha: kind === 'snow' ? 0.35 + Math.random() * 0.45 : 0.4 + Math.random() * 0.38,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.018,
        kind,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.008 + Math.random() * 0.014,
        color:
          kind === 'snow'
            ? '#FFFFFF'
            : kind === 'sparkle'
              ? '#D9AB62'
              : PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      };
    };

    const count = Math.min(54, Math.max(26, Math.floor(width / 28)));
    particlesRef.current = Array.from({ length: count }, () => makeBaseParticle(true));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const list = particlesRef.current;

      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.swayPhase += p.swaySpeed;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.45;
        p.y += p.vy;
        p.rotation += p.vRot;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.alpha;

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
          ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.6, p.size * 0.85, p.size * 0.65, 0, p.size);
          ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.65, -p.size * 0.9, -p.size * 0.6, 0, -p.size);
          ctx.fill();
        } else {
          ctx.fillStyle = p.color;
          const s = p.size * 1.4;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.quadraticCurveTo(0, 0, s, 0);
          ctx.quadraticCurveTo(0, 0, 0, s);
          ctx.quadraticCurveTo(0, 0, -s, 0);
          ctx.quadraticCurveTo(0, 0, 0, -s);
          ctx.fill();
        }
        ctx.restore();

        if (p.y > height + 30) {
          if (list.length > count) {
            list.splice(i, 1);
          } else {
            list[i] = makeBaseParticle(false);
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}
