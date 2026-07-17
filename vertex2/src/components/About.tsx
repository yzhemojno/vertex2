import Icon from "./Icon";

const points = [
  {
    icon: "target",
    text: "Мы оказываем профессиональную поддержку в подборе оптимальной иммиграционной программы, подготовке документов и сопровождении процесса оформления виз.",
  },
  {
    icon: "globe",
    text: "Наши специалисты помогают выбрать наиболее подходящий путь для работы, бизнеса, инвестиций, учебы и долгосрочного проживания за рубежом.",
  },
  {
    icon: "support",
    text: "Мы сопровождаем клиентов индивидуально, уделяя внимание каждой детали процесса.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative bg-[#0b1930] py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c9a24a]">О компании</span>
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-snug text-white sm:text-4xl">
              Ваш надёжный проводник в мире международной иммиграции
            </h2>
            <p className="mt-6 text-slate-300">
              Vertex Consulting Services — команда экспертов по иммиграционному праву США,
              Великобритании и стран Европейского Союза, помогающая клиентам со всего мира
              реализовать планы на переезд, работу и учебу за рубежом.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-1">
            {points.map((p) => (
              <div
                key={p.text}
                className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-[#c9a24a]/40"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#c9a24a]/10 text-[#c9a24a]">
                  <Icon name={p.icon} className="h-6 w-6" />
                </div>
                <p className="text-sm leading-relaxed text-slate-300">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
