import PlaceholderImage from "@/components/ui/PlaceholderImage";

const CATEGORIES = [
  { name: "Alimentos", icon: "nutrition" },
  { name: "Bebidas", icon: "local_bar" },
  { name: "Higiene", icon: "soap" },
  { name: "Limpeza", icon: "cleaning_services" },
  { name: "Pet Shop", icon: "pets" },
  { name: "Bomboniere", icon: "cake" },
];

export default function Categories() {
  return (
    <section id="categorias" className="py-16 lg:py-24">
      <div className="container-efshop">
        <div className="mb-10 max-w-xl">
          <h2 className="font-display text-3xl font-bold text-on-surface lg:text-[40px] lg:leading-[48px]">
            Explore por categoria
          </h2>
          <p className="mt-3 font-body text-base text-on-surface-variant/80">
            Do básico ao especial — encontre tudo o que precisa em um só lugar.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <a
              key={cat.name}
              href="#produtos"
              className="group relative block aspect-[4/3] overflow-hidden rounded-card border border-black/5 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
            >
              <PlaceholderImage
                icon={cat.icon}
                tone="soft"
                className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                <span className="font-display text-xl font-bold text-white">{cat.name}</span>
                <span className="translate-y-2 rounded-btn bg-white px-4 py-2 text-sm font-bold text-primary opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  Ver produtos
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
