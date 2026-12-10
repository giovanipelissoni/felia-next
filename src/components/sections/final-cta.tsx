import { ArrowRightIcon } from "lucide-react";
import { Container } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { whatsappLink } from "@/content/site";

export function FinalCta() {
  return (
    <section className="bg-petrol py-[clamp(64px,8vw,104px)] text-cream">
      <Container className="flex flex-wrap items-center justify-between gap-8">
        <h2 className="max-w-[18ch] font-serif text-[clamp(2rem,1.4rem+2.2vw,3rem)] leading-[1.06] font-normal tracking-[-0.015em]">
          Seu gato merece ser cuidado sem sair de casa.
        </h2>
        <div className="flex flex-wrap gap-3">
          <a href="#agendamento" className={buttonVariants({ variant: "light", size: "pill" })}>
            Agendar atendimento
            <ArrowRightIcon aria-hidden strokeWidth={1.5} />
          </a>
          <a
            href={whatsappLink("Olá! Gostaria de agendar um atendimento para o meu gato.")}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "outline-light", size: "pill" })}
          >
            Falar no WhatsApp
          </a>
        </div>
      </Container>
    </section>
  );
}
