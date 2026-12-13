"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

const PROJECTS = [
  {
    id: 1, title: "Qalnet Dashboard", slug: "qalnet-dashboard", thumb: "/images/projects/qalnet-dashboard-thumb.png", year: "2026", status: "Completed", statusColor: "#00c97a", category: "Web Applications",
    desc: "Comprehensive admin dashboard with real-time analytics, authentication and role management.",
    longDesc: "Built with Next.js 14, NestJS and PostgreSQL. Features JWT auth, real-time charts, user management, audit logs and responsive design.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "Tailwind", "Prisma"], github: "https://github.com/dawitay89-os/portfolio", live: "#"
  },
  {
    id: 2, title: "Fertilizer Distribution", slug: "fertilizer-system", year: "2025", status: "Completed", statusColor: "#00c97a", category: "Web Applications",
    desc: "Web and mobile system for fertilizer distribution and inventory monitoring in Ethiopia.",
    longDesc: "Full-stack system with React frontend, NestJS API and PostgreSQL. Includes stock tracking, distribution management, reports and mobile app.",
    tags: ["React", "NestJS", "PostgreSQL", "React Native"], github: "https://github.com/dawitay89-os/portfolio", live: "#"
  },
  {
    id: 3, title: "Sheber Berenta Hospital", slug: "hospital-website", year: "2025", status: "Completed", statusColor: "#00c97a", category: "Web Applications",
    desc: "Modern hospital website with online appointment booking and patient management.",
    longDesc: "Built with Next.js, Tailwind CSS and Node.js. Features appointment booking, doctor profiles, service listings and admin panel.",
    tags: ["Next.js", "Tailwind CSS", "Node.js"], github: "https://github.com/dawitay89-os/portfolio", live: "#"
  },
  {
    id: 4, title: "Fitness Tracker", slug: "fitness-app", year: "2025", status: "Completed", statusColor: "#00c97a", category: "Mobile Applications",
    desc: "Workout tracking app with custom exercise plans, nutrition logging and analytics.",
    longDesc: "React Native + Firebase app with workout templates, calorie tracking, progress charts, push notifications and offline support.",
    tags: ["React Native", "Firebase", "TypeScript"], github: "https://github.com/dawitay89-os/my_fitnes_app", live: "#"
  },
];

const FILTERS = ["All", "Web Applications", "Mobile Applications", "Other Projects"];

export default function ProjectsSection() {
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState<number | null>(null);

  const visible = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="projects" className="bg-[#f8fafc] py-20">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-8 h-0.5 bg-[#00c97a]" />
            <span className="text-[#00c97a] text-sm font-semibold">My Work</span>
            <div className="w-8 h-0.5 bg-[#00c97a]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#0a1f4e]">
            All <span className="text-[#00c97a]">Projects</span>
          </h2>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${filter === f
                ? "bg-[#0a1f4e] text-white border-[#0a1f4e] shadow-md"
                : "bg-white text-[#475569] border-gray-200 hover:border-[#0a1f4e] hover:text-[#0a1f4e]"
                }`}>
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {visible.map((p, i) => (
            <motion.div key={p.id}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}>
              <div
                className={`bg-white rounded-2xl border overflow-hidden cursor-pointer transition-all hover:shadow-md ${expanded === p.id ? "border-[#00c97a]/40 shadow-md" : "border-gray-100"}`}
                onClick={() => setExpanded(expanded === p.id ? null : p.id)}>
                <div className="flex items-center gap-4 p-5">
                  {/* Thumbnail */}
                  <div className="relative w-20 h-16 rounded-xl overflow-hidden flex-shrink-0 hidden sm:block">
                    <Image src={p.thumb ?? `/images/projects/${p.slug}-thumb.svg`} alt={p.title} fill className={p.thumb ? "object-contain" : "object-cover"} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h3 className="font-bold text-[#0a1f4e] text-base">{p.title}</h3>
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full"
                        style={{ backgroundColor: `${p.statusColor}15`, color: p.statusColor, border: `1px solid ${p.statusColor}30` }}>
                        {p.status}
                      </span>
                    </div>
                    <p className="text-sm text-[#64748b] line-clamp-1 mb-2">{p.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.slice(0, 3).map(t => (
                        <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-[#f0fdf4] text-[#166534] font-medium border border-[#bbf7d0]">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <a href={p.github} target="_blank" rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-200 text-[#475569] hover:border-[#0a1f4e] hover:text-[#0a1f4e] text-xs font-medium transition-all">
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      Code
                    </a>
                    <span className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all border ${expanded === p.id ? "bg-[#00c97a]/10 border-[#00c97a]/30 text-[#00c97a]" : "border-gray-200 text-[#94a3b8]"}`}>
                      <svg viewBox="0 0 24 24" className={`w-4 h-4 transition-transform ${expanded === p.id ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </div>
                </div>

                {expanded === p.id && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="border-t border-gray-100 px-5 py-4 bg-[#f8fafc]">
                    <p className="text-sm text-[#64748b] leading-relaxed mb-4">{p.longDesc}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {p.tags.map(t => (
                        <span key={t} className="text-xs px-3 py-1 rounded-full bg-[#f0fdf4] text-[#166534] border border-[#bbf7d0] font-medium">{t}</span>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <a href={p.github} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-[#475569] hover:border-[#0a1f4e] hover:text-[#0a1f4e] text-sm font-medium transition-all">
                        GitHub →
                      </a>
                      <a href={p.live}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0a1f4e] hover:bg-[#0d2a6e] text-white text-sm font-semibold transition-colors">
                        Live Demo ↗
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
