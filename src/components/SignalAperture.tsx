import { useEffect, useRef } from 'react';
import type { ConnectionState } from '@tensorpass/aiconnect';

interface SignalApertureProps {
  state: ConnectionState;
  variant?: 'hero' | 'stage';
  className?: string;
}

/**
 * Signature Move: Ponte de Sinal (Signal Aperture).
 * Um campo orbital geométrico em canvas 2D que responde simultaneamente a:
 * 1. Progresso real do scroll (scrollY)
 * 2. Posição do ponteiro (desktop com hover fino)
 * 3. Estado real de useAiConnect() (muda ritmo, raio e intensidade do pulso ciano)
 */
export function SignalAperture({ state, variant = 'hero', className }: SignalApertureProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const statusRef = useRef<ConnectionState['status']>(state.status);

  useEffect(() => {
    statusRef.current = state.status;
  }, [state.status]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let raf = 0;
    let width = 0;
    let height = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollProgress = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(reduceMotion ? 0 : time);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!finePointer || reduceMotion) return;
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      targetX = Math.max(-0.5, Math.min(0.5, nx));
      targetY = Math.max(-0.5, Math.min(0.5, ny));
    };

    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollProgress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      if (reduceMotion) draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      const cx = width * (variant === 'hero' ? 0.68 : 0.5) + pointerX * 34;
      const cy = height * (variant === 'hero' ? 0.48 : 0.5) + pointerY * 26;
      const baseRadius = Math.min(width, height) * (variant === 'hero' ? 0.42 : 0.48);

      const status = statusRef.current;
      const isConnected = status === 'connected';
      const isBusy = status === 'checking' || status === 'connecting' || status === 'signingIn';
      const isWarn = status === 'error';

      const rgb = isWarn ? '255, 138, 122' : '10, 185, 247';
      const secondaryRgb = isConnected ? '127, 221, 251' : '244, 242, 239';

      // Fundo radial atmosférico sutil (sem glow neon agressivo)
      const glow = ctx.createRadialGradient(cx, cy, baseRadius * 0.05, cx, cy, baseRadius * 1.35);
      glow.addColorStop(0, `rgba(${rgb}, ${isConnected ? 0.16 : 0.09})`);
      glow.addColorStop(0.45, `rgba(${rgb}, 0.03)`);
      glow.addColorStop(1, 'rgba(7, 9, 13, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Grade de eixos finos que acompanha o scroll
      ctx.save();
      ctx.strokeStyle = 'rgba(244, 242, 239, 0.045)';
      ctx.lineWidth = 1;
      const axisRotation = scrollProgress * 0.5 + pointerX * 0.2;
      ctx.translate(cx, cy);
      ctx.rotate(axisRotation);
      for (let i = -2; i <= 2; i++) {
        const offset = i * (baseRadius * 0.34);
        ctx.beginPath();
        ctx.moveTo(-baseRadius * 1.4, offset);
        ctx.lineTo(baseRadius * 1.4, offset);
        ctx.stroke();
      }
      ctx.restore();

      // Anéis de precisão com aberturas (aperture) guiadas por scroll e estado
      const rings = variant === 'hero' ? 6 : 4;
      for (let i = 0; i < rings; i++) {
        const frac = (i + 1) / rings;
        const radius = baseRadius * (0.28 + frac * 0.86) * (1 + Math.sin(t * 0.7 + i) * (isBusy ? 0.03 : 0.01));
        const tilt = 0.62 + Math.sin(scrollProgress * Math.PI * 1.5 + i * 0.45) * 0.22;
        const speed = (i % 2 === 0 ? 1 : -1) * (isConnected ? 0.26 : isBusy ? 0.45 : 0.11);
        const startAngle = t * speed + scrollProgress * (i % 2 === 0 ? 2.4 : -1.8) + i * 0.9;
        const arcLength = Math.PI * (isConnected ? 1.45 - frac * 0.22 : 1.15 - frac * 0.15);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(i * 0.22 - pointerX * 0.16);
        ctx.scale(1, tilt);
        ctx.beginPath();
        ctx.arc(0, 0, radius, startAngle, startAngle + arcLength);
        ctx.strokeStyle =
          i === 1 || (isConnected && i === 3)
            ? `rgba(${rgb}, ${0.58 - frac * 0.25})`
            : `rgba(${secondaryRgb}, ${0.24 - frac * 0.13})`;
        ctx.lineWidth = i === 1 ? 1.6 : 1;
        ctx.stroke();

        // Nó de sinal trafegando na ponta de cada arco principal
        if (i < 4) {
          const px = Math.cos(startAngle + arcLength) * radius;
          const py = Math.sin(startAngle + arcLength) * radius;
          ctx.beginPath();
          ctx.arc(px, py, i === 1 ? 3.2 : 2, 0, Math.PI * 2);
          ctx.fillStyle = i === 1 || isConnected ? `rgba(${rgb}, 0.95)` : `rgba(244, 242, 239, 0.55)`;
          ctx.fill();
        }
        ctx.restore();
      }

      // Núcleo central (o ponto de encontro entre site e conta do visitante)
      const pulse = 1 + Math.sin(t * (isBusy ? 4 : 1.6)) * 0.12;
      ctx.beginPath();
      ctx.arc(cx, cy, (isConnected ? 7 : 5) * pulse, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${isConnected ? 0.95 : 0.72})`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, 24 * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${rgb}, ${isConnected ? 0.42 : 0.2})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    const tick = () => {
      time += 0.016;
      pointerX += (targetX - pointerX) * 0.06;
      pointerY += (targetY - pointerY) * 0.06;
      draw(time);
      raf = window.requestAnimationFrame(tick);
    };

    resize();
    onScroll();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    if (finePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    if (!reduceMotion) {
      raf = window.requestAnimationFrame(tick);
    }

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      if (finePointer) {
        window.removeEventListener('pointermove', onPointerMove);
      }
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
    />
  );
}
