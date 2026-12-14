"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#architecture", label: "Architecture" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => { setMounted(true); }, []);

  const isDark = theme === "dark";
  const toggleTheme = () => setTheme(isDark ? "light" : "dark");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const sections = links.map(l => l.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 90) { setActive(id); break; }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
      ? "bg-white/95 dark:bg-[#071330]/95 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-white/5"
      : "bg-[#eef1fa] dark:bg-[#071330]"
      }`}>
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo — uses LOGO.webp */}
        <Link href="#home" className="flex items-center gap-2">
          <div className="relative w-9 h-9 flex-shrink-0">
            <Image
              src="/images/LOGO.webp"
              alt="Dawit Portfolio Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="flex items-center gap-1 font-bold text-base">
            <span className="text-[#0a1f4e] dark:text-white">Dawit</span>
            <span className="text-[#00c97a]">Portfolio</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {links.map(l => {
            const id = l.href.slice(1);
            const isActive = active === id;
            return (
              <li key={l.href}>
                <a href={l.href}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${isActive
                    ? "bg-[#0a1f4e] dark:bg-[#00c97a] text-white shadow-md"
                    : "text-[#334155] dark:text-[#94a3b8] hover:text-[#0a1f4e] dark:hover:text-white hover:bg-white/80 dark:hover:bg-white/10"
                    }`}>
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right side */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-full border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:border-[#00c97a]/50 hover:text-[#00c97a] transition-all"
            aria-label="Toggle theme"
          >
            {!mounted ? (
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" /><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            ) : isDark ? (
              /* Sun — click to go light */
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" /><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            ) : (
              /* Moon — click to go dark */
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            )}
          </button>
          <a href="/admin/login"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border-2 border-[#0a1f4e] dark:border-[#00c97a] text-[#0a1f4e] dark:text-[#00c97a] hover:bg-[#0a1f4e] dark:hover:bg-[#00c97a] hover:text-white transition-all text-sm font-semibold">
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" />
            </svg>
            Login
          </a>
        </div>

        {/* Mobile hamburger */}
        <button className="lg:hidden p-2 text-[#0a1f4e]" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <div className={`w-5 h-0.5 bg-current transition-all mb-1.5 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <div className={`w-5 h-0.5 bg-current transition-all mb-1.5 ${menuOpen ? "opacity-0" : ""}`} />
          <div className={`w-5 h-0.5 bg-current transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white dark:bg-[#0a1a3a] border-t border-gray-100 dark:border-white/5 px-6 py-4 shadow-lg">
          {links.map(l => (
            <a key={l.href} href={l.href}
              className="block py-2.5 text-sm font-medium text-[#334155] dark:text-[#94a3b8] hover:text-[#0a1f4e] dark:hover:text-white border-b border-gray-50 dark:border-white/5 last:border-0"
              onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="/admin/login" className="mt-4 flex items-center justify-center gap-2 py-2.5 rounded-full border-2 border-[#0a1f4e] text-[#0a1f4e] text-sm font-semibold">
            Login
          </a>
        </div>
      )}
    </header>
  );
}
