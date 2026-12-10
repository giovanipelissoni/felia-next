import { ArrowRightIcon } from "lucide-react";
import { ChooseServiceButton } from "@/components/booking-context";
import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "@/components/deploy/section";
import { services, type Who } from "@/content/site";
import { cn } from "@/lib/utils";

const whoLabel: Record<Who, { text: string; className: string }> = {
  vet: { text: "Veterinária", className: "bg-aqua-soft text-petrol" },
  care: { text: "Giovana", className: "bg-blush text-rose-text" },
  both: { text: "Equipe", className: "bg-sand text-ink-soft" },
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

        <ul className="grid border-t md:grid-cols-2 md:gap-x-[clamp(24px,4vw,56px)]">
          {services.map((service, i) => (
            <li key={service.id} className="border-b">
              <ChooseServiceButton
                service={service.id}
                className="group grid w-full grid-cols-[32px_1fr_18px] items-center gap-4 rounded-lg px-1 py-[22px] text-left transition-colors hover:bg-blush/35 sm:grid-cols-[40px_1fr_auto_20px]"
              >
                <span className="font-serif text-lg font-semibold text-rose-text" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <strong className="block font-serif text-[22px] leading-tight font-semibold text-petrol-deep">
                    {service.label}
                  </strong>
                  <span className="mt-1 block text-[15px] text-ink-soft">{service.desc}</span>
                </span>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap max-sm:hidden",
                    whoLabel[service.who].className,
                  )}
                >
                  {whoLabel[service.who].text}
                </span>
                <ArrowRightIcon
                  aria-hidden
                  className="size-[18px] text-petrol transition-transform group-hover:translate-x-1"
                />
              </ChooseServiceButton>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
