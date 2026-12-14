"use client";
import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1"}/contact`,
        { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) }
      );
      if (!res.ok) throw new Error();
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" className="bg-white py-20">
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
            <span className="text-[#00c97a] text-sm font-semibold">Get In Touch</span>
            <div className="w-8 h-0.5 bg-[#00c97a]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#0a1f4e]">
            Contact <span className="text-[#00c97a]">Me</span>
          </h2>
          <p className="text-[#64748b] mt-3 max-w-xl mx-auto text-sm leading-relaxed">
            Have a project in mind or want to collaborate? I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* LEFT — dark card + architecture image */}
          <div className="space-y-6">

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-[#0a1f4e] rounded-2xl p-7 text-white"
            >
              <h3 className="text-xl font-bold mb-2">Let&apos;s work together!</h3>
              <p className="text-[#94a3b8] text-sm leading-relaxed">
                I&apos;m always open to new projects, creative ideas and opportunities.
                Feel free to reach out through any of the channels below.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
              className="rounded-2xl overflow-hidden shadow-2xl border border-gray-100"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/projects/animated.jpg"
                alt="Full Stack Architecture"
                className="w-full h-auto block"
              />
            </motion.div>

          </div>

          {/* RIGHT — form with per-field motion */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="bg-[#f8fafc] rounded-2xl p-8 border border-gray-100 space-y-5"
          >
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg font-bold text-[#0a1f4e] mb-2"
            >
              Send a Message
            </motion.h3>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="grid sm:grid-cols-2 gap-4"
            >
              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1.5">Your Name</label>
                <input type="text" required placeholder="Dawit Aychluhim"
                  value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-[#0a1f4e] placeholder-[#94a3b8] text-sm focus:outline-none focus:border-[#00c97a] transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1.5">Email Address</label>
                <input type="email" required placeholder="you@example.com"
                  value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-[#0a1f4e] placeholder-[#94a3b8] text-sm focus:outline-none focus:border-[#00c97a] transition-colors" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.32 }}
            >
              <label className="block text-xs font-semibold text-[#334155] mb-1.5">Subject</label>
              <input type="text" placeholder="Project inquiry, collaboration..."
                value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-[#0a1f4e] placeholder-[#94a3b8] text-sm focus:outline-none focus:border-[#00c97a] transition-colors" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.39 }}
            >
              <label className="block text-xs font-semibold text-[#334155] mb-1.5">Message</label>
              <textarea required rows={5} placeholder="Tell me about your project..."
                value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-[#0a1f4e] placeholder-[#94a3b8] text-sm focus:outline-none focus:border-[#00c97a] transition-colors resize-none" />
            </motion.div>

            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3 rounded-xl bg-[#f0fdf4] border border-[#bbf7d0] text-[#166534] text-sm font-medium flex items-center gap-2"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>
                Message sent! I&apos;ll get back to you soon.
              </motion.div>
            )}
            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm font-medium"
              >
                Failed to send. Please try again or email directly.
              </motion.div>
            )}

            <motion.button
              type="submit"
              disabled={status === "sending"}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.46 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 rounded-xl font-bold bg-[#00c97a] hover:bg-[#00a860] text-white transition-colors shadow-lg shadow-[#00c97a]/25 disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {status === "sending" ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity=".25" />
                    <path d="M21 12a9 9 0 00-9-9" />
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                  Send Message
                </>
              )}
            </motion.button>
          </motion.form>

        </div>
      </div>
    </section>
  );
}
