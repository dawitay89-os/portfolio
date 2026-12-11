"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const ROLES = ["Full Stack Developer","React & Next.js Engineer","NestJS Backend Developer","UI/UX Developer"];

const SOCIALS = [
  { label:"GitHub",   href:"https://github.com/dawitay89-os",         svg:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>` },
  { label:"LinkedIn", href:"https://linkedin.com/in/dawitay89",        svg:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>` },
  { label:"YouTube",  href:"https://youtube.com/@dawitay89",           svg:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>` },
  { label:"X",        href:"https://x.com/dawitay89",                  svg:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>` },
];

const STATS = [
  { icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`, value:"5+",   label:"Projects Completed", color:"#10b981" },
  { icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/></svg>`,                                       value:"2+",   label:"Years Experience",   color:"#10b981" },
  { icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>`, value:"100%", label:"Client Satisfaction",  color:"#10b981" },
  { icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 010-5H6"/><path d="M18 9h1.5a2.5 2.5 0 000-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0012 0V2z"/></svg>`, value:"3+",   label:"Awards & Recognition", color:"#f59e0b" },
];

export default function HeroSection() {
  const [roleIdx,   setRoleIdx]   = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing,    setTyping]    = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const target = ROLES[roleIdx];
    if (typing) {
      if (displayed.length < target.length) {
        const t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 65);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 2400);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 28);
        return () => clearTimeout(t);
      } else { setRoleIdx(i => (i + 1) % ROLES.length); setTyping(true); }
    }
  }, [displayed, typing, roleIdx]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId: number;
    type P = { x:number; y:number; vx:number; vy:number; size:number; opacity:number };
    const pts: P[] = Array.from({length:50}, () => ({
      x: Math.random()*window.innerWidth, y: Math.random()*window.innerHeight,
      vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3,
      size:Math.random()*1.5+.4, opacity:Math.random()*.2+.05
    }));
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize(); window.addEventListener("resize", resize);
    const draw = () => {
      ctx.clearRect(0,0,canvas.width,canvas.height);
      pts.forEach(p => {
        p.x+=p.vx; p.y+=p.vy;
        if(p.x<0||p.x>canvas.width)p.vx*=-1;
        if(p.y<0||p.y>canvas.height)p.vy*=-1;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        ctx.fillStyle=`rgba(16,185,129,${p.opacity})`; ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize",resize); };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col overflow-hidden bg-[#0a1628]">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Dot grid pattern */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage:"radial-gradient(rgba(16,185,129,0.12) 1px, transparent 1px)", backgroundSize:"32px 32px" }} />

      {/* Large teal circle behind photo */}
      <div className="absolute right-0 top-0 w-[55%] h-full overflow-hidden pointer-events-none">
        <div className="absolute right-[-5%] top-[10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#0d4a3a] via-[#0a3d2f] to-[#082d22] opacity-80" />
        <div className="absolute right-[5%] top-[8%] w-[460px] h-[460px] rounded-full border border-[#10b981]/10" />
      </div>

      {/* Main hero content */}
      <div className="relative z-10 flex-1 max-w-7xl mx-auto px-6 w-full flex flex-col lg:flex-row items-center pt-20 pb-6 gap-8">

        {/* LEFT */}
        <div className="flex-1 lg:max-w-[52%] order-2 lg:order-1">
          <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.5}}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#10b981]/10 border border-[#10b981]/25 text-[#10b981] mb-5">
              👋 Welcome to my Portfolio
            </span>
          </motion.div>

          <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.6,delay:.1}}>
            <p className="text-white text-xl md:text-2xl font-semibold mb-1">Hello, I&apos;m</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#10b981] mb-3 leading-tight">
              Dawit Aychluhim
            </h1>
          </motion.div>

          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.3}}
            className="text-lg md:text-xl font-bold text-white mb-4 h-8 flex items-center gap-1">
            {displayed}
            <span className="inline-block w-0.5 h-5 bg-[#10b981] animate-pulse ml-0.5" />
          </motion.div>

          <motion.p initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.4}}
            className="text-[#94a3b8] text-sm md:text-base max-w-md mb-8 leading-relaxed">
            I build modern, scalable and user-friendly web applications<br className="hidden md:block"/>
            with a passion for technology and innovation.
          </motion.p>

          <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.5}}
            className="flex flex-wrap gap-3 mb-7">
            <a href="#projects"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold bg-[#10b981] hover:bg-[#059669] text-white transition-all shadow-lg shadow-[#10b981]/30 hover:-translate-y-0.5 text-sm">
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
              View My Projects
            </a>
            <a href="#contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold border border-white/20 text-white hover:bg-white/8 hover:border-white/35 transition-all hover:-translate-y-0.5 text-sm">
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              Contact Me
            </a>
          </motion.div>

          {/* Social icons */}
          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.7}}
            className="flex items-center gap-3">
            {SOCIALS.map(s => (
              <a key={s.label} href={s.href}
                target={s.href.startsWith("http")?"_blank":undefined}
                rel="noopener noreferrer" title={s.label}
                className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-[#64748b] hover:border-[#10b981]/50 hover:bg-[#10b981]/10 hover:text-[#10b981] transition-all [&>svg]:w-4 [&>svg]:h-4"
                dangerouslySetInnerHTML={{ __html: s.svg }} />
            ))}
          </motion.div>
        </div>

        {/* RIGHT — Photo */}
        <motion.div className="flex-shrink-0 order-1 lg:order-2 relative"
          initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} transition={{duration:.7,delay:.2}}>

          {/* "Turning Ideas into Reality" label */}
          <div className="absolute top-6 -right-2 lg:right-[-80px] z-20 hidden lg:block">
            <div className="text-right">
              <p className="text-[#94a3b8] text-sm italic font-light leading-tight">Turning Ideas</p>
              <p className="text-white text-lg italic font-semibold">into <span className="text-[#10b981] underline decoration-wavy">Reality</span></p>
            </div>
          </div>

          <div className="relative w-64 h-80 md:w-80 md:h-96 lg:w-[340px] lg:h-[420px]">
            <div className="absolute inset-0 rounded-3xl bg-[#10b981]/15 blur-2xl" />
            <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl shadow-black/40">
              <Image
                src="/images/profile/dawit.png"
                alt="Dawit Aychluhim — Full Stack Developer"
                fill className="object-cover object-top" priority
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats bar */}
      <motion.div
        initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.85}}
        className="relative z-10 w-full bg-[#0d1f3c]/80 border-t border-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-2">
          {STATS.map((s,i) => (
            <div key={i} className={`flex items-center gap-4 ${i < STATS.length-1 ? "md:border-r md:border-white/8" : ""} px-4`}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 [&>svg]:w-6 [&>svg]:h-6"
                style={{backgroundColor:`${s.color}15`,color:s.color}}
                dangerouslySetInnerHTML={{ __html: s.icon }} />
              <div>
                <div className="text-2xl font-black text-white leading-none">{s.value}</div>
                <div className="text-xs text-[#64748b] mt-0.5 leading-snug">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
