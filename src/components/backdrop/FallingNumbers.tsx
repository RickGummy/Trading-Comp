"use client";

import { useEffect, useRef } from "react";
import styles from "./FallingNumbers.module.css";

// Things a trader might scribble in a margin.
const GLYPHS = [
  "E[X]", "σ²", "∑", "π", "Δ", "1/6", "√2", "ln 2", "0.693", "P(A|B)",
  "e", "∫", "3.5", "μ", "θ", "n!", "∞", "2.718", "Var(X)", "≈", "φ",
  "7/36", "λ", "0.5", "ρ", "100 @ 101", "∂", "β", "x̄", "i.i.d.",
  "1.618", "∏", "Γ", "≥", "4.25", "N(0,1)", "Cov", "±", "64", "13",
];

// Tuning. Distances are in px, speeds in px per second.
const AREA_PER_GLYPH = 32000;
const MIN_COUNT = 14;
const MAX_COUNT = 50;
const FALL_SPEED = 14; // farthest glyphs; the nearest fall at FALL_SPEED + FALL_RANGE
const FALL_RANGE = 20;
const CURSOR_RADIUS = 56;
const BOUNCE = 0.85; // 0 = glyphs stop dead on the cursor, 1 = full bounce
const MIN_KICK = 130; // so even a still cursor visibly knocks glyphs away
const MAX_SPEED = 1100;
const SETTLE = 1.1; // how quickly a knocked glyph returns to its normal fall

type Glyph = {
  text: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  size: number;
  radius: number;
  fall: number;
  alpha: number;
};

const between = (min: number, max: number) => min + Math.random() * (max - min);

