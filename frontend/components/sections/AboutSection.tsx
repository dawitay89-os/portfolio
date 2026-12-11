"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const INFO = [
  { label:"Name",     value:"Dawit Aychluhim"      },
  { label:"Email",    value:"dawitay89@gmail.com"   },
  { label:"Location", value:"Ethiopia"              },
  { label:"Status",   value:"Available for work ✓" },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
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

          {/* LEFT — Photo + info */}
          <motion.div
            initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}>
            <div className="relative w-full max-w-sm mx-auto lg:mx-0 mb-8">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-[#00c97a]/20 to-[#3b82f6]/10 blur-xl"/>
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gray-100 aspect-[4/5]">
                <Image
                  src="/images/profile/dawit.png"
                  alt="Dawit Aychluhim"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-[#00c97a] text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg shadow-[#00c97a]/30 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse"/>
                Available for Work
              </div>
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-2 gap-3 mt-8">
              {INFO.map(i => (
                <div key={i.label} className="bg-[#f8fafc] rounded-xl p-3 border border-gray-100">
                  <p className="text-xs text-[#64748b] mb-0.5">{i.label}</p>
                  <p className="text-sm font-semibold text-[#0a1f4e] leading-tight">{i.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT — Bio + buttons */}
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

            {/* Traits */}
            <div className="space-y-3 mb-8">
              {[
                { icon:"M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z", label:"Problem Solver" },
                { icon:"M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",  label:"Team Player"  },
                { icon:"M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253", label:"Continuous Learner" },
              ].map(t => (
                <div key={t.label} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-[#00c97a]/10 flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#00c97a]" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d={t.icon} strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-[#334155]">{t.label}</span>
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
