"use client";
import { motion } from "framer-motion";

const CATEGORIES = [
  {
    name: "Frontend",
    skills: [
      { name: "React / Next.js",  level: 92, color: "#61DAFB" },
      { name: "TypeScript",       level: 88, color: "#3178C6" },
      { name: "Tailwind CSS",     level: 95, color: "#06B6D4" },
      { name: "Three.js / R3F",   level: 75, color: "#000000" },
      { name: "Framer Motion",    level: 82, color: "#FF0055" },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "NestJS",           level: 85, color: "#E0234E" },
      { name: "Node.js",          level: 88, color: "#339933" },
      { name: "REST APIs",        level: 90, color: "#FF6B6B" },
      { name: "JWT / Auth",       level: 85, color: "#F7B731" },
    ],
  },
  {
    name: "Database & DevOps",
    skills: [
      { name: "PostgreSQL",       level: 82, color: "#4169E1" },
      { name: "Prisma ORM",       level: 85, color: "#2D3748" },
      { name: "Docker",           level: 75, color: "#2496ED" },
      { name: "Git / GitHub",     level: 92, color: "#F05032" },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="section bg-[#161b22]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#4f7cff] text-sm font-semibold tracking-widest uppercase">What I Know</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3">
            Technical <span className="gradient-text">Skills</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, ci) => (
            <motion.div
              key={cat.name}
              className="glass rounded-2xl p-6 border border-white/5"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1 }}
            >
              <h3 className="text-lg font-bold mb-5 text-white">{cat.name}</h3>
              <div className="space-y-4">
                {cat.skills.map(sk => (
                  <div key={sk.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-[#c9d1d9] font-medium">{sk.name}</span>
                      <span className="text-[#8b949e]">{sk.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#2d3748] overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: sk.color === "#000000" ? "#4f7cff" : sk.color }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${sk.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
