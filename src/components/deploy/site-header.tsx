"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";
import wordmark from "@/assets/logo-medicina-felina.png";
import { buttonVariants } from "@/components/ui/button";
import { whatsappLink } from "@/content/site";
import { cn } from "@/lib/utils";

const wrap = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";

/**
 * `overHero`: o cabeçalho (~90px) está sobre a abertura (#inicio).
 * `overDark`: o cabeçalho está sobre qualquer faixa escura (seções com `data-surface="dark"`),
 * para a logo e o botão ficarem brancos também nas faixas petróleo do meio da página.
 */
function useHeaderSurface() {
  const [overHero, setOverHero] = useState(true);
  const [overDark, setOverDark] = useState(true);
  useEffect(() => {
    const hero = document.getElementById("inicio");
    const observer = new IntersectionObserver(([entry]) => setOverHero(entry.isIntersecting), {
      rootMargin: "-90px 0px 0px 0px",
    });
    if (hero) observer.observe(hero);

    const check = () => {
      // O que está logo abaixo da linha do meio do cabeçalho (ignorando o próprio cabeçalho).
      const below = document
        .elementsFromPoint(8, 44)
        .find((el) => !el.closest("[data-site-header]") && !el.closest("[data-mobile-dock]"));
      const surface = below?.closest<HTMLElement>("[data-surface]");
      setOverDark(surface?.dataset.surface === "dark");
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);
  return { overHero, overDark };
}

/**
 * Cabeçalho fixo (opção A · "Troca de cor", escolhida em dez/2026).
 * - Sobre a abertura: faixa petróleo, logo oficial em branco (filtro brightness-0 + invert)
 *   e botão Agendar branco.
 * - Depois dela: fundo transparente, logo na cor original e botão petróleo. Sobre as outras
 *   faixas escuras (`data-surface="dark"`), logo e botão voltam a ficar brancos.
 * - Celular: o botão do cabeçalho não aparece (a abertura já tem os dois botões) e a barra
 *   de baixo (WhatsApp + Agendar) só entra quando a abertura sai da tela.
 */
export function SiteHeader() {
  const { overHero, overDark } = useHeaderSurface();
  const light = overHero || overDark;
  return (
    <>
      <header
        data-site-header
        className={cn(
          "fixed inset-x-0 top-0 z-30 transition-colors duration-300 motion-reduce:transition-none",
          overHero ? "bg-petrol-deep" : "bg-transparent",
        )}
      >
        <div className={cn(wrap, "flex items-center justify-between py-3.5")}>
          <a
            href="#inicio"
            aria-label="FELIA Medicina Felina, início"
            className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua"
          >
            <Image
              src={wordmark}
              alt=""
              priority
              sizes="112px"
              className={cn(
                "h-auto w-[96px] transition-[filter] duration-300 motion-reduce:transition-none sm:w-[112px]",
                light ? "brightness-0 invert" : "brightness-100 invert-0",
              )}
            />
          </a>
          <a
            href="#agendamento"
            className={cn(
              buttonVariants({ variant: light ? "light" : "default", size: "pill-sm" }),
              "shadow-soft transition-colors duration-300 max-sm:hidden",
            )}
          >
            Agendar
            <ArrowRightIcon aria-hidden strokeWidth={1.5} />
          </a>
        </div>
      </header>
      <MobileDock visible={!overHero} />
    </>
  );
}

/** Barra fixa no celular (WhatsApp + Agendar), só depois da abertura. */
function MobileDock({ visible }: { visible: boolean }) {
  return (
    <nav
      data-mobile-dock
      aria-label="Ações rápidas"
      aria-hidden={!visible}
      inert={!visible}
      className={cn(
        "fixed inset-x-3 bottom-3 z-30 grid grid-cols-2 gap-2.5 rounded-full bg-white p-2.5 shadow-soft transition-[translate,opacity] duration-300 sm:hidden motion-reduce:transition-none",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[calc(100%+16px)] opacity-0",
      )}
    >
      <a
        href={whatsappLink("Olá! Vim pelo site da FELIA.")}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(buttonVariants({ variant: "outline-brand", size: "pill" }), "px-3")}
      >
        WhatsApp
      </a>
      <a href="#agendamento" className={cn(buttonVariants({ size: "pill" }), "px-3")}>
        Agendar
      </a>
    </nav>
  );
}
