import PlaceholderImage from "@/components/ui/PlaceholderImage";

const ITEMS = [
  { icon: "grid_view", title: "Variedade Imbatível", desc: "Milhares de itens em um só lugar." },
  { icon: "payments", title: "Pagamento Facilitado", desc: "Diversas formas de pagamento para você." },
  { icon: "workspace_premium", title: "Produtos Selecionados", desc: "Curadoria das melhores marcas do mercado." },
  { icon: "support_agent", title: "Consultoria de Compra", desc: "Time pronto para te ajudar a decidir melhor." },
];

export default function Differentials() {
  return (
    <section className="bg-surface py-16 lg:py-24">
      <div className="container-efshop grid gap-5 lg:grid-cols-3">
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2">
          {ITEMS.map((item) => (
            <div key={item.title} className="rounded-card border border-black/5 bg-surface-lowest p-6 shadow-card">
              <span className="material-symbols-outlined text-brand-orange">{item.icon}</span>
              <h3 className="font-display mt-3 text-lg font-bold text-on-surface">{item.title}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-on-surface-variant/80">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="relative min-h-[280px] overflow-hidden rounded-card shadow-card">
          <PlaceholderImage icon="handshake" tone="dark" className="absolute inset-0 h-full w-full" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="relative flex h-full flex-col justify-end p-6">
            <h3 className="font-display text-xl font-bold text-white">Sempre perto de você</h3>
            <p className="mt-2 font-body text-sm text-white/85">Atendimento humano, do início ao fim da compra.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
