import Wordmark from "@/components/ui/Wordmark";
import { WHATSAPP_MESSAGES, WHATSAPP_DISPLAY, INSTAGRAM_URL, buildWhatsAppLink } from "@/lib/whatsapp";

const LINKS_INSTITUTIONAL = [
  { label: "Sobre", href: "#sobre" },
  { label: "Nossas Lojas", href: "#contato" },
  { label: "Trabalhe Conosco", href: "#contato" },
  { label: "Política de Privacidade", href: "#" },
];

const LINKS_SUPPORT = [
  { label: "Central de Ajuda", href: "#faq" },
  { label: "Como Comprar", href: "#" },
  { label: "Fale Conosco", href: "#contato" },
];

function FooterColumn({ title, links }) {
  return (
    <div>
      <p className="font-display text-sm font-bold uppercase tracking-wide text-on-surface">{title}</p>
      <ul className="mt-4 flex flex-col gap-3">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="font-body text-sm text-on-surface-variant/80 hover:text-primary">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-outline-variant/60 bg-surface-lowest pt-16 pb-8">
      <div className="container-efshop grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Efshop" className="h-9 w-9" />
            <Wordmark />
          </div>
          <p className="mt-3 max-w-xs font-body text-sm text-on-surface-variant/80">
            Atacado e varejo com o menor preço e a maior qualidade para o seu dia a dia.
          </p>
          <div className="mt-4 flex gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Efshop"
              className="grid h-10 w-10 place-items-center rounded-full bg-surface text-lg text-on-surface-variant hover:text-brand-orange"
            >
              <i className="fi fi-brands-instagram" aria-hidden="true" />
            </a>
            <a
              href={buildWhatsAppLink(WHATSAPP_MESSAGES.generic)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar no WhatsApp"
              className="grid h-10 w-10 place-items-center rounded-full bg-surface text-lg text-on-surface-variant hover:text-brand-orange"
            >
              <i className="fi fi-brands-whatsapp" aria-hidden="true" />
            </a>
          </div>
        </div>

        <FooterColumn title="Institucional" links={LINKS_INSTITUTIONAL} />
        <FooterColumn title="Atendimento" links={LINKS_SUPPORT} />

        <div>
          <p className="font-display text-sm font-bold uppercase tracking-wide text-on-surface">Fale conosco</p>
          <p className="mt-3 font-body text-sm text-on-surface-variant/80">
            Dúvidas ou orçamentos, fale direto com a gente pelo WhatsApp.
          </p>
          <a
            href={buildWhatsAppLink(WHATSAPP_MESSAGES.generic)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-11 items-center gap-2 rounded-input bg-brand-orange px-4 font-body text-sm font-bold text-white"
          >
            <i className="fi fi-brands-whatsapp" aria-hidden="true" />
            {WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>

      <div className="container-efshop mt-12 border-t border-outline-variant/60 pt-6">
        <p className="font-body text-center text-xs text-on-surface-variant/60">
          © {new Date().getFullYear()} Efshop. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
