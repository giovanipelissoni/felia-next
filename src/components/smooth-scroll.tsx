"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * Rolagem suave da página (Lenis), ligada ao relógio do GSAP para o parallax acompanhar
 * cada quadro sem tremer. Só age na roda do mouse/trackpad: no toque, o celular rola nativo.
 * Links "#capítulo" também deslizam; a folga do cabeçalho fixo vem do `scroll-padding-top` (globals.css).
 * Quem pediu menos movimento fica com a rolagem normal do navegador.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ anchors: true, allowNestedScroll: true });
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, []);

  return null;
}
