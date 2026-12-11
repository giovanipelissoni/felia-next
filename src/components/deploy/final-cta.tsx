import { Container } from "@/components/deploy/section";
import { buttonVariants } from "@/components/deploy/button";
import { whatsappLink } from "@/content/site";

/** Fechamento: mesmo petróleo do rodapé, formando um bloco só (separados por uma linha fina). */
export function FinalCta() {
  return (
    <section data-surface="dark" className="bg-petrol-deep pt-[clamp(56px,7vw,96px)] pb-[clamp(48px,6vw,80px)] text-white">
      <Container className="flex flex-wrap items-center justify-between gap-8">
        <h2 className="max-w-[18ch] font-serif text-[clamp(1.875rem,1.3rem+2vw,2.75rem)] leading-[1.1] font-semibold">
          Seu gato merece ser cuidado sem sair de casa.
        </h2>
        <div className="flex flex-wrap gap-3">
          <a href="#agendamento" className={buttonVariants({ variant: "light", size: "pill" })}>
            Agendar atendimento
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
