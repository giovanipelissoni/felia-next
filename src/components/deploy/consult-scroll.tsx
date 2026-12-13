"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";
import heroCatHome from "@/assets/hero-cat-home.jpg";
import heroCatPill from "@/assets/hero-cat-pill.jpg";
import { ChooseServiceButton } from "@/components/booking-context";
import { buttonVariants } from "@/components/deploy/button";
import { Reveal } from "@/components/deploy/reveal";
import { Container, Section, SectionLead, SectionTitle } from "@/components/deploy/section";
import { Scrub } from "@/components/motion/scrub";
import { SplitLines } from "@/components/motion/split-lines";
import { consultation } from "@/content/site";
import { cn } from "@/lib/utils";

const photos = [
  { src: heroCatHome, alt: consultation.photoAlts[0] },
  { src: heroCatPill, alt: consultation.photoAlts[1] },
];

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

/**
 * "Como é uma consulta em casa" · direção C, escolhida em dez/2026 (as opções A e B foram descartadas).
 * Rolagem com foto fixa: no computador, a foto fica parada à esquerda
 * e as etapas acendem uma a uma conforme a rolagem, como uma narrativa.
 * No celular, foto em cima e etapas empilhadas, todas visíveis.
 * Referências 21st: Scroll 01 (@felipemenezes098) e Sticky Content Wrapper (@hyperiux).
 *
 * Acabamento (polish, dez/2026): rosa escuro nos textos pequenos, etapas fora de foco a 50%
 * (legíveis), entrada ao rolar (<Reveal />), lista fechada com linha e mais respiro antes
 * do botão.
 */
export function ConsultScroll() {
  const steps = consultation.steps;
  const [active, setActive] = useState(0);
  const itemsRef = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    itemsRef.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <Section id="consulta">
      <Reveal />
      <Container className="grid items-start gap-[clamp(32px,5vw,80px)] lg:grid-cols-[0.95fr_1.05fr]">
        <div data-reveal className="lg:sticky lg:top-24">
          <div className="relative aspect-[4/3] overflow-hidden rounded-t-[200px] rounded-b-[24px] bg-sand shadow-soft lg:aspect-[4/5]">
            {photos.map((photo, i) => (
              <Image
                key={photo.alt}
                src={photo.src}
                alt={i === 0 ? photo.alt : ""}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                // Troca em cortina: a foto nova sobe por cima da anterior, que só sai depois de coberta.
                className={cn(
                  "object-cover transition-[clip-path] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  i === active % photos.length
                    ? "z-[1] [clip-path:inset(0_0_0_0)]"
                    : "z-0 [clip-path:inset(100%_0_0_0)] delay-[900ms]",
                )}
              />
            ))}
          </div>
          <div className="mt-5 hidden lg:block" aria-hidden>
            <div className="flex gap-1.5">
              {steps.map((step, i) => (
                <span
                  key={step.title}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors duration-500 motion-reduce:transition-none",
                    i <= active ? "bg-petrol" : "bg-petrol/15",
                  )}
                />
              ))}
            </div>
            <p className="mt-3 text-[14px] text-rose-text tabular-nums">
              Etapa {active + 1} de {steps.length} · <span className="font-medium">{steps[active].short}</span>
            </p>
          </div>
        </div>

        <div>
          <header data-reveal style={delay(100)}>
            <SectionTitle data-split className="text-balance">
              <SplitLines text={consultation.title} />
            </SectionTitle>
            <SectionLead className="text-pretty">{consultation.lead}</SectionLead>
          </header>

          <div className="relative mt-10 lg:mt-16 lg:pl-10">
          {/* Linha de progresso (desktop): se desenha conforme as etapas passam pelo meio da tela. */}
          <div aria-hidden className="absolute inset-y-0 left-0 hidden w-0.5 overflow-hidden rounded-full bg-petrol/12 lg:block">
            <Scrub className="size-full origin-top bg-petrol" from={{ scaleY: 0 }} to={{ scaleY: 1 }} start="top 55%" end="bottom 55%" />
          </div>
          <ol className="border-b border-petrol/15">
            {steps.map((step, i) => {
              const isActive = i === active;
              return (
                <li
                  key={step.title}
                  ref={(el) => { itemsRef.current[i] = el; }}
                  data-index={i}
                  data-reveal
                  className={cn(
                    "border-t py-8 transition-colors duration-500 motion-reduce:transition-none lg:flex lg:min-h-[42vh] lg:flex-col lg:justify-center lg:py-10",
                    isActive ? "border-petrol/45" : "border-petrol/15",
                  )}
                >
                  {/* Contraste WCAG AA preservado em todas as etapas (sem opacity-50); a etapa ativa
                      se destaca pela cor cheia do número, indicador rosa e leve deslocamento. */}
                  <div
                    className={cn(
                      "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                      isActive && "lg:translate-x-1.5",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "font-serif text-[clamp(3rem,2.4rem+2vw,4.5rem)] leading-none font-medium tabular-nums transition-colors duration-500 motion-reduce:transition-none",
                          isActive ? "text-petrol" : "text-petrol/72",
                        )}
                        aria-hidden
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        aria-hidden
                        className={cn(
                          "hidden size-2 rounded-full bg-rose-text transition-opacity duration-500 motion-reduce:transition-none lg:inline-block",
                          isActive ? "opacity-100" : "opacity-0",
                        )}
                      />
                    </div>
                    <h3
                      className={cn(
                        "mt-3 font-serif text-[clamp(1.6rem,1.3rem+1vw,2.2rem)] leading-tight font-medium text-balance transition-colors duration-500 motion-reduce:transition-none",
                        isActive ? "text-petrol-deep" : "text-petrol-deep/80",
                      )}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[48ch] text-base leading-[1.65] text-pretty text-ink-soft sm:text-[17px]">
                      {step.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
          </div>

          <ChooseServiceButton
            service="Consulta Clínica Domiciliar"
            className={buttonVariants({ size: "pill", className: "mt-10 max-sm:w-full" })}
          >
            {consultation.cta}
            <ArrowRightIcon
              aria-hidden
              strokeWidth={1.5}
              className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/button:translate-x-1 motion-reduce:transition-none"
            />
          </ChooseServiceButton>
        </div>
      </Container>
    </Section>
  );
}
