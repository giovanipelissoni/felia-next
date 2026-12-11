"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRightIcon, MenuIcon } from "lucide-react";
import wordmark from "@/assets/logo-medicina-felina.png";
import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { poster, whatsappLink } from "@/content/site";
import { cn } from "@/lib/utils";

const wrap = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";

const headerNavItems = [
  { id: "sobre", label: "Sobre", fullLabel: "Sobre nós" },
  { id: "veterinaria", label: "Em casa", fullLabel: "Por que em casa" },
  { id: "consulta", label: "Consulta", fullLabel: "Como é a consulta" },
  { id: "depoimentos", label: "Depoimentos", fullLabel: "Depoimentos" },
  { id: "servicos", label: "Serviços", fullLabel: "Nossos serviços" },
  { id: "duvidas", label: "Dúvidas", fullLabel: "Dúvidas frequentes" },
] as const;

const drawerChapters = [
  { id: "sobre", fullLabel: "Sobre nós" },
  { id: "veterinaria", fullLabel: "Por que em casa" },
  { id: "consulta", fullLabel: "Como é a consulta" },
  { id: "depoimentos", fullLabel: "Depoimentos" },
  { id: "servicos", fullLabel: "Nossos serviços" },
  { id: "agendamento", fullLabel: "Agendamento" },
  { id: "duvidas", fullLabel: "Dúvidas frequentes" },
] as const;

const trackedSectionIds = [
  "inicio",
  "sobre",
  "veterinaria",
  "consulta",
  "depoimentos",
  "servicos",
  "agendamento",
  "duvidas",
] as const;

type SectionId = (typeof trackedSectionIds)[number];

/**
 * Monitora a posição da página para o cabeçalho editorial:
 * - `overHero`: o cabeçalho ainda está sobre a abertura (#inicio)
 * - `overDark`: a seção logo abaixo do cabeçalho tem `data-surface="dark"`
 * - `activeId`: seção atual passando pelo terço superior da tela (scroll-spy)
 * - `progress`: progresso de leitura da página (0..1) para a barra inferior de 2px
 */
