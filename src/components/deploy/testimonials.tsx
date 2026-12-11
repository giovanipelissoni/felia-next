import { MessageCircleHeartIcon } from "lucide-react";
import { ChooseServiceButton } from "@/components/booking-context";
import { buttonVariants } from "@/components/deploy/button";
import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "@/components/deploy/section";
import { testimonials, testimonialsCopy } from "@/content/site";

/**
 * Depoimentos · Recados recebidos (opção B, dez/2026): os depoimentos aparecem como
 * mensagens numa conversa, porque é assim que eles chegam (pelo WhatsApp). Texto e
 * chamada à esquerda, "celular" à direita; balões alinhados à esquerda e da mesma largura.
 * Fundo petróleo (dez/2026): o "celular" claro se destaca no escuro; balões neutros em
 * creme (como os do WhatsApp), nomes e ícone em petróleo.
 * Referências: Testimonials Section (@shaban) e Pastel Testimonial Section (@uvain).
 */
export function Testimonials() {
  return (
    <Section id="depoimentos" data-surface="dark" className="bg-petrol-deep text-white">
      <Container className="grid items-center gap-[clamp(40px,6vw,96px)] lg:grid-cols-[0.85fr_1.15fr]">
        <header>
          <Eyebrow tone="aqua">{testimonialsCopy.eyebrow}</Eyebrow>
          <SectionTitle className="text-white">{testimonialsCopy.title}</SectionTitle>
          <SectionLead className="text-white/80">{testimonialsCopy.lead}</SectionLead>
          <ChooseServiceButton
            service="Consulta Clínica Domiciliar"
            className={buttonVariants({ variant: "light", size: "pill", className: "mt-8 max-sm:w-full" })}
          >
            {testimonialsCopy.cta}
          </ChooseServiceButton>
        </header>

        <div className="mx-auto w-full max-w-[520px] overflow-hidden rounded-[32px] bg-white text-ink shadow-soft">
          <div className="flex items-center gap-3 border-b px-5 py-4">
            <span className="grid size-10 place-items-center rounded-full bg-petrol text-white" aria-hidden>
              <MessageCircleHeartIcon className="size-5" strokeWidth={1.5} />
            </span>
            <p className="leading-tight">
              <strong className="block font-semibold text-petrol-deep">FELIA</strong>
              <span className="text-sm text-ink-soft">{testimonialsCopy.chatHeader}</span>
            </p>
          </div>

          <ul className="grid gap-5 px-4 py-6 sm:px-6">
            {testimonials.map((t) => (
              <li key={t.quote}>
                <figure>
                  <figcaption className="mb-1.5 ml-3 text-[13px] text-ink-soft">
                    <strong className="font-semibold text-petrol">{t.name}</strong> · {t.detail}
                  </figcaption>
                  <blockquote className="rounded-[20px] rounded-tl-[6px] bg-sand px-5 py-4 text-[16px] leading-[1.55] text-ink">
                    {t.quote}
                  </blockquote>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
