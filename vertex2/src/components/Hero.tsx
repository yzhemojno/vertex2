import { HERO_IMAGE_URL, WHATSAPP_LINK } from "../data";
import Icon from "./Icon";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE_URL}
          alt="Международная иммиграция"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050b17]/95 via-[#0b1930]/85 to-[#0b1930]/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050b17] via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-20 lg:px-10">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full border border-[#c9a24a]/40 bg-[#c9a24a]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#c9a24a]">
            Vertex Consulting Services
          </span>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Международная иммиграционная компания
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-slate-200">
            Профессиональная помощь в оформлении виз, получении разрешений на работу,
            бизнес-иммиграции и релокации.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Мы сопровождаем клиентов на всех этапах — от первичной консультации до получения визы.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Работаем с программами <span className="text-[#c9a24a]">США</span>,{" "}
            <span className="text-[#c9a24a]">Великобритании</span> и стран{" "}
            <span className="text-[#c9a24a]">Европейского Союза</span>.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-[#c9a24a] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-[#0b1930] shadow-lg shadow-[#c9a24a]/20 transition-transform hover:scale-105"
            >
              <Icon name="whatsapp" className="h-5 w-5" />
              Получить консультацию
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:border-[#c9a24a] hover:text-[#c9a24a]"
            >
              Наши услуги
            </a>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-6 border-t border-white/10 pt-8 sm:max-w-lg">
            <div>
              <div className="font-serif text-2xl font-semibold text-white sm:text-3xl">11+</div>
              <div className="mt-1 text-xs text-slate-400">стран для иммиграции</div>
            </div>
            <div>
              <div className="font-serif text-2xl font-semibold text-white sm:text-3xl">30+</div>
              <div className="mt-1 text-xs text-slate-400">визовых программ</div>
            </div>
            <div>
              <div className="font-serif text-2xl font-semibold text-white sm:text-3xl">100%</div>
              <div className="mt-1 text-xs text-slate-400">индивидуальный подход</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
