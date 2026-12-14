"use client";
import { useEffect, useRef } from "react";

// ---------------------------------------------------------------------------
// Cable path waypoints (as fractions of 1024×1024 source image)
// ---------------------------------------------------------------------------
// Measured from the reference image:
//   Central API Gateway ≈ (500, 530)
//   DB (PostgreSQL)      ≈ (115, 310)
//   Backend API block    ≈ (250, 290)
//   Auth block           ≈ (200, 215)
//   Business Logic       ≈ (330, 215)
//   Backend server rack  ≈ (115, 650)
//   Backend server rack2 ≈ (175, 720)
//   Backend server rack3 ≈ (115, 790)
//   Frontend top panel   ≈ (760, 220)
//   Frontend dashboard   ≈ (820, 430)
//   Frontend bottom UI   ≈ (770, 700)

const F = 1 / 1024; // fraction helper

type Vec2 = [number, number];

interface Path {
  pts: Vec2[];          // waypoints as [0-1 fractions]
  req: boolean;         // true = request (cyan/blue), false = response (purple/magenta)
  speed: number;        // 0-1 units per second
  width: number;
}

const PATHS: Path[] = [
  // Frontend top → API Gateway (request)
  { pts: [[760*F,220*F],[635*F,340*F],[500*F,530*F]], req:true,  speed:0.18, width:2 },
  // Frontend dashboard → API Gateway (request)
  { pts: [[820*F,430*F],[680*F,480*F],[500*F,530*F]], req:true,  speed:0.14, width:2 },
  // Frontend bottom → API Gateway (request)
  { pts: [[770*F,700*F],[640*F,620*F],[500*F,530*F]], req:true,  speed:0.16, width:1.5 },
  // API Gateway → Auth (request)
  { pts: [[500*F,530*F],[350*F,420*F],[200*F,215*F]], req:true,  speed:0.20, width:2 },
  // API Gateway → Backend API block (request)
  { pts: [[500*F,530*F],[380*F,430*F],[250*F,290*F]], req:true,  speed:0.22, width:2 },
  // API Gateway → Business Logic (request)
  { pts: [[500*F,530*F],[360*F,380*F],[330*F,215*F]], req:true,  speed:0.19, width:1.5 },
  // Backend API → DB (request)
  { pts: [[250*F,290*F],[185*F,300*F],[115*F,310*F]], req:true,  speed:0.25, width:1.5 },
  // API Gateway → Server rack (request)
  { pts: [[500*F,530*F],[320*F,590*F],[175*F,650*F]], req:true,  speed:0.17, width:1.5 },
  // DB → API Gateway (response)
  { pts: [[115*F,310*F],[185*F,300*F],[250*F,290*F],[380*F,430*F],[500*F,530*F]], req:false, speed:0.16, width:2 },
  // API Gateway → Frontend top (response)
  { pts: [[500*F,530*F],[635*F,340*F],[760*F,220*F]], req:false, speed:0.18, width:2 },
  // API Gateway → Frontend dashboard (response)
  { pts: [[500*F,530*F],[680*F,480*F],[820*F,430*F]], req:false, speed:0.14, width:2 },
  // API Gateway → Frontend bottom (response)
  { pts: [[500*F,530*F],[640*F,620*F],[770*F,700*F]], req:false, speed:0.16, width:1.5 },
  // Auth → API Gateway (response)
  { pts: [[200*F,215*F],[350*F,420*F],[500*F,530*F]], req:false, speed:0.20, width:1.5 },
];

