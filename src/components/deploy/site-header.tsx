"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRightIcon, ChevronDownIcon } from "lucide-react";
import wordmark from "@/assets/logo-felia-wordmark.svg";
import wordmarkLight from "@/assets/logo-felia-wordmark-light.svg";
import { ChapterRail } from "@/components/deploy/chapter-rail";
import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { chapters, chaptersUi, poster, whatsappLink, type ChapterId } from "@/content/site";
import { cn } from "@/lib/utils";

const wrap = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";

/** Superfície (`data-surface`) do que está embaixo de um ponto da tela, ignorando o cabeçalho e as barras fixas. */
function surfaceAt(x: number, y: number) {
  const below = document
    .elementsFromPoint(x, y)
    .find((el) => !el.closest("[data-site-header], [data-mobile-dock], [data-chapter-rail]"));
  return below?.closest<HTMLElement>("[data-surface]")?.dataset.surface;
}

/**
 * Monitora a posição da página para o cabeçalho e o trilho de capítulos:
 * - `showHeader`: a seção #sobre já chegou ao topo: antes disso (paisagem e abertura) o cabeçalho fica escondido
 * - `overDark`: a faixa logo abaixo do cabeçalho tem `data-surface="dark"`
 * - `railDark`: a faixa atrás do trilho lateral (meio da borda direita) é escura
 * - `inScene`: a paisagem ainda ocupa a maior parte da tela: o trilho fica escondido
 * - `pastIntro`: já passou da abertura (#inicio): mostra a barra inferior do celular
 * - `activeId`: capítulo atual passando pelo terço superior da tela (scroll-spy)
 * - `progress`: progresso de leitura da página (0..1) para a linha de 2px
 */
