"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const links = [
  { href: "#home",        label: "Home" },
  { href: "#about",       label: "About" },
  { href: "#skills",      label: "Skills" },
  { href: "#projects",    label: "Projects" },
  { href: "#experience",  label: "Experience" },
  { href: "#blog",        label: "Blog" },
  { href: "#contact",     label: "Contact" },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [active,    setActive]    = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-[#0d1117]/90 backdrop-blur-md border-b border-white/5 shadow-lg" : "bg-transparent"
    }`}>
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="#home" className="text-xl font-bold gradient-text">
          &lt;Dawit /&gt;
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`text-sm font-medium transition-colors hover-underline ${
                  active === l.href.slice(1)
                    ? "text-[#4f7cff]"
                    : "text-[#8b949e] hover:text-white"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            className="px-4 py-2 rounded-lg text-sm font-medium bg-[#4f7cff] hover:bg-[#6b93ff] text-white transition-colors"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className={`w-5 h-0.5 bg-white transition-all mb-1 ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
          <div className={`w-5 h-0.5 bg-white transition-all mb-1 ${menuOpen ? "opacity-0" : ""}`} />
          <div className={`w-5 h-0.5 bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#161b22]/95 backdrop-blur-md border-t border-white/5 px-6 py-4">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              className="block py-3 text-sm font-medium text-[#8b949e] hover:text-white border-b border-white/5"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" className="block mt-4 px-4 py-2 rounded-lg text-sm font-medium bg-[#4f7cff] text-white text-center">
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
}
