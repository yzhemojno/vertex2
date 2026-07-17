import { COUNTRIES } from "../data";

export default function Countries() {
  return (
    <section id="countries" className="bg-[#f8f6f1] py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a6822f]">Страны</span>
          <h2 className="mt-4 font-serif text-3xl font-semibold text-[#0b1930] sm:text-4xl">
            География наших программ
          </h2>
          <p className="mt-4 text-slate-600">
            Мы работаем с ведущими иммиграционными направлениями Северной Америки и Европы
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {COUNTRIES.map((c) => (
            <div
              key={c.name}
              className="group flex items-center gap-4 rounded-2xl border border-[#0b1930]/10 bg-white px-5 py-5 shadow-sm transition-all hover:-translate-y-1 hover:border-[#c9a24a]/60 hover:shadow-lg"
            >
              <span className="text-3xl">{c.flag}</span>
              <span className="font-medium text-[#0b1930]">{c.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
