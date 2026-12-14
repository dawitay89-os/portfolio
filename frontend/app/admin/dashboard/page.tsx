"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const STAT_CARDS = [
  { label: "Total Projects", key: "projects", icon: "🗂", color: "#4f7cff" },
  { label: "Skills", key: "skills", icon: "⚡", color: "#8b5cf6" },
  { label: "Messages", key: "messages", icon: "✉", color: "#06b6d4" },
  { label: "Unread", key: "unreadMessages", icon: "🔔", color: "#f59e0b" },
];

const RECENT_ACTIVITY = [
  { user: "DA", name: "Dawit A.", action: "Updated project portfolio site", time: "2h ago", color: "#4f7cff" },
  { user: "DA", name: "Dawit A.", action: "Added new skill: Three.js", time: "5h ago", color: "#8b5cf6" },
  { user: "DA", name: "Dawit A.", action: "Published blog article", time: "1d ago", color: "#06b6d4" },
  { user: "DA", name: "Dawit A.", action: "Uploaded new CV version", time: "2d ago", color: "#f59e0b" },
];

export default function DashboardPage() {
  const [stats, setStats] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("Admin");
  const [email, setEmail] = useState("");

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  // Read admin info only on the client to avoid SSR mismatch
  useEffect(() => {
    try {
      const stored = localStorage.getItem("admin_user");
      if (stored) {
        const user = JSON.parse(stored) as { name?: string; email?: string };
        if (user.name) setName(user.name);
        if (user.email) setEmail(user.email);
      }
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1"}/dashboard/stats`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(r => r.json())
      .then(d => { setStats(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  // Derive initials from stored name (e.g. "Dawit Aychluhim" → "DA")
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join("");

  return (
    <div className="max-w-6xl mx-auto space-y-6">

      {/* ── Admin identity banner ────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4 p-4 rounded-2xl border border-[#4f7cff]/20 bg-[#4f7cff]/5"
      >
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4f7cff] to-[#8b5cf6] flex items-center justify-center text-white font-black text-base flex-shrink-0 shadow-lg shadow-[#4f7cff]/30">
          {initials || "A"}
        </div>
        <div className="min-w-0">
          <p className="text-white font-bold text-base leading-tight truncate">{name}</p>
          {email && (
            <p className="text-[#8b949e] text-xs truncate">{email}</p>
          )}
        </div>
        <div className="ml-auto flex-shrink-0">
          <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#2ecc71]/10 border border-[#2ecc71]/20 text-[#2ecc71]">
            SUPER ADMIN
          </span>
        </div>
      </motion.div>

      {/* ── Greeting ─────────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-black text-white">
            {greeting}, <span className="text-[#4f7cff]">{name.split(" ")[0]}</span> 👋
          </h1>
          <p className="text-sm text-[#8b949e] mt-1">
            {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
        <a
          href="/admin/projects"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#4f7cff] hover:bg-[#6b93ff] text-white text-sm font-semibold transition-colors shadow-lg shadow-[#4f7cff]/25"
        >
          + Create Project
        </a>
      </motion.div>

      {/* ── Stats row ────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {STAT_CARDS.map((card, i) => (
          <motion.div
            key={card.key}
            className="glass rounded-2xl p-5 border border-white/5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 + 0.1 }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                style={{ backgroundColor: `${card.color}15` }}>
                {card.icon}
              </div>
              <span className="text-xs text-[#2ecc71] font-medium">↑ Active</span>
            </div>
            <div className="text-3xl font-black text-white mb-1">
              {loading ? "—" : (stats[card.key] ?? 0)}
            </div>
            <div className="text-xs text-[#8b949e]">{card.label}</div>
          </motion.div>
        ))}
      </div>

      {/* ── Quick actions + Activity ──────────────────────────────────────── */}
      <div className="grid md:grid-cols-3 gap-4">
        <motion.div
          className="md:col-span-2 glass rounded-2xl p-5 border border-white/5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-base font-bold text-white mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "New Project", href: "/admin/projects", icon: "🗂", color: "#4f7cff" },
              { label: "Add Skill", href: "/admin/skills", icon: "⚡", color: "#8b5cf6" },
              { label: "View Messages", href: "/admin/messages", icon: "✉", color: "#06b6d4" },
              { label: "Upload CV", href: "/admin/resume", icon: "📄", color: "#f59e0b" },
              { label: "Edit Profile", href: "/admin/profile", icon: "👤", color: "#2ecc71" },
              { label: "New Blog Post", href: "/admin/blog", icon: "📝", color: "#ec4899" },
            ].map(a => (
              <a key={a.label} href={a.href}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/5 hover:border-[#4f7cff]/30 hover:bg-white/5 transition-all group"
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                  style={{ backgroundColor: `${a.color}15` }}>
                  {a.icon}
                </div>
                <span className="text-sm font-medium text-[#8b949e] group-hover:text-white transition-colors">{a.label}</span>
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="glass rounded-2xl p-5 border border-white/5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-white">Activity</h2>
            <span className="text-xs text-[#4f7cff]">View all</span>
          </div>
          <div className="space-y-3">
            {RECENT_ACTIVITY.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: `${a.color}20`, color: a.color }}>
                  {initials || a.user}
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#c9d1d9] leading-snug">{a.action}</p>
                  <p className="text-[10px] text-[#8b949e] mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Default credentials card ─────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="rounded-2xl border border-[#f59e0b]/30 bg-[#f59e0b]/5 p-5"
      >
        <div className="flex items-start gap-3">
          <span className="text-2xl flex-shrink-0">🔑</span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-[#f59e0b] mb-2">Default Admin Credentials</p>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { label: "Name", value: "Portfolio Admin" },
                { label: "Email", value: "admin@portfolio.dev" },
                { label: "Password", value: "Admin@123456" },
              ].map(c => (
                <div key={c.label} className="bg-[#0d1117] rounded-xl px-3 py-2 border border-white/5">
                  <p className="text-[10px] text-[#8b949e] mb-0.5 uppercase tracking-widest">{c.label}</p>
                  <p className="text-sm font-mono font-semibold text-white break-all">{c.value}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#f59e0b]/70 mt-3 flex items-center gap-1.5">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              </svg>
              Change this password immediately after your first login.
            </p>
          </div>
        </div>
      </motion.div>

    </div>
  );
}
