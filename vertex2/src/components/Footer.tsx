import { LOGO_URL, NAV_LINKS } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070f20] py-12">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-center gap-3">
            <img
              src={LOGO_URL}
              alt="Vertex Consulting Services"
              className="h-11 w-11 rounded-full object-cover ring-2 ring-[#c9a24a]/50"
            />
            <div className="leading-tight">
              <div className="font-serif text-lg font-semibold text-white">VERTEX</div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-[#c9a24a]">Consulting Services</div>
            </div>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-[#c9a24a]">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 text-center text-xs text-slate-500 lg:flex-row lg:text-left">
          <p>© {new Date().getFullYear()} Vertex Consulting Services. Все права защищены.</p>
          <p>Международная иммиграционная компания — США · Великобритания · Европейский Союз</p>
        </div>
      </div>
    </footer>
  );
}
