"use client";
import { useEffect, useRef, useState } from "react";

const F = 1 / 1024;
type Vec2 = [number, number];

interface Path { pts: Vec2[]; req: boolean; speed: number; width: number }

const PATHS: Path[] = [
  { pts: [[760 * F, 220 * F], [635 * F, 340 * F], [500 * F, 530 * F]], req: true, speed: 0.18, width: 2 },
  { pts: [[820 * F, 430 * F], [680 * F, 480 * F], [500 * F, 530 * F]], req: true, speed: 0.14, width: 2 },
  { pts: [[770 * F, 700 * F], [640 * F, 620 * F], [500 * F, 530 * F]], req: true, speed: 0.16, width: 1.5 },
  { pts: [[500 * F, 530 * F], [350 * F, 420 * F], [200 * F, 215 * F]], req: true, speed: 0.20, width: 2 },
  { pts: [[500 * F, 530 * F], [380 * F, 430 * F], [250 * F, 290 * F]], req: true, speed: 0.22, width: 2 },
  { pts: [[500 * F, 530 * F], [360 * F, 380 * F], [330 * F, 215 * F]], req: true, speed: 0.19, width: 1.5 },
  { pts: [[250 * F, 290 * F], [185 * F, 300 * F], [115 * F, 310 * F]], req: true, speed: 0.25, width: 1.5 },
  { pts: [[500 * F, 530 * F], [320 * F, 590 * F], [175 * F, 650 * F]], req: true, speed: 0.17, width: 1.5 },
  { pts: [[115 * F, 310 * F], [185 * F, 300 * F], [250 * F, 290 * F], [380 * F, 430 * F], [500 * F, 530 * F]], req: false, speed: 0.16, width: 2 },
  { pts: [[500 * F, 530 * F], [635 * F, 340 * F], [760 * F, 220 * F]], req: false, speed: 0.18, width: 2 },
  { pts: [[500 * F, 530 * F], [680 * F, 480 * F], [820 * F, 430 * F]], req: false, speed: 0.14, width: 2 },
  { pts: [[500 * F, 530 * F], [640 * F, 620 * F], [770 * F, 700 * F]], req: false, speed: 0.16, width: 1.5 },
  { pts: [[200 * F, 215 * F], [350 * F, 420 * F], [500 * F, 530 * F]], req: false, speed: 0.20, width: 1.5 },
];

// ── Hoverable / clickable hot-zones ─────────────────────────────────────────
interface HotZone {
  id: string;
  label: string;
  sublabel: string;
  x: number; y: number;   // 0-1 fractions
  rx: number; ry: number; // hit-box half-widths (fractions)
  color: string;
  glowColor: string;
}

const HOT_ZONES: HotZone[] = [
  {
    id: "api",
    label: "API Gateway",
    sublabel: "Routes & Load Balances",
    x: 500 * F, y: 530 * F, rx: 60 * F, ry: 55 * F,
    color: "#00cfff", glowColor: "#00eeff",
  },
  {
    id: "db",
    label: "PostgreSQL Database",
    sublabel: "Read / Write Operations",
    x: 115 * F, y: 310 * F, rx: 70 * F, ry: 55 * F,
    color: "#3b82f6", glowColor: "#60a5fa",
  },
  {
    id: "bizlogic",
    label: "Business Logic",
    sublabel: "Processing Requests",
    x: 330 * F, y: 215 * F, rx: 65 * F, ry: 45 * F,
    color: "#06b6d4", glowColor: "#22d3ee",
  },
  {
    id: "auth",
    label: "Auth · Auth0",
    sublabel: "JWT Verification",
    x: 200 * F, y: 215 * F, rx: 60 * F, ry: 45 * F,
    color: "#06b6d4", glowColor: "#22d3ee",
  },
  {
    id: "settings",
    label: "Settings",
    sublabel: "Frontend Config Panel",
    x: 870 * F, y: 680 * F, rx: 75 * F, ry: 55 * F,
    color: "#c084fc", glowColor: "#e879f9",
  },
  {
    id: "frontend-top",
    label: "Frontend UI",
    sublabel: "React / Next.js",
    x: 760 * F, y: 220 * F, rx: 80 * F, ry: 55 * F,
    color: "#a855f7", glowColor: "#c084fc",
  },
  {
    id: "dashboard",
    label: "User Dashboard",
    sublabel: "Analytics & Charts",
    x: 820 * F, y: 430 * F, rx: 80 * F, ry: 55 * F,
    color: "#a855f7", glowColor: "#c084fc",
  },
  {
    id: "server",
    label: "Backend Infrastructure",
    sublabel: "Node.js Servers",
    x: 140 * F, y: 700 * F, rx: 80 * F, ry: 80 * F,
    color: "#1d4ed8", glowColor: "#3b82f6",
  },
];

