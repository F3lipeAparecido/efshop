import WhatsAppButton from "@/components/ui/WhatsAppButton";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { WHATSAPP_MESSAGES, buildWhatsAppLink } from "@/lib/whatsapp";

export default function Hero() {
  return (
    <section id="inicio" className="pt-14 lg:pt-20">
      <div className="container-efshop">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-16">
          <div className="reveal">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-wide text-primary">
              <span className="material-symbols-outlined !text-base">verified</span>
              Prova social
            </span>
            <h1 className="font-display mt-6 flex flex-col gap-2 text-[2rem] font-extrabold leading-[1.15] tracking-tight text-on-surface sm:text-5xl lg:text-[64px] lg:leading-[1.13] lg:tracking-[-0.02em]">
              <span>Encontre</span>
              <span className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="inline-block -rotate-1 rounded-lg bg-brand-orange px-3 py-1 text-white">
                  variedade
                </span>
                <span className="inline-block rotate-1 rounded-lg bg-brand-orange px-3 py-1 text-white">
                  economia
                </span>
                <span className="inline-block -rotate-1 rounded-lg bg-brand-orange px-3 py-1 text-white">
                  qualidade
                </span>
              </span>
              <span>em um só lugar.</span>
            </h1>
            <div className="mt-8">
              <WhatsAppButton message={WHATSAPP_MESSAGES.generic}>Solicitar orçamento</WhatsAppButton>
            </div>
          </div>

          <div className="reveal lg:pt-4">
            <p className="font-body text-lg leading-relaxed text-on-surface-variant/80">
              Na Efshop você encontra produtos para o dia a dia com preços competitivos no atacado e no
              varejo. Solicite seu orçamento pelo WhatsApp e retire sua compra na loja com praticidade.
            </p>
          </div>
        </div>

        <div className="relative mt-12 overflow-hidden rounded-[32px] lg:mt-16">
          <PlaceholderImage
            label="Composição de produtos Efshop"
            icon="shopping_bag"
            tone="brand"
            className="absolute inset-0 h-full w-full"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
          <div className="relative flex min-h-[320px] flex-col justify-end gap-4 p-8 sm:min-h-[420px] sm:flex-row sm:items-end sm:justify-between sm:p-12">
            <a
              href={buildWhatsAppLink(WHATSAPP_MESSAGES.generic)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 w-fit items-center justify-center gap-2 rounded-btn bg-white px-6 font-body text-base font-bold text-primary shadow-card-hover transition-transform hover:-translate-y-0.5"
            >
              Solicitar orçamento
              <span className="material-symbols-outlined !text-xl">arrow_forward</span>
            </a>
            <a
              href="#categorias"
              className="font-body inline-flex items-center gap-1 text-base font-bold text-white underline-offset-4 hover:underline"
            >
              Saiba mais
              <span className="material-symbols-outlined !text-xl">arrow_forward</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
