"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const links = [
  { href: "#home",       label: "Home"       },
  { href: "#about",      label: "About"      },
  { href: "#skills",     label: "Skills"     },
  { href: "#projects",   label: "Projects"   },
  { href: "#experience", label: "Experience" },
  { href: "#services",   label: "Services"   },
  { href: "#contact",    label: "Contact"    },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active,   setActive]   = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const sections = links.map(l => l.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) { setActive(id); break; }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-[#0a1628]/95 backdrop-blur-md shadow-lg shadow-black/20" : "bg-[#0a1628]"
    }`}>
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="#home" className="flex items-center gap-1.5 font-bold text-base">
          <span className="text-[#10b981] font-black text-lg">&lt;/&gt;</span>
          <span className="text-white">Dawit</span>
          <span className="text-[#10b981]">Portfolio</span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {links.map(l => {
            const id = l.href.slice(1);
            const isActive = active === id;
            return (
              <li key={l.href}>
                <a href={l.href}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all ${
                    isActive
                      ? "bg-[#10b981] text-white shadow-lg shadow-[#10b981]/30"
                      : "text-[#94a3b8] hover:text-white"
                  }`}>
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right side */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Theme toggle */}
          <button className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-[#94a3b8] hover:text-white hover:border-white/25 transition-all" aria-label="Toggle theme">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
            </svg>
          </button>
          <a href="/admin/login"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#10b981] text-[#10b981] hover:bg-[#10b981] hover:text-white transition-all text-sm font-semibold">
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            Login
          </a>
        </div>

        {/* Mobile hamburger */}
        <button className="lg:hidden text-white p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <div className={`w-5 h-0.5 bg-white transition-all mb-1.5 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <div className={`w-5 h-0.5 bg-white transition-all mb-1.5 ${menuOpen ? "opacity-0" : ""}`} />
          <div className={`w-5 h-0.5 bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {menuOpen && (
        <div className="lg:hidden bg-[#0a1628]/98 backdrop-blur-md border-t border-white/5 px-6 py-4">
          {links.map(l => (
            <a key={l.href} href={l.href}
              className="block py-2.5 text-sm font-medium text-[#94a3b8] hover:text-white border-b border-white/5 last:border-0"
              onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="/admin/login" className="mt-4 flex items-center justify-center gap-2 py-2.5 rounded-full border border-[#10b981] text-[#10b981] text-sm font-semibold">
            Login
          </a>
        </div>
      )}
    </header>
  );
}
