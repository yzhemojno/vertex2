import { PROCESS_STEPS } from "../data";

export default function Process() {
  return (
    <section id="process" className="bg-[#0b1930] py-24">
      <div className="mx-auto max-w-5xl px-5 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c9a24a]">Этапы работы</span>
          <h2 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-4xl">
            Как проходит сотрудничество с нами
          </h2>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-[#c9a24a] via-white/15 to-transparent" />
          <div className="space-y-6">
            {PROCESS_STEPS.map((step, i) => (
              <div key={step} className="relative flex items-center gap-6 pl-1">
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#c9a24a] bg-[#0b1930] font-serif text-lg font-semibold text-[#c9a24a]">
                  {i + 1}
                </div>
                <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5 transition-colors hover:border-[#c9a24a]/40">
                  <p className="text-base font-medium text-white">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
