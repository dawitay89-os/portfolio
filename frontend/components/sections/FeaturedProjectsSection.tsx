"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const FILTERS = [
  { label: "All Projects",       icon: `<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`, value: "all"              },
  { label: "Web Applications",   icon: `<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>`, value: "web"              },
  { label: "Mobile Applications", icon: `<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/></svg>`,                                                                                                                                                       value: "mobile"            },
  { label: "Other Projects",     icon: `<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`,                                                                                                                                                   value: "other"             },
];

const PROJECTS = [
  {
    title:   "Qalnet Dashboard",
    thumb:   "/images/projects/qalnet-dashboard-thumb.svg",
    desc:    "A comprehensive admin dashboard for Qalnet with secure authentication and real-time analytics.",
    tags:    ["Next.js", "NestJS", "PostgreSQL"],
    github:  "https://github.com/dawitay89-os/portfolio",
    live:    "#",
    category:"web",
  },
  {
    title:   "Fertilizer Distribution System",
    thumb:   "/images/projects/fertilizer-system-thumb.svg",
    desc:    "A web and mobile system for fertilizer distribution and stock monitoring in Ethiopia.",
    tags:    ["React", "NestJS", "PostgreSQL"],
    github:  "https://github.com/dawitay89-os/expense-tracker",
    live:    "#",
    category:"web",
  },
  {
    title:   "Sheber Berenta Hospital",
    thumb:   "/images/projects/hospital-website-thumb.svg",
    desc:    "A modern hospital website with online services and appointment system.",
    tags:    ["Next.js", "Tailwind CSS", "Node.js"],
    github:  "https://github.com/dawitay89-os/my_fitnes_app",
    live:    "#",
    category:"web",
  },
];

export default function FeaturedProjectsSection() {
  const [active, setActive] = useState("all");

  const filtered = active === "all"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === active);

  return (
    <section id="featured" className="bg-white">

      {/* ── Hero banner ── */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#0a1f4e] via-[#0d2a6e] to-[#0a1f4e] min-h-[220px]">
        {/* Background desk/laptop image feel */}
        <div className="absolute inset-0 opacity-15"
          style={{backgroundImage:"url('/images/projects/portfolio-website-thumb.svg')",backgroundSize:"cover",backgroundPosition:"right center"}}/>
        {/* Green code bracket decoration */}
        <div className="absolute right-[18%] top-1/2 -translate-y-1/2 opacity-20">
          <svg viewBox="0 0 120 120" className="w-40 h-40 text-[#00c97a]" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M40 20 L10 60 L40 100"/><path d="M80 20 L110 60 L80 100"/>
          </svg>
        </div>
        {/* Right side: laptop glow */}
        <div className="absolute right-10 top-0 bottom-0 w-80 opacity-30">
          <div className="w-full h-full bg-gradient-to-l from-[#00c97a]/20 to-transparent"/>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-8 py-12">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-0.5 bg-[#00c97a]"/>
            <span className="text-[#00c97a] text-sm font-semibold">My Projects</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
            Featured <span className="text-[#00c97a]">Projects</span>
          </h2>
          <p className="text-[#94a3b8] text-sm md:text-base max-w-md leading-relaxed">
            A collection of my recent work showcasing my skills and passion<br className="hidden md:block"/>
            for building innovative solutions.
          </p>
        </div>
      </div>

      {/* ── Filter tabs ── */}
      <div className="bg-white border-b border-gray-100 py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-3">
          {FILTERS.map(f => (
            <button
              key={f.value}
              onClick={() => setActive(f.value)}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold border transition-all ${
                active === f.value
                  ? "bg-[#0a1f4e] text-white border-[#0a1f4e] shadow-md"
                  : "bg-white text-[#475569] border-gray-200 hover:border-[#0a1f4e] hover:text-[#0a1f4e]"
              }`}
              dangerouslySetInnerHTML={{ __html: `<span class="flex items-center gap-2">${f.icon}<span>${f.label}</span></span>` }}
            />
          ))}
        </div>
      </div>

      {/* ── Project cards ── */}
      <div className="bg-white py-10 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
          {filtered.map((p, i) => (
            <motion.div
              key={p.title}
              className="rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all overflow-hidden group bg-white"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              {/* Thumbnail */}
              <div className="relative h-48 overflow-hidden bg-[#f8fafc]">
                <Image
                  src={p.thumb}
                  alt={p.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-bold text-[#0a1f4e] text-base mb-2">{p.title}</h3>
                <p className="text-[#64748b] text-sm leading-relaxed mb-4">{p.desc}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {p.tags.map(t => (
                    <span key={t}
                      className="text-xs px-3 py-1 rounded-full bg-[#f0fdf4] text-[#166534] font-medium border border-[#bbf7d0]">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Footer row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <a href={p.live}
                      className="inline-flex items-center gap-1.5 text-[#00c97a] text-sm font-semibold hover:underline">
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
                      </svg>
                      Live Demo
                    </a>
                    <a href={p.github} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#475569] text-sm font-semibold hover:text-[#0a1f4e]">
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                      </svg>
                      GitHub Repository
                    </a>
                  </div>
                  <a href={p.live}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0a1f4e] hover:bg-[#0d2a6e] text-white text-xs font-bold transition-all">
                    View Details
                    <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Have a Project in Mind? CTA banner ── */}
      <div className="mx-6 mb-8 max-w-7xl lg:mx-auto">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0a1f4e] via-[#0d2a6e] to-[#0d3060] px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-5">
          {/* Green wave bg */}
          <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-20">
            <svg viewBox="0 0 200 100" className="w-full h-full" preserveAspectRatio="none">
              <path d="M0,50 C50,20 100,80 150,40 C180,20 200,50 200,50 L200,100 L0,100 Z" fill="#00c97a"/>
            </svg>
          </div>
          <div className="flex items-center gap-5 relative z-10">
            {/* Handshake icon circle */}
            <div className="w-14 h-14 rounded-full bg-[#00c97a]/20 border border-[#00c97a]/30 flex items-center justify-center flex-shrink-0">
              <svg viewBox="0 0 24 24" className="w-7 h-7 text-[#00c97a]" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
              </svg>
            </div>
            <div>
              <h3 className="text-white font-black text-xl md:text-2xl leading-tight">Have a Project in Mind?</h3>
              <p className="text-[#94a3b8] text-sm mt-1">Let&apos;s work together to turn your ideas into reality.</p>
            </div>
          </div>
          <a href="#contact"
            className="relative z-10 inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#00c97a] hover:bg-[#00a860] text-white font-bold text-sm transition-all shadow-lg shadow-[#00c97a]/30 hover:-translate-y-0.5 flex-shrink-0">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
            Contact Me
          </a>
        </div>
      </div>

    </section>
  );
}
