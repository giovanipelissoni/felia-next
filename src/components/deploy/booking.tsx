import { Container, Eyebrow, Section, SectionTitle } from "@/components/deploy/section";
import { buttonVariants } from "@/components/deploy/button";
import { bookingSteps, whatsappLink } from "@/content/site";
import { cn } from "@/lib/utils";
import { Coverage } from "./coverage";
import { LeadForm } from "./lead-form";

export function Booking() {
  return (
    <Section id="agendamento" className="bg-aqua-soft">
      <Container>
        <header className="mb-[clamp(40px,5vw,64px)]">
          <Eyebrow>Como agendar</Eyebrow>
          <SectionTitle>Três passos até a visita.</SectionTitle>
        </header>

        <ol className="relative mb-[clamp(48px,6vw,72px)] grid gap-6 before:absolute before:top-[22px] before:bottom-[22px] before:left-[22px] before:w-px before:bg-[repeating-linear-gradient(180deg,var(--felia-petrol)_0_6px,transparent_6px_12px)] before:opacity-35 before:content-[''] md:grid-cols-3 md:gap-8 md:before:right-[22px] md:before:bottom-auto md:before:h-px md:before:w-auto md:before:bg-[repeating-linear-gradient(90deg,var(--felia-petrol)_0_6px,transparent_6px_12px)]">
          {bookingSteps.map((step, i) => (
            <li key={step.title} className="relative pl-[68px] md:pl-0">
              <span
                aria-hidden
                className="absolute top-0 left-0 grid size-11 place-items-center rounded-full bg-petrol font-serif text-[22px] font-semibold text-white shadow-[0_0_0_6px_var(--felia-aqua-soft)] md:relative md:mb-[18px]"
              >
                {i + 1}
              </span>
              <h3 className="mb-1.5 font-serif text-2xl font-semibold text-petrol-deep">{step.title}</h3>
              <p className="max-w-[32ch] text-base text-ink-soft">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="grid items-start gap-[clamp(24px,4vw,48px)] lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="grid gap-5">
            <Coverage />
            <div className="rounded-[20px] bg-white p-7">
              <h3 className="font-serif text-2xl font-semibold text-petrol-deep">Prefere conversar direto?</h3>
              <p className="mt-1 mb-4 text-[15px] text-ink-soft">Chame no WhatsApp sem preencher a ficha.</p>
              <a
                href={whatsappLink("Olá! Gostaria de agendar um atendimento para o meu gato.")}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "outline-brand", size: "pill" }), "w-full")}
              >
                Falar no WhatsApp
              </a>
            </div>
          </aside>

          <div id="agendamento-form" className="scroll-mt-24 rounded-[20px] bg-white p-[clamp(24px,4vw,44px)] shadow-soft">
            <LeadForm />
          </div>
        </div>
      </Container>
    </Section>
  );
}
