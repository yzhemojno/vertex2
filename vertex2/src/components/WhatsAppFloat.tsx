import { WHATSAPP_LINK } from "../data";
import Icon from "./Icon";

export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noreferrer"
      aria-label="Написать в WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/30 transition-transform hover:scale-110"
    >
      <Icon name="whatsapp" className="h-7 w-7" />
    </a>
  );
}
