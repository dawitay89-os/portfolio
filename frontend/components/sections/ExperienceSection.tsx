"use client";
import { motion } from "framer-motion";

const EXPERIENCE = [
  {
    company:    "Freelance",
    role:       "Full Stack Developer",
    period:     "2022 — Present",
    type:       "Freelance",
    desc:       "Building full-stack web applications for clients using React, Next.js, NestJS and PostgreSQL. Delivering responsive, performant and accessible UIs.",
    techs:      ["React","Next.js","NestJS","PostgreSQL","Tailwind"],
    current:    true,
  },
  {
    company:    "Open Source",
    role:       "Frontend Developer",
    period:     "2021 — 2022",
    type:       "Volunteer",
    desc:       "Contributed to open source React projects. Improved UI components, wrote documentation and fixed accessibility issues.",
    techs:      ["React","TypeScript","CSS"],
    current:    false,
  },
];

const EDUCATION = [
  {
    school:   "University",
    degree:   "B.Sc. Computer Science",
    period:   "2019 — 2023",
    desc:     "Focused on software engineering, algorithms, data structures, and web development.",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="section bg-[#161b22]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#4f7cff] text-sm font-semibold tracking-widest uppercase">My Journey</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3">
            Experience &amp; <span className="gradient-text">Education</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Experience */}
          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="text-[#4f7cff]">💼</span> Work Experience
            </h3>
            <div className="relative pl-5 border-l border-[#2d3748] space-y-6">
              {EXPERIENCE.map((e, i) => (
                <motion.div
                  key={i}
                  className="relative"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className={`absolute -left-[21px] top-1 w-3 h-3 rounded-full border-2 ${
                    e.current ? "bg-[#4f7cff] border-[#4f7cff]" : "bg-[#2d3748] border-[#4f7cff]"
                  }`} />
                  <div className="glass rounded-xl p-4 border border-white/5">
                    <div className="flex items-start justify-between mb-1">
                      <span className="font-bold text-white">{e.role}</span>
                      {e.current && <span className="text-xs bg-[#4f7cff]/20 text-[#4f7cff] px-2 py-0.5 rounded-full">Current</span>}
                    </div>
                    <div className="text-sm text-[#4f7cff] mb-1">{e.company}</div>
                    <div className="text-xs text-[#8b949e] mb-3">{e.period} · {e.type}</div>
                    <p className="text-sm text-[#8b949e] leading-relaxed mb-3">{e.desc}</p>
                    <div className="flex flex-wrap gap-1">
                      {e.techs.map(t => (
                        <span key={t} className="text-xs px-1.5 py-0.5 rounded bg-white/5 text-[#8b949e]">{t}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="text-[#8b5cf6]">🎓</span> Education
            </h3>
            <div className="relative pl-5 border-l border-[#2d3748] space-y-6">
              {EDUCATION.map((e, i) => (
                <motion.div
                  key={i}
                  className="relative"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-[#8b5cf6] border-2 border-[#8b5cf6]" />
                  <div className="glass rounded-xl p-4 border border-white/5">
                    <div className="font-bold text-white mb-1">{e.degree}</div>
                    <div className="text-sm text-[#8b5cf6] mb-1">{e.school}</div>
                    <div className="text-xs text-[#8b949e] mb-3">{e.period}</div>
                    <p className="text-sm text-[#8b949e] leading-relaxed">{e.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
