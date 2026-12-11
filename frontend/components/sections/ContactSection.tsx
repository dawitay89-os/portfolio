"use client";
import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactSection() {
  const [form, setForm]       = useState({ name:"", email:"", subject:"", message:"" });
  const [status, setStatus]   = useState<"idle"|"sending"|"success"|"error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1"}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setForm({ name:"", email:"", subject:"", message:"" });
    } catch {
      setStatus("error");
    }
    setTimeout(() => setStatus("idle"), 4000);
  };

  const contacts = [
    { icon: "✉",  label: "Email",    value: "dawitay89@gmail.com",     href: "mailto:dawitay89@gmail.com" },
    { icon: "✈",  label: "Telegram", value: "@dawitay89",              href: "https://t.me/dawitay89" },
    { icon: "⌥",  label: "GitHub",   value: "dawitay89-os",            href: "https://github.com/dawitay89-os" },
    { icon: "in", label: "LinkedIn", value: "Connect with me",         href: "#" },
  ];

  return (
    <section id="contact" className="section bg-[#0d1117]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#4f7cff] text-sm font-semibold tracking-widest uppercase">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3">
            Contact <span className="gradient-text">Me</span>
          </h2>
          <p className="text-[#8b949e] mt-4 max-w-xl mx-auto">
            Have a project in mind or want to collaborate? I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {contacts.map(c => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 glass rounded-xl p-4 border border-white/5 hover:border-[#4f7cff]/30 transition-all group"
              >
                <div className="w-11 h-11 rounded-lg bg-[#4f7cff]/10 border border-[#4f7cff]/20 flex items-center justify-center text-lg group-hover:bg-[#4f7cff]/20 transition-colors">
                  {c.icon}
                </div>
                <div>
                  <div className="text-xs text-[#8b949e]">{c.label}</div>
                  <div className="text-sm font-medium text-white">{c.value}</div>
                </div>
              </a>
            ))}
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            {["name", "email", "subject"].map(field => (
              <input
                key={field}
                type={field === "email" ? "email" : "text"}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                required={field !== "subject"}
                value={(form as any)[field]}
                onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-[#161b22] border border-white/10 text-white placeholder-[#8b949e] text-sm focus:outline-none focus:border-[#4f7cff]/50 transition-colors"
              />
            ))}
            <textarea
              placeholder="Your message..."
              required
              rows={5}
              value={form.message}
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl bg-[#161b22] border border-white/10 text-white placeholder-[#8b949e] text-sm focus:outline-none focus:border-[#4f7cff]/50 transition-colors resize-none"
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full py-3.5 rounded-xl font-semibold bg-[#4f7cff] hover:bg-[#6b93ff] text-white transition-colors disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : status === "success" ? "✓ Message Sent!" : status === "error" ? "Failed — try again" : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
