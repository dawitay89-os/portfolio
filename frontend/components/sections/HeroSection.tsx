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

export default function HeroSection() {
  const [roleIdx,   setRoleIdx]   = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing,    setTyping]    = useState(true);
  const [imgError,  setImgError]  = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /* Typewriter */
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

  /* Particle canvas */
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
        size: Math.random()*2+0.5, opacity: Math.random()*0.5+0.1 });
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
            ctx.strokeStyle = `rgba(79,124,255,${0.08*(1-dist/100)})`; ctx.lineWidth = 0.5; ctx.stroke();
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

      <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">

        {/* Text side */}
        <div className="flex-1 text-center lg:text-left">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-[#4f7cff]/10 border border-[#4f7cff]/20 text-[#4f7cff] mb-6">
              Available for work ✓
            </span>
          </motion.div>

          <motion.h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            Hi, I&apos;m{" "}<span className="gradient-text">Dawit</span>
          </motion.h1>

          <motion.div className="text-xl md:text-2xl font-semibold text-[#8b949e] mb-6 h-9"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <span className="text-white">{displayed}</span>
            <span className="animate-pulse text-[#4f7cff]">|</span>
          </motion.div>

          <motion.p className="text-base text-[#8b949e] max-w-xl mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            I build full-stack web applications with modern technologies — from interactive 3D frontends
            to scalable NestJS backends and PostgreSQL databases.
          </motion.p>

          <motion.div className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <a href="#projects"
              className="px-7 py-3.5 rounded-xl font-semibold bg-[#4f7cff] hover:bg-[#6b93ff] text-white transition-all duration-200 shadow-lg shadow-[#4f7cff]/25 hover:-translate-y-0.5">
              View Projects
            </a>
            <a href="#contact"
              className="px-7 py-3.5 rounded-xl font-semibold border border-white/10 text-white hover:bg-white/5 transition-all duration-200 hover:-translate-y-0.5">
              Contact Me
            </a>
            <a href="/cv/Dawit_Aychluhim_CV.pdf" download
              className="px-7 py-3.5 rounded-xl font-semibold border border-[#4f7cff]/30 text-[#4f7cff] hover:bg-[#4f7cff]/10 transition-all duration-200 hover:-translate-y-0.5">
              Download CV
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div className="flex items-center justify-center lg:justify-start gap-4 mt-10"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
            {[
              { label: "GitHub",   href: "https://github.com/dawitay89-os", icon: "⌥" },
              { label: "LinkedIn", href: "#",                                icon: "in" },
              { label: "Telegram", href: "#",                                icon: "✈" },
              { label: "Email",    href: "mailto:dawitay89@gmail.com",       icon: "✉" },
            ].map(s => (
              <a key={s.label} href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1 text-[#8b949e] hover:text-[#4f7cff] transition-colors group">
                <span className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-sm group-hover:border-[#4f7cff]/40 group-hover:bg-[#4f7cff]/5 transition-all">
                  {s.icon}
                </span>
                <span className="text-xs">{s.label}</span>
              </a>
            ))}
          </motion.div>
        </div>

        {/* Profile image card */}
        <motion.div className="flex-shrink-0"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}>
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="relative w-56 h-56 md:w-72 md:h-72"
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#4f7cff] to-[#8b5cf6] opacity-30 blur-2xl" />
            <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-white/10 glass shadow-2xl shadow-[#4f7cff]/20">
              {!imgError ? (
                <Image
                  src="/images/profile/avatar.jpg"
                  alt="Dawit Aychluhim"
                  fill
                  className="object-cover"
                  onError={() => setImgError(true)}
                  priority
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1c2230] to-[#0d1117]">
                  <span className="text-6xl mb-2">👨‍💻</span>
                  <span className="text-xs text-[#8b949e] text-center px-4">
                    Drop <code className="text-[#4f7cff]">avatar.jpg</code><br/>in public/images/profile/
                  </span>
                </div>
              )}
            </div>
            {/* Floating tech badges */}
            <div className="absolute -top-3 -right-3 bg-[#4f7cff] text-white text-xs font-bold px-2.5 py-1.5 rounded-full shadow-lg">
              React ⚛
            </div>
            <div className="absolute -bottom-3 -left-3 glass border border-white/10 text-white text-xs font-bold px-2.5 py-1.5 rounded-full shadow-lg">
              NestJS 🦁
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#8b949e]"
        animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
        <span className="text-xs">Scroll down</span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-[#4f7cff] animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}
