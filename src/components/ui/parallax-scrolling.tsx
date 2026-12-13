"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

/**
 * Parallax em camadas (adaptado de "Parallax Scrolling" da Osmo, via 21st:
 * https://21st.dev/@osmosupply/components/parallax-scrolling).
 *
 * Diferenças do original:
 * - As camadas vêm como `children` (cada uma com `data-parallax-layer="1..4"`), em vez das
 *   imagens fixas da Osmo; quem usa decide o desenho (ver deploy/horizon-parallax.tsx).
 * - O Lenis (rolagem suave) saiu daqui e foi para `SmoothScroll`, uma vez para a página toda.
 * - Limpeza com `gsap.context().revert()`, que só desfaz o que este componente criou
 *   (o original matava todos os ScrollTriggers da página e deixava o ticker do Lenis ligado).
 * - Quem pediu menos movimento vê a cena parada.
 *
 * Camada 1 desce mais (fica "longe"); a 4 quase não se mexe (fica "perto").
 */
export type ParallaxDepth = {
  layer: string;
  yPercent?: number;
  scale?: number;
  /** Opacidade final (ex.: céu noturno que aparece ao rolar). */
  opacity?: number;
  /** Curva do GSAP (padrão "none": acompanha a rolagem em linha reta). */
  ease?: string;
};

export const defaultParallaxDepths: readonly ParallaxDepth[] = [
  { layer: "1", yPercent: 70 },
  { layer: "2", yPercent: 55 },
  { layer: "3", yPercent: 40 },
  { layer: "4", yPercent: 10 },
];

export function ParallaxScrolling({
  depths = defaultParallaxDepths,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { depths?: readonly ParallaxDepth[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: "0% 0%", end: "100% 0%", scrub: 0 },
      });
      for (const { layer, ease = "none", ...props } of depths) {
        const targets = root.querySelectorAll(`[data-parallax-layer="${layer}"]`);
        if (!targets.length) continue;
        const vars = Object.fromEntries(Object.entries(props).filter(([, v]) => v !== undefined));
        tl.to(targets, { ...vars, ease }, 0);
      }
    }, root);

    return () => ctx.revert();
  }, [depths]);

  return (
    <div
      ref={ref}
      data-parallax-layers
      className={cn("absolute inset-0 overflow-hidden", className)}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * Uma camada do parallax. Ocupa 117,5% da altura e começa 17,5% acima, como no original,
 * para sobrar desenho quando ela desce com a rolagem.
 */
export function ParallaxLayer({
  layer,
  className,
  ...props
}: React.ComponentProps<"div"> & { layer: string }) {
  return (
    <div
      data-parallax-layer={layer}
      className={cn("pointer-events-none absolute inset-x-0 top-[-17.5%] h-[117.5%] will-change-transform", className)}
      {...props}
    />
  );
}
