import { ArrowRightIcon } from "lucide-react";
import { ChooseServiceButton } from "@/components/booking-context";
import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "@/components/section";
import { services, type Who } from "@/content/site";
import { cn } from "@/lib/utils";

const whoLabel: Record<Who, { text: string; className: string }> = {
  vet: { text: "Veterinária", className: "text-petrol" },
  care: { text: "Giovana", className: "text-rose-text" },
  both: { text: "Equipe", className: "text-ink-soft" },
};

export function Services() {
  return (
    <Section id="servicos">
      <Container>
        <header className="mb-[clamp(40px,5vw,64px)] flex flex-wrap items-end justify-between gap-8">
          <div>
            <Eyebrow>Nossos serviços</Eyebrow>
            <SectionTitle>Do check-up ao acompanhamento contínuo.</SectionTitle>
          </div>
          <SectionLead className="mt-0 max-w-[36ch]">
            Toque em um serviço para começar o agendamento já com ele selecionado.
          </SectionLead>
        </header>

        <ul className="grid border-t border-border md:grid-cols-2 md:gap-x-[clamp(28px,4vw,64px)]">
          {services.map((service, i) => (
            <li key={service.id} className="border-b border-border">
              <ChooseServiceButton
                service={service.id}
                className="group grid w-full grid-cols-[32px_1fr_20px] items-start gap-4 rounded-xl px-2 py-6 text-left transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-blush-soft/80 sm:grid-cols-[36px_1fr_20px]"
              >
                <span
                  className="pt-1.5 font-mono text-[13px] font-normal tracking-[0.06em] text-rose-text"
                  aria-hidden
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <strong className="font-serif text-[24px] leading-[1.15] font-normal text-petrol-deep sm:text-[26px]">
                      {service.label}
                    </strong>
                    <span
                      className={cn(
                        "font-mono text-[11px] font-normal tracking-[0.14em] uppercase",
                        whoLabel[service.who].className,
                      )}
                    >
                      {whoLabel[service.who].text}
                    </span>
                  </span>
                  <span className="mt-1.5 block max-w-[46ch] text-[15px] leading-[1.6] text-ink-soft">
                    {service.desc}
                  </span>
                </span>
                <ArrowRightIcon
                  aria-hidden
                  strokeWidth={1.5}
                  className="mt-2 size-[18px] text-petrol transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                />
              </ChooseServiceButton>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
