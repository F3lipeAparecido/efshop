import PlaceholderImage from "@/components/ui/PlaceholderImage";

const TESTIMONIALS = [
  {
    name: "Marta Souza",
    role: "Dona de mercearia",
    quote: "Compro para revender há 3 anos. Preço justo e entrega sempre no prazo.",
  },
  {
    name: "Carlos Lima",
    role: "Cliente varejo",
    quote: "Atendimento no WhatsApp é rápido, fecho o pedido em minutos.",
  },
  {
    name: "Renata Alves",
    role: "Compradora corporativa",
    quote: "Variedade enorme e qualidade que meus clientes notam.",
  },
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-16 lg:py-24">
      <div className="container-efshop">
        <h2 className="font-display text-center text-3xl font-bold text-on-surface lg:text-[40px]">
          Quem compra, recomenda
        </h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="rounded-card border border-black/5 bg-surface-lowest p-6 shadow-card">
              <div className="flex gap-1 text-brand-orange" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined !text-lg"
                    style={{ fontVariationSettings: '"FILL" 1' }}
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="mt-4 font-body text-base leading-relaxed text-on-surface-variant/90">“{t.quote}”</p>
              <div className="mt-6 flex items-center gap-3">
                <PlaceholderImage icon="person" tone="soft" className="h-11 w-11 shrink-0 rounded-full" />
                <div>
                  <p className="font-display text-sm font-bold text-on-surface">{t.name}</p>
                  <p className="font-body text-xs text-on-surface-variant/70">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
