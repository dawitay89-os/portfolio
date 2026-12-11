"use client";
import { motion } from "framer-motion";

const POSTS = [
  {
    title:   "Building a 3D Portfolio with React Three Fiber",
    excerpt: "How I created an interactive 3D hero section using Three.js and React Three Fiber with optimized performance.",
    tags:    ["Three.js","React","3D"],
    date:    "Dec 2026",
    readTime: 8,
    emoji:   "🌐",
  },
  {
    title:   "Full-Stack Auth with NestJS + JWT",
    excerpt: "A complete guide to implementing secure authentication in NestJS using JWT, bcrypt and Passport strategies.",
    tags:    ["NestJS","Auth","JWT"],
    date:    "Nov 2026",
    readTime: 12,
    emoji:   "🔐",
  },
  {
    title:   "Prisma ORM — The PostgreSQL Developer Experience",
    excerpt: "Why Prisma has become my go-to ORM for PostgreSQL projects — schema migrations, type safety and seeding.",
    tags:    ["Prisma","PostgreSQL","ORM"],
    date:    "Oct 2026",
    readTime: 6,
    emoji:   "🗄",
  },
];

export default function BlogSection() {
  return (
    <section id="blog" className="section bg-[#161b22]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-[#4f7cff] text-sm font-semibold tracking-widest uppercase">Writing</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3">
            Latest <span className="gradient-text">Articles</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {POSTS.map((p, i) => (
            <motion.article
              key={i}
              className="glass rounded-2xl overflow-hidden border border-white/5 hover:border-[#4f7cff]/30 transition-all group cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="h-36 bg-gradient-to-br from-[#1c2230] to-[#0d1117] flex items-center justify-center text-5xl">
                {p.emoji}
              </div>
              <div className="p-5">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {p.tags.map(t => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded bg-[#4f7cff]/10 text-[#4f7cff]">{t}</span>
                  ))}
                </div>
                <h3 className="font-bold text-white mb-2 leading-snug group-hover:text-[#4f7cff] transition-colors">
                  {p.title}
                </h3>
                <p className="text-sm text-[#8b949e] leading-relaxed mb-4">{p.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-[#8b949e]">
                  <span>{p.date}</span>
                  <span>{p.readTime} min read</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
