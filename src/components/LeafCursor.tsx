import { useEffect, useRef } from "react";
import "./LeafCursor.css";

type Leaf = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  size: number;
  life: number;
  maxLife: number;
  /** current opacity 0–1; only ever moves in small per-frame steps */
  alpha: number;
  dying: boolean;
  color: string;
};

const FADE_IN_MS = 160;
const FADE_OUT_MS = 320;

const MAX_LEAVES = 28;
const SPAWN_DISTANCE = 46; // px of cursor travel per leaf

/**
 * Little leaves drift off the cursor as it moves.
 * Canvas-based, capped particle count, disabled for touch
 * devices and prefers-reduced-motion.
 */
export default function LeafCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let leaves: Leaf[] = [];
    let lastX = -1;
    let lastY = -1;
    let travelled = 0;
    let raf = 0;

    const resize = () => {
      canvas.width = window.innerWidth * devicePixelRatio;
      canvas.height = window.innerHeight * devicePixelRatio;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const palette = () => {
      const styles = getComputedStyle(document.documentElement);
      return [
        styles.getPropertyValue("--green-soft").trim(),
        styles.getPropertyValue("--green-mid").trim(),
        styles.getPropertyValue("--green-accent").trim(),
      ];
    };

    const onMove = (e: MouseEvent) => {
      if (lastX >= 0) {
        travelled += Math.hypot(e.clientX - lastX, e.clientY - lastY);
        if (travelled > SPAWN_DISTANCE) {
          travelled = 0;
          // at the cap, start the oldest still-living leaf fading; its
          // alpha ramps down from wherever it currently is, so no pop
          if (leaves.filter((l) => !l.dying).length >= MAX_LEAVES) {
            const oldest = leaves.find((l) => !l.dying);
            if (oldest) oldest.dying = true;
          }
          const colors = palette();
          leaves.push({
            x: e.clientX + (Math.random() - 0.5) * 14,
            y: e.clientY + (Math.random() - 0.5) * 14,
            vx: (Math.random() - 0.5) * 0.6,
            vy: 0.5 + Math.random() * 0.7,
            rot: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 0.08,
            size: 5 + Math.random() * 5,
            life: 0,
            maxLife: 1300 + Math.random() * 800,
            alpha: 0,
            dying: false,
            color: colors[Math.floor(Math.random() * colors.length)],
          });
        }
      }
      lastX = e.clientX;
      lastY = e.clientY;
    };
    window.addEventListener("mousemove", onMove);

    const drawLeaf = (leaf: Leaf) => {
      ctx.save();
      ctx.translate(leaf.x, leaf.y);
      ctx.rotate(leaf.rot);
      ctx.globalAlpha = 0.85 * leaf.alpha;
      ctx.fillStyle = leaf.color;
      const s = leaf.size;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s, -s * 0.4, s, s * 0.5, 0, s);
      ctx.bezierCurveTo(-s, s * 0.5, -s, -s * 0.4, 0, -s);
      ctx.fill();
      ctx.restore();
    };

    let lastTime = performance.now();
    const tick = (now: number) => {
      // time-based aging/motion so 120Hz displays don't run 2x fast
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;
      const step = dt / 16.7;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      leaves = leaves.filter((leaf) => !(leaf.dying && leaf.alpha <= 0));
      for (const leaf of leaves) {
        leaf.x += (leaf.vx + Math.sin(leaf.life * 0.005) * 0.4) * step; // flutter
        leaf.y += leaf.vy * step;
        leaf.rot += leaf.vr * step;
        leaf.life += dt;
        if (leaf.life > leaf.maxLife) leaf.dying = true;
        // opacity moves incrementally from its current value — never jumps
        leaf.alpha = leaf.dying
          ? Math.max(leaf.alpha - dt / FADE_OUT_MS, 0)
          : Math.min(leaf.alpha + dt / FADE_IN_MS, 1);
        drawLeaf(leaf);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="leaf-cursor" aria-hidden="true" />;
}
