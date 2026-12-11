"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";
import wordmark from "@/assets/logo-medicina-felina.png";
import { buttonVariants } from "@/components/ui/button";
import { whatsappLink } from "@/content/site";
import { cn } from "@/lib/utils";

const wrap = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";

/** `true` enquanto o cabeçalho (~90px) está sobre a abertura petróleo (#inicio). */
function useOverHero() {
  const [overHero, setOverHero] = useState(true);
  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setOverHero(entry.isIntersecting), {
      rootMargin: "-90px 0px 0px 0px",
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);
  return overHero;
}

/**
 * Cabeçalho fixo (opção A · "Troca de cor", escolhida em dez/2026).
 * - Sobre a abertura: faixa petróleo, logo oficial em branco (filtro brightness-0 + invert)
 *   e botão Agendar branco.
 * - Depois dela: fundo transparente, logo na cor original e botão petróleo.
 * - Celular: o botão do cabeçalho não aparece (a abertura já tem os dois botões) e a barra
 *   de baixo (WhatsApp + Agendar) só entra quando a abertura sai da tela.
 */
export function SiteHeader() {
  const overHero = useOverHero();
  return (
    <>
      <header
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
                overHero ? "brightness-0 invert" : "brightness-100 invert-0",
              )}
            />
          </a>
          <a
            href="#agendamento"
            className={cn(
              buttonVariants({ variant: overHero ? "light" : "default", size: "pill-sm" }),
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
