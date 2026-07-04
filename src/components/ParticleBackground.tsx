import { useEffect, useRef } from "react";

type ParticleBackgroundProps = {
  density?: number;
  constellation?: boolean;
  className?: string;
};

type Particle = {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  color: string;
  alpha: number;
};

const colors = ["#8052ff", "#ffb829", "#15846e", "#c05cff", "#3f8cff", "#ffffff"];

function normalish() {
  return (Math.random() + Math.random() + Math.random()) / 3;
}

function createParticles(width: number, height: number, density: number, constellation: boolean): Particle[] {
  const count = Math.max(24, Math.floor(density));
  return Array.from({ length: count }, (_, i) => {
    const clustered = constellation && i < count * 0.72;
    let x = Math.random() * width;
    let y = Math.random() * height;

    if (clustered) {
      const lobe = Math.random() > 0.48 ? 1 : -1;
      const centerX = width * (lobe > 0 ? 0.58 : 0.42);
      const centerY = height * (0.47 + (Math.random() - 0.5) * 0.08);
      x = centerX + (normalish() - 0.5) * width * 0.42;
      y = centerY + (normalish() - 0.5) * height * 0.52;
    }

    return {
      x,
      y,
      baseX: x,
      baseY: y,
      vx: (Math.random() - 0.5) * 0.08,
      vy: (Math.random() - 0.5) * 0.08,
      size: Math.random() * 3 + 2,
      rotation: Math.random() * Math.PI,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: clustered ? Math.random() * 0.5 + 0.32 : Math.random() * 0.25 + 0.1,
    };
  });
}

function drawTriangle(ctx: CanvasRenderingContext2D, p: Particle) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  ctx.beginPath();
  ctx.moveTo(0, -p.size);
  ctx.lineTo(p.size * 0.88, p.size * 0.7);
  ctx.lineTo(-p.size * 0.88, p.size * 0.7);
  ctx.closePath();
  ctx.strokeStyle = p.color;
  ctx.globalAlpha = p.alpha;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
}

export function ParticleBackground({ density = 90, constellation = false, className = "" }: ParticleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let animationId = 0;
    let particles: Particle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(rect.width, rect.height, density, constellation);
    };

    const render = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        if (!reduceMotion) {
          particle.x += particle.vx + Math.sin((frame + index) * 0.008) * 0.018;
          particle.y += particle.vy + Math.cos((frame + index) * 0.007) * 0.018;
          particle.rotation += 0.0015;

          const leash = constellation ? 0.003 : 0.0014;
          particle.x += (particle.baseX - particle.x) * leash;
          particle.y += (particle.baseY - particle.y) * leash;
        }
        drawTriangle(ctx, particle);
      });

      if (constellation) {
        ctx.save();
        ctx.globalAlpha = 0.14;
        ctx.strokeStyle = "#8052ff";
        ctx.lineWidth = 0.6;
        for (let i = 0; i < particles.length; i += 7) {
          const a = particles[i];
          const b = particles[(i + 13) % particles.length];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          if (Math.hypot(dx, dy) < 92) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      frame += 1;
      if (!reduceMotion) animationId = requestAnimationFrame(render);
    };

    resize();
    render();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, [density, constellation]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
