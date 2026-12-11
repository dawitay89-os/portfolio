"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const links = [
  { href: "#home",       label: "Home"       },
  { href: "#about",      label: "About"      },
  { href: "#projects",   label: "Projects"   },
  { href: "#experience", label: "Experience" },
  { href: "#contact",    label: "Contact"    },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-[#0a1628]/90 backdrop-blur-md border-b border-white/5 shadow-lg" : "bg-transparent"
    }`}>
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="#home" className="flex items-center gap-2 font-bold text-lg">
          <span className="text-[#60a5fa]">&lt;/&gt;</span>
          <span className="text-white">Dawit</span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-7">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href}
                className="text-sm font-medium text-[#94a3b8] hover:text-white transition-colors hover-underline">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="/admin/login"
            className="text-sm font-medium text-[#94a3b8] hover:text-white transition-colors">
            Login
          </a>
          <a href="#contact"
            className="px-4 py-2 rounded-lg text-sm font-semibold bg-[#2563eb] hover:bg-[#1d4ed8] text-white transition-colors shadow-lg shadow-[#2563eb]/25">
            Hire Me
          </a>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden text-white p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <div className={`w-5 h-0.5 bg-white transition-all mb-1.5 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <div className={`w-5 h-0.5 bg-white transition-all mb-1.5 ${menuOpen ? "opacity-0" : ""}`} />
          <div className={`w-5 h-0.5 bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-[#0a1628]/95 backdrop-blur-md border-t border-white/5 px-6 py-4">
          {links.map(l => (
            <a key={l.href} href={l.href}
              className="block py-3 text-sm font-medium text-[#94a3b8] hover:text-white border-b border-white/5"
              onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ))}
          <div className="flex gap-3 mt-4">
            <a href="/admin/login" className="flex-1 py-2 text-center rounded-lg border border-white/10 text-sm text-[#94a3b8]">Login</a>
            <a href="#contact" className="flex-1 py-2 text-center rounded-lg bg-[#2563eb] text-white text-sm font-semibold">Hire Me</a>
          </div>
        </div>
      )}
    </header>
  );
}
