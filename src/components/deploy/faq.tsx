import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "@/components/deploy/section";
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
              className="font-medium text-petrol underline underline-offset-4"
            >
              Chame no WhatsApp
            </a>
            .
          </SectionLead>
        </header>

        <Accordion className="border-t">
          {faq.map((item) => (
            <AccordionItem key={item.q} className="border-b">
              <AccordionTrigger className="items-center gap-4 rounded-none py-[22px] font-serif text-[22px] leading-snug font-semibold text-petrol-deep hover:no-underline **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-petrol">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base text-ink-soft lg:pr-12">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </Section>
  );
}
