import { Reveal } from "@/components/deploy/reveal";
import { Container, Section, SectionLead, SectionTitle } from "@/components/deploy/section";
import { SplitLines } from "@/components/motion/split-lines";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faq, faqUi, whatsappLink } from "@/content/site";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

/**
 * Dúvidas frequentes: acordeão com linhas finas.
 * Acabamento (polish, dez/2026): rosa escuro no fundo creme, seta que gira, foco com respiro,
 * respostas com ~65–70 caracteres por linha (34rem; o `ch` da Figtree é largo demais para medir) e entrada ao rolar em cascata (<Reveal />).
 */
export function Faq() {
  return (
    <Section id="duvidas">
      <Reveal />
      <Container className="grid items-start gap-[clamp(32px,6vw,96px)] lg:grid-cols-[0.8fr_1.2fr]">
        <header data-reveal>
          <SectionTitle data-split className="text-balance">
            <SplitLines text={faqUi.title} />
          </SectionTitle>
          <SectionLead className="text-pretty">
            {faqUi.leadQuestion}{" "}
            <a
              data-cta="faq-whatsapp" href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm font-medium text-rose-text underline decoration-rose-text/40 underline-offset-4 transition-colors hover:decoration-rose-text"
            >
              {faqUi.whatsappCta}
            </a>
            .
          </SectionLead>
        </header>

        <Accordion className="border-t">
          {faq.map((item, i) => (
            <AccordionItem key={item.q} data-reveal style={delay(120 + i * 90)} className="border-b">
              <AccordionTrigger className="items-center gap-4 rounded-none py-[22px] font-serif text-[20px] leading-snug font-medium text-pretty text-petrol-deep transition-colors hover:text-petrol hover:no-underline focus-visible:rounded-md focus-visible:border-transparent focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-petrol focus-visible:outline-solid sm:text-[22px] **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-petrol">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="max-w-[34rem] pb-6 text-base leading-[1.65] text-pretty text-ink-soft">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </Section>
  );
}
