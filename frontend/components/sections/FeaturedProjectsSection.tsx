"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const FEATURED = [
  {
    title: "Sheber Berenta Hospital",
    slug: "hospital-website",
    thumb: "/images/projects/hospital-website-thumb.png",
    desc: "A modern hospital website with online patient registration and appointment system.",
    tags: ["Next.js", "NestJS", "PostgreSQL"],
    github: "https://github.com/dawitay89-os/my_fitnes_app",
    live: "#",
  },
  {
    title: "Fertilizer Distribution System",
    slug: "fertilizer-system",
    desc: "A smart system for fertilizer distribution and stock monitoring in Ethiopia.",
    tags: ["React", "NestJS", "PostgreSQL"],
    github: "https://github.com/dawitay89-os/expense-tracker",
    live: "#",
  },
  {
    title: "Qalnet Platform",
    slug: "qalnet-dashboard",
    thumb: "/images/projects/qalnet-dashboard-thumb.png",
    desc: "A digital platform for community management and services.",
    tags: ["Next.js", "Node.js", "MongoDB"],
    github: "https://github.com/dawitay89-os/portfolio",
    live: "#",
  },
];

export default function FeaturedProjectsSection() {
  return (
    <section id="featured" className="bg-white py-12 px-6">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-black text-[#0a1f4e] leading-tight">
              <span className="text-[#00c97a]">Featured</span> Projects
            </h2>
            <p className="text-[#64748b] text-sm mt-1">Some of my recent work</p>
          </div>
          <a href="#projects"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border-2 border-[#0a1f4e] text-[#0a1f4e] text-sm font-semibold hover:bg-[#0a1f4e] hover:text-white transition-all whitespace-nowrap">
            View All
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>

        {/* Vertical list */}
        <div className="flex flex-col gap-6">
          {FEATURED.map((p, i) => (
            <motion.div key={p.slug}
              className="rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all overflow-hidden group bg-white"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}
              whileHover={{ y: -2 }}>

              {/* Full-width image on top — only when there is a real screenshot */}
              {p.thumb ? (
                <div className="w-full overflow-hidden">
                  <Image
                    src={p.thumb}
                    alt={p.title}
                    width={1672}
                    height={941}
                    className="w-full h-auto group-hover:scale-[1.02] transition-transform duration-500"
                    sizes="(max-width: 896px) 100vw, 896px"
                  />
                </div>
              ) : (
                /* SVG placeholder stays as a small side strip for projects without a real screenshot */
                <div className="relative w-full h-32 overflow-hidden bg-gradient-to-br from-[#0a1f4e] to-[#1a3a7a]">
                  <Image
                    src={`/images/projects/${p.slug}-thumb.svg`}
                    alt={p.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              {/* Content */}
              <div className="p-6">
                <h3 className="font-bold text-[#0a1f4e] text-lg mb-1">{p.title}</h3>
                <p className="text-[#64748b] text-sm leading-relaxed mb-4">{p.desc}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {p.tags.map(t => (
                    <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-[#f0fdf4] text-[#166534] font-medium border border-[#bbf7d0]">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-5 text-sm font-semibold">
                  <a href={p.live}
                    className="inline-flex items-center gap-1.5 text-[#00c97a] hover:underline">
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                    </svg>
                    Live Demo
                  </a>
                  <a href={p.github} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#475569] hover:text-[#0a1f4e]">
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                    GitHub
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