// Glow nodes: positions + colors
interface Node { x:number; y:number; color:string; r:number; phase:number; speed:number }
const NODES: Node[] = [
  { x:500*F, y:530*F, color:"#00cfff", r:28, phase:0,    speed:1.2 },  // API Gateway
  { x:115*F, y:310*F, color:"#3b82f6", r:16, phase:1.0,  speed:0.8 },  // DB
  { x:250*F, y:290*F, color:"#06b6d4", r:14, phase:0.5,  speed:1.0 },  // Backend API
  { x:200*F, y:215*F, color:"#06b6d4", r:12, phase:1.5,  speed:0.9 },  // Auth
  { x:330*F, y:215*F, color:"#06b6d4", r:12, phase:0.8,  speed:1.1 },  // Business Logic
  { x:760*F, y:220*F, color:"#a855f7", r:16, phase:0.3,  speed:0.9 },  // Frontend top
  { x:820*F, y:430*F, color:"#a855f7", r:16, phase:1.2,  speed:1.0 },  // Frontend dash
  { x:770*F, y:700*F, color:"#c084fc", r:14, phase:2.0,  speed:0.8 },  // Frontend bottom
  { x:175*F, y:650*F, color:"#1d4ed8", r:12, phase:0.6,  speed:0.7 },  // Server rack
  { x:115*F, y:720*F, color:"#1d4ed8", r:10, phase:1.8,  speed:0.7 },  // Server rack 2
];

// Floating elements (subtle up/down)
interface Floater { x:number; y:number; amp:number; period:number; phase:number }
const FLOATERS: Floater[] = [
  { x:500*F, y:530*F, amp:4, period:3.5, phase:0 },
  { x:115*F, y:310*F, amp:3, period:4.0, phase:1 },
  { x:760*F, y:220*F, amp:5, period:3.0, phase:2 },
  { x:820*F, y:430*F, amp:4, period:3.8, phase:0.5 },
];

// Particle along a path
interface Particle { pathIdx:number; t:number; trail: number[] }

// Interpolate position along a path at t ∈ [0,1]
function pathPos(pts: Vec2[], t: number, W: number, H: number): [number,number] {
  if (pts.length === 1) return [pts[0][0]*W, pts[0][1]*H];
  const segs = pts.length - 1;
  const scaled = t * segs;
  const i = Math.min(Math.floor(scaled), segs - 1);
  const u = scaled - i;
  const a = pts[i], b = pts[i+1];
  return [
    (a[0] + (b[0]-a[0])*u) * W,
    (a[1] + (b[1]-a[1])*u) * H,
  ];
}

function lerp(a:number,b:number,t:number){ return a+(b-a)*t; }

