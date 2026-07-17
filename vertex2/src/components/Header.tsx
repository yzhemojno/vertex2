import { useEffect, useState } from "react";
import { LOGO_URL, NAV_LINKS, WHATSAPP_LINK } from "../data";
import Icon from "./Icon";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0b1930]/95 shadow-lg shadow-black/20 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-10">
        <a href="#home" className="flex items-center gap-3">
          <img
            src={LOGO_URL}
            alt="Vertex Consulting Services"
            className="h-11 w-11 rounded-full object-cover ring-2 ring-[#c9a24a]/60"
          />
          <div className="leading-tight">
            <div className="font-serif text-lg font-semibold tracking-wide text-white">VERTEX</div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-[#c9a24a]">Consulting Services</div>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-200 transition-colors hover:text-[#c9a24a]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-2 rounded-full bg-[#c9a24a] px-5 py-2.5 text-sm font-semibold text-[#0b1930] transition-transform hover:scale-105 lg:inline-flex"
        >
          <Icon name="whatsapp" className="h-4 w-4" />
          Консультация
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white lg:hidden"
          aria-label="Меню"
        >
          <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0b1930] px-5 pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-[#c9a24a]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#c9a24a] px-5 py-3 text-sm font-semibold text-[#0b1930]"
            >
              <Icon name="whatsapp" className="h-4 w-4" />
              Получить консультацию
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
