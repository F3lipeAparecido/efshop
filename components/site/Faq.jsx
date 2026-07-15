const FAQS = [
  {
    q: "Como solicito um orçamento?",
    a: 'Clique em qualquer botão "Solicitar orçamento" do site — você será direcionado ao nosso WhatsApp com a mensagem já preenchida.',
  },
  {
    q: "Vocês fazem entregas?",
    a: "Sim! Consulte a disponibilidade e o prazo para sua região diretamente com um de nossos consultores.",
  },
  {
    q: "Qual o valor mínimo para atacado?",
    a: "O valor mínimo varia por categoria — fale com a gente pelo WhatsApp para confirmar as condições do atacado.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="py-16 lg:py-24">
      <div className="container-efshop max-w-3xl">
        <h2 className="font-display text-center text-3xl font-bold text-on-surface lg:text-[40px]">
          Perguntas frequentes
        </h2>
        <div className="mt-10 flex flex-col gap-3">
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="group rounded-card border border-black/5 bg-surface-lowest p-5 shadow-card open:shadow-card-hover"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange">
                {item.q}
                <span className="material-symbols-outlined shrink-0 transition-transform duration-300 group-open:rotate-45">
                  add
                </span>
              </summary>
              <p className="mt-3 font-body text-sm leading-relaxed text-on-surface-variant/80">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
