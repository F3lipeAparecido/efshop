import PlaceholderImage from "@/components/ui/PlaceholderImage";

const SIDE_CARDS = [
  { icon: "bolt", title: "Agilidade", desc: "Atendimento rápido e entrega eficiente para o seu pedido." },
  { icon: "verified", title: "Qualidade", desc: "Produtos selecionados das melhores marcas do mercado." },
  { icon: "groups", title: "Equipe", desc: "Consultores prontos para te ajudar a escolher melhor." },
];

export default function About() {
  return (
    <section id="sobre" className="py-16 lg:py-24">
      <div className="container-efshop grid gap-5 lg:grid-cols-3">
        <div className="rounded-card border border-black/5 bg-surface-lowest p-6 shadow-card lg:col-span-2 lg:p-10">
          <PlaceholderImage
            label="Fachada da loja Efshop"
            icon="storefront"
            tone="soft"
            className="aspect-[16/9] w-full rounded-card"
          />
          <h2 className="font-display mt-8 text-2xl font-bold text-on-surface lg:text-[40px] lg:leading-[48px]">
            Excelência que gera confiança
          </h2>
          <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-on-surface-variant/80 lg:text-lg lg:leading-[28px]">
            Há mais de uma década, a Efshop entrega o equilíbrio raro entre preço baixo e qualidade real —
            atendendo desde o consumidor final até quem compra para revender.
          </p>
          <div className="mt-8 flex flex-wrap gap-8">
            <div>
              <p className="font-display text-3xl font-extrabold text-primary">+10 anos</p>
              <p className="font-body text-sm text-on-surface-variant/80">no mercado</p>
            </div>
            <div>
              <p className="font-display text-3xl font-extrabold text-primary">100%</p>
              <p className="font-body text-sm text-on-surface-variant/80">comprometidos com você</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          {SIDE_CARDS.map((card) => (
            <div key={card.title} className="rounded-card border border-black/5 bg-surface-lowest p-6 shadow-card">
              <span className="material-symbols-outlined text-brand-orange">{card.icon}</span>
              <h3 className="font-display mt-3 text-xl font-bold text-on-surface">{card.title}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-on-surface-variant/80">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
