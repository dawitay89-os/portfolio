export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0d1117] py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[#8b949e]">
          &copy; {new Date().getFullYear()} Dawit Aychluhim. Built with Next.js &amp; NestJS.
        </p>
        <div className="flex items-center gap-4">
          {[
            { label: "GitHub",   href: "https://github.com/dawitay89-os" },
            { label: "LinkedIn", href: "#" },
            { label: "Telegram", href: "#" },
          ].map(s => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#8b949e] hover:text-[#4f7cff] transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
