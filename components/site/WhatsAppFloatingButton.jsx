import { WHATSAPP_MESSAGES, buildWhatsAppLink } from "@/lib/whatsapp";

export default function WhatsAppFloatingButton() {
  return (
    <a
      href={buildWhatsAppLink(WHATSAPP_MESSAGES.generic)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="animate-whatsapp-pulse fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-2xl text-white shadow-card-hover transition-transform hover:scale-105 sm:bottom-8 sm:right-8"
    >
      <i className="fi fi-brands-whatsapp" aria-hidden="true" />
    </a>
  );
}
