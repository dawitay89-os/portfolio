"use client";
import { motion } from "framer-motion";

const SERVICES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    ),
    title: "Frontend Development",
    desc: "Pixel-perfect, responsive interfaces built with React and Next.js. I focus on fast load times, smooth animations, and accessible UIs that work on every device.",
    tags: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
    color: "#00c97a",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M5 12h14M12 5l7 7-7 7"/>
        <path d="M3 6l4-4 4 4M3 18l4 4 4-4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Backend Development",
    desc: "Scalable REST APIs and microservices with NestJS, Node.js and PostgreSQL. Clean architecture, JWT auth, role-based access and thorough API documentation.",
    tags: ["NestJS", "Node.js", "PostgreSQL", "Prisma"],
    color: "#3b82f6",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
        <path d="M12 18h.01"/>
      </svg>
    ),
    title: "Mobile Development",
    desc: "Cross-platform mobile apps with React Native that feel native on iOS and Android. Offline support, push notifications, and smooth navigation included.",
    tags: ["React Native", "Expo", "Firebase", "TypeScript"],
    color: "#8b5cf6",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M21 12c0 1.66-4.03 3-9 3S3 13.66 3 12"/>
        <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/>
      </svg>
    ),
    title: "Database Design",
    desc: "Schema design, query optimisation and migrations for PostgreSQL. I build data models that are easy to evolve and handle production loads reliably.",
    tags: ["PostgreSQL", "Prisma", "Redis", "SQL"],
    color: "#f59e0b",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: "Authentication & Security",
    desc: "Secure auth flows using JWT, OAuth2 and Passport.js. I implement role-based access control, input validation and security best practices from the ground up.",
    tags: ["JWT", "OAuth2", "Passport.js", "RBAC"],
    color: "#ef4444",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 17l6-6-6-6M12 19h8"/>
      </svg>
    ),
    title: "API Integration",
    desc: "Third-party API integrations — payment gateways, SMS/email providers, maps, analytics and more. Clean abstraction layers so your code stays maintainable.",
    tags: ["REST", "GraphQL", "Webhooks", "SDKs"],
    color: "#06b6d4",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20">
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
            <span className="text-[#00c97a] text-sm font-semibold">What I Offer</span>
            <div className="w-8 h-0.5 bg-[#00c97a]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#0a1f4e]">
            My <span className="text-[#00c97a]">Services</span>
          </h2>
          <p className="text-[#64748b] mt-3 max-w-xl mx-auto text-sm leading-relaxed">
            End-to-end development across the full stack — from design systems to deployed APIs.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group bg-[#f8fafc] rounded-2xl p-6 border border-gray-100 hover:border-transparent hover:shadow-lg transition-all duration-300 cursor-default"
              style={{ ["--accent" as string]: s.color }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${s.color}15`, color: s.color }}
              >
                {s.icon}
              </div>

              {/* Title */}
              <h3 className="text-base font-bold text-[#0a1f4e] mb-2 group-hover:text-[var(--accent)] transition-colors">
                {s.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#64748b] leading-relaxed mb-5">{s.desc}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {s.tags.map(t => (
                  <span
                    key={t}
                    className="text-[10px] px-2.5 py-0.5 rounded-full font-semibold border transition-colors"
                    style={{
                      backgroundColor: `${s.color}10`,
                      color: s.color,
                      borderColor: `${s.color}25`,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Bottom accent line */}
              <div
                className="mt-5 h-0.5 w-0 group-hover:w-full rounded-full transition-all duration-500"
                style={{ backgroundColor: s.color }}
              />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-14"
        >
          <p className="text-[#64748b] text-sm mb-5">
            Have a project that needs one of these? Let&apos;s talk.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0a1f4e] hover:bg-[#0d2a6e] text-white font-bold text-sm transition-colors shadow-lg shadow-[#0a1f4e]/20"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
            </svg>
            Start a Project
          </a>
        </motion.div>

      </div>
    </section>
  );
}