/** Full-page canvas of slowly falling math that bounces off the cursor. Elements marked data-light get darker glyphs. */
export function FallingNumbers() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const css = getComputedStyle(canvas);
    const family = css.fontFamily;
    const onNight = css.getPropertyValue("--night-ink").trim();
    const onLight = css.getPropertyValue("--accent").trim();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    const glyphs: Glyph[] = [];
    let frame = 0;
    let last = 0;
    // `from` is where the cursor was last frame, so fast sweeps don't skip past glyphs.
    let cursor: { x: number; y: number; fromX: number; fromY: number } | null = null;

    const fontFor = (size: number) => `400 ${size}px ${family}`;

    const measure = (g: Glyph) => {
      ctx.font = fontFor(g.size);
      g.radius = Math.max(g.size * 0.4, ctx.measureText(g.text).width * 0.42);
    };

    const spawn = (y: number): Glyph => {
      const depth = Math.random(); // 0 = far, 1 = near
      const fall = FALL_SPEED + depth * FALL_RANGE;
      const g: Glyph = {
        text: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
        x: Math.random() * width,
        y,
        vx: 0,
        vy: fall,
        angle: between(-0.35, 0.35),
        spin: between(-0.15, 0.15),
        size: 13 + depth * 15,
        radius: 0,
        fall,
        alpha: 0.12 + depth * 0.23,
      };
      measure(g);
      return g;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      // Pale over the sunset, faint red over the light sections.
      const light = Array.from(document.querySelectorAll("[data-light]"), (el) => el.getBoundingClientRect());
      for (const g of glyphs) {
        const overLight = light.some((r) => g.y > r.top && g.y < r.bottom && g.x > r.left && g.x < r.right);
        ctx.save();
        ctx.translate(g.x, g.y);
        ctx.rotate(g.angle);
        ctx.globalAlpha = overLight ? g.alpha * 0.32 : g.alpha;
        ctx.fillStyle = overLight ? onLight : onNight;
        ctx.font = fontFor(g.size);
        ctx.fillText(g.text, 0, 0);
        ctx.restore();
      }
    };

    const bounceOffCursor = (g: Glyph, dt: number) => {
      if (!cursor) return;
      const moveX = cursor.x - cursor.fromX;
      const moveY = cursor.y - cursor.fromY;
      const lengthSq = moveX * moveX + moveY * moveY;
      // Closest point to the glyph along the path the cursor just travelled.
      const t = lengthSq
        ? Math.min(1, Math.max(0, ((g.x - cursor.fromX) * moveX + (g.y - cursor.fromY) * moveY) / lengthSq))
        : 1;
      const dx = g.x - (cursor.fromX + moveX * t);
      const dy = g.y - (cursor.fromY + moveY * t);
      const distance = Math.hypot(dx, dy);
      const overlap = CURSOR_RADIUS + g.radius - distance;
      if (overlap <= 0) return;

      const nx = distance ? dx / distance : 0;
      const ny = distance ? dy / distance : -1;
      const cursorVx = moveX / dt;
      const cursorVy = moveY / dt;
      const approach = (g.vx - cursorVx) * nx + (g.vy - cursorVy) * ny;
      if (approach < 0) {
        g.vx -= (1 + BOUNCE) * approach * nx;
        g.vy -= (1 + BOUNCE) * approach * ny;
        const outward = g.vx * nx + g.vy * ny;
        if (outward < MIN_KICK) {
          g.vx += (MIN_KICK - outward) * nx;
          g.vy += (MIN_KICK - outward) * ny;
        }
        g.spin += nx * between(1, 2.5);
      }
      // Ease out of the overlap instead of teleporting to the edge.
      const push = overlap * Math.min(1, dt * 14);
      g.x += nx * push;
      g.y += ny * push;

      const speed = Math.hypot(g.vx, g.vy);
      if (speed > MAX_SPEED) {
        g.vx *= MAX_SPEED / speed;
        g.vy *= MAX_SPEED / speed;
      }
    };

    const step = (dt: number) => {
      const settle = Math.exp(-SETTLE * dt);
      glyphs.forEach((g, i) => {
        bounceOffCursor(g, dt);
        g.vx *= settle;
        g.vy = g.fall + (g.vy - g.fall) * settle;
        g.spin *= Math.abs(g.spin) > 0.15 ? settle : 1;
        g.x += g.vx * dt;
        g.y += g.vy * dt;
        g.angle += g.spin * dt;

        if (g.x < g.radius && g.vx < 0) g.vx *= -BOUNCE;
        if (g.x > width - g.radius && g.vx > 0) g.vx *= -BOUNCE;
        if (g.y < -200) g.y = -200;
        if (g.y - g.radius > height) glyphs[i] = spawn(-between(40, 160));
      });
      if (cursor) {
        cursor.fromX = cursor.x;
        cursor.fromY = cursor.y;
      }
    };

    const tick = (now: number) => {
      // Clamped so returning to a background tab doesn't jump everything forward.
      const dt = Math.min(Math.max((now - last) / 1000, 0.001), 1 / 30);
      last = now;
      step(dt);
      draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) {
        draw();
        return;
      }
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const oldWidth = width;
      width = window.innerWidth;
      height = window.innerHeight;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);

      if (oldWidth) for (const g of glyphs) g.x *= width / oldWidth;
      const count = Math.round(Math.min(MAX_COUNT, Math.max(MIN_COUNT, (width * height) / AREA_PER_GLYPH)));
      glyphs.length = Math.min(glyphs.length, count);
      while (glyphs.length < count) glyphs.push(spawn(Math.random() * height));
      draw();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (cursor) {
        cursor.x = e.clientX;
        cursor.y = e.clientY;
      } else {
        cursor = { x: e.clientX, y: e.clientY, fromX: e.clientX, fromY: e.clientY };
      }
    };
    const clearCursor = () => {
      cursor = null;
    };
    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") clearCursor();
    };

    resize();
    start();

    let active = true;
    document.fonts.ready.then(() => {
      if (!active) return;
      glyphs.forEach(measure);
      draw();
    });

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", clearCursor);
    document.documentElement.addEventListener("pointerleave", clearCursor);
    reducedMotion.addEventListener("change", start);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", clearCursor);
      document.documentElement.removeEventListener("pointerleave", clearCursor);
      reducedMotion.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={ref} className={styles.canvas} aria-hidden data-intro-fade />;
}
