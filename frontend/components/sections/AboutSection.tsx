"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about" className="section bg-[#0d1117]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#4f7cff] text-sm font-semibold tracking-widest uppercase">About Me</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3">
            Who I <span className="gradient-text">Am</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative w-72 h-80 mx-auto">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#4f7cff] to-[#8b5cf6] opacity-20 blur-xl" />
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-[#4f7cff]/15">
                <Image
                  src="/images/profile/dawit.png"
                  alt="Dawit Aychluhim"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              {/* Available badge only */}
              <div className="absolute -top-3 -right-3 bg-[#4f7cff] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg shadow-[#4f7cff]/30 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                Available
              </div>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-2xl font-bold mb-4">Full Stack Developer</h3>
            <p className="text-[#8b949e] leading-relaxed mb-4">
              I&apos;m a passionate full-stack developer based in Ethiopia with a deep love for building
              modern, scalable web applications. I specialize in React/Next.js frontends and NestJS
              backends, with PostgreSQL and Prisma for data persistence.
            </p>
            <p className="text-[#8b949e] leading-relaxed mb-6">
              When I&apos;m not writing code, I&apos;m exploring 3D web experiences with Three.js and
              React Three Fiber — pushing the boundaries of what&apos;s possible in the browser.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { label: "Projects",     value: "5+"   },
                { label: "Satisfaction", value: "100%" },
                { label: "Technologies", value: "15+"  },
              ].map(s => (
                <div key={s.label} className="glass rounded-xl p-4 text-center border border-white/5">
                  <div className="text-2xl font-black gradient-text">{s.value}</div>
                  <div className="text-xs text-[#8b949e] mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <a href="#contact"
                className="px-5 py-2.5 rounded-lg bg-[#4f7cff] text-white text-sm font-semibold hover:bg-[#6b93ff] transition-colors">
                Get In Touch
              </a>
              <a href="#projects"
                className="px-5 py-2.5 rounded-lg border border-white/10 text-white text-sm font-semibold hover:bg-white/5 transition-colors">
                See My Work
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
