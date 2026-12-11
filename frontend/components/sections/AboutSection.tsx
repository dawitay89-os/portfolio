"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const SKILLS = [
  { name:"React / Next.js",  pct:92, color:"#00c97a" },
  { name:"TypeScript",       pct:88, color:"#3b82f6" },
  { name:"NestJS / Node.js", pct:85, color:"#00c97a" },
  { name:"PostgreSQL",       pct:82, color:"#3b82f6" },
  { name:"Tailwind CSS",     pct:95, color:"#00c97a" },
  { name:"Three.js / R3F",   pct:72, color:"#3b82f6" },
];

const INFO = [
  { label:"Name",     value:"Dawit Aychluhim"       },
  { label:"Email",    value:"dawitay89@gmail.com"    },
  { label:"Location", value:"Ethiopia"               },
  { label:"Status",   value:"Available for work ✓"  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section label */}
        <motion.div
          initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
          className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-8 h-0.5 bg-[#00c97a]"/>
            <span className="text-[#00c97a] text-sm font-semibold">About Me</span>
            <div className="w-8 h-0.5 bg-[#00c97a]"/>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#0a1f4e]">
            Who I <span className="text-[#00c97a]">Am</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* LEFT — Photo + info table */}
          <motion.div
            initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}>
            <div className="relative w-full max-w-sm mx-auto lg:mx-0 mb-8">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-[#00c97a]/20 to-[#3b82f6]/10 blur-xl"/>
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gray-100 aspect-[4/5]">
                <Image src="/images/profile/dawit.png" alt="Dawit Aychluhim"
                  fill className="object-cover object-top"/>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-[#00c97a] text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg shadow-[#00c97a]/30 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse"/>
                Available for Work
              </div>
            </div>

            {/* Info list */}
            <div className="grid grid-cols-2 gap-3 mt-8">
              {INFO.map(i => (
                <div key={i.label} className="bg-[#f8fafc] rounded-xl p-3 border border-gray-100">
                  <p className="text-xs text-[#64748b] mb-0.5">{i.label}</p>
                  <p className="text-sm font-semibold text-[#0a1f4e] leading-tight">{i.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT — Bio + skills */}
          <motion.div
            initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ delay:0.1 }}>
            <h3 className="text-2xl font-black text-[#0a1f4e] mb-4">Full Stack Developer</h3>
            <p className="text-[#64748b] leading-relaxed mb-4 text-base">
              I&apos;m a passionate full-stack developer based in Ethiopia with a deep love for building
              modern, scalable web applications. I specialize in React/Next.js frontends and NestJS
              backends with PostgreSQL and Prisma for data persistence.
            </p>
            <p className="text-[#64748b] leading-relaxed mb-8 text-base">
              I love turning complex problems into elegant solutions, and I&apos;m always learning
              new technologies to stay ahead in the ever-evolving world of web development.
            </p>

            {/* Skills bars */}
            <h4 className="text-base font-bold text-[#0a1f4e] mb-5 flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#00c97a]" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
              Technical Skills
            </h4>
            <div className="space-y-4 mb-8">
              {SKILLS.map(s => (
                <div key={s.name}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium text-[#334155]">{s.name}</span>
                    <span className="text-[#64748b] font-semibold">{s.pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${s.color}, ${s.color}cc)` }}
                      initial={{ width:0 }}
                      whileInView={{ width:`${s.pct}%` }}
                      viewport={{ once:true }}
                      transition={{ duration:1.2, ease:"easeOut", delay:0.2 }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { v:"5+",   l:"Projects"       },
                { v:"100%", l:"Satisfaction"   },
                { v:"15+",  l:"Technologies"   },
              ].map(s => (
                <div key={s.l} className="text-center p-4 rounded-2xl bg-[#f8fafc] border border-gray-100">
                  <div className="text-2xl font-black text-[#00c97a]">{s.v}</div>
                  <div className="text-xs text-[#64748b] mt-1">{s.l}</div>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <a href="#contact"
                className="px-6 py-3 rounded-full bg-[#0a1f4e] hover:bg-[#0d2a6e] text-white text-sm font-semibold transition-colors shadow-lg">
                Get In Touch
              </a>
              <a href="/cv/Dawit_Aychluhim_CV.pdf" download
                className="px-6 py-3 rounded-full border-2 border-[#00c97a] text-[#00c97a] hover:bg-[#00c97a] hover:text-white text-sm font-semibold transition-all">
                Download CV
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
