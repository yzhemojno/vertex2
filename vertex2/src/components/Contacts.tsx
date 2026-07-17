import { WHATSAPP_LINK } from "../data";
import Icon from "./Icon";

export default function Contacts() {
  return (
    <section id="contacts" className="bg-[#0b1930] py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="grid gap-12 rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c9a24a]">Контакты</span>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-4xl">
              Получите бесплатную первичную консультацию
            </h2>
            <p className="mt-5 max-w-md text-slate-300">
              Расскажите нам о своей цели — работа, бизнес, инвестиции, учеба или переезд — и мы
              подберём подходящую программу для вас и вашей семьи.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#c9a24a]/10 text-[#c9a24a]">
                  <Icon name="mail" className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs text-slate-400">Email</div>
                  <div className="text-sm font-medium text-white">info@vertexconsulting.com</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#c9a24a]/10 text-[#c9a24a]">
                  <Icon name="phone" className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs text-slate-400">WhatsApp / Телефон</div>
                  <div className="text-sm font-medium text-white">По запросу через WhatsApp</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#c9a24a]/10 text-[#c9a24a]">
                  <Icon name="pin" className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs text-slate-400">Формат работы</div>
                  <div className="text-sm font-medium text-white">Онлайн, клиенты из любой страны</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-2xl bg-[#0b1930] p-8 text-center ring-1 ring-white/10 sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366]">
              <Icon name="whatsapp" className="h-8 w-8" />
            </div>
            <h3 className="mt-6 font-serif text-2xl font-semibold text-white">
              Напишите нам прямо сейчас
            </h3>
            <p className="mt-3 text-sm text-slate-300">
              Ответим в течение рабочего дня и назначим удобное время для консультации
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-[#c9a24a] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-[#0b1930] transition-transform hover:scale-105"
            >
              <Icon name="whatsapp" className="h-5 w-5" />
              Получить консультацию
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
