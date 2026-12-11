import { ChooseServiceButton } from "@/components/booking-context";
import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "@/components/deploy/section";
import { buttonVariants } from "@/components/deploy/button";
import { reasons } from "@/content/site";

export function VetAtHome() {
  return (
    <Section id="veterinaria" data-surface="dark" className="bg-petrol-deep text-white">
      <Container className="grid items-start gap-[clamp(40px,6vw,96px)] lg:grid-cols-[0.9fr_1.1fr]">
        <header className="lg:sticky lg:top-28">
          <Eyebrow tone="aqua">Veterinária a domicílio</Eyebrow>
          <SectionTitle className="text-white">Por que atender o seu gato em casa?</SectionTitle>
          <SectionLead className="text-white/80">
            Porque ele é atendido de acordo com as necessidades dele, no lugar onde se sente mais
            seguro, sem traumas desnecessários.
          </SectionLead>
          <ChooseServiceButton
            service="Consulta Clínica Domiciliar"
            className={buttonVariants({ variant: "light", size: "pill", className: "mt-8" })}
          >
            Agendar consulta em casa
          </ChooseServiceButton>
        </header>

        <ol className="border-b border-white/15">
          {reasons.map((reason, i) => (
            <li key={reason.title} className="grid grid-cols-[56px_1fr] gap-4 border-t border-white/15 py-7 sm:grid-cols-[64px_1fr]">
              <span className="font-serif text-[32px] leading-none font-semibold text-aqua" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="mb-1.5 font-serif text-[26px] leading-tight font-semibold">{reason.title}</h3>
                <p className="text-white/80">{reason.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
