import Image from "next/image";
import {
  ArrowRightIcon,
  CheckIcon,
  DogIcon,
  HourglassIcon,
  PackageXIcon,
  SearchCheckIcon,
  XIcon,
  type LucideIcon,
} from "lucide-react";
import catPhoto from "@/assets/gatos-sofa.jpg";
import { ChooseServiceButton } from "@/components/booking-context";
import { Reveal } from "@/components/deploy/reveal";
import { Container, Section } from "@/components/deploy/section";
import { buttonVariants } from "@/components/ui/button";
import { clinicPains, reasons, vetAtHomeUi } from "@/content/site";
import { cn } from "@/lib/utils";

/** Ícone de cada benefício, na ordem de `reasons`. */
const reasonIcon: readonly LucideIcon[] = [PackageXIcon, DogIcon, SearchCheckIcon, HourglassIcon];

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

/**
 * Por que atender o seu gato em casa? (Rota A · Contraste editorial lado a lado, dez/2026):
 * manchete em Fraunces display com itálico rosa confrontando dores da clínica tradicional
 * (bloco contido sobre o petróleo à esquerda) com os benefícios em casa (cartão branco
 * luminoso com foto real dos gatos no sofá e CTA que pré-seleciona a Consulta Clínica).
 * Referências 21st: Comparison Section (@mohammadshehadeh) e Us vs Them (@olewandowski1).
 */
export function VetAtHome() {
  return (
    <Section id="veterinaria" data-surface="dark" className="bg-petrol-deep text-cream">
      <Reveal />
      <Container>
        <header data-reveal className="max-w-[54rem]">
          <h2 className="font-display text-[clamp(2.6rem,1.4rem+4.3vw,5rem)] leading-[0.98] font-light tracking-[-0.025em] text-balance text-cream">
            {vetAtHomeUi.displayLead}{" "}
            <span className="block text-rose italic">{vetAtHomeUi.displayAccent}</span>
          </h2>
          <p className="mt-6 max-w-[54ch] text-lg leading-[1.6] text-pretty text-cream/80">
            {vetAtHomeUi.lead}
          </p>
        </header>

        <div className="mt-[clamp(40px,5vw,64px)] grid items-stretch gap-5 lg:grid-cols-[0.86fr_1.14fr] lg:gap-6">
          {/* Coluna da Dor: contida sobre o petróleo, contraste WCAG AA (> 6:1) e ritmo natural */}
          <div
            data-reveal
            style={delay(120)}
            className="flex flex-col rounded-[28px] border border-cream/12 bg-cream/[0.03] p-6 sm:p-8 lg:p-9"
          >
            <div className="flex items-start justify-between gap-4 border-b border-cream/12 pb-5">
              <div className="min-w-0 flex-1">
                <h3 className="font-serif text-[26px] leading-tight font-medium text-cream">
                  {vetAtHomeUi.clinicTitle}
                </h3>
                <p className="mt-1 text-sm text-cream/75">{vetAtHomeUi.clinicSubtitle}</p>
              </div>
              <span
                aria-hidden
                className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-full border border-cream/20 text-cream/70"
              >
                <XIcon strokeWidth={1.5} className="size-4" />
              </span>
            </div>

            <ul className="mt-6 flex flex-col gap-6">
              {clinicPains.map((pain) => (
                <li key={pain.title} className="flex items-start gap-3.5">
                  <span
                    aria-hidden
                    className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-cream/10 text-rose"
                  >
                    <XIcon strokeWidth={1.75} className="size-3.5" />
                  </span>
                  <div className="min-w-0">
                    <strong className="block font-serif text-[20px] leading-snug font-medium text-balance text-cream/90">
                      {pain.title}
                    </strong>
                    <p className="mt-1 text-base leading-[1.55] text-pretty text-cream/78 sm:text-[15px]">
                      {pain.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-auto pt-7">
              <span className="block border-t border-cream/12 pt-5 text-[15px] leading-relaxed text-pretty text-cream/75 italic">
                {vetAtHomeUi.clinicClosing}
              </span>
            </p>
          </div>

          {/* Coluna do Benefício: cartão branco luminoso com foto enquadrada, benefícios e CTA */}
          <div
            data-reveal
            style={delay(220)}
            className="flex flex-col overflow-hidden rounded-[28px] bg-white text-ink shadow-[0_2px_6px_rgb(8_20_28/0.25),0_28px_60px_-20px_rgb(8_20_28/0.6)]"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-sand sm:aspect-[2/1]">
              <Image
                src={catPhoto}
                alt="Dois gatos, um escaminha e um laranja, dormindo abraçados no sofá de casa"
                fill
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover object-[center_35%]"
              />
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-8 lg:p-9">
              <div className="flex items-start justify-between gap-4 border-b border-petrol/12 pb-5">
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-[26px] leading-tight font-medium text-petrol-deep sm:text-[28px]">
                    {vetAtHomeUi.homeTitle}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-pretty text-rose-text">
                    {vetAtHomeUi.homeSubtitle}
                  </p>
                </div>
                <span
                  aria-hidden
                  className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-full bg-petrol-deep text-rose"
                >
                  <CheckIcon strokeWidth={2} className="size-5" />
                </span>
              </div>

              <ul className="mt-6 grid gap-6 sm:grid-cols-2 sm:gap-5">
                {reasons.map((reason, i) => {
                  const Icon = reasonIcon[i];
                  return (
                    <li key={reason.title} className="flex items-start gap-3">
                      <span
                        aria-hidden
                        className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-sand text-rose-text ring-1 ring-petrol/10"
                      >
                        <Icon strokeWidth={1.5} className="size-4" />
                      </span>
                      <div className="min-w-0">
                        <strong className="block font-serif text-[20px] leading-snug font-medium text-balance text-petrol-deep">
                          {reason.title}
                        </strong>
                        <p className="mt-1 text-base leading-[1.55] text-pretty text-ink-soft sm:text-[15px]">
                          {reason.text}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto pt-8">
                <div className="border-t border-petrol/10 pt-6">
                  <ChooseServiceButton
                    service="Consulta Clínica Domiciliar"
                    className={cn(buttonVariants({ variant: "default", size: "pill-lg" }), "w-full sm:w-fit")}
                  >
                    {vetAtHomeUi.cta}
                    <ArrowRightIcon
                      aria-hidden
                      strokeWidth={1.5}
                      className="transition-transform duration-300 group-hover/button:translate-x-1 motion-reduce:transition-none"
                    />
                  </ChooseServiceButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
