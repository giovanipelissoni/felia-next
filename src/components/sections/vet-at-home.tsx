import { ArrowRightIcon } from "lucide-react";
import { ChooseServiceButton } from "@/components/booking-context";
import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { reasons } from "@/content/site";

export function VetAtHome() {
  return (
    <Section id="veterinaria" className="bg-petrol-deep text-cream">
      <Container className="grid items-start gap-[clamp(40px,6vw,96px)] lg:grid-cols-[0.9fr_1.1fr]">
        <header className="lg:sticky lg:top-28">
          <Eyebrow tone="aqua">Veterinária a domicílio</Eyebrow>
          <SectionTitle className="text-cream">Por que atender o seu gato em casa?</SectionTitle>
          <SectionLead className="text-cream/75">
            Porque ele é atendido de acordo com as necessidades dele, no lugar onde se sente mais
            seguro, sem traumas desnecessários.
          </SectionLead>
          <ChooseServiceButton
            service="Consulta Clínica Domiciliar"
            className={buttonVariants({ variant: "light", size: "pill", className: "mt-8" })}
          >
            Agendar consulta em casa
            <ArrowRightIcon aria-hidden strokeWidth={1.5} />
          </ChooseServiceButton>
        </header>

        <ol className="border-b border-cream/15">
          {reasons.map((reason, i) => (
            <li
              key={reason.title}
              className="grid grid-cols-[44px_1fr] items-baseline gap-4 border-t border-cream/15 py-7 sm:grid-cols-[56px_1fr]"
            >
              <span className="font-mono text-sm font-normal tracking-[0.08em] text-aqua" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="mb-2 font-serif text-[26px] leading-[1.15] font-normal text-cream sm:text-[28px]">
                  {reason.title}
                </h3>
                <p className="max-w-[54ch] text-base leading-[1.65] text-cream/75">{reason.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
