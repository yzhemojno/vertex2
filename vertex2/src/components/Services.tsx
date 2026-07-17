import { useState } from "react";
import { SERVICES } from "../data";
import Icon from "./Icon";

export default function Services() {
  const [active, setActive] = useState(SERVICES[0].key);
  const current = SERVICES.find((s) => s.key === active) ?? SERVICES[0];

  return (
    <section id="services" className="bg-[#0b1930] py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c9a24a]">Услуги</span>
          <h2 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-4xl">
            Визовые и иммиграционные программы
          </h2>
          <p className="mt-4 text-slate-300">
            Выберите страну, чтобы узнать, какие визы и программы мы оформляем
          </p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-2.5">
          {SERVICES.map((s) => (
            <button
              key={s.key}
              onClick={() => setActive(s.key)}
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${
                active === s.key
                  ? "border-[#c9a24a] bg-[#c9a24a] text-[#0b1930]"
                  : "border-white/15 text-slate-200 hover:border-[#c9a24a]/60 hover:text-[#c9a24a]"
              }`}
            >
              <span>{s.flag}</span>
              {s.name}
            </button>
          ))}
        </div>

        <div className="mt-12">
          {current.note && (
            <p className="mb-6 text-center text-sm italic text-slate-400">{current.note}</p>
          )}
          <div className="grid gap-6 md:grid-cols-2">
            {current.categories.map((cat) => (
              <div
                key={cat.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-7"
              >
                <h3 className="font-serif text-lg font-semibold text-[#c9a24a]">{cat.title}</h3>
                <ul className="mt-5 space-y-3">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-slate-200">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#c9a24a]/15 text-[#c9a24a]">
                        <Icon name="check" className="h-3 w-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
