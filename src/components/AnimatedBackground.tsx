import { useEffect, useRef } from 'react';

interface RGB {
  r: number;
  g: number;
  b: number;
}

interface Particle {
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  size: number;
  parallax: number;
  baseOpacity: number;
  phase: number;
  twinkleSpeed: number;
  colorIndex: number;
}

// Curated gradient stops blending Fernwood's warm gold/sunlight & teal/indigo tones
const GRADIENT_STOPS: RGB[] = [
  { r: 249, g: 228, b: 152 }, // Light Gold (#F9E498)
  { r: 212, g: 175, b: 55 },  // Rich Gold (#D4AF37)
  { r: 45, g: 212, b: 191 },  // Luminous Teal (#2DD4BF)
  { r: 96, g: 165, b: 250 },  // Soft Sky Blue (#60A5FA)
  { r: 167, g: 139, b: 250 }, // Subtle Violet (#A78BFA)
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function sampleGradient(t: number): RGB {
  const wrapped = ((t % 1) + 1) % 1;
  const scaled = wrapped * GRADIENT_STOPS.length;
  const idxA = Math.floor(scaled) % GRADIENT_STOPS.length;
  const idxB = (idxA + 1) % GRADIENT_STOPS.length;
  const localT = scaled - Math.floor(scaled);
  const a = GRADIENT_STOPS[idxA];
  const b = GRADIENT_STOPS[idxB];

  return {
    r: Math.round(lerp(a.r, b.r, localT)),
    g: Math.round(lerp(a.g, b.g, localT)),
    b: Math.round(lerp(a.b, b.b, localT)),
  };
}

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const outerGlowRef = useRef<HTMLDivElement | null>(null);
  const innerGlowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const PARTICLE_COUNT = 46;
    const CONNECTION_DISTANCE = 150;
    const PARALLAX_RANGE = 420;

    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      baseX: Math.random() * width,
      baseY: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      size: 0.75 + Math.random() * 1.9,
      parallax: 0.02 + Math.random() * 0.05, // 0.02 - 0.07 parallax factor
      baseOpacity: 0.45 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.0008 + Math.random() * 0.0012,
      colorIndex: i / PARTICLE_COUNT,
    }));

    let targetMouseX = width * 0.5;
    let targetMouseY = height * 0.45;
    let mouseX = targetMouseX;
    let mouseY = targetMouseY;
    let innerMouseX = targetMouseX;
    let innerMouseY = targetMouseY;
    let hasPointerMoved = false;

    const handlePointerMove = (e: PointerEvent) => {
      hasPointerMoved = true;
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', resize);

    let rafId = 0;

    const render = (time: number) => {
      // Gentle idle drift before user moves pointer
      if (!hasPointerMoved && !prefersReducedMotion) {
        targetMouseX = width * 0.5 + Math.cos(time * 0.00035) * (width * 0.16);
        targetMouseY = height * 0.48 + Math.sin(time * 0.00045) * (height * 0.14);
      }

      // Smooth 0.05 easing for outer cursor glow & parallax, 0.085 for inner core
      mouseX = lerp(mouseX, targetMouseX, 0.05);
      mouseY = lerp(mouseY, targetMouseY, 0.05);
      innerMouseX = lerp(innerMouseX, targetMouseX, 0.085);
      innerMouseY = lerp(innerMouseY, targetMouseY, 0.085);

      if (outerGlowRef.current) {
        outerGlowRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (innerGlowRef.current) {
        innerGlowRef.current.style.transform = `translate3d(${innerMouseX}px, ${innerMouseY}px, 0) translate(-50%, -50%)`;
      }

      ctx.clearRect(0, 0, width, height);

      const normOffsetX = (mouseX / Math.max(width, 1) - 0.5) * PARALLAX_RANGE;
      const normOffsetY = (mouseY / Math.max(height, 1) - 0.5) * PARALLAX_RANGE;
      const gradientTimeShift = time * 0.000035;

      const screenPositions: Array<{ x: number; y: number; color: RGB; alpha: number }> = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.baseX += p.vx;
          p.baseY += p.vy;

          // Wrap cleanly when moving off-screen
          if (p.baseX < -40) p.baseX = width + 40;
          if (p.baseX > width + 40) p.baseX = -40;
          if (p.baseY < -40) p.baseY = height + 40;
          if (p.baseY > height + 40) p.baseY = -40;
        }

        // Apply depth parallax based on smoothed cursor
        let x = p.baseX - normOffsetX * p.parallax;
        let y = p.baseY - normOffsetY * p.parallax;

        // Subtle cursor proximity glow & gentle push
        const dxCursor = x - mouseX;
        const dyCursor = y - mouseY;
        const distCursor = Math.hypot(dxCursor, dyCursor);
        const cursorInfluence = Math.max(0, 1 - distCursor / 220);

        if (distCursor > 0.01 && cursorInfluence > 0) {
          const push = cursorInfluence * 8;
          x += (dxCursor / distCursor) * push;
          y += (dyCursor / distCursor) * push;
        }

        const twinkle =
          0.75 + 0.25 * Math.sin(time * p.twinkleSpeed + p.phase);
        const alpha = Math.min(1, p.baseOpacity * twinkle + cursorInfluence * 0.28);

        // Smooth spatial + temporal gradient color per particle
        const spatialT = p.colorIndex + (x / Math.max(width, 1)) * 0.25 + gradientTimeShift;
        const color = sampleGradient(spatialT);

        screenPositions.push({ x, y, color, alpha });
      }

      // Draw gradient connection lines between nearby particles (< 150px)
      ctx.lineWidth = 1;
      for (let i = 0; i < screenPositions.length; i++) {
        const a = screenPositions[i];
        for (let j = i + 1; j < screenPositions.length; j++) {
          const b = screenPositions[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < CONNECTION_DISTANCE) {
            const proximity = 1 - dist / CONNECTION_DISTANCE;
            const midX = (a.x + b.x) * 0.5;
            const midY = (a.y + b.y) * 0.5;
            const cursorBoost = Math.max(
              0,
              1 - Math.hypot(midX - mouseX, midY - mouseY) / 260
            );
            const lineAlpha = proximity * (0.065 + cursorBoost * 0.14);

            const lineGrad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
            lineGrad.addColorStop(
              0,
              `rgba(${a.color.r}, ${a.color.g}, ${a.color.b}, ${lineAlpha})`
            );
            lineGrad.addColorStop(
              1,
              `rgba(${b.color.r}, ${b.color.g}, ${b.color.b}, ${lineAlpha})`
            );

            ctx.strokeStyle = lineGrad;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw particles with soft gradient halo
      for (let i = 0; i < screenPositions.length; i++) {
        const p = particles[i];
        const pos = screenPositions[i];
        const distCursor = Math.hypot(pos.x - mouseX, pos.y - mouseY);
        const cursorBoost = Math.max(0, 1 - distCursor / 200);
        const radius = p.size + cursorBoost * 0.9;

        if (radius > 1.4 || cursorBoost > 0.1) {
          const glowRadius = radius * 4.5;
          const halo = ctx.createRadialGradient(
            pos.x,
            pos.y,
            0,
            pos.x,
            pos.y,
            glowRadius
          );
          halo.addColorStop(
            0,
            `rgba(${pos.color.r}, ${pos.color.g}, ${pos.color.b}, ${pos.alpha * 0.35})`
          );
          halo.addColorStop(1, `rgba(${pos.color.r}, ${pos.color.g}, ${pos.color.b}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, glowRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${pos.color.r}, ${pos.color.g}, ${pos.color.b}, ${pos.alpha})`;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050505]"
    >
      {/* Subtle ambient gradient mesh for continuous depth */}
      <div
        className="absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full blur-[140px] opacity-25 animate-aurora-slow"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.45) 0%, rgba(45,212,191,0.22) 50%, transparent 72%)',
        }}
      />
      <div
        className="absolute -bottom-44 -right-32 h-[560px] w-[560px] rounded-full blur-[150px] opacity-25 animate-aurora-reverse"
        style={{
          background:
            'radial-gradient(circle, rgba(45,212,191,0.4) 0%, rgba(99,102,241,0.28) 48%, transparent 72%)',
        }}
      />

      {/* Cursor-tracking multi-stop gradient aura (600px outer + inner core) */}
      <div
        ref={outerGlowRef}
        className="fixed top-0 left-0 h-[620px] w-[620px] rounded-full blur-[120px] opacity-30 will-change-transform"
        style={{
          background:
            'radial-gradient(circle at 38% 38%, rgba(249,228,152,0.55) 0%, rgba(212,175,55,0.38) 28%, rgba(45,212,191,0.32) 56%, rgba(99,102,241,0.18) 78%, transparent 100%)',
        }}
      />
      <div
        ref={innerGlowRef}
        className="fixed top-0 left-0 h-[340px] w-[340px] rounded-full blur-[85px] opacity-25 will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(249,228,152,0.5) 0%, rgba(45,212,191,0.35) 52%, transparent 78%)',
        }}
      />

      {/* Interactive gradient particle & connection canvas */}
      <canvas ref={canvasRef} className="fixed inset-0 h-full w-full" />
    </div>
  );
}