interface GlowNode { x: number; y: number; color: string; r: number; phase: number; speed: number }
const NODES: GlowNode[] = [
  { x: 500 * F, y: 530 * F, color: "#00cfff", r: 28, phase: 0, speed: 1.2 },
  { x: 115 * F, y: 310 * F, color: "#3b82f6", r: 16, phase: 1.0, speed: 0.8 },
  { x: 250 * F, y: 290 * F, color: "#06b6d4", r: 14, phase: 0.5, speed: 1.0 },
  { x: 200 * F, y: 215 * F, color: "#06b6d4", r: 12, phase: 1.5, speed: 0.9 },
  { x: 330 * F, y: 215 * F, color: "#06b6d4", r: 12, phase: 0.8, speed: 1.1 },
  { x: 760 * F, y: 220 * F, color: "#a855f7", r: 16, phase: 0.3, speed: 0.9 },
  { x: 820 * F, y: 430 * F, color: "#a855f7", r: 16, phase: 1.2, speed: 1.0 },
  { x: 770 * F, y: 700 * F, color: "#c084fc", r: 14, phase: 2.0, speed: 0.8 },
  { x: 175 * F, y: 650 * F, color: "#1d4ed8", r: 12, phase: 0.6, speed: 0.7 },
  { x: 115 * F, y: 720 * F, color: "#1d4ed8", r: 10, phase: 1.8, speed: 0.7 },
];

interface Particle { pathIdx: number; t: number; trail: number[]; boosted?: boolean }

// Burst particle (spawned on hover/click)
interface Burst {
  x: number; y: number;
  vx: number; vy: number;
  life: number; maxLife: number;
  color: string; r: number;
}

// Ripple wave (spawned on click)
interface Ripple { x: number; y: number; r: number; maxR: number; life: number; color: string }

function pathPos(pts: Vec2[], t: number, W: number, H: number): [number, number] {
  if (pts.length === 1) return [pts[0][0] * W, pts[0][1] * H];
  const segs = pts.length - 1;
  const tc = Math.max(0, Math.min(0.9999, t));
  const scaled = tc * segs;
  const i = Math.floor(scaled);
  const u = scaled - i;
  const a = pts[i], b = pts[i + 1];
  return [(a[0] + (b[0] - a[0]) * u) * W, (a[1] + (b[1] - a[1]) * u) * H];
}

function hitTest(zone: HotZone, mx: number, my: number, W: number, H: number): boolean {
  const dx = (mx / W - zone.x) / zone.rx;
  const dy = (my / H - zone.y) / zone.ry;
  return dx * dx + dy * dy <= 1;
}

function hexAlpha(alpha: number): string {
  return Math.round(Math.max(0, Math.min(1, alpha)) * 255).toString(16).padStart(2, "0");
}

