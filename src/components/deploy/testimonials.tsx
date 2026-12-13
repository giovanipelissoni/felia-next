import { ArrowRightIcon, MessageCircleHeartIcon } from "lucide-react";
import { ChooseServiceButton } from "@/components/booking-context";
import { buttonVariants } from "@/components/deploy/button";
import { Reveal } from "@/components/deploy/reveal";
import { Container, Section, SectionLead, SectionTitle } from "@/components/deploy/section";
import { SplitLines } from "@/components/motion/split-lines";
import { testimonials, testimonialsCopy } from "@/content/site";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

/** Chamada para agendar: ao lado do título no desktop e depois do último recado no celular. */
function TestimonialsCta({ className }: { className?: string }) {
  return (
    <ChooseServiceButton
      service="Consulta Clínica Domiciliar"
      className={buttonVariants({ variant: "light", size: "pill", className })}
    >
      {testimonialsCopy.cta}
      <ArrowRightIcon
        aria-hidden
        strokeWidth={1.5}
        className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/button:translate-x-1 motion-reduce:transition-none"
      />
    </ChooseServiceButton>
  );
}

/**
 * Depoimentos · Recados recebidos (opção B, dez/2026): os depoimentos aparecem como
 * mensagens numa conversa, porque é assim que eles chegam (pelo WhatsApp). Texto e
 * chamada à esquerda, "celular" à direita; balões alinhados à esquerda e da mesma largura.
 * Fundo petróleo (dez/2026): o "celular" branco se destaca no escuro; balões neutros em
 * creme (como os do WhatsApp). Dentro do cartão branco, o rosa é o escuro (#A4506A).
 * Referências: Testimonials Section (@shaban) e Pastel Testimonial Section (@uvain).
 *
 * Acabamento (polish, dez/2026): entrada ao rolar com os recados chegando um a um
 * (<Reveal />), sombra mais funda no "celular" e nomes alinhados ao texto dos balões.
 */
export function Testimonials() {
  return (
    <Section id="depoimentos" data-surface="dark" className="bg-petrol-deep text-cream">
      <Reveal />
      <Container className="grid items-center gap-[clamp(40px,6vw,96px)] lg:grid-cols-[0.85fr_1.15fr]">
        <header data-reveal>
          <SectionTitle data-split className="text-balance text-cream">
            <SplitLines text={testimonialsCopy.title} />
          </SectionTitle>
          <SectionLead className="text-pretty text-cream/80">{testimonialsCopy.lead}</SectionLead>
          <TestimonialsCta className="mt-8 max-lg:hidden" />
        </header>

        <div
          data-reveal
          style={delay(120)}
          className="mx-auto w-full max-w-[520px] overflow-hidden rounded-[32px] bg-white text-ink shadow-[0_2px_6px_rgb(8_20_28/0.25),0_28px_60px_-20px_rgb(8_20_28/0.6)]"
        >
          <div className="flex items-center gap-3 border-b px-5 py-4">
            <span className="grid size-10 place-items-center rounded-full bg-rose-text text-white" aria-hidden>
              <MessageCircleHeartIcon className="size-5" strokeWidth={1.5} />
            </span>
            <p className="leading-tight">
              <strong className="block font-semibold text-rose-text">FELIA</strong>
              <span className="text-sm text-ink-soft">{testimonialsCopy.chatHeader}</span>
            </p>
          </div>

          <ul className="grid gap-5 px-4 py-6 sm:px-6">
            {testimonials.map((t, i) => (
              // Os recados chegam um a um, como mensagens novas.
              // Primeiro o "digitando…", depois o balão (felia-typing / felia-chat-bubble em globals.css).
              <li key={t.quote} data-reveal data-chat style={delay(320 + i * 1100)}>
                <figure className="group">
                  <figcaption className="mb-1.5 ml-5 text-sm text-ink-soft transition-colors duration-300 group-hover:text-petrol-deep">
                    <strong className="font-semibold text-rose-text">{t.name}</strong> · {t.detail}
                  </figcaption>
                  <div className="relative">
                  <span aria-hidden className="felia-typing">
                    <i />
                    <i />
                    <i />
                  </span>
                  <div className="felia-chat-bubble">
                  <blockquote className="rounded-[20px] rounded-tl-[6px] bg-sand px-5 py-4 text-[16px] leading-[1.55] text-pretty text-ink transition-[background-color,color,translate,box-shadow] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:bg-petrol-deep group-hover:text-cream group-hover:shadow-[0_14px_30px_-14px_rgb(24_50_64/0.4)] motion-reduce:group-hover:translate-x-0">
                    {t.quote}
                  </blockquote>
                  </div>
                  </div>
                </figure>
              </li>
            ))}
          </ul>
        </div>
        {/* No celular, a chamada vem depois de ler os recados. */}
        <div data-reveal className="lg:hidden">
          <TestimonialsCta className="w-full sm:w-fit" />
        </div>
      </Container>
    </Section>
  );
}
