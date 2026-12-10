import { Container, Eyebrow, Section, SectionTitle } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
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

        <ol className="relative mb-[clamp(48px,6vw,72px)] grid gap-7 border-b border-border/80 pb-10 before:absolute before:top-4 before:bottom-12 before:left-[18px] before:w-px before:bg-[repeating-linear-gradient(180deg,var(--felia-petrol)_0_4px,transparent_4px_9px)] before:opacity-30 before:content-[''] md:grid-cols-3 md:gap-10 md:before:top-[18px] md:before:right-[18px] md:before:bottom-auto md:before:h-px md:before:w-auto md:before:bg-[repeating-linear-gradient(90deg,var(--felia-petrol)_0_5px,transparent_5px_10px)]">
          {bookingSteps.map((step, i) => (
            <li key={step.title} className="relative pl-14 md:pl-0">
              <span
                aria-hidden
                className="absolute top-0 left-0 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white font-mono text-[12px] font-medium text-petrol shadow-[0_0_0_6px_var(--felia-aqua-soft)] md:relative md:mb-5"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mb-1.5 font-serif text-[26px] leading-[1.15] font-normal text-petrol-deep">
                {step.title}
              </h3>
              <p className="max-w-[34ch] text-[15px] leading-[1.6] text-ink-soft">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="grid items-start gap-[clamp(24px,4vw,48px)] lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="grid gap-6">
            <Coverage />
            <div className="rounded-[28px] border border-border/60 bg-white p-7 shadow-soft sm:p-8">
              <h3 className="font-serif text-[26px] leading-[1.15] font-normal text-petrol-deep">
                Prefere conversar direto?
              </h3>
              <p className="mt-1.5 mb-5 text-[15px] leading-[1.6] text-ink-soft">
                Chame no WhatsApp sem preencher a ficha.
              </p>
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

          <div
            id="agendamento-form"
            className="scroll-mt-24 rounded-[28px] border border-border/60 bg-white p-[clamp(24px,4vw,44px)] shadow-soft"
          >
            <LeadForm />
          </div>
        </div>
      </Container>
    </Section>
  );
}
