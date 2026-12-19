import React, { useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";

const PARTICLE_COUNT = 78;

const createSeededRandom = (seed) => {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

const createParticles = (width, height) => {
  const rand = createSeededRandom(20261219);
  const items = [];
  for (let i = 0; i < PARTICLE_COUNT; i += 1) {
    const r = rand();
    const kind = r < 0.70 ? "base" : r < 0.90 ? "amber" : "emerald";
    items.push({
      x: rand() * width,
      y: rand() * height,
      radius: 0.7 + rand() * 1.55,
      vy: -(0.14 + rand() * 0.28),
      vx: (rand() - 0.5) * 0.14,
      swayAmp: 0.12 + rand() * 0.25,
      swayFreq: 0.35 + rand() * 0.55,
      baseAlpha: 0.22 + rand() * 0.52,
      twinkleSpeed: 0.7 + rand() * 1.5,
      phase: rand() * Math.PI * 2,
      kind,
    });
  }
  return items;
};

const buildWavePath = (ctx, width, height, baseY, f1, s1, a1, f2, s2, a2, time) => {
  ctx.beginPath();
  ctx.moveTo(0, height);
  const step = Math.max(16, Math.round(width / 80));
  for (let x = 0; x <= width + step; x += step) {
    const cx = Math.min(x, width);
    const y =
      baseY +
      Math.sin(cx * f1 + time * s1) * a1 +
      Math.cos(cx * f2 - time * s2) * a2;
    ctx.lineTo(cx, y);
  }
  ctx.lineTo(width, height);
  ctx.closePath();
};

const strokeWaveCrest = (ctx, width, baseY, f1, s1, a1, f2, s2, a2, time) => {
  ctx.beginPath();
  const step = Math.max(14, Math.round(width / 96));
  for (let x = 0; x <= width + step; x += step) {
    const cx = Math.min(x, width);
    const y =
      baseY +
      Math.sin(cx * f1 + time * s1) * a1 +
      Math.cos(cx * f2 - time * s2) * a2;
    if (x === 0) ctx.moveTo(cx, y);
    else ctx.lineTo(cx, y);
  }
  ctx.stroke();
};

const AnimatedBackground = () => {
  const { theme } = useTheme();
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles = createParticles(width, height);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    let elapsed = 0;
    let lastTs = performance.now();

    const drawFrame = (dt) => {
      const isLight = themeRef.current === "light";
      elapsed += dt;

      // 1. Base Sky Fill
      ctx.fillStyle = isLight ? "#F8FAFC" : "#090A0F";
      ctx.fillRect(0, 0, width, height);

      // 2. Undulating Flowing Horizon Silk Waves (lower ~42% of viewport)
      const horizonBase1 = height * 0.72;
      const horizonBase2 = height * 0.79;
      const horizonBase3 = height * 0.85;

      // Wave 1: Warm Amber deep atmospheric horizon ribbon
      buildWavePath(
        ctx,
        width,
        height,
        horizonBase1,
        0.0022,
        0.34,
        34,
        0.0046,
        0.22,
        18,
        elapsed
      );
      const grad1 = ctx.createLinearGradient(0, horizonBase1 - 60, 0, height);
      if (isLight) {
        grad1.addColorStop(0, "rgba(245, 158, 11, 0.13)");
        grad1.addColorStop(0.5, "rgba(251, 191, 36, 0.07)");
        grad1.addColorStop(1, "rgba(248, 250, 252, 0.02)");
      } else {
        grad1.addColorStop(0, "rgba(245, 158, 11, 0.16)");
        grad1.addColorStop(0.45, "rgba(180, 83, 9, 0.09)");
        grad1.addColorStop(1, "rgba(9, 10, 15, 0.0)");
      }
      ctx.fillStyle = grad1;
      ctx.fill();

      // Wave 2: Counter-flowing Emerald + Amber harmonic silk wave
      buildWavePath(
        ctx,
        width,
        height,
        horizonBase2,
        0.0028,
        -0.28,
        28,
        0.0054,
        0.31,
        14,
        elapsed + 2.4
      );
      const grad2 = ctx.createLinearGradient(0, horizonBase2 - 48, 0, height);
      if (isLight) {
        grad2.addColorStop(0, "rgba(16, 185, 129, 0.11)");
        grad2.addColorStop(0.55, "rgba(245, 158, 11, 0.05)");
        grad2.addColorStop(1, "rgba(248, 250, 252, 0.0)");
      } else {
        grad2.addColorStop(0, "rgba(16, 185, 129, 0.12)");
        grad2.addColorStop(0.5, "rgba(245, 158, 11, 0.06)");
        grad2.addColorStop(1, "rgba(9, 10, 15, 0.0)");
      }
      ctx.fillStyle = grad2;
      ctx.fill();

      // Wave 3: Foreground depth ribbon
      buildWavePath(
        ctx,
        width,
        height,
        horizonBase3,
        0.0033,
        0.42,
        22,
        0.0061,
        -0.24,
        11,
        elapsed + 5.1
      );
      const grad3 = ctx.createLinearGradient(0, horizonBase3 - 40, 0, height);
      if (isLight) {
        grad3.addColorStop(0, "rgba(217, 119, 6, 0.09)");
        grad3.addColorStop(1, "rgba(248, 250, 252, 0.02)");
      } else {
        grad3.addColorStop(0, "rgba(245, 158, 11, 0.10)");
        grad3.addColorStop(1, "rgba(9, 10, 15, 0.04)");
      }
      ctx.fillStyle = grad3;
      ctx.fill();

      // Crisp luminous crest filaments gliding along wave tops
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = isLight
        ? "rgba(217, 119, 6, 0.25)"
        : "rgba(251, 191, 36, 0.28)";
      strokeWaveCrest(
        ctx,
        width,
        horizonBase1,
        0.0022,
        0.34,
        34,
        0.0046,
        0.22,
        18,
        elapsed
      );

      ctx.lineWidth = 1.25;
      ctx.strokeStyle = isLight
        ? "rgba(5, 150, 105, 0.20)"
        : "rgba(16, 185, 129, 0.22)";
      strokeWaveCrest(
        ctx,
        width,
        horizonBase2,
        0.0028,
        -0.28,
        28,
        0.0054,
        0.31,
        14,
        elapsed + 2.4
      );

      // 3. Continuously drifting multi-depth starfield / light motes
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (dt > 0) {
          p.y += p.vy * (dt * 60);
          p.x += (p.vx + Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp) * (dt * 60);

          if (p.y < -8) {
            p.y = height + 8;
            p.x = (p.x + width * 0.37) % width;
          }
          if (p.x < -8) p.x = width + 8;
          if (p.x > width + 8) p.x = -8;
        }

        const twinkle = 0.55 + 0.45 * Math.sin(elapsed * p.twinkleSpeed + p.phase);
        const alpha = p.baseAlpha * twinkle;

        if (isLight) {
          if (p.kind === "amber") ctx.fillStyle = `rgba(217, 119, 6, ${(alpha * 0.72).toFixed(3)})`;
          else if (p.kind === "emerald") ctx.fillStyle = `rgba(5, 150, 105, ${(alpha * 0.68).toFixed(3)})`;
          else ctx.fillStyle = `rgba(100, 116, 139, ${(alpha * 0.42).toFixed(3)})`;
        } else {
          if (p.kind === "amber") ctx.fillStyle = `rgba(245, 158, 11, ${alpha.toFixed(3)})`;
          else if (p.kind === "emerald") ctx.fillStyle = `rgba(16, 185, 129, ${(alpha * 0.92).toFixed(3)})`;
          else ctx.fillStyle = `rgba(244, 244, 246, ${(alpha * 0.65).toFixed(3)})`;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    // Always draw at least one crisp frame immediately
    drawFrame(0);

    if (prefersReduced) {
      return () => {
        window.removeEventListener("resize", resize);
      };
    }

    const loop = (now) => {
      if (!document.hidden) {
        const dt = Math.min((now - lastTs) / 1000, 0.05);
        lastTs = now;
        drawFrame(dt);
      } else {
        lastTs = now;
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};

export default AnimatedBackground;
