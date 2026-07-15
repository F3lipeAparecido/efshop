const STEPS = [
  { number: 1, title: "Escolha", desc: "Navegue pelas categorias e encontre o que precisa." },
  { number: 2, title: "Solicite", desc: 'Clique em "Solicitar orçamento" no produto desejado.' },
  { number: 3, title: "WhatsApp", desc: "Um consultor fecha o pedido com você em minutos." },
  { number: 4, title: "Retire", desc: "Retire na loja física com agilidade e sem filas." },
];

export default function HowToBuy() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container-efshop">
        <h2 className="font-display text-center text-3xl font-bold text-on-surface lg:text-[40px]">
          Como comprar
        </h2>
        <div className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="absolute left-0 right-0 top-7 hidden h-0.5 bg-outline-variant lg:block" aria-hidden="true" />
          {STEPS.map((step) => (
            <div key={step.number} className="relative flex flex-col items-center text-center">
              <span className="font-display brand-gradient relative z-10 grid h-14 w-14 place-items-center rounded-full text-xl font-extrabold text-white">
                {step.number}
              </span>
              <h3 className="font-display mt-4 text-lg font-bold text-on-surface">{step.title}</h3>
              <p className="mt-2 max-w-[220px] font-body text-sm text-on-surface-variant/80">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
