import { WHY_US } from "../data";
import Icon from "./Icon";

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-[#f8f6f1] py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a6822f]">Почему мы</span>
          <h2 className="mt-4 font-serif text-3xl font-semibold text-[#0b1930] sm:text-4xl">
            Почему выбирают Vertex Consulting Services
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#0b1930]/10 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0b1930] text-[#c9a24a]">
                <Icon name={item.icon} className="h-6 w-6" />
              </div>
              <p className="mt-5 text-sm font-medium leading-relaxed text-[#0b1930]">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
