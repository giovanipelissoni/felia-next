import { ArrowRightIcon } from "lucide-react";
import { BookingProvider } from "@/components/booking-context";
import { About } from "@/components/deploy/about";
import { BookingWizard } from "@/components/deploy/booking/booking-wizard";
import { Faq } from "@/components/deploy/faq";
import { Services } from "@/components/deploy/services";
import { SiteFooter } from "@/components/deploy/site-footer";
import { SiteHeader } from "@/components/deploy/site-header";
import { Testimonials } from "@/components/deploy/testimonials";
import { DeployTheme } from "@/components/deploy/theme";
import { VetAtHome } from "@/components/deploy/vet-at-home";
import { buttonVariants } from "@/components/ui/button";
import { poster, whatsappLink } from "@/content/site";
import { cn } from "@/lib/utils";

const wrap = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";

/**
 * Página /mescla: a abertura do Poster seguida das seções da versão em deploy.
 * `consult` recebe a seção "Como é uma consulta em casa" (hoje, a direção C: ConsultScroll).
 * O agendamento é a ficha em 3 etapas (BookingWizard), escolhida em dez/2026.
 * O "Sobre nós" é o modelo Polaroid + vitrine (about.tsx), escolhido em dez/2026.
 * "Nossos serviços" é o Destaque + mosaico (services.tsx), escolhido em dez/2026.
 * Cabeçalho e barra do celular: site-header.tsx (opção A · Troca de cor, dez/2026).
 * Depoimentos: testimonials.tsx (opção B · Recados recebidos, dez/2026).
 * "Por que em casa": vet-at-home.tsx (opção C · Foto + motivos, dez/2026).
 * Fechamento + rodapé: site-footer.tsx (opção A · Espelho da abertura, dez/2026).
 */
export function MesclaShell({ consult }: { consult?: React.ReactNode }) {
  return (
    <BookingProvider>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-lg bg-cream px-4 py-2.5 text-petrol-deep focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>

      <SiteHeader />

      <main id="conteudo">
        <PosterHero />
        <DeployTheme>
          <About />
          <VetAtHome />
          {consult}
          <Testimonials />
          <Services />
          <BookingWizard />
          <Faq />
        </DeployTheme>
      </main>
      {/* Fora do DeployTheme: o fechamento repete a composição da abertura (font-display). */}
      <SiteFooter />
    </BookingProvider>
  );
}

/** Abertura do /poster, sem a marca d'água do emblema no canto. */
function PosterHero() {
  return (
    <section
      id="inicio"
      data-surface="dark"
      className="relative isolate flex min-h-dvh items-end overflow-hidden bg-petrol-deep pt-28 pb-14 text-cream sm:pb-20"
    >
      <div className={wrap}>
        <p className="mb-5 text-[13px] font-medium tracking-[0.18em] text-rose uppercase">
          {poster.heroKicker}
        </p>
        <h1 className="font-display text-[clamp(3rem,1.4rem+7.9vw,9.25rem)] leading-[0.95] font-light tracking-[-0.025em]">
          {poster.heroLines.map((line, i) => (
            <span key={line} className={cn("block", i === 2 && "text-rose italic")}>
              {line}
            </span>
          ))}
        </h1>
        <div className="mt-10 grid gap-8 border-t border-cream/20 pt-8 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-[46ch] text-[17px] leading-[1.6] text-cream/80 sm:text-[19px]">
            {poster.heroText}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#agendamento"
              className={cn(buttonVariants({ variant: "light", size: "pill-lg" }), "max-sm:w-full")}
            >
              {poster.heroCta}
              <ArrowRightIcon aria-hidden strokeWidth={1.5} />
            </a>
            <a
              href={whatsappLink("Olá! Vim pelo site da FELIA e gostaria de tirar algumas dúvidas.")}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline-light", size: "pill-lg" }), "max-sm:w-full")}
            >
              {poster.heroWhatsapp}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