export default function ArchitectureAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef    = useRef<HTMLCanvasElement>(null);
  const rafRef       = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Resize canvas to match container
    const resize = () => {
      const container = containerRef.current;
      if (!container) return;
      canvas.width  = container.clientWidth;
      canvas.height = container.clientHeight;
    };
    resize();
    const ro = new ResizeObserver(resize);
    if (containerRef.current) ro.observe(containerRef.current);

    // Spawn particles spread across each path's timeline
    const particles: Particle[] = [];
    PATHS.forEach((path, pi) => {
      const count = Math.max(2, Math.round(1 / path.speed * 0.6));
      for (let k = 0; k < count; k++) {
        particles.push({ pathIdx: pi, t: k / count, trail: [] });
      }
    });

    let last = performance.now();
    // Camera zoom: very slow 20s cycle, zoom from 1 to 1.04 and back
    const ZOOM_PERIOD = 20000;

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const W = canvas.width;
      const H = canvas.height;
      const t_sec = now / 1000;

      ctx.clearRect(0, 0, W, H);

      // --- Cinematic camera zoom (CSS transform handled via style, we apply via ctx.setTransform) ---
      const zoomPhase = (t_sec % ZOOM_PERIOD) / ZOOM_PERIOD * Math.PI * 2;
      const zoom = 1 + 0.025 * (0.5 - 0.5 * Math.cos(zoomPhase));
      const cx = W * 0.49, cy = H * 0.52; // pivot ≈ API Gateway
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(zoom, zoom);
      ctx.translate(-cx, -cy);

      // --- Glow nodes ---
      NODES.forEach(n => {
        const pulse = 0.55 + 0.45 * Math.sin(t_sec * n.speed * Math.PI * 2 + n.phase);
        const nx = n.x * W, ny = n.y * H;
        const r = n.r * (W / 1024);
        const g = ctx.createRadialGradient(nx, ny, 0, nx, ny, r * 2.5);
        g.addColorStop(0, n.color + Math.round(pulse * 180).toString(16).padStart(2,"0"));
        g.addColorStop(0.5, n.color + "30");
        g.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(nx, ny, r * 2.5, 0, Math.PI*2);
        ctx.fillStyle = g;
        ctx.fill();
      });

      // --- Floating component halos ---
      FLOATERS.forEach(fl => {
        const dy = fl.amp * Math.sin(t_sec / fl.period * Math.PI * 2 + fl.phase);
        const fx = fl.x * W, fy = fl.y * H + dy * (H/1024);
        const rr = 18 * (W/1024);
        const g2 = ctx.createRadialGradient(fx, fy, 0, fx, fy, rr * 3);
        g2.addColorStop(0, "rgba(0,210,255,0.08)");
        g2.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(fx, fy, rr * 3, 0, Math.PI*2);
        ctx.fillStyle = g2;
        ctx.fill();
      });

      // --- Particles + trails ---
      particles.forEach(p => {
        const path = PATHS[p.pathIdx];
        p.t += path.speed * dt;
        if (p.t > 1) p.t -= 1;

        const [px, py] = pathPos(path.pts, p.t, W, H);

        // Store trail positions
        p.trail.push(px, py);
        const maxTrail = 24;
        if (p.trail.length > maxTrail * 2) p.trail.splice(0, 2);

        // Draw trail
        if (p.trail.length >= 4) {
          for (let k = 0; k < p.trail.length - 2; k += 2) {
            const prog = k / p.trail.length;
            const alpha = prog * 0.6;
            const lw = path.width * prog * (W / 1024);
            ctx.beginPath();
            ctx.moveTo(p.trail[k], p.trail[k+1]);
            ctx.lineTo(p.trail[k+2], p.trail[k+3]);
            ctx.strokeStyle = path.req
              ? `rgba(0,210,255,${alpha})`
              : `rgba(200,100,255,${alpha})`;
            ctx.lineWidth = lw;
            ctx.lineCap = "round";
            ctx.stroke();
          }
        }

        // Draw glowing head
        const headR = (path.req ? 3.5 : 3) * (W/1024);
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
        ctx.arc(px, py, headR * 3, 0, Math.PI*2);
        ctx.fillStyle = hg;
        ctx.fill();

        // Bright core dot
        ctx.beginPath();
        ctx.arc(px, py, headR, 0, Math.PI*2);
        ctx.fillStyle = path.req ? "#ccf5ff" : "#f0ccff";
        ctx.fill();
      });

      // --- Electrical ring around API Gateway ---
      const gx = 500*F*W, gy = 530*F*H;
      const ringR = (20 + 6*Math.sin(t_sec * 3.1)) * (W/1024);
      const ringAlpha = 0.15 + 0.1*Math.sin(t_sec * 2.3);
      ctx.beginPath();
      ctx.arc(gx, gy, ringR, 0, Math.PI*2);
      ctx.strokeStyle = `rgba(0,220,255,${ringAlpha})`;
      ctx.lineWidth = 1.5 * (W/1024);
      ctx.stroke();
      const ringR2 = ringR * 1.6;
      ctx.beginPath();
      ctx.arc(gx, gy, ringR2, 0, Math.PI*2);
      ctx.strokeStyle = `rgba(0,180,255,${ringAlpha * 0.5})`;
      ctx.lineWidth = 1 * (W/1024);
      ctx.stroke();

      // --- DB pulse ring ---
      const dbx = 115*F*W, dby = 310*F*H;
      const dbPulse = 0.5 + 0.5*Math.sin(t_sec * 1.8);
      ctx.beginPath();
      ctx.arc(dbx, dby, (14 + 6*dbPulse) * (W/1024), 0, Math.PI*2);
      ctx.strokeStyle = `rgba(59,130,246,${0.3 * dbPulse})`;
      ctx.lineWidth = 2 * (W/1024);
      ctx.stroke();

      ctx.restore();

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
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
      {/* Animation overlay — positioned exactly over the image */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ mixBlendMode: "screen" }}
      />
    </div>
  );
}
