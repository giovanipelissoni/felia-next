"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** A sequência de seções da página, na ordem em que passam a vez uma para a outra. */
const chain = "#inicio, .felia-deploy > section, .felia-blade-footer";

/** Seções que não recuam quando a próxima chega: a ficha de agendamento fica sempre nítida. */
const steady = new Set(["agendamento"]);

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Lâmina entre seções (dez/2026): enquanto o topo de uma seção sobe da base até o alto da tela,
 * - o canto arredondado dela (--blade-r, layout em globals.css) se aplaina até 0;
 * - o conteúdo da seção de cima recua de leve (escala 0,97 a partir da base e opacidade 0,55).
 * O recuo fica nos filhos da seção, nunca no fundo, e nada fica preso na tela (sem pin):
 * funciona com seções de qualquer altura e não quebra as colunas fixas (sticky).
 * Quem pediu menos movimento fica com o layout parado (cantos arredondados, sem animação).
 */
export function SectionBlade() {
  useEffect(() => {
    if (reduceMotion()) return;
    gsap.registerPlugin(ScrollTrigger);

    const sections = Array.from(document.querySelectorAll<HTMLElement>(chain));
    const overlap = () =>
      parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--blade-overlap")) || 40;

    const ctx = gsap.context(() => {
      sections.slice(1).forEach((next, i) => {
        const prev = sections[i];
        const tl = gsap.timeline({
          // Começa 64px acima da base: a sobreposição que já aparece ao carregar não conta,
          // então os botões da abertura nunca abrem apagados.
          scrollTrigger: { trigger: next, start: "top bottom-=64px", end: "top top", scrub: true, invalidateOnRefresh: true },
        });
        tl.fromTo(next, { "--blade-r": () => `${overlap()}px` }, { "--blade-r": "0px", ease: "none" }, 0);

        if (steady.has(prev.id)) return;
        const content = Array.from(prev.children).filter((el) => !(el as HTMLElement).hidden);
        tl.fromTo(
          content,
          { scale: 1, opacity: 1 },
          { scale: 0.97, opacity: 0.55, transformOrigin: "50% 100%", ease: "none" },
          0,
        );
      });
    });

    // Fotos carregando, acordeão abrindo ou a ficha trocando de etapa mudam as alturas:
    // recalcula os pontos de início e fim (com folga, para não recalcular a cada quadro).
    let timer = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    ro.observe(document.body);

    return () => {
      window.clearTimeout(timer);
      ro.disconnect();
      ctx.revert();
    };
  }, []);

  return null;
}

/**
 * Parallax tipográfico na abertura: ao rolar, as 3 linhas do título sobem em velocidades
 * levemente diferentes (a última mais rápido) e se afastam. Só texto, então fica nítido em
 * qualquer tela. As linhas são marcadas com `data-hero-line` em mescla-shell.tsx.
 */
export function HeroDrift() {
  useEffect(() => {
    if (reduceMotion()) return;
    const hero = document.getElementById("inicio");
    if (!hero) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      hero.querySelectorAll<HTMLElement>("[data-hero-line]").forEach((line) => {
        const i = Number(line.dataset.heroLine);
        gsap.to(line, {
          yPercent: -14 - i * 16,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
        });
      });
    }, hero);

    return () => ctx.revert();
  }, []);

  return null;
}
