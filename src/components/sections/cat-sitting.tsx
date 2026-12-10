import { CalendarDaysIcon } from "lucide-react";
import { ChooseServiceButton } from "@/components/booking-context";
import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { visitSteps } from "@/content/site";

export function CatSitting() {
  return (
    <Section id="cat-sitting" className="bg-blush-soft">
      <Container className="grid items-center gap-[clamp(40px,6vw,96px)] lg:grid-cols-2">
        <div>
          <Eyebrow>Cat sitting</Eyebrow>
          <SectionTitle>Você viaja tranquilo. Ele fica em casa, bem cuidado.</SectionTitle>
          <SectionLead>
            Visitas diárias da Giovana, cat sitter e auxiliar veterinária. Se algo mudar no
            comportamento ou na saúde do seu gato, a Dra. Gabriella é acionada.
          </SectionLead>
          <p className="mt-6 mb-8 flex items-center gap-2.5 text-[15px] font-medium text-petrol">
            <CalendarDaysIcon className="size-[18px]" aria-hidden />
            De domingo a domingo, mediante disponibilidade
          </p>
          <ChooseServiceButton
            service="Cat Sitting com Olhar Clínico"
            className={buttonVariants({ size: "pill" })}
          >
            Reservar datas de viagem
          </ChooseServiceButton>
        </div>

        <div className="rounded-[20px] bg-white p-[clamp(28px,4vw,44px)] shadow-soft">
          <h3 className="mb-5 font-serif text-2xl font-semibold text-petrol-deep">Como é uma visita</h3>
          <ol>
            {visitSteps.map((step, i) => (
              <li
                key={step.title}
                className="relative pb-[22px] pl-[52px] last:pb-0 not-last:after:absolute not-last:after:top-[38px] not-last:after:bottom-1 not-last:after:left-[16.5px] not-last:after:w-px not-last:after:bg-border not-last:after:content-['']"
              >
                <span
                  aria-hidden
                  className="absolute top-0 left-0 grid size-[34px] place-items-center rounded-full bg-blush text-[15px] font-semibold text-rose-text"
                >
                  {i + 1}
                </span>
                <strong className="block font-semibold text-petrol-deep">{step.title}</strong>
                <span className="text-[15px] text-ink-soft">{step.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
