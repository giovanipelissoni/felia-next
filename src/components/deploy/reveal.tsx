"use client";

import { useEffect, useRef } from "react";

/**
 * Entrada ao rolar: os elementos com `data-reveal` dentro do pai deste componente aparecem
 * (fade + subida curta) quando entram na tela. O que já está visível ao carregar a página
 * não anima, para não piscar. Sem JS ou com `prefers-reduced-motion`, tudo aparece pronto
 * (regras em globals.css). Atraso opcional por elemento: `style={{ "--reveal-delay": "120ms" }}`.
 *
 * Elementos com `data-reveal` que surgirem depois (re-render, troca de conteúdo, recarga do
 * código em desenvolvimento) também são observados, para nunca ficarem escondidos.
 */
export function Reveal() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const scope = ref.current?.parentElement;
    if (!scope) return;
    const inView = (el: Element) => el.getBoundingClientRect().top < window.innerHeight * 0.9;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 },
    );

    const seen = new WeakSet<Element>();
    const track = (initial: boolean) => {
      scope.querySelectorAll("[data-reveal]:not([data-revealed])").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        // Na carga, o que já está na tela aparece direto; depois, tudo passa pelo observer.
        if (initial && inView(el)) el.setAttribute("data-revealed", "");
        else io.observe(el);
      });
    };

    track(true);
    scope.setAttribute("data-reveal-ready", "");

    const mo = new MutationObserver(() => track(false));
    mo.observe(scope, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-reveal"] });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return <span ref={ref} hidden />;
}
