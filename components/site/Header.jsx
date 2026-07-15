"use client";

import { useState } from "react";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import Wordmark from "@/components/ui/Wordmark";
import { WHATSAPP_MESSAGES, buildWhatsAppLink, INSTAGRAM_URL } from "@/lib/whatsapp";

const NAV_LINKS = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#produtos", label: "Produtos" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#contato", label: "Contato" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-outline-variant/60 bg-background/85 backdrop-blur-md">
      <div className="container-efshop flex h-20 items-center justify-between">
        <a href="#inicio" className="flex items-center gap-2">
          <img src="/logo.png" alt="Efshop" className="h-9 w-9" />
          <Wordmark />
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm font-semibold text-on-surface-variant transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={buildWhatsAppLink(WHATSAPP_MESSAGES.generic)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar no WhatsApp"
            className="text-lg text-on-surface-variant transition-colors hover:text-brand-orange"
          >
            <i className="fi fi-brands-whatsapp" aria-hidden="true" />
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram da Efshop"
            className="text-lg text-on-surface-variant transition-colors hover:text-brand-orange"
          >
            <i className="fi fi-brands-instagram" aria-hidden="true" />
          </a>
          <WhatsAppButton message={WHATSAPP_MESSAGES.generic} className="h-12 px-5 text-sm">
            Solicitar orçamento
          </WhatsAppButton>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-btn text-on-surface lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-drawer"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="material-symbols-outlined">{open ? "close" : "menu"}</span>
        </button>
      </div>

      {open && (
        <div id="mobile-drawer" className="border-t border-outline-variant/60 bg-surface-lowest lg:hidden">
          <nav className="container-efshop flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-input px-2 py-3 font-body text-base font-semibold text-on-surface-variant hover:bg-surface"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-4 px-2">
              <a
                href={buildWhatsAppLink(WHATSAPP_MESSAGES.generic)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Falar no WhatsApp"
                className="text-lg text-on-surface-variant hover:text-brand-orange"
              >
                <i className="fi fi-brands-whatsapp" aria-hidden="true" />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Efshop"
                className="text-lg text-on-surface-variant hover:text-brand-orange"
              >
                <i className="fi fi-brands-instagram" aria-hidden="true" />
              </a>
            </div>
            <WhatsAppButton message={WHATSAPP_MESSAGES.generic} className="mt-3 w-full">
              Solicitar orçamento
            </WhatsAppButton>
          </nav>
        </div>
      )}
    </header>
  );
}
