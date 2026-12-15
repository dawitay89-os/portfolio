"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const NAV = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "⊞" },
  { href: "/admin/projects", label: "Projects", icon: "🗂" },
  { href: "/admin/skills", label: "Skills", icon: "⚡" },
  { href: "/admin/profile", label: "Profile", icon: "👤" },
  { href: "/admin/messages", label: "Messages", icon: "✉" },
  { href: "/admin/blog", label: "Blog", icon: "📝" },
  { href: "/admin/resume", label: "Resume / CV", icon: "📄" },
  { href: "/admin/social-links", label: "Social Links", icon: "🔗" },
  { href: "/admin/settings", label: "Settings", icon: "⚙" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token && pathname !== "/admin/login") {
      router.replace("/admin/login");
      return;
    }
    const stored = localStorage.getItem("admin_user");
    if (stored) setUser(JSON.parse(stored));
  }, [pathname, router]);

  if (pathname === "/admin/login") return <>{children}</>;

  const logout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    router.push("/admin/login");
  };

  return (
    <div className="flex h-screen bg-[#0d1117] text-white overflow-hidden">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-56" : "w-16"} flex-shrink-0 bg-[#161b22] border-r border-white/5 flex flex-col transition-all duration-200`}>
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-white/5">
          <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0 ring-1 ring-white/20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/profile/dawit.png" alt="Dawit" className="w-full h-full object-cover object-top" />
          </div>
          {sidebarOpen && <span className="ml-3 font-bold text-sm gradient-text">Portfolio</span>}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {NAV.map(item => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg text-sm font-medium transition-all mb-0.5 ${active
                  ? "bg-[#4f7cff]/15 text-[#4f7cff] border border-[#4f7cff]/20"
                  : "text-[#8b949e] hover:bg-white/5 hover:text-white"
                  }`}
              >
                <span className="text-base flex-shrink-0">{item.icon}</span>
                {sidebarOpen && <span>{item.label}</span>}
                {sidebarOpen && active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#4f7cff]" />}
              </Link>
            );
          })}
        </nav>

        {/* User / logout */}
        <div className="p-3 border-t border-white/5">
          {user && sidebarOpen && (
            <div className="flex items-center gap-2 mb-3 px-2">
              <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0 ring-1 ring-white/20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/profile/dawit.png" alt={user.name} className="w-full h-full object-cover object-top" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-medium text-white truncate">{user.name}</div>
                <div className="text-[10px] text-[#8b949e] truncate">Admin</div>
              </div>
            </div>
          )}
          <button
            onClick={logout}
            className={`flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-[#8b949e] hover:bg-white/5 hover:text-red-400 transition-colors`}
          >
            <span>⏻</span>
            {sidebarOpen && "Logout"}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 bg-[#161b22]/50 backdrop-blur-md flex-shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(o => !o)} className="text-[#8b949e] hover:text-white transition-colors">
              ☰
            </button>
            <span className="text-sm text-[#8b949e]">
              {NAV.find(n => pathname.startsWith(n.href))?.label ?? "Dashboard"}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/" target="_blank" className="text-xs text-[#8b949e] hover:text-white border border-white/10 px-3 py-1.5 rounded-lg transition-colors">
              View Site ↗
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
