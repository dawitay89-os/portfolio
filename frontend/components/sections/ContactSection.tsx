"use client";
import { motion, useAnimationControls } from "framer-motion";
import { useState, useEffect } from "react";

const CODE_LINES = [
  { indent: 0, tokens: [{ t: "function ", c: "#c084fc" }, { t: "buildProject", c: "#60a5fa" }, { t: "()", c: "#e2e8f0" }, { t: " {", c: "#e2e8f0" }] },
  { indent: 1, tokens: [{ t: "const ", c: "#c084fc" }, { t: "idea", c: "#f8fafc" }, { t: " = ", c: "#e2e8f0" }, { t: '"dream big"', c: "#86efac" }] },
  { indent: 1, tokens: [{ t: "const ", c: "#c084fc" }, { t: "stack", c: "#f8fafc" }, { t: " = [", c: "#e2e8f0" }, { t: '"React"', c: "#86efac" }, { t: ", ", c: "#e2e8f0" }, { t: '"NestJS"', c: "#86efac" }, { t: "]", c: "#e2e8f0" }] },
  { indent: 1, tokens: [{ t: "await ", c: "#c084fc" }, { t: "code", c: "#60a5fa" }, { t: "(idea, stack)", c: "#e2e8f0" }] },
  { indent: 1, tokens: [{ t: "return ", c: "#c084fc" }, { t: "🚀 something great", c: "#86efac" }] },
  { indent: 0, tokens: [{ t: "}", c: "#e2e8f0" }] },
];

function BuildingAnimation() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [progress, setProgress] = useState(0);
  const barControls = useAnimationControls();

  useEffect(() => {
    let line = 0;
    const lineTimer = setInterval(() => {
      line += 1;
      setVisibleLines(line);
      setProgress(Math.round((line / CODE_LINES.length) * 100));
      if (line >= CODE_LINES.length) {
        clearInterval(lineTimer);
        barControls.start({ opacity: [1, 0.4, 1], transition: { repeat: Infinity, duration: 1.6 } });
      }
    }, 520);
    return () => clearInterval(lineTimer);
  }, [barControls]);

  return (
    <div className="rounded-2xl overflow-hidden border border-[#1e3a5f] shadow-xl">
      {/* window chrome */}
      <div className="bg-[#0d1f3c] px-4 py-3 flex items-center gap-2">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-[#4a6fa5] text-xs font-mono">project.ts</span>
      </div>

      {/* code body */}
      <div className="bg-[#0a1628] px-5 py-5 font-mono text-sm min-h-[180px]">
        {CODE_LINES.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={visibleLines > i ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.25 }}
            className="flex items-center leading-7"
            style={{ paddingLeft: `${line.indent * 16}px` }}
          >
            <span className="text-[#2d4a6e] select-none mr-4 text-xs w-4 text-right">{i + 1}</span>
            {line.tokens.map((tok, j) => (
              <span key={j} style={{ color: tok.c }}>{tok.t}</span>
            ))}
            {visibleLines === i + 1 && visibleLines < CODE_LINES.length && (
              <motion.span
                className="inline-block w-[2px] h-[14px] ml-0.5 bg-[#00c97a]"
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.7 }}
              />
            )}
          </motion.div>
        ))}
      </div>

      {/* progress bar */}
      <div className="bg-[#0d1f3c] px-5 py-3 flex items-center gap-3">
        <div className="flex-1 h-1.5 rounded-full bg-[#1e3a5f] overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-[#00c97a]"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
        <motion.span animate={barControls} className="text-[#00c97a] text-xs font-mono font-semibold">
          {progress}%
        </motion.span>
      </div>
    </div>
  );
}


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
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-14">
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

          {/* LEFT — info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="space-y-4">

            <div className="bg-[#0a1f4e] rounded-2xl p-7 text-white mb-6">
              <h3 className="text-xl font-bold mb-2">Let&apos;s work together!</h3>
              <p className="text-[#94a3b8] text-sm leading-relaxed">
                I&apos;m always open to new projects, creative ideas and opportunities.
                Feel free to reach out through any of the channels below.
              </p>
            </div>

            <BuildingAnimation />

          </motion.div>

          {/* RIGHT — form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="bg-[#f8fafc] rounded-2xl p-8 border border-gray-100 space-y-5">

            <h3 className="text-lg font-bold text-[#0a1f4e] mb-2">Send a Message</h3>

            <div className="grid sm:grid-cols-2 gap-4">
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
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1.5">Subject</label>
              <input type="text" placeholder="Project inquiry, collaboration..."
                value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-[#0a1f4e] placeholder-[#94a3b8] text-sm focus:outline-none focus:border-[#00c97a] transition-colors" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1.5">Message</label>
              <textarea required rows={5} placeholder="Tell me about your project..."
                value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-[#0a1f4e] placeholder-[#94a3b8] text-sm focus:outline-none focus:border-[#00c97a] transition-colors resize-none" />
            </div>

            {status === "success" && (
              <div className="p-3 rounded-xl bg-[#f0fdf4] border border-[#bbf7d0] text-[#166534] text-sm font-medium flex items-center gap-2">
                <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>
                Message sent! I&apos;ll get back to you soon.
              </div>
            )}
            {status === "error" && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm font-medium">
                Failed to send. Please try again or email directly.
              </div>
            )}

            <button type="submit" disabled={status === "sending"}
              className="w-full py-3.5 rounded-xl font-bold bg-[#00c97a] hover:bg-[#00a860] text-white transition-all shadow-lg shadow-[#00c97a]/25 disabled:opacity-60 flex items-center justify-center gap-2">
              {status === "sending" ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity=".25" /><path d="M21 12a9 9 0 00-9-9" /></svg>
                  Sending...
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
                  Send Message
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
