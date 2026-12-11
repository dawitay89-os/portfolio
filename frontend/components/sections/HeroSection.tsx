"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const ROLES = ["Full Stack Developer","React & Next.js Engineer","NestJS Backend Developer","UI/UX Developer"];

const SOCIALS = [
  { label:"GitHub",   href:"https://github.com/dawitay89-os",   path:`M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z`, fill:true },
  { label:"LinkedIn", href:"https://linkedin.com/in/dawitay89", path:`M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z`, fill:true },
  { label:"YouTube",  href:"https://youtube.com/@dawitay89",   path:`M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z`, fill:true },
  { label:"X",        href:"https://x.com/dawitay89",          path:`M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z`, fill:true },
];

const STATS = [
  { icon:"M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7", value:"5+",   label:"Projects Completed",  color:"#00c97a" },
  { icon:"M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z",  value:"2+",   label:"Years Experience",    color:"#00c97a" },
  { icon:"M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z", value:"100%", label:"Client Satisfaction",  color:"#00c97a" },
  { icon:"M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z", value:"3+",   label:"Awards & Recognition", color:"#f59e0b" },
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
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    let id: number;
    type P = {x:number;y:number;vx:number;vy:number;s:number;o:number};
    const pts:P[] = Array.from({length:45},()=>({
      x:Math.random()*window.innerWidth, y:Math.random()*window.innerHeight,
      vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3,
      s:Math.random()*1.5+.4, o:Math.random()*.15+.04
    }));
    const r=()=>{canvas.width=window.innerWidth;canvas.height=window.innerHeight;};
    r(); window.addEventListener("resize",r);
    const draw=()=>{
      ctx.clearRect(0,0,canvas.width,canvas.height);
      pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;
        if(p.x<0||p.x>canvas.width)p.vx*=-1;
        if(p.y<0||p.y>canvas.height)p.vy*=-1;
        ctx.beginPath();ctx.arc(p.x,p.y,p.s,0,Math.PI*2);
        ctx.fillStyle=`rgba(0,201,122,${p.o})`;ctx.fill();
      });
      id=requestAnimationFrame(draw);
    };
    draw(); return()=>{cancelAnimationFrame(id);window.removeEventListener("resize",r);};
  },[]);

  return (
    <section id="home" className="relative overflow-hidden bg-[#071330]">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none opacity-25"
        style={{backgroundImage:"radial-gradient(rgba(0,201,122,0.3) 1px,transparent 1px)",backgroundSize:"30px 30px"}}/>

      {/* Green circle bg element */}
      <div className="absolute right-[8%] top-[8%] w-[380px] h-[380px] rounded-full bg-[#003d20]/60 border border-[#00c97a]/10 pointer-events-none" />
      <div className="absolute right-[10%] top-[10%] w-[340px] h-[340px] rounded-full bg-gradient-to-br from-[#004d2a] to-[#002d16] pointer-events-none" />

      {/* Hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-0">
        <div className="flex flex-col lg:flex-row items-center gap-8">

          {/* LEFT */}
          <div className="flex-1 lg:max-w-[55%] order-2 lg:order-1 pb-10">
            <motion.span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#00c97a]/10 border border-[#00c97a]/25 text-[#00c97a] mb-5"
              initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.5}}>
              👋 Welcome to my Portfolio
            </motion.span>

            <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.6,delay:.1}}>
              <p className="text-white text-xl md:text-2xl font-semibold mb-1 leading-tight">Hello, I&apos;m</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#00c97a] mb-3 leading-tight" style={{fontFamily:"Poppins, Inter, sans-serif"}}>
                Dawit Aychluhim
              </h1>
            </motion.div>

            <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.3}}
              className="text-lg md:text-xl font-bold text-white mb-4 h-8 flex items-center gap-1">
              {displayed}
              <span className="inline-block w-0.5 h-5 bg-[#00c97a] animate-pulse ml-0.5"/>
            </motion.div>

            <motion.p initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.4}}
              className="text-[#94a3b8] text-sm md:text-base max-w-md mb-8 leading-relaxed">
              I build modern, scalable and user-friendly web applications<br/>
              with a passion for technology and innovation.
            </motion.p>

            <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.5}}
              className="flex flex-wrap gap-3 mb-8">
              <a href="#projects"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold bg-[#00c97a] hover:bg-[#00a860] text-white transition-all shadow-lg shadow-[#00c97a]/30 hover:-translate-y-0.5 text-sm">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
                View My Projects
              </a>
              <a href="#contact"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold border border-white/25 text-white hover:bg-white/8 hover:border-white/40 transition-all hover:-translate-y-0.5 text-sm">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                Contact Me
              </a>
            </motion.div>

            {/* Social */}
            <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.7}}
              className="flex items-center gap-3">
              {SOCIALS.map(s=>(
                <a key={s.label} href={s.href}
                  target={s.href.startsWith("http")?"_blank":undefined}
                  rel="noopener noreferrer" title={s.label}
                  className="w-10 h-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-[#64748b] hover:border-[#00c97a]/60 hover:bg-[#00c97a]/10 hover:text-[#00c97a] transition-all">
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill={s.fill?"currentColor":"none"} stroke={s.fill?"none":"currentColor"} strokeWidth="2">
                    <path d={s.path}/>
                  </svg>
                </a>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — Photo */}
          <motion.div className="flex-shrink-0 order-1 lg:order-2 self-end"
            initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} transition={{duration:.7,delay:.2}}>
            {/* "Turning Ideas into Reality" */}
            <div className="text-right mb-4 hidden lg:block">
              <p className="text-[#64748b] text-sm italic leading-tight">Turning Ideas</p>
              <p className="text-white text-xl italic font-semibold">into <em className="text-[#00c97a] not-italic font-black underline decoration-wavy">Reality</em></p>
            </div>
            <div className="relative w-72 h-80 md:w-[300px] md:h-[360px] lg:w-[320px] lg:h-[400px]">
              <div className="absolute inset-x-4 -inset-y-2 rounded-3xl bg-[#00c97a]/10 blur-2xl" />
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src="/images/profile/dawit.png"
                  alt="Dawit Aychluhim"
                  fill className="object-cover object-top" priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats bar */}
      <motion.div
        initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.9}}
        className="relative z-10 mt-6 bg-[#0d1f4a]/90 border-t border-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-5 grid grid-cols-2 md:grid-cols-4">
          {STATS.map((s,i)=>(
            <div key={i} className={`flex items-center gap-4 py-2 ${i<3?"border-r border-white/8":""} px-5`}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{backgroundColor:`${s.color}18`}}>
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke={s.color} strokeWidth="1.8">
                  <path d={s.icon} strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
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
