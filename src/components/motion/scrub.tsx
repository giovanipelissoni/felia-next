"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Movimento preso à rolagem (scrub): o elemento vai de `from` até o estado natural dele (`to`)
 * enquanto passa pela tela, entre `start` e `end` (sintaxe do ScrollTrigger, sobre o próprio
 * elemento). Ex.: a polaroid do Sobre pousando, a linha de progresso da Consulta.
 * `to` deve ser o estado natural do CSS: quem pediu menos movimento fica parado nele.
 */
export function Scrub({
  from,
  to,
  start = "top bottom",
  end = "center center",
  ...props
}: React.ComponentProps<"div"> & {
  from: gsap.TweenVars;
  to: gsap.TweenVars;
  start?: string;
  end?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const fromKey = JSON.stringify(from);
  const toKey = JSON.stringify(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(el, JSON.parse(fromKey), {
        ...JSON.parse(toKey),
        ease: "none",
        scrollTrigger: { trigger: el, start, end, scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, [fromKey, toKey, start, end]);

  return <div ref={ref} {...props} />;
}
