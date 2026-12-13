"use client";

import { useState } from "react";
import { ArrowDownIcon, MapPinIcon } from "lucide-react";
import { useBooking } from "@/components/booking-context";
import { buttonVariants } from "@/components/deploy/button";
import { Container } from "@/components/deploy/section";
import { coverageUi, onRequestRegions, priorityNeighborhoods } from "@/content/site";
import { cn } from "@/lib/utils";
import { NeighborhoodChips } from "./ui";

/**
 * "Atendemos no seu bairro?" · abre a seção Agendamento (dez/2026).
 * O tutor confere a cobertura antes da ficha; o bairro e a cidade escolhidos vão
 * pelo contexto da ficha (booking-context) e já chegam preenchidos na etapa "Onde e quando".
 */
export function CoverageCheck() {
  const { neighborhood, city, pickArea } = useBooking();
  const [picked, setPicked] = useState<string | null>(null);

  const isPriority = picked !== null && (priorityNeighborhoods as readonly string[]).includes(picked);
  const region = onRequestRegions.find((r) => r.id === picked && r.id !== "Outro Bairro");
  const answer = !picked
    ? null
    : isPriority
      ? { title: coverageUi.priority(picked), note: coverageUi.priorityNote }
      : region
        ? { title: coverageUi.onRequest(region.long), note: coverageUi.onRequestNote }
        : { title: coverageUi.other, note: null };

  function startForm() {
    // A âncora rola (Lenis com anchors); o foco vai para o título da etapa atual, sem abrir o teclado.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(
      () => document.querySelector<HTMLElement>("#agendamento-form h3")?.focus({ preventScroll: true }),
      reduceMotion ? 0 : 700,
    );
  }

  return (
    <Container className="mb-[clamp(40px,5vw,64px)] grid items-start gap-x-[clamp(32px,5vw,72px)] gap-y-6 border-b border-cream/15 pb-[clamp(36px,4.5vw,56px)] lg:grid-cols-[0.8fr_1.2fr]">
      <div data-reveal>
        <h2 className="flex items-center gap-3 font-serif text-[clamp(1.6rem,1.25rem+1.2vw,2.25rem)] leading-tight font-medium text-cream">
          <MapPinIcon aria-hidden strokeWidth={1.5} className="size-[0.9em] shrink-0 text-rose" />
          {coverageUi.title}
        </h2>
        <p className="mt-3 max-w-[40ch] text-pretty text-cream/80">{coverageUi.lead}</p>
      </div>

      <div data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties} className="grid gap-5">
        <NeighborhoodChips
          onDark
          value={neighborhood}
          city={city}
          otherActive={picked === "Outro Bairro"}
          onPick={(v) => {
            pickArea(v);
            setPicked(v);
          }}
        />

        <div aria-live="polite">
          {answer && (
            <div
              key={picked}
              className="felia-step-in flex flex-wrap items-center gap-x-6 gap-y-4 rounded-2xl bg-cream/10 px-5 py-4"
            >
              <p className="min-w-[24ch] flex-1 text-pretty">
                <strong className="block font-medium text-cream">{answer.title}</strong>
                {answer.note && <span className="text-[15px] text-cream/75">{answer.note}</span>}
              </p>
              <a
                href="#agendamento-form"
                onClick={startForm}
                data-cta="bairro-comecar-ficha"
                className={cn(buttonVariants({ variant: "light", size: "pill" }), "max-sm:w-full")}
              >
                {coverageUi.cta}
                <ArrowDownIcon
                  aria-hidden
                  strokeWidth={1.5}
                  className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/button:translate-y-0.5 motion-reduce:transition-none"
                />
              </a>
            </div>
          )}
        </div>
      </div>
    </Container>
  );
}
