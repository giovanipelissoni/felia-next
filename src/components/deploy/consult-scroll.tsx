"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import heroCatHome from "@/assets/hero-cat-home.jpg";
import heroCatPill from "@/assets/hero-cat-pill.jpg";
import { ChooseServiceButton } from "@/components/booking-context";
import { buttonVariants } from "@/components/deploy/button";
import { Reveal } from "@/components/deploy/reveal";
import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "@/components/deploy/section";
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
                className={cn(
                  "object-cover transition-opacity duration-700",
                  i === active % photos.length ? "opacity-100" : "opacity-0",
                )}
              />
            ))}
          </div>
          <div className="mt-5 hidden lg:block" aria-hidden>
            <div className="flex gap-1.5">
              {steps.map((step, i) => (
                <span
                  key={step.title}
                  className={cn("h-1 flex-1 rounded-full transition-colors duration-500", i <= active ? "bg-petrol" : "bg-petrol/15")}
                />
              ))}
            </div>
            <p className="mt-3 text-[14px] text-rose-text">
              Etapa {active + 1} de {steps.length} · <span className="font-medium">{steps[active].short}</span>
            </p>
          </div>
        </div>

        <div>
          <header data-reveal style={delay(100)}>
            <Eyebrow className="text-rose-text">{consultation.eyebrow}</Eyebrow>
            <SectionTitle className="text-balance">{consultation.title}</SectionTitle>
            <SectionLead className="text-pretty">{consultation.lead}</SectionLead>
          </header>

          <ol className="mt-10 border-b border-petrol/15 lg:mt-16">
            {steps.map((step, i) => (
              <li
                key={step.title}
                ref={(el) => { itemsRef.current[i] = el; }}
                data-index={i}
                data-reveal
                className="border-t border-petrol/15 py-8 lg:flex lg:min-h-[42vh] lg:flex-col lg:justify-center lg:py-10"
              >
                {/* O "acende/apaga" fica num bloco interno, separado da entrada ao rolar do <li>.
                    50%: as etapas fora de foco continuam legíveis para quem lê adiantado. */}
                <div
                  className={cn(
                    "transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    i === active ? "lg:opacity-100" : "lg:opacity-50",
                  )}
                >
                <span className="font-serif text-[clamp(3rem,2.4rem+2vw,4.5rem)] leading-none font-semibold text-petrol" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-serif text-[clamp(1.6rem,1.3rem+1vw,2.2rem)] leading-tight font-semibold text-petrol-deep">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[48ch] text-[17px] leading-[1.65] text-pretty text-ink-soft">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <ChooseServiceButton
            service="Consulta Clínica Domiciliar"
            className={buttonVariants({ size: "pill", className: "mt-10 max-sm:w-full" })}
          >
            {consultation.cta}
          </ChooseServiceButton>
        </div>
      </Container>
    </Section>
  );
}
