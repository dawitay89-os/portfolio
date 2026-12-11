"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const STAT_CARDS = [
  { label: "Total Projects",  key: "projects",        icon: "🗂",  color: "#4f7cff" },
  { label: "Skills",          key: "skills",          icon: "⚡",  color: "#8b5cf6" },
  { label: "Messages",        key: "messages",        icon: "✉",  color: "#06b6d4" },
  { label: "Unread",          key: "unreadMessages",  icon: "🔔", color: "#f59e0b" },
];

const RECENT_ACTIVITY = [
  { user: "DA", name: "Dawit A.",  action: "Updated project portfolio site",    time: "2h ago",  color: "#4f7cff" },
  { user: "DA", name: "Dawit A.",  action: "Added new skill: Three.js",         time: "5h ago",  color: "#8b5cf6" },
  { user: "DA", name: "Dawit A.",  action: "Published blog article",            time: "1d ago",  color: "#06b6d4" },
  { user: "DA", name: "Dawit A.",  action: "Uploaded new CV version",           time: "2d ago",  color: "#f59e0b" },
];

export default function DashboardPage() {
  const [stats, setStats] = useState<Record<string,number>>({});
  const [loading, setLoading] = useState(true);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const name = typeof window !== "undefined"
    ? JSON.parse(localStorage.getItem("admin_user") || "{}").name ?? "Admin"
    : "Admin";

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1"}/dashboard/stats`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(r => r.json())
      .then(d => { setStats(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-black text-white">
            {greeting}, {name} 👋
          </h1>
          <p className="text-sm text-[#8b949e] mt-1">
            {new Date().toLocaleDateString("en-US", { weekday:"long", year:"numeric", month:"long", day:"numeric" })}
          </p>
        </div>
        <a
          href="/admin/projects"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#4f7cff] hover:bg-[#6b93ff] text-white text-sm font-semibold transition-colors shadow-lg shadow-[#4f7cff]/25"
        >
          + Create Project
        </a>
      </motion.div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {STAT_CARDS.map((card, i) => (
          <motion.div
            key={card.key}
            className="glass rounded-2xl p-5 border border-white/5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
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

      {/* Projects + Activity */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Quick links */}
        <motion.div
          className="md:col-span-2 glass rounded-2xl p-5 border border-white/5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-base font-bold text-white mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "New Project",    href: "/admin/projects",     icon: "🗂",  color: "#4f7cff" },
              { label: "Add Skill",      href: "/admin/skills",       icon: "⚡",  color: "#8b5cf6" },
              { label: "View Messages",  href: "/admin/messages",     icon: "✉",  color: "#06b6d4" },
              { label: "Upload CV",      href: "/admin/resume",       icon: "📄",  color: "#f59e0b" },
              { label: "Edit Profile",   href: "/admin/profile",      icon: "👤",  color: "#2ecc71" },
              { label: "New Blog Post",  href: "/admin/blog",         icon: "📝",  color: "#ec4899" },
            ].map(a => (
              <a
                key={a.label}
                href={a.href}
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

        {/* Activity feed */}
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
                  {a.user}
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
    </div>
  );
}
