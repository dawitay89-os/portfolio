"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const ROLES = [
  "Full Stack Developer",
  "React & Next.js Engineer",
  "NestJS Backend Developer",
  "3D Web Experience Builder",
];

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/dawitay89-os",
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/dawitay89",
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  },
  {
    label: "Telegram",
    href: "https://t.me/dawitay89",
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>`,
  },
  {
    label: "Email",
    href: "mailto:dawitay89@gmail.com",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
  },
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
        const t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 60);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 2000);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
        return () => clearTimeout(t);
      } else {
        setRoleIdx(i => (i + 1) % ROLES.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIdx]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId: number;
    const particles: { x:number; y:number; vx:number; vy:number; size:number; opacity:number }[] = [];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    for (let i = 0; i < 80; i++) {
      particles.push({ x: Math.random()*window.innerWidth, y: Math.random()*window.innerHeight,
        vx: (Math.random()-0.5)*0.4, vy: (Math.random()-0.5)*0.4,
        size: Math.random()*2+0.5, opacity: Math.random()*0.4+0.1 });
    }
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
        ctx.fillStyle = `rgba(79,124,255,${p.opacity})`; ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i+1; j < particles.length; j++) {
          const dx = particles[i].x-particles[j].x, dy = particles[i].y-particles[j].y;
          const dist = Math.sqrt(dx*dx+dy*dy);
          if (dist < 100) {
            ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(79,124,255,${0.07*(1-dist/100)})`; ctx.lineWidth = 0.5; ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#4f7cff]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[#8b5cf6]/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-14 pt-16">

        {/* Text */}
        <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#4f7cff]/10 border border-[#4f7cff]/25 text-[#4f7cff] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#2ecc71] animate-pulse" />
              Available for work
            </span>
          </motion.div>

          <motion.h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-4 leading-tight"
            initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6, delay:0.1 }}>
            Hi, I&apos;m{" "}<span className="gradient-text">Dawit</span>
          </motion.h1>

          <motion.div className="text-xl md:text-2xl font-semibold mb-6 h-9 flex items-center justify-center lg:justify-start gap-1"
            initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.3 }}>
            <span className="text-[#c9d1d9]">{displayed}</span>
            <span className="inline-block w-0.5 h-6 bg-[#4f7cff] animate-pulse" />
          </motion.div>

          <motion.p className="text-base text-[#8b949e] max-w-xl mb-10 leading-relaxed"
            initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.4 }}>
            I build full-stack web applications with modern technologies — from interactive 3D frontends
            to scalable NestJS backends and PostgreSQL databases. Based in Ethiopia, working worldwide.
          </motion.p>

          <motion.div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-10"
            initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.5 }}>
            <a href="#projects"
              className="px-7 py-3 rounded-xl font-semibold bg-[#4f7cff] hover:bg-[#6b93ff] text-white transition-all shadow-lg shadow-[#4f7cff]/25 hover:-translate-y-0.5 text-sm">
              View Projects
            </a>
            <a href="#contact"
              className="px-7 py-3 rounded-xl font-semibold border border-white/10 text-white hover:bg-white/5 hover:border-white/20 transition-all hover:-translate-y-0.5 text-sm">
              Contact Me
            </a>
            <a href="/cv/Dawit_Aychluhim_CV.pdf" download
              className="px-7 py-3 rounded-xl font-semibold border border-[#4f7cff]/30 text-[#4f7cff] hover:bg-[#4f7cff]/10 transition-all hover:-translate-y-0.5 text-sm">
              Download CV
            </a>
          </motion.div>

          {/* Social icons */}
          <motion.div className="flex items-center justify-center lg:justify-start gap-3"
            initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.7 }}>
            {SOCIALS.map(s => (
              <a key={s.label} href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                title={s.label}
                className="flex flex-col items-center gap-1.5 group">
                <span className="w-11 h-11 rounded-xl border border-white/10 bg-white/3 flex items-center justify-center text-[#8b949e] group-hover:border-[#4f7cff]/50 group-hover:bg-[#4f7cff]/8 group-hover:text-[#4f7cff] transition-all [&>svg]:w-5 [&>svg]:h-5"
                  dangerouslySetInnerHTML={{ __html: s.svg }} />
                <span className="text-[11px] text-[#8b949e] group-hover:text-[#4f7cff] transition-colors">{s.label}</span>
              </a>
            ))}
          </motion.div>
        </div>

        {/* Profile image */}
        <motion.div className="flex-shrink-0 order-1 lg:order-2"
          initial={{ opacity:0, scale:0.85 }}
          animate={{ opacity:1, scale:1 }}
          transition={{ duration:0.7, delay:0.15 }}>
          <motion.div
            animate={{ y:[0,-14,0] }}
            transition={{ repeat:Infinity, duration:5, ease:"easeInOut" }}
            className="relative w-60 h-60 md:w-72 md:h-72 lg:w-80 lg:h-80">

            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#4f7cff] to-[#8b5cf6] opacity-25 blur-2xl" />

            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/10 shadow-2xl shadow-[#4f7cff]/20">
              <Image
                src="/images/profile/dawit.png"
                alt="Dawit Aychluhim — Full Stack Developer"
                fill
                className="object-cover object-top"
                priority
              />
            </div>

            <motion.div animate={{ rotate:[0,5,-5,0] }} transition={{ repeat:Infinity, duration:4 }}
              className="absolute -top-2 -right-4 bg-[#4f7cff] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg shadow-[#4f7cff]/40">
              React ⚛
            </motion.div>
            <motion.div animate={{ rotate:[0,-5,5,0] }} transition={{ repeat:Infinity, duration:4.5, delay:0.5 }}
              className="absolute -bottom-2 -left-4 glass border border-white/15 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
              🦁 NestJS
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#8b949e]"
        animate={{ y:[0,8,0] }} transition={{ repeat:Infinity, duration:2 }}>
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M19 9l-7 7-7-7"/>
        </svg>
      </motion.div>
    </section>
  );
}
