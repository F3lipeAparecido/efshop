import { WHATSAPP_MESSAGES, WHATSAPP_DISPLAY, buildWhatsAppLink } from "@/lib/whatsapp";

export default function Contact() {
  return (
    <section id="contato" className="bg-surface py-16 lg:py-24">
      <div className="container-efshop grid gap-8 lg:grid-cols-2 lg:items-stretch">
        <div className="flex flex-col justify-center rounded-card border border-black/5 bg-surface-lowest p-8 shadow-card lg:p-10">
          <h2 className="font-display text-3xl font-bold text-on-surface lg:text-[40px]">Visite nossa loja</h2>
          <ul className="mt-6 flex flex-col gap-5">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-brand-orange">location_on</span>
              <span className="font-body text-on-surface-variant/90">Rua Governador Pedro de Toledo, 1661</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-brand-orange">schedule</span>
              <span className="font-body text-on-surface-variant/90">Seg. a sex., 9h às 18h · Sáb., 9h às 13h</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-brand-orange">call</span>
              <span className="font-body text-on-surface-variant/90">{WHATSAPP_DISPLAY}</span>
            </li>
          </ul>
          <a
            href={buildWhatsAppLink(WHATSAPP_MESSAGES.location)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-14 w-fit items-center justify-center gap-2 rounded-btn border-2 border-primary px-6 font-body font-bold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            Como chegar
          </a>
        </div>

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3670.90845643234!2d-47.828106199999986!3d-23.0638175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c66b4ea71058bf%3A0x477c4e54bc226cb0!2sEfshop!5e0!3m2!1spt-BR!2sbr!4v1784076435046!5m2!1spt-BR!2sbr"
          title="Localização da Efshop no Google Maps"
          className="min-h-[320px] w-full rounded-card"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </section>
  );
}
