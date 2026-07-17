import { useState } from "react";
import { FAQ_ITEMS } from "../data";
import Icon from "./Icon";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#f8f6f1] py-24">
      <div className="mx-auto max-w-3xl px-5 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a6822f]">FAQ</span>
          <h2 className="mt-4 font-serif text-3xl font-semibold text-[#0b1930] sm:text-4xl">
            Часто задаваемые вопросы
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-[#0b1930]/10 bg-white shadow-sm"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-medium text-[#0b1930]">{item.q}</span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0b1930]/5 text-[#0b1930] transition-transform ${
                      isOpen ? "rotate-180 bg-[#c9a24a]/15 text-[#a6822f]" : ""
                    }`}
                  >
                    <Icon name="chevron" className="h-4 w-4" />
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600">{item.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
