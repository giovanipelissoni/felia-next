import { ArrowRightIcon } from "lucide-react";
import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "@/components/section";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faq, whatsappLink } from "@/content/site";

export function Faq() {
  return (
    <Section id="duvidas" className="bg-sand">
      <Container className="grid items-start gap-[clamp(32px,6vw,96px)] lg:grid-cols-[0.8fr_1.2fr]">
        <header>
          <Eyebrow>Dúvidas frequentes</Eyebrow>
          <SectionTitle>Antes de agendar.</SectionTitle>
          <SectionLead>
            Não encontrou sua pergunta?{" "}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-medium text-petrol underline decoration-petrol/40 underline-offset-4 transition-colors hover:decoration-petrol"
            >
              Chame no WhatsApp
              <ArrowRightIcon
                aria-hidden
                strokeWidth={1.5}
                className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
              />
            </a>
          </SectionLead>
        </header>

        <Accordion className="border-t border-border">
          {faq.map((item) => (
            <AccordionItem key={item.q} className="border-b border-border">
              <AccordionTrigger className="min-h-[60px] items-center gap-4 rounded-none py-5 font-serif text-[22px] leading-[1.25] font-normal text-petrol-deep hover:no-underline sm:text-[24px] **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-petrol">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-[1.65] text-ink-soft lg:pr-12">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </Section>
  );
}
