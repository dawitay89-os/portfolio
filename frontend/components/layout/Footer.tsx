export default function Footer() {
  return (
    <footer className="bg-[#0a1628] border-t border-white/5 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-10">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-1.5 font-bold text-base mb-3">
              <span className="text-[#10b981] font-black text-lg">&lt;/&gt;</span>
              <span className="text-white">Dawit</span>
              <span className="text-[#10b981]">Portfolio</span>
            </div>
            <p className="text-[#64748b] text-sm leading-relaxed max-w-xs">
              Full Stack Developer passionate about building modern, scalable and user-friendly web applications.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Home","About","Projects","Experience","Contact"].map(l => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`}
                    className="text-[#64748b] text-sm hover:text-[#10b981] transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact</h4>
            <ul className="space-y-2">
              <li>
                <a href="mailto:dawitay89@gmail.com"
                  className="text-[#64748b] text-sm hover:text-[#10b981] transition-colors break-all">
                  dawitay89@gmail.com
                </a>
              </li>
              <li>
                <a href="https://github.com/dawitay89-os" target="_blank" rel="noopener noreferrer"
                  className="text-[#64748b] text-sm hover:text-[#10b981] transition-colors">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://linkedin.com/in/dawitay89" target="_blank" rel="noopener noreferrer"
                  className="text-[#64748b] text-sm hover:text-[#10b981] transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://t.me/dawitay89" target="_blank" rel="noopener noreferrer"
                  className="text-[#64748b] text-sm hover:text-[#10b981] transition-colors">
                  Telegram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#475569] text-xs">
            &copy; {new Date().getFullYear()} Dawit Aychluhim. All rights reserved.
          </p>
          <p className="text-[#475569] text-xs">
            Built with <span className="text-[#10b981]">Next.js</span> &amp; <span className="text-[#10b981]">NestJS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
