"use client";
import { motion } from "framer-motion";

const EXPERIENCE = [
  {
    company:"Qalnet Technologies",   role:"Full Stack Developer",
    period:"2023 — Present",         type:"Full-time",
    desc:"Built and maintained the Qalnet admin dashboard and core platform features using Next.js, NestJS and PostgreSQL. Delivered real-time analytics, authentication systems and API integrations.",
    techs:["Next.js","NestJS","PostgreSQL","Tailwind","Prisma"],
    current:true,
  },
  {
    company:"Freelance",             role:"Full Stack Developer",
    period:"2022 — 2023",            type:"Freelance",
    desc:"Developed web applications for clients including hospital systems, distribution platforms and business dashboards. Handled full project lifecycle from design to deployment.",
    techs:["React","Node.js","MongoDB","Express","Tailwind"],
    current:false,
  },
];

const EDUCATION = [
  {
    school:"Addis Ababa University", degree:"B.Sc. Computer Science",
    period:"2019 — 2023",
    desc:"Focused on software engineering, algorithms, data structures, database systems and web development. Graduated with strong foundation in computer science fundamentals.",
  },
];

const CERTS = [
  { name:"Meta Front-End Developer",   issuer:"Coursera / Meta",   year:"2023" },
  { name:"Node.js Developer Cert",     issuer:"OpenJS Foundation", year:"2022" },
  { name:"PostgreSQL Administration",  issuer:"Udemy",             year:"2022" },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="bg-[#071330] py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
          className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-8 h-0.5 bg-[#00c97a]"/>
            <span className="text-[#00c97a] text-sm font-semibold">My Journey</span>
            <div className="w-8 h-0.5 bg-[#00c97a]"/>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Experience &amp; <span className="text-[#00c97a]">Education</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Work Experience */}
          <div>
            <div className="flex items-center gap-3 mb-7">
              <div className="w-10 h-10 rounded-xl bg-[#00c97a]/15 border border-[#00c97a]/25 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#00c97a]" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white">Work Experience</h3>
            </div>

            <div className="relative pl-6 border-l-2 border-[#00c97a]/20 space-y-6">
              {EXPERIENCE.map((e,i) => (
                <motion.div key={i} className="relative"
                  initial={{ opacity:0, x:-20 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ delay:i*.1 }}>
                  <div className={`absolute -left-[29px] top-2 w-4 h-4 rounded-full border-2 ${e.current ? "bg-[#00c97a] border-[#00c97a]" : "bg-[#071330] border-[#00c97a]/50"}`}/>
                  <div className="bg-[#0d2050]/60 rounded-2xl p-5 border border-white/5 hover:border-[#00c97a]/20 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-bold text-white text-base">{e.role}</h4>
                        <p className="text-[#00c97a] text-sm font-medium">{e.company}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        {e.current && (
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold bg-[#00c97a]/15 text-[#00c97a] px-2.5 py-1 rounded-full border border-[#00c97a]/25">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00c97a] animate-pulse"/>Current
                          </span>
                        )}
                        <span className="text-[11px] text-[#475569] bg-white/5 px-2 py-0.5 rounded-full">{e.period}</span>
                      </div>
                    </div>
                    <span className="inline-block text-[10px] text-[#64748b] mb-3">{e.type}</span>
                    <p className="text-sm text-[#94a3b8] leading-relaxed mb-3">{e.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {e.techs.map(t => (
                        <span key={t} className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#00c97a]/10 text-[#00c97a] border border-[#00c97a]/20 font-medium">{t}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education + Certifications */}
          <div className="space-y-10">
            {/* Education */}
            <div>
              <div className="flex items-center gap-3 mb-7">
                <div className="w-10 h-10 rounded-xl bg-[#3b82f6]/15 border border-[#3b82f6]/25 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#3b82f6]" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Education</h3>
              </div>
              <div className="relative pl-6 border-l-2 border-[#3b82f6]/20 space-y-5">
                {EDUCATION.map((e,i) => (
                  <motion.div key={i} className="relative"
                    initial={{ opacity:0, x:-20 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}>
                    <div className="absolute -left-[29px] top-2 w-4 h-4 rounded-full bg-[#3b82f6] border-2 border-[#3b82f6]"/>
                    <div className="bg-[#0d2050]/60 rounded-2xl p-5 border border-white/5 hover:border-[#3b82f6]/20 transition-colors">
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="font-bold text-white text-base">{e.degree}</h4>
                        <span className="text-[11px] text-[#64748b] bg-white/5 px-2 py-0.5 rounded-full">{e.period}</span>
                      </div>
                      <p className="text-[#3b82f6] text-sm font-medium mb-2">{e.school}</p>
                      <p className="text-sm text-[#94a3b8] leading-relaxed">{e.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#f59e0b]/15 border border-[#f59e0b]/25 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#f59e0b]" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Certifications</h3>
              </div>
              <div className="space-y-3">
                {CERTS.map((c,i) => (
                  <motion.div key={i}
                    className="flex items-center gap-4 bg-[#0d2050]/60 rounded-xl p-4 border border-white/5 hover:border-[#f59e0b]/20 transition-colors"
                    initial={{ opacity:0, y:10 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*.08 }}>
                    <div className="w-9 h-9 rounded-lg bg-[#f59e0b]/15 flex items-center justify-center flex-shrink-0">
                      <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#f59e0b]" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white leading-tight">{c.name}</p>
                      <p className="text-xs text-[#64748b]">{c.issuer}</p>
                    </div>
                    <span className="text-xs text-[#f59e0b] font-semibold flex-shrink-0">{c.year}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
