"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const PROJECTS = [
  {
    title: "Portfolio Website",
    desc: "Full-stack 3D interactive portfolio with Next.js, NestJS, PostgreSQL, Three.js and a secure admin dashboard.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "Three.js", "Prisma"],
    github: "https://github.com/dawitay89-os/Personal-portfolio",
    live: "#",
    status: "In Progress",
    statusColor: "#F7B731",
    emoji: "🌐",
  },
  {
    title: "Expense Tracker",
    desc: "Personal finance tracking app with categorized spending, charts and monthly reports.",
    tags: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/dawitay89-os/expense-tracker",
    live: "#",
    status: "Completed",
    statusColor: "#2ecc71",
    emoji: "💰",
  },
  {
    title: "Fitness App",
    desc: "Workout tracking app with custom exercise plans, progress tracking and nutrition logging.",
    tags: ["React Native", "Firebase", "TypeScript"],
    github: "https://github.com/dawitay89-os/my_fitnes_app",
    live: "#",
    status: "Completed",
    statusColor: "#2ecc71",
    emoji: "💪",
  },
  {
    title: "Personal Tracking",
    desc: "Habit and goal tracking application with daily reminders and streak counters.",
    tags: ["Next.js", "Prisma", "PostgreSQL"],
    github: "https://github.com/dawitay89-os/Personal-_tracking",
    live: "#",
    status: "Completed",
    statusColor: "#2ecc71",
    emoji: "📊",
  },
];

const ALL_TAGS = ["All", "Next.js", "React", "NestJS", "Node.js", "PostgreSQL", "MongoDB", "TypeScript"];

export default function ProjectsSection() {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All"
    ? PROJECTS
    : PROJECTS.filter(p => p.tags.includes(filter));

  return (
    <section id="projects" className="section bg-[#0d1117]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-[#4f7cff] text-sm font-semibold tracking-widest uppercase">My Work</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {ALL_TAGS.map(tag => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                filter === tag
                  ? "bg-[#4f7cff] text-white shadow-lg shadow-[#4f7cff]/25"
                  : "bg-white/5 text-[#8b949e] hover:bg-white/10 border border-white/5"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((p, i) => (
            <motion.div
              key={p.title}
              className="glass rounded-2xl overflow-hidden border border-white/5 hover:border-[#4f7cff]/30 transition-all group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              {/* Thumbnail */}
              <div className="h-44 bg-gradient-to-br from-[#1c2230] to-[#161b22] flex items-center justify-center text-6xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#4f7cff]/5 to-[#8b5cf6]/5 group-hover:opacity-100 opacity-0 transition-opacity" />
                {p.emoji}
                <span
                  className="absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{ backgroundColor: `${p.statusColor}20`, color: p.statusColor }}
                >
                  {p.status}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold mb-2">{p.title}</h3>
                <p className="text-sm text-[#8b949e] leading-relaxed mb-4">{p.desc}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tags.map(t => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded bg-[#4f7cff]/10 text-[#4f7cff] border border-[#4f7cff]/20">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 rounded-lg text-sm font-medium text-center border border-white/10 hover:bg-white/5 transition-colors text-[#8b949e] hover:text-white"
                  >
                    GitHub →
                  </a>
                  <a
                    href={p.live}
                    className="flex-1 py-2 rounded-lg text-sm font-medium text-center bg-[#4f7cff]/10 hover:bg-[#4f7cff]/20 transition-colors text-[#4f7cff] border border-[#4f7cff]/20"
                  >
                    Live Demo ↗
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
