import { useEffect, useRef } from "react";
import { BIRD_A, BIRD_B, DINO_BODY, DUCK, LEGS_A, LEGS_B } from "./dino-sprites";

type Ob = { x: number; kind: "cactus" | "bird"; w: number; h: number; y: number; color: string };
const COLORS = ["#4285F4", "#EA4335", "#FBBC04", "#34A853"];

function drawMap(ctx: CanvasRenderingContext2D, map: string[], x: number, y: number, s: number) {
  map.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) if (row[c] === "#") ctx.fillRect(x + c * s, y + r * s, s, s);
  });
}

export function DinoRunner() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const H = 160, S = 3, GROUND = 130;
    let W = 0;
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      W = canvas.clientWidth;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let dy = 0, vy = 0, ducking = 0, frame = 0, speed = 5, nextSpawn = 60, groundOff = 0, score = 0;
    const obs: Ob[] = [];
    const dinoX = 60;
    let raf = 0;

    const spawn = () => {
      const c = COLORS[Math.floor(Math.random() * 4)] ?? "#34A853";
      if (Math.random() < 0.35) obs.push({ x: W + 20, kind: "bird", w: 15 * S, h: 9 * S, y: GROUND - 62, color: c });
      else { const h = 28 + Math.random() * 18; obs.push({ x: W + 20, kind: "cactus", w: 14 + Math.random() * 14, h, y: GROUND - h, color: c }); }
    };

    const tick = () => {
      frame++; score += 0.15;
      ctx.clearRect(0, 0, W, H);
      // ground
      ctx.fillStyle = "#5f6368";
      ctx.fillRect(0, GROUND, W, 2);
      groundOff = (groundOff + speed) % 40;
      for (let x = -groundOff; x < W; x += 40) ctx.fillRect(x, GROUND + 8 + ((x | 0) % 3), 6, 2);

      if (--nextSpawn <= 0) { spawn(); nextSpawn = 70 + Math.random() * 70; }
      // auto pilot
      const ahead = obs.find((o) => o.x + o.w > dinoX && o.x - dinoX < 110);
      if (ahead && ahead.x - dinoX < (ahead.kind === "cactus" ? 75 : 95)) {
        if (ahead.kind === "cactus" && dy === 0) vy = 11;
        if (ahead.kind === "bird") ducking = 6;
      }
      if (ducking > 0) ducking--;
      dy += vy; vy -= 0.7; if (dy <= 0) { dy = 0; vy = 0; }

      for (const o of obs) {
        o.x -= speed;
        ctx.fillStyle = o.color;
        if (o.kind === "cactus") {
          ctx.fillRect(o.x + o.w / 2 - 5, o.y, 10, o.h);
          ctx.fillRect(o.x, o.y + o.h * 0.35, 6, o.h * 0.35);
          ctx.fillRect(o.x, o.y + o.h * 0.6, o.w / 2, 5);
          ctx.fillRect(o.x + o.w - 6, o.y + o.h * 0.2, 6, o.h * 0.4);
          ctx.fillRect(o.x + o.w / 2, o.y + o.h * 0.55, o.w / 2, 5);
        } else drawMap(ctx, Math.floor(frame / 10) % 2 ? BIRD_A : BIRD_B, o.x, o.y, S);
      }
      while (obs.length && (obs[0]?.x ?? 0) < -60) obs.shift();

      ctx.fillStyle = "#3c4043";
      if (ducking > 0 && dy === 0) drawMap(ctx, DUCK, dinoX - 10, GROUND - DUCK.length * S, S);
      else {
        const legs = dy > 0 ? LEGS_A : Math.floor(frame / 6) % 2 ? LEGS_A : LEGS_B;
        const top = GROUND - (DINO_BODY.length + legs.length) * S - dy;
        drawMap(ctx, DINO_BODY, dinoX, top, S);
        drawMap(ctx, legs, dinoX, top + DINO_BODY.length * S, S);
      }
      ctx.fillStyle = "#5f6368";
      ctx.font = "bold 14px monospace";
      ctx.fillText(String(Math.floor(score)).padStart(5, "0"), W - 70, 22);
      speed = Math.min(8, 5 + score / 600);
      if (!reduce) raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="h-40 w-full" aria-label="Google dinosaur running, jumping over cacti and ducking under birds" role="img" />;
}