function usePageMetrics() {
  const [state, setState] = useState({
    showHeader: false,
    overDark: false,
    railDark: false,
    inScene: true,
    pastIntro: false,
    activeId: "inicio" as ChapterId,
    progress: 0,
  });

  useEffect(() => {
    let raf = 0;

    const measure = () => {
      raf = 0;
      const vh = window.innerHeight;
      const scene = document.getElementById("topo");
      const hero = document.getElementById("inicio");
      const about = document.getElementById("sobre");

      // Na paisagem, o céu anoitece ao rolar (horizon-parallax.tsx): passado 1/5 da tela, conta como escuro.
      const sceneNight = scene ? window.scrollY > vh * 0.2 && scene.getBoundingClientRect().bottom > 44 : false;
      // A cor segue a faixa logo abaixo da borda do cabeçalho (ele tem ~70–90px de altura).
      const headerBottom = document.querySelector<HTMLElement>("[data-site-header]")?.offsetHeight ?? 72;
      const overDark = sceneNight || surfaceAt(16, headerBottom + 4) === "dark";
      const railDark = surfaceAt(window.innerWidth - 16, vh / 2) === "dark";
      const showHeader = about ? about.getBoundingClientRect().top <= 90 : true;
      const inScene = scene ? scene.getBoundingClientRect().bottom > vh * 0.5 : false;
      const pastIntro = hero ? hero.getBoundingClientRect().bottom <= 90 : true;

      const probeY = vh * 0.32;
      let activeId: ChapterId = "inicio";
      for (const { id } of chapters) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probeY) activeId = id;
      }

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      setState((prev) =>
        prev.showHeader === showHeader &&
        prev.overDark === overDark &&
        prev.railDark === railDark &&
        prev.inScene === inScene &&
        prev.pastIntro === pastIntro &&
        prev.activeId === activeId &&
        Math.abs(prev.progress - progress) < 0.002
          ? prev
          : { showHeader, overDark, railDark, inScene, pastIntro, activeId, progress },
      );
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return state;
}

/**
 * Cabeçalho fixo minimalista (dez/2026 · "Trilho lateral de capítulos"):
 * - Só logo + Agendar. Fica escondido na paisagem (#topo) e na abertura (#inicio), que já têm
 *   os próprios botões, e desce quando a seção #sobre chega ao topo. Barra sólida
 *   que acompanha a faixa abaixo (`bg-petrol-deep` nas escuras, `bg-cream` nas claras),
 *   com a linha fina de progresso de leitura (2px) na borda inferior.
 * - Desktop: a navegação mora no trilho lateral direito (chapter-rail.tsx).
 * - Celular/tablet: pílula com o capítulo atual (ex.: "Serviços ▾") abrindo a gaveta de
 *   capítulos, e barra fixa inferior (WhatsApp + Agendar) depois da abertura.
 * Referências 21st: Kokonut Scroll Index (@kokonutd) e Cue Scrollspy Line Navigation.
 */
export function SiteHeader() {
  const { showHeader, overDark, railDark, inScene, pastIntro, activeId, progress } = usePageMetrics();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const light = overDark;
  const current = chapters.find((c) => c.id === activeId) ?? chapters[0];

  return (
    <>
      <header
        data-site-header
        aria-hidden={!showHeader || undefined}
        inert={!showHeader}
        className={cn(
          "fixed inset-x-0 top-0 z-30 border-b transition-[background-color,border-color,color,translate,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          showHeader ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0",
          light ? "border-cream/12 bg-petrol-deep text-cream" : "border-petrol/12 bg-cream text-petrol-deep",
        )}
      >
        <div className={cn(wrap, "flex items-center justify-between gap-4 py-3")}>
          <a
            href="#inicio"
            aria-label="FELIA Medicina Felina, voltar ao início"
            className="w-fit rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose"
          >
            {/* SVG em duas cores (petróleo e creme): troca o arquivo em vez de filtro CSS. */}
            <Image
              src={light ? wordmarkLight : wordmark}
              alt=""
              loading="eager"
              unoptimized
              className="h-auto w-[96px] sm:w-[112px]"
            />
          </a>

          <div className="flex items-center justify-end gap-2">
            {/* Pílula do capítulo atual (celular e tablet) */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={`${chaptersUi.pillLabel} ${current.label}`}
              aria-haspopup="dialog"
              aria-expanded={drawerOpen}
              className={cn(
                "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full pr-3 pl-4 text-sm font-medium ring-1 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden motion-reduce:transition-none",
                light
                  ? "bg-petrol-deep text-cream ring-cream/25 hover:bg-cream/10 focus-visible:outline-cream"
                  : "bg-white/80 text-petrol-deep ring-petrol/15 hover:bg-white focus-visible:outline-petrol",
              )}
            >
              <span
                aria-hidden
                className={cn("size-1.5 rounded-full", light ? "bg-rose" : "bg-rose-text")}
              />
              {/* `key` troca o nome com um fade curto a cada capítulo novo */}
              <span key={current.id} className="felia-step-in whitespace-nowrap">
                {current.short}
              </span>
              <ChevronDownIcon aria-hidden className="size-4 opacity-70" strokeWidth={1.75} />
            </button>

            <a
              data-cta="header-agendar" href="#agendamento"
              className={cn(
                buttonVariants({ variant: light ? "light" : "default", size: "pill-sm" }),
                "shadow-soft transition-colors duration-300 max-sm:hidden",
              )}
            >
              {chaptersUi.bookCta}
              <ArrowRightIcon
                aria-hidden
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover/button:translate-x-1 motion-reduce:transition-none"
              />
            </a>
          </div>
        </div>

        {/* Linha de progresso de leitura */}
        <div aria-hidden className="h-[2px] w-full overflow-hidden bg-transparent">
          <div
            className={cn(
              "h-full w-full origin-left transition-colors duration-300",
              light ? "bg-rose" : "bg-petrol",
            )}
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </header>

      <ChapterRail activeId={activeId} dark={railDark} hidden={inScene} />
      <ChapterDrawer open={drawerOpen} onOpenChange={setDrawerOpen} activeId={activeId} />
      <MobileDock visible={pastIntro} />
    </>
  );
}

/** Gaveta de capítulos para celular e tablet (< lg), aberta pela pílula do topo. */
function ChapterDrawer({
  open,
  onOpenChange,
  activeId,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
  activeId: ChapterId;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        data-lenis-prevent
        className="w-[86vw] max-w-[340px] border-l border-petrol/12 bg-cream p-0 text-ink"
      >
        <SheetHeader className="border-b border-petrol/10 px-6 py-5">
          <SheetTitle className="font-serif text-[22px] font-medium text-petrol-deep">{chaptersUi.drawerTitle}</SheetTitle>
          <SheetDescription className="text-sm text-ink-soft">{chaptersUi.drawerText}</SheetDescription>
        </SheetHeader>

        <nav aria-label={chaptersUi.railLabel} className="flex-1 overflow-y-auto px-4 py-4">
          <ol className="grid gap-1">
            {chapters.map((item, idx) => {
              const isActive = activeId === item.id;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => onOpenChange(false)}
                    className={cn(
                      "flex min-h-12 items-center gap-3.5 rounded-2xl px-4 py-2.5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-petrol",
                      isActive ? "bg-petrol-deep text-cream" : "text-petrol-deep hover:bg-sand/80",
                    )}
                  >
                    <span className={cn("w-6 font-serif text-sm font-medium tabular-nums", isActive ? "text-rose" : "text-rose-text")}>
                      {num}
                    </span>
                    <span className="font-serif text-[19px] font-medium">{item.label}</span>
                    {isActive && <span aria-hidden className="ml-auto size-2 rounded-full bg-rose" />}
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        <SheetFooter className="border-t border-petrol/10 bg-white/70 p-4">
          <a
            data-cta="menu-agendar" href="#agendamento"
            onClick={() => onOpenChange(false)}
            className={cn(buttonVariants({ variant: "default", size: "pill" }), "w-full")}
          >
            {chaptersUi.bookCtaFull}
            <ArrowRightIcon aria-hidden strokeWidth={1.5} />
          </a>
          <a
            data-cta="menu-whatsapp" href={whatsappLink(poster.heroWhatsappHello)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onOpenChange(false)}
            className={cn(buttonVariants({ variant: "outline-brand", size: "pill" }), "w-full")}
          >
            {poster.heroWhatsapp}
          </a>
        </SheetFooter>
      </SheetContent>
    </Sheet>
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
        "fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 grid grid-cols-2 gap-2.5 rounded-full bg-white p-2.5 ring-1 ring-petrol/12 shadow-[0_6px_24px_-4px_rgb(24_50_64/0.18)] transition-[translate,opacity] duration-300 sm:hidden motion-reduce:transition-none",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[calc(100%+16px)] opacity-0",
      )}
    >
      <a
        data-cta="dock-whatsapp" href={whatsappLink(poster.heroWhatsappHello)}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(buttonVariants({ variant: "outline-brand", size: "pill" }), "px-3")}
      >
        WhatsApp
      </a>
      <a data-cta="dock-agendar" href="#agendamento" className={cn(buttonVariants({ size: "pill" }), "px-3")}>
        {chaptersUi.bookCta}
      </a>
    </nav>
  );
}