export default function ArchitectureAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const mouseRef = useRef({ x: -1, y: -1 });
  const hoveredRef = useRef<string | null>(null);
  const burstsRef = useRef<Burst[]>([]);
  const ripplesRef = useRef<Ripple[]>([]);

  // Tooltip state (React layer — cleaner than canvas text)
  const [tooltip, setTooltip] = useState<{
    visible: boolean; label: string; sublabel: string;
    x: number; y: number; color: string;
  }>({ visible: false, label: "", sublabel: "", x: 0, y: 0, color: "#fff" });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        canvas.width = w;
        canvas.height = h;
      }
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // ── Mouse move ─────────────────────────────────────────────────────────
    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      mouseRef.current = { x: mx, y: my };

      const W = canvas.width, H = canvas.height;
      let found: HotZone | null = null;
      for (const hz of HOT_ZONES) {
        if (hitTest(hz, mx, my, W, H)) { found = hz; break; }
      }

      if (found) {
        if (hoveredRef.current !== found.id) {
          hoveredRef.current = found.id;
          // Spawn hover burst
          const bx = found.x * W, by = found.y * H;
          for (let i = 0; i < 14; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 30 + Math.random() * 60;
            burstsRef.current.push({
              x: bx, y: by,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              life: 1, maxLife: 1,
              color: found.glowColor,
              r: 2 + Math.random() * 3,
            });
          }
          canvas.style.cursor = "pointer";
        }
        // Position tooltip via React state (screen coords)
        const rect2 = canvas.getBoundingClientRect();
        const sx = rect2.left + found.x * W;
        const sy = rect2.top + found.y * H - 20;
        setTooltip({ visible: true, label: found.label, sublabel: found.sublabel, x: sx, y: sy, color: found.color });
      } else {
        if (hoveredRef.current !== null) {
          hoveredRef.current = null;
          canvas.style.cursor = "default";
          setTooltip(t => ({ ...t, visible: false }));
        }
      }
    };

    // ── Mouse click ────────────────────────────────────────────────────────
    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const W = canvas.width, H = canvas.height;

      for (const hz of HOT_ZONES) {
        if (hitTest(hz, mx, my, W, H)) {
          const cx = hz.x * W, cy = hz.y * H;
          // 3 expanding ripple rings
          for (let r = 0; r < 3; r++) {
            ripplesRef.current.push({
              x: cx, y: cy,
              r: 0, maxR: (80 + r * 35) * (W / 1024),
              life: 1, color: hz.glowColor,
            });
          }
          // Extra burst on click
          for (let i = 0; i < 22; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 50 + Math.random() * 100;
            burstsRef.current.push({
              x: cx, y: cy,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              life: 1, maxLife: 1,
              color: hz.glowColor,
              r: 2.5 + Math.random() * 4,
            });
          }
          break;
        }
      }
    };

    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("click", onClick);
    canvas.style.pointerEvents = "auto";

    // ── Particles ──────────────────────────────────────────────────────────
    const particles: Particle[] = [];
    PATHS.forEach((path, pi) => {
      const count = Math.max(2, Math.round(1 / path.speed * 0.6));
      for (let k = 0; k < count; k++) {
        particles.push({ pathIdx: pi, t: k / count, trail: [] });
      }
    });

    let last = performance.now();
    const ZOOM_PERIOD = 20;

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const W = canvas.width, H = canvas.height;
      if (!W || !H) { rafRef.current = requestAnimationFrame(draw); return; }
      const t_sec = now / 1000;
      const hovId = hoveredRef.current;

      ctx.clearRect(0, 0, W, H);

      // cinematic zoom
      const zoomPhase = (t_sec % ZOOM_PERIOD) / ZOOM_PERIOD * Math.PI * 2;
      const zoom = 1 + 0.025 * (0.5 - 0.5 * Math.cos(zoomPhase));
      const cx = W * 0.49, cy = H * 0.52;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(zoom, zoom);
      ctx.translate(-cx, -cy);

      // ── Hover zone highlight ──────────────────────────────────────────────
      if (hovId) {
        const hz = HOT_ZONES.find(h => h.id === hovId);
        if (hz) {
          const hx = hz.x * W, hy = hz.y * H;
          const rw = hz.rx * W * 2, rh = hz.ry * H * 2;
          const pulse = 0.5 + 0.5 * Math.sin(t_sec * 6);
          ctx.save();
          ctx.globalAlpha = 0.18 + 0.12 * pulse;
          ctx.shadowColor = hz.glowColor;
          ctx.shadowBlur = 24;
          ctx.strokeStyle = hz.glowColor;
          ctx.lineWidth = 2.5 * (W / 1024);
          // rounded rect outline
          const radius = 12 * (W / 1024);
          const rx = hx - rw / 2, ry = hy - rh / 2;
          ctx.beginPath();
          ctx.moveTo(rx + radius, ry);
          ctx.lineTo(rx + rw - radius, ry);
          ctx.quadraticCurveTo(rx + rw, ry, rx + rw, ry + radius);
          ctx.lineTo(rx + rw, ry + rh - radius);
          ctx.quadraticCurveTo(rx + rw, ry + rh, rx + rw - radius, ry + rh);
          ctx.lineTo(rx + radius, ry + rh);
          ctx.quadraticCurveTo(rx, ry + rh, rx, ry + rh - radius);
          ctx.lineTo(rx, ry + radius);
          ctx.quadraticCurveTo(rx, ry, rx + radius, ry);
          ctx.closePath();
          ctx.stroke();
          // inner glow fill
          const ig = ctx.createRadialGradient(hx, hy, 0, hx, hy, rw * 0.6);
          ig.addColorStop(0, hz.glowColor + "28");
          ig.addColorStop(1, "transparent");
          ctx.fillStyle = ig;
          ctx.fill();
          ctx.restore();

          // Corner tick marks
          ctx.save();
          ctx.strokeStyle = hz.glowColor;
          ctx.lineWidth = 2 * (W / 1024);
          ctx.globalAlpha = 0.7 + 0.3 * pulse;
          const tickLen = 10 * (W / 1024);
          const corners: [number, number][] = [
            [rx, ry], [rx + rw, ry], [rx, ry + rh], [rx + rw, ry + rh]
          ];
          corners.forEach(([tx, ty], ci) => {
            const sx = ci % 2 === 0 ? 1 : -1;
            const sy = ci < 2 ? 1 : -1;
            ctx.beginPath();
            ctx.moveTo(tx + sx * tickLen, ty);
            ctx.lineTo(tx, ty);
            ctx.lineTo(tx, ty + sy * tickLen);
            ctx.stroke();
          });
          ctx.restore();
        }
      }

      // ── Glow nodes ───────────────────────────────────────────────────────
      NODES.forEach(n => {
        const isActive = hovId && HOT_ZONES.some(hz => hz.id !== null &&
          Math.abs(hz.x - n.x) < 0.08 && Math.abs(hz.y - n.y) < 0.08 && hz.id === hovId);
        const boost = isActive ? 1.6 : 1;
        const pulse = 0.55 + 0.45 * Math.sin(t_sec * n.speed * Math.PI * 2 + n.phase);
        const nx = n.x * W, ny = n.y * H;
        const r = n.r * (W / 1024) * boost;
        const g = ctx.createRadialGradient(nx, ny, 0, nx, ny, r * 2.5);
        g.addColorStop(0, n.color + hexAlpha(pulse * boost * 0.75));
        g.addColorStop(0.5, n.color + "30");
        g.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(nx, ny, r * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      });

      // ── Particles ────────────────────────────────────────────────────────
      particles.forEach(p => {
        const path = PATHS[p.pathIdx];
        // Boost speed near a hovered zone
        let speedMult = 1;
        if (hovId) {
          const hz = HOT_ZONES.find(h => h.id === hovId);
          if (hz) {
            const endPt = path.pts[path.pts.length - 1];
            if (Math.abs(endPt[0] - hz.x) < 0.1 && Math.abs(endPt[1] - hz.y) < 0.1) speedMult = 2.2;
          }
        }
        p.t += path.speed * speedMult * dt;
        if (p.t > 1) p.t -= 1;

        const [px, py] = pathPos(path.pts, p.t, W, H);
        p.trail.push(px, py);
        const maxTrail = 28;
        if (p.trail.length > maxTrail * 2) p.trail.splice(0, 2);

        if (p.trail.length >= 4) {
          for (let k = 0; k < p.trail.length - 2; k += 2) {
            const prog = k / p.trail.length;
            const lw = path.width * prog * (W / 1024);
            ctx.beginPath();
            ctx.moveTo(p.trail[k], p.trail[k + 1]);
            ctx.lineTo(p.trail[k + 2], p.trail[k + 3]);
            ctx.strokeStyle = path.req
              ? `rgba(0,210,255,${prog * 0.65})`
              : `rgba(200,100,255,${prog * 0.65})`;
            ctx.lineWidth = lw;
            ctx.lineCap = "round";
            ctx.stroke();
          }
        }

        const headR = (path.req ? 3.5 : 3) * (W / 1024);
        const hg = ctx.createRadialGradient(px, py, 0, px, py, headR * 3);
        if (path.req) {
          hg.addColorStop(0, "rgba(255,255,255,0.95)");
          hg.addColorStop(0.2, "rgba(0,230,255,0.9)");
          hg.addColorStop(0.6, "rgba(0,120,255,0.4)");
          hg.addColorStop(1, "transparent");
        } else {
          hg.addColorStop(0, "rgba(255,255,255,0.9)");
          hg.addColorStop(0.2, "rgba(240,100,255,0.85)");
          hg.addColorStop(0.6, "rgba(160,40,220,0.35)");
          hg.addColorStop(1, "transparent");
        }
        ctx.beginPath();
        ctx.arc(px, py, headR * 3, 0, Math.PI * 2);
        ctx.fillStyle = hg;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(px, py, headR, 0, Math.PI * 2);
        ctx.fillStyle = path.req ? "#ccf5ff" : "#f0ccff";
        ctx.fill();
      });

      // ── API Gateway rings ────────────────────────────────────────────────
      const gx = 500 * F * W, gy = 530 * F * H;
      const isApiHov = hovId === "api";
      const ringMult = isApiHov ? 1.6 : 1;
      for (let ri = 0; ri < 2; ri++) {
        const rr = ((20 + ri * 12) + 6 * Math.sin(t_sec * 3.1 + ri)) * (W / 1024) * ringMult;
        const ra = (0.15 - ri * 0.04 + 0.1 * Math.sin(t_sec * 2.3)) * ringMult;
        ctx.beginPath();
        ctx.arc(gx, gy, rr, 0, Math.PI * 2);
        ctx.strokeStyle = ri === 0 ? `rgba(0,220,255,${ra})` : `rgba(0,180,255,${ra * 0.5})`;
        ctx.lineWidth = (1.5 - ri * 0.4) * (W / 1024);
        ctx.stroke();
      }

      // ── DB pulse ring ────────────────────────────────────────────────────
      const dbx = 115 * F * W, dby = 310 * F * H;
      const dbMult = hovId === "db" ? 2 : 1;
      const dbPulse = 0.5 + 0.5 * Math.sin(t_sec * 1.8);
      ctx.beginPath();
      ctx.arc(dbx, dby, (14 + 6 * dbPulse) * (W / 1024) * dbMult, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(59,130,246,${0.3 * dbPulse * dbMult})`;
      ctx.lineWidth = 2 * (W / 1024);
      ctx.stroke();

      // ── Business Logic activity dots ─────────────────────────────────────
      const blx = 330 * F * W, bly = 215 * F * H;
      const blActive = hovId === "bizlogic";
      for (let d = 0; d < 4; d++) {
        const angle = (d / 4) * Math.PI * 2 + t_sec * 1.5;
        const dist = (12 + (blActive ? 6 : 0)) * (W / 1024);
        const dx = blx + Math.cos(angle) * dist;
        const dy = bly + Math.sin(angle) * dist;
        const a = 0.4 + 0.3 * Math.sin(t_sec * 3 + d);
        ctx.beginPath();
        ctx.arc(dx, dy, 2.5 * (W / 1024), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6,182,212,${a})`;
        ctx.fill();
      }

      // ── Settings panel spinning ring ─────────────────────────────────────
      const stx = 870 * F * W, sty = 680 * F * H;
      const stActive = hovId === "settings";
      const stR = (10 + (stActive ? 8 : 0)) * (W / 1024);
      ctx.save();
      ctx.translate(stx, sty);
      ctx.rotate(t_sec * (stActive ? 2.5 : 0.8));
      for (let s = 0; s < 6; s++) {
        const a2 = (s / 6) * Math.PI * 2;
        const sx2 = Math.cos(a2) * stR, sy2 = Math.sin(a2) * stR;
        ctx.beginPath();
        ctx.arc(sx2, sy2, 3 * (W / 1024), 0, Math.PI * 2);
        ctx.fillStyle = stActive ? "#e879f9" : "#c084fc";
        ctx.globalAlpha = 0.5 + 0.4 * Math.sin(t_sec * 2 + s);
        ctx.fill();
      }
      ctx.restore();

      // ── Burst particles ───────────────────────────────────────────────────
      burstsRef.current = burstsRef.current.filter(b => b.life > 0);
      burstsRef.current.forEach(b => {
        b.life -= dt * 1.8;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.vx *= 0.92; b.vy *= 0.92;
        const alpha = Math.max(0, b.life);
        const bg = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 3);
        bg.addColorStop(0, b.color + hexAlpha(alpha * 0.9));
        bg.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * 3, 0, Math.PI * 2);
        ctx.fillStyle = bg;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = b.color + hexAlpha(alpha);
        ctx.fill();
      });

      // ── Ripple waves ──────────────────────────────────────────────────────
      ripplesRef.current = ripplesRef.current.filter(r => r.life > 0);
      ripplesRef.current.forEach(rip => {
        rip.life -= dt * 1.2;
        rip.r += (rip.maxR - rip.r) * dt * 3;
        const alpha = Math.max(0, rip.life) * 0.6;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.r, 0, Math.PI * 2);
        ctx.strokeStyle = rip.color + hexAlpha(alpha);
        ctx.lineWidth = 2.5 * (1 - rip.r / rip.maxR) * (W / 1024);
        ctx.stroke();
      });

      ctx.restore(); // end zoom transform

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full select-none">
      {/* Base image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/projects/animated.jpg"
        alt="Full Stack Architecture"
        className="w-full h-auto block"
        draggable={false}
      />

      {/* Canvas overlay */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ mixBlendMode: "screen", pointerEvents: "none" }}
      />

      {/* React tooltip — rendered outside canvas for crisp text */}
      {tooltip.visible && (
        <div
          className="fixed z-50 pointer-events-none"
          style={{ left: tooltip.x, top: tooltip.y, transform: "translate(-50%, -100%)" }}
        >
          <div
            className="px-3 py-2 rounded-xl text-xs font-semibold shadow-2xl backdrop-blur-sm border"
            style={{
              background: "rgba(5,15,35,0.92)",
              borderColor: tooltip.color + "60",
              color: tooltip.color,
              boxShadow: `0 0 16px ${tooltip.color}40`,
            }}
          >
            <div className="font-bold text-sm mb-0.5">{tooltip.label}</div>
            <div className="opacity-70 font-normal">{tooltip.sublabel}</div>
            <div className="mt-1.5 text-[10px] opacity-50 text-white">Click for burst effect</div>
          </div>
          {/* Arrow */}
          <div className="flex justify-center">
            <div
              className="w-2 h-2 rotate-45 -mt-1"
              style={{ background: tooltip.color + "60" }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