function useHeaderNavMetrics() {
  const [state, setState] = useState<{
    overHero: boolean;
    overDark: boolean;
    activeId: SectionId;
    progress: number;
  }>({
    overHero: true,
    overDark: true,
    activeId: "inicio",
    progress: 0,
  });

  useEffect(() => {
    let raf = 0;

    const measure = () => {
      raf = 0;
      const hero = document.getElementById("inicio");
      const overHero = hero ? hero.getBoundingClientRect().bottom > 90 : false;

      const below = document
        .elementsFromPoint(16, 44)
        .find((el) => !el.closest("[data-site-header]") && !el.closest("[data-mobile-dock]"));
      const overDark = below?.closest<HTMLElement>("[data-surface]")?.dataset.surface === "dark";

      const probeY = window.innerHeight * 0.32;
      let activeId: SectionId = "inicio";
      for (const id of trackedSectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probeY) activeId = id;
      }

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      setState((prev) =>
        prev.overHero === overHero &&
        prev.overDark === overDark &&
        prev.activeId === activeId &&
        Math.abs(prev.progress - progress) < 0.002
          ? prev
          : { overHero, overDark, activeId, progress },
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
 * Cabeçalho fixo com navegação das seções (opção B · "Barra editorial + progresso", dez/2026):
 * - Fundo sólido que acompanha a seção abaixo (`bg-petrol-deep` nas faixas escuras,
 *   `bg-cream` nas faixas claras), eliminando sobreposição com títulos ao rolar.
 * - Desktop: links horizontais no centro com sublinhado rosa acompanhando a seção ativa
 *   (scroll-spy) + linha fina de progresso de leitura (2px) na borda inferior.
 * - Celular/tablet: botão "Seções" no topo direito abrindo a gaveta lateral numerada,
 *   e barra fixa inferior (WhatsApp + Agendar) depois da abertura.
 * Referências 21st: Morphing Scroll Navbar (@laziekiki) e Vellum Header.
 */
export function SiteHeader() {
  const { overHero, overDark, activeId, progress } = useHeaderNavMetrics();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const light = overHero || overDark;

  return (
    <>
      <header
        data-site-header
        className={cn(
          "fixed inset-x-0 top-0 z-30 border-b transition-colors duration-300 motion-reduce:transition-none",
          light
            ? "border-cream/12 bg-petrol-deep text-cream"
            : "border-petrol/12 bg-cream text-petrol-deep",
        )}
      >
        <div className={cn(wrap, "flex items-center justify-between gap-4 py-3 lg:grid lg:grid-cols-[1fr_auto_1fr]")}>
          <a
            href="#inicio"
            aria-label="FELIA Medicina Felina, início"
            className="w-fit rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose"
          >
            <Image
              src={wordmark}
              alt=""
              loading="eager"
              sizes="112px"
              className={cn(
                "h-auto w-[96px] transition-[filter] duration-300 motion-reduce:transition-none sm:w-[112px]",
                light ? "brightness-0 invert" : "brightness-100 invert-0",
              )}
            />
          </a>

          <nav aria-label="Navegação das seções" className="hidden items-center gap-1 lg:flex">
            {headerNavItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative inline-flex min-h-10 items-center px-3 text-sm font-medium whitespace-nowrap transition-colors duration-200 focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-2",
                    light
                      ? isActive
                        ? "text-cream focus-visible:outline-cream"
                        : "text-cream/75 hover:text-cream focus-visible:outline-cream"
                      : isActive
                        ? "text-petrol-deep focus-visible:outline-petrol"
                        : "text-ink-soft hover:text-petrol-deep focus-visible:outline-petrol",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute right-3 bottom-1 left-3 h-0.5 origin-left rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                      light ? "bg-rose" : "bg-rose-text",
                      isActive ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir navegação das seções"
              aria-expanded={drawerOpen}
              className={cn(
                "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-3.5 text-sm font-medium ring-1 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden",
                light
                  ? "bg-petrol-deep text-cream ring-cream/25 hover:bg-cream/10 focus-visible:outline-cream"
                  : "bg-white text-petrol-deep ring-petrol/15 shadow-soft hover:bg-sand/70 focus-visible:outline-petrol",
              )}
            >
              <MenuIcon aria-hidden className="size-4" strokeWidth={1.75} />
              <span>Seções</span>
            </button>

            <a
              href="#agendamento"
              className={cn(
                buttonVariants({ variant: light ? "light" : "default", size: "pill-sm" }),
                "shadow-soft transition-colors duration-300 max-sm:hidden",
              )}
            >
              Agendar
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

      <SectionDrawer open={drawerOpen} onOpenChange={setDrawerOpen} activeId={activeId} />
      <MobileDock visible={!overHero} />
    </>
  );
}

/** Gaveta lateral de seções para celular e tablet (< lg). */
function SectionDrawer({
  open,
  onOpenChange,
  activeId,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
  activeId: SectionId;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-[86vw] max-w-[340px] border-l border-petrol/12 bg-cream p-0 text-ink">
        <SheetHeader className="border-b border-petrol/10 px-6 py-5">
          <SheetTitle className="font-serif text-[22px] font-medium text-petrol-deep">Navegar pela página</SheetTitle>
          <SheetDescription className="text-sm text-ink-soft">
            Escolha uma seção para ir direto até ela.
          </SheetDescription>
        </SheetHeader>

        <nav aria-label="Seções da página" className="flex-1 overflow-y-auto px-4 py-4">
          <ol className="grid gap-1">
            {drawerChapters.map((item, idx) => {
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
                    <span className="font-serif text-[19px] font-medium">{item.fullLabel}</span>
                    {isActive && <span aria-hidden className="ml-auto size-2 rounded-full bg-rose" />}
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        <SheetFooter className="border-t border-petrol/10 bg-white/70 p-4">
          <a
            href="#agendamento"
            onClick={() => onOpenChange(false)}
            className={cn(buttonVariants({ variant: "default", size: "pill" }), "w-full")}
          >
            Agendar atendimento
            <ArrowRightIcon aria-hidden strokeWidth={1.5} />
          </a>
          <a
            href={whatsappLink(poster.heroWhatsappHello)}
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
        href={whatsappLink(poster.heroWhatsappHello)}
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
