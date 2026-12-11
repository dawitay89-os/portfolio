"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

const PROJECTS = [
  {
    id: 1,
    title: "Full-Stack 3D Portfolio",
    slug: "portfolio-website",
    description: "A complete personal portfolio website with an interactive 3D hero, animated sections, and a secure admin dashboard for full content management.",
    longDesc: "Built with Next.js 14, NestJS, PostgreSQL, Prisma ORM and Three.js. Features JWT-authenticated admin panel, Cloudinary media uploads, contact form with email notifications, and full CRUD for all portfolio content.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "Three.js", "Prisma", "Tailwind"],
    github: "https://github.com/dawitay89-os/portfolio",
    live: "#",
    status: "In Progress",
    statusColor: "#f59e0b",
    year: "2026",
  },
  {
    id: 2,
    title: "Expense Tracker",
    slug: "expense-tracker",
    description: "Personal finance management app with categorized spending, interactive charts, budget limits and monthly summary reports.",
    longDesc: "Full-stack app with React frontend and Node.js backend, MongoDB for storage. Includes real-time chart updates, category management, CSV export, and responsive mobile design.",
    tags: ["React", "Node.js", "MongoDB", "Chart.js"],
    github: "https://github.com/dawitay89-os/expense-tracker",
    live: "#",
    status: "Completed",
    statusColor: "#2ecc71",
    year: "2025",
  },
  {
    id: 3,
    title: "Fitness Tracker App",
    slug: "fitness-app",
    description: "Workout and nutrition tracking app with custom exercise plans, daily progress logging, streak counters and performance analytics.",
    longDesc: "Built with React Native and Firebase. Features workout templates, rep/set tracking, calorie counting, weekly progress charts, push notifications and offline support.",
    tags: ["React Native", "Firebase", "TypeScript", "Expo"],
    github: "https://github.com/dawitay89-os/my_fitnes_app",
    live: "#",
    status: "Completed",
    statusColor: "#2ecc71",
    year: "2025",
  },
  {
    id: 4,
    title: "Personal Habit Tracker",
    slug: "personal-tracking",
    description: "Habit and goal tracking application with daily reminders, streak counters, progress visualization and weekly review summaries.",
    longDesc: "Next.js full-stack app with Prisma and PostgreSQL. Includes customizable habit categories, heatmap calendar view, streak tracking, email reminders and detailed analytics dashboard.",
    tags: ["Next.js", "Prisma", "PostgreSQL", "TypeScript"],
    github: "https://github.com/dawitay89-os/Personal-_tracking",
    live: "#",
    status: "Completed",
    statusColor: "#2ecc71",
    year: "2025",
  },
];

const ALL_TAGS = ["All", "Next.js", "React", "NestJS", "Node.js", "PostgreSQL", "MongoDB", "TypeScript"];

export default function ProjectsSection() {
  const [filter,   setFilter]   = useState("All");
  const [expanded, setExpanded] = useState<number | null>(null);

  const filtered = filter === "All"
    ? PROJECTS
    : PROJECTS.filter(p => p.tags.some(t => t === filter));

  return (
    <section id="projects" className="section bg-[#0d1117]">
      <div className="max-w-5xl mx-auto px-6">

        {/* Heading */}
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
          <p className="text-[#8b949e] mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            A selection of projects I&apos;ve built — from full-stack web apps to mobile applications.
          </p>
        </motion.div>

        {/* Filter chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {ALL_TAGS.map(tag => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                filter === tag
                  ? "bg-[#4f7cff] text-white shadow-lg shadow-[#4f7cff]/25"
                  : "bg-white/5 text-[#8b949e] hover:bg-white/10 border border-white/8"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Project list */}
        <div className="space-y-4">
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div
                className={`glass rounded-2xl border transition-all duration-300 overflow-hidden cursor-pointer ${
                  expanded === p.id
                    ? "border-[#4f7cff]/40 shadow-lg shadow-[#4f7cff]/10"
                    : "border-white/5 hover:border-white/15"
                }`}
                onClick={() => setExpanded(expanded === p.id ? null : p.id)}
              >
                {/* Row */}
                <div className="flex items-center gap-5 p-5">

                  {/* Number */}
                  <span className="hidden sm:flex w-10 h-10 rounded-xl bg-[#4f7cff]/10 border border-[#4f7cff]/20 items-center justify-center text-sm font-black text-[#4f7cff] flex-shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Thumbnail */}
                  <div className="relative w-20 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-gradient-to-br from-[#1c2230] to-[#0d1117] hidden md:block">
                    <Image
                      src={`/images/projects/${p.slug}-thumb.svg`}
                      alt={p.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-bold text-white text-base">{p.title}</h3>
                      <span
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: `${p.statusColor}18`, color: p.statusColor, border: `1px solid ${p.statusColor}30` }}
                      >
                        {p.status}
                      </span>
                      <span className="text-[10px] text-[#8b949e] ml-auto hidden sm:block">{p.year}</span>
                    </div>
                    <p className="text-sm text-[#8b949e] leading-snug line-clamp-1">{p.description}</p>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {p.tags.slice(0, 4).map(t => (
                        <span key={t} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-[#8b949e] border border-white/5">
                          {t}
                        </span>
                      ))}
                      {p.tags.length > 4 && (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-[#8b949e]">
                          +{p.tags.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Links + expand */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-[#8b949e] hover:text-white hover:border-white/25 transition-all text-xs font-medium"
                    >
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                      </svg>
                      Code
                    </a>
                    <a
                      href={p.live}
                      onClick={e => e.stopPropagation()}
                      className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#4f7cff]/10 border border-[#4f7cff]/20 text-[#4f7cff] hover:bg-[#4f7cff]/20 transition-all text-xs font-medium"
                    >
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                      </svg>
                      Live
                    </a>
                    {/* Expand chevron */}
                    <span className={`w-7 h-7 rounded-lg border border-white/8 flex items-center justify-center transition-all ${expanded === p.id ? "bg-[#4f7cff]/15 border-[#4f7cff]/30 text-[#4f7cff]" : "text-[#8b949e]"}`}>
                      <svg viewBox="0 0 24 24" className={`w-4 h-4 transition-transform ${expanded === p.id ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 9l-7 7-7-7"/>
                      </svg>
                    </span>
                  </div>
                </div>

                {/* Expanded detail */}
                {expanded === p.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="border-t border-white/5 px-5 py-4 bg-white/[0.02]"
                  >
                    <p className="text-sm text-[#8b949e] leading-relaxed mb-4">{p.longDesc}</p>
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map(t => (
                        <span key={t} className="text-xs px-2.5 py-1 rounded-lg bg-[#4f7cff]/8 text-[#4f7cff] border border-[#4f7cff]/15 font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-3 mt-4">
                      <a href={p.github} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 text-[#8b949e] hover:text-white text-sm font-medium transition-colors">
                        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                        </svg>
                        View on GitHub
                      </a>
                      <a href={p.live}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#4f7cff] hover:bg-[#6b93ff] text-white text-sm font-medium transition-colors">
                        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                        </svg>
                        View Live
                      </a>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
