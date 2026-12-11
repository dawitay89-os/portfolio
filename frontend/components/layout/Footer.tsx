export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-10">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-1.5 font-bold text-base mb-3">
              <span className="text-[#00c97a] font-black text-xl">&lt;/&gt;</span>
              <span className="text-[#0a1f4e]">Dawit</span>
              <span className="text-[#00c97a]">Portfolio</span>
            </div>
            <p className="text-[#64748b] text-sm leading-relaxed max-w-xs mb-4">
              Full Stack Developer passionate about building modern, scalable and user-friendly web applications.
            </p>
            <div className="flex gap-3">
              {[
                {href:"https://github.com/dawitay89-os", label:"GitHub"},
                {href:"https://linkedin.com/in/dawitay89", label:"LinkedIn"},
                {href:"https://t.me/dawitay89", label:"Telegram"},
              ].map(s=>(
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-[#64748b] hover:border-[#00c97a] hover:text-[#00c97a] transition-all text-xs font-bold">
                  {s.label[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-[#0a1f4e] font-bold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {["Home","About","Projects","Experience","Contact"].map(l=>(
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`}
                    className="text-[#64748b] text-sm hover:text-[#00c97a] transition-colors flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-[#00c97a]" />{l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#0a1f4e] font-bold text-sm mb-4">Contact Info</h4>
            <ul className="space-y-2.5 text-sm text-[#64748b]">
              <li className="flex items-start gap-2">
                <svg viewBox="0 0 24 24" className="w-4 h-4 mt-0.5 text-[#00c97a] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                dawitay89@gmail.com
              </li>
              <li className="flex items-start gap-2">
                <svg viewBox="0 0 24 24" className="w-4 h-4 mt-0.5 text-[#00c97a] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                Ethiopia
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#94a3b8] text-xs">&copy; {new Date().getFullYear()} Dawit Aychluhim. All rights reserved.</p>
          <p className="text-[#94a3b8] text-xs">Built with <span className="text-[#00c97a] font-semibold">Next.js</span> &amp; <span className="text-[#00c97a] font-semibold">NestJS</span></p>
        </div>
      </div>
    </footer>
  );
}
