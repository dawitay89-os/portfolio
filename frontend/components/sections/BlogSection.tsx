"use client";
import { motion } from "framer-motion";

const POSTS = [
  {
    title: "Building a 3D Portfolio with React Three Fiber",
    excerpt: "How I created an interactive 3D hero section using Three.js and React Three Fiber with optimised performance.",
    tags: ["Three.js", "React", "3D"],
    date: "Dec 2026",
    readTime: 8,
    color: "#00c97a",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 3l1.5 3 3.5.5-2.5 2.5.5 3.5L12 11l-3 1.5.5-3.5L7 6.5l3.5-.5L12 3z" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
  {
    title: "Full-Stack Auth with NestJS + JWT",
    excerpt: "A complete guide to implementing secure authentication in NestJS using JWT, bcrypt and Passport strategies.",
    tags: ["NestJS", "Auth", "JWT"],
    date: "Nov 2026",
    readTime: 12,
    color: "#3b82f6",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: "Prisma ORM — The PostgreSQL Developer Experience",
    excerpt: "Why Prisma has become my go-to ORM for PostgreSQL projects — schema migrations, type safety and seeding.",
    tags: ["Prisma", "PostgreSQL", "ORM"],
    date: "Oct 2026",
    readTime: 6,
    color: "#8b5cf6",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4.03 3-9 3S3 13.66 3 12" />
        <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
  },
];

export default function BlogSection() {
  return (
    <section id="blog" className="bg-[#f8fafc] py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-8 h-0.5 bg-[#00c97a]" />
            <span className="text-[#00c97a] text-sm font-semibold">Writing</span>
            <div className="w-8 h-0.5 bg-[#00c97a]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#0a1f4e]">
            Latest <span className="text-[#00c97a]">Articles</span>
          </h2>
          <p className="text-[#64748b] mt-3 max-w-xl mx-auto text-sm leading-relaxed">
            Thoughts on full-stack development, tools I use day-to-day, and lessons from real projects.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {POSTS.map((p, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg hover:border-transparent transition-all duration-300 cursor-pointer flex flex-col"
            >
              {/* Header band */}
              <div
                className="h-28 flex items-center justify-center"
                style={{ backgroundColor: `${p.color}10` }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: `${p.color}20`, color: p.color }}
                >
                  {p.icon}
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex flex-col flex-1">
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {p.tags.map(t => (
                    <span
                      key={t}
                      className="text-[10px] px-2.5 py-0.5 rounded-full font-semibold border"
                      style={{ backgroundColor: `${p.color}10`, color: p.color, borderColor: `${p.color}25` }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <h3
                  className="font-bold text-[#0a1f4e] mb-2 leading-snug transition-colors"
                  style={{ ["--hover" as string]: p.color }}
                >
                  <span className="group-hover:text-[var(--hover)] transition-colors">{p.title}</span>
                </h3>

                <p className="text-sm text-[#64748b] leading-relaxed mb-4 flex-1">{p.excerpt}</p>

                {/* Footer */}
                <div className="flex items-center justify-between text-xs text-[#94a3b8] pt-3 border-t border-gray-100">
                  <span>{p.date}</span>
                  <span className="flex items-center gap-1">
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
                    </svg>
                    {p.readTime} min read
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
