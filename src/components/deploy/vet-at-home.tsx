import Image from "next/image";
import {
  ArrowRightIcon,
  DogIcon,
  HourglassIcon,
  PackageXIcon,
  SearchCheckIcon,
  type LucideIcon,
} from "lucide-react";
import catPhoto from "@/assets/gatos-sofa.jpg";
import { ChooseServiceButton } from "@/components/booking-context";
import { Reveal } from "@/components/deploy/reveal";
import { Container, Section } from "@/components/deploy/section";
import { CenterSpy } from "@/components/motion/center-spy";
import { ImageReveal } from "@/components/motion/image-reveal";
import { SplitLines } from "@/components/motion/split-lines";
import { buttonVariants } from "@/components/ui/button";
import { vetAtHomeUi, vetObjections } from "@/content/site";
import { cn } from "@/lib/utils";

/** Ícone de cada objeção quebrada, na ordem de `vetObjections`. */
const objectionIcon: readonly LucideIcon[] = [PackageXIcon, DogIcon, SearchCheckIcon, HourglassIcon];

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

const arrowNudge =
  "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/button:translate-x-1 motion-reduce:transition-none";

/**
 * "Por que atendimento em casa?" (Rota A · Editorial dividido, dez/2026):
 * coluna esquerda fixa no desktop (título display romano, introdução, foto dos gatos no sofá
 * e CTA) + coluna direita com 4 objeções reais do tutor quebradas uma a uma em sequência limpa,
 * eliminando a repetição que ocorria no empilhamento mobile.
 * Referência 21st: Split Image Blog List (@ziegfiroyt/blog25).
 */
export function VetAtHome() {
  return (
    <Section id="veterinaria" data-surface="dark" className="bg-petrol-deep text-cream">
      <Reveal />
      <Container className="grid items-start gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <header data-reveal>
            <h2
              data-split
              className="font-display text-[clamp(2.5rem,1.4rem+3.8vw,4.4rem)] leading-[1] font-light tracking-[-0.025em] text-balance text-cream"
            >
              <SplitLines text={vetAtHomeUi.titleLead} />{" "}
              <span className="block text-rose" style={delay(240)}>
                <SplitLines text={vetAtHomeUi.titleAccent} />
              </span>
            </h2>
            <p className="mt-5 max-w-[44ch] text-base leading-[1.6] text-pretty text-cream/80 sm:text-lg">
              {vetAtHomeUi.lead}
            </p>
          </header>

          <ImageReveal
            delay={160}
            className="mt-7 aspect-[16/10] w-full rounded-[24px] bg-sand shadow-[0_2px_6px_rgb(8_20_28/0.25),0_24px_50px_-20px_rgb(8_20_28/0.55)]"
          >
            <Image
              src={catPhoto}
              alt={vetAtHomeUi.photoAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover object-[center_35%]"
            />
          </ImageReveal>

          <div data-reveal style={delay(180)} className="mt-8 hidden lg:block">
            <ChooseServiceButton
              service="Consulta Clínica Domiciliar"
              className={buttonVariants({ variant: "light", size: "pill-lg" })}
            >
              {vetAtHomeUi.cta}
              <ArrowRightIcon aria-hidden strokeWidth={1.5} className={arrowNudge} />
            </ChooseServiceButton>
          </div>
        </div>

        <div>
          {/* A objeção que passa pelo meio da tela acende (data-active); no desktop cada uma ganha
              mais altura, para a coluna da esquerda ficar fixa enquanto elas passam. */}
          <CenterSpy />
          <ol className="divide-y divide-cream/15 border-y border-cream/15">
            {vetObjections.map((item, idx) => {
              const Icon = objectionIcon[idx];
              return (
                <li key={item.id} data-reveal data-spy style={delay(120 + idx * 80)} className="group/spy">
                  <div className="group flex items-start gap-4 py-7 sm:py-8 lg:py-14">
                    <span
                      aria-hidden
                      className="mt-0.5 grid size-11 shrink-0 place-items-center rounded-full bg-cream/10 text-rose ring-1 ring-cream/15 transition-colors duration-500 group-hover:bg-cream/15 group-hover:ring-rose/40 group-data-active/spy:bg-rose group-data-active/spy:text-petrol-deep group-data-active/spy:ring-rose motion-reduce:transition-none"
                    >
                      <Icon strokeWidth={1.5} className="size-5" />
                    </span>

                    <div className="min-w-0 flex-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-active/spy:translate-x-1.5 motion-reduce:transition-none">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-serif text-[23px] leading-snug font-medium text-balance text-cream/75 transition-colors duration-500 group-data-active/spy:text-cream sm:text-[26px] motion-reduce:transition-none">
                          {item.answerTitle}
                        </h3>
                        <span
                          aria-hidden
                          className="shrink-0 font-serif text-sm font-medium text-rose tabular-nums"
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <p className="mt-2 text-base leading-[1.6] text-pretty text-cream/80">
                        {item.answerText}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <div data-reveal style={delay(200)} className="mt-8 lg:hidden">
            <ChooseServiceButton
              service="Consulta Clínica Domiciliar"
              className={cn(buttonVariants({ variant: "light", size: "pill-lg" }), "w-full sm:w-fit")}
            >
              {vetAtHomeUi.cta}
              <ArrowRightIcon aria-hidden strokeWidth={1.5} className={arrowNudge} />
            </ChooseServiceButton>
          </div>
        </div>
      </Container>
    </Section>
  );
}
