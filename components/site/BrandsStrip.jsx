"use client";

import { useEffect, useRef, useState } from "react";

const BRANDS = ["Nestlé", "Unilever", "P&G", "Coca-Cola", "Colgate", "Purina"];

function BrandSet({ hidden = false }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {BRANDS.map((brand) => (
        <span
          key={brand}
          className="font-display grayscale mr-16 shrink-0 text-xl font-bold leading-none text-on-surface-variant opacity-60 transition-all duration-300 hover:text-primary hover:opacity-100 hover:grayscale-0"
        >
          {brand}
        </span>
      ))}
    </div>
  );
}

export default function BrandsStrip() {
  const containerRef = useRef(null);
  const setRef = useRef(null);
  // Começa com um número generoso de cópias para telas grandes já no primeiro paint;
  // o efeito abaixo ajusta com precisão assim que consegue medir o DOM real.
  const [extraCopies, setExtraCopies] = useState(4);
  const [setWidth, setSetWidth] = useState(0);

  useEffect(() => {
    function recalc() {
      const containerWidth = containerRef.current?.offsetWidth || 0;
      const oneSetWidth = setRef.current?.offsetWidth || 0;
      if (!oneSetWidth || !containerWidth) return;
      // Precisamos de conteúdo suficiente para cobrir a tela inteira + o deslocamento
      // de um conjunto completo, com folga, em qualquer largura de monitor.
      const needed = Math.ceil(containerWidth / oneSetWidth) + 2;
      setExtraCopies(Math.max(needed, 1));
      setSetWidth(oneSetWidth);
    }

    recalc();
    window.addEventListener("resize", recalc);
    return () => window.removeEventListener("resize", recalc);
  }, []);

  return (
    <section className="py-14 lg:py-20">
      <div className="container-efshop">
        <p className="text-center font-body text-sm font-semibold uppercase tracking-wide text-on-surface-variant/70">
          Marcas que você encontra aqui
        </p>
      </div>

      <div
        ref={containerRef}
        className="mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        <div
          className="animate-marquee flex w-max"
          style={setWidth ? { "--marquee-distance": `${setWidth}px` } : undefined}
        >
          <div ref={setRef} className="flex shrink-0 items-center">
            {BRANDS.map((brand) => (
              <span
                key={brand}
                className="font-display grayscale mr-16 shrink-0 text-xl font-bold leading-none text-on-surface-variant opacity-60 transition-all duration-300 hover:text-primary hover:opacity-100 hover:grayscale-0"
              >
                {brand}
              </span>
            ))}
          </div>
          {Array.from({ length: extraCopies }).map((_, i) => (
            <BrandSet key={i} hidden />
          ))}
        </div>
      </div>
    </section>
  );
}
