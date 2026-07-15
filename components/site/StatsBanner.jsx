const STATS = [
  { icon: "inventory_2", value: "+2.500", label: "Produtos em estoque" },
  { icon: "category", value: "+18", label: "Categorias completas" },
  { icon: "storefront", value: "Dual", label: "Atacado & Varejo" },
  { icon: "groups", value: "+500", label: "Clientes atendidos por dia" },
];

export default function StatsBanner() {
  return (
    <section className="brand-gradient py-14 lg:py-20">
      <div className="container-efshop grid grid-cols-2 gap-8 text-center text-white lg:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-2">
            <span className="material-symbols-outlined !text-3xl">{stat.icon}</span>
            <p className="font-display text-3xl font-extrabold lg:text-4xl">{stat.value}</p>
            <p className="font-body text-sm text-white/85">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
