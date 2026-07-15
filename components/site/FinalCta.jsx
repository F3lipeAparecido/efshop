import { WHATSAPP_MESSAGES, buildWhatsAppLink } from "@/lib/whatsapp";

export default function FinalCta() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container-efshop">
        <div className="brand-gradient flex flex-col items-center gap-6 rounded-[32px] px-8 py-16 text-center text-white lg:py-20">
          <h2 className="font-display max-w-2xl text-3xl font-extrabold lg:text-[40px] lg:leading-[48px]">
            Pronto para economizar sem abrir mão da qualidade?
          </h2>
          <p className="max-w-xl font-body text-base text-white/90 lg:text-lg">
            Fale agora com um consultor e receba seu orçamento em minutos.
          </p>
          <a
            href={buildWhatsAppLink(WHATSAPP_MESSAGES.generic)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-btn bg-white px-8 font-body text-base font-bold text-primary shadow-card-hover transition-transform hover:-translate-y-0.5"
          >
            <i className="fi fi-brands-whatsapp text-lg" aria-hidden="true" />
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
