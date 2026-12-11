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
 * Página principal da FELIA: abertura do Poster seguida das seções de produção.
 * `consult` recebe "Como é uma consulta em casa" (ConsultScroll, direção C).
 * Demais seções: Sobre nós (about.tsx), Por que em casa (vet-at-home.tsx · Rota A),
 * Depoimentos (testimonials.tsx · Recados), Serviços (services.tsx · Rota D),
 * Agendamento (booking-wizard.tsx · 3 etapas), Dúvidas (faq.tsx),
 * Cabeçalho (site-header.tsx · barra editorial sólida) e Fechamento/rodapé (site-footer.tsx).
 */
export function MesclaShell({ consult }: { consult?: React.ReactNode }) {
  return (
    <BookingProvider>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-lg bg-cream px-4 py-2.5 text-petrol-deep focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {poster.skipLink}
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

const heroDelay = (ms: number) => ({ "--hero-delay": `${ms}ms` }) as React.CSSProperties;

/** Seta dos botões claros: desliza 4px no hover (sem movimento para quem pediu menos animação). */
const arrowNudge =
  "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/button:translate-x-1 motion-reduce:transition-none";

/**
 * Abertura do /poster, sem a marca d'água do emblema no canto.
 * Entrada ao carregar (polish, dez/2026): rótulo, as 3 linhas do título uma de cada vez, a linha
 * fina se desenhando e, por último, texto e botões. Só CSS (`.felia-hero-in` em globals.css):
 * funciona sem JS e fica parada para quem pediu menos movimento.
 */
function PosterHero() {
  return (
    <section
      id="inicio"
      data-surface="dark"
      className="relative isolate flex min-h-dvh items-end overflow-hidden bg-petrol-deep pt-28 pb-14 text-cream sm:pb-20"
    >
      <div className={wrap}>
        <h1 className="font-display text-[clamp(3rem,1.4rem+7.9vw,9.25rem)] leading-[0.95] font-light tracking-[-0.025em]">
          {poster.heroLines.map((line, i) => (
            <span
              key={line}
              style={heroDelay(100 + i * 110)}
              className={cn("felia-hero-in felia-hero-line block", i === 2 && "text-rose")}
            >
              {line}
            </span>
          ))}
        </h1>
        {/* A linha fina é um ::before (felia-hero-rule) para poder se desenhar sem mexer no conteúdo. */}
        <div
          style={heroDelay(420)}
          className="felia-hero-rule relative mt-10 grid gap-8 pt-8 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-cream/20 md:grid-cols-[1fr_auto] md:items-end"
        >
          <div style={heroDelay(540)} className="felia-hero-in max-w-[46ch]">
            <p className="text-[15px] font-medium text-rose">{poster.heroKicker}</p>
            <p className="mt-2 text-[17px] leading-[1.6] text-cream/80 sm:text-[19px]">
              {poster.heroText}
            </p>
          </div>
          <div style={heroDelay(640)} className="felia-hero-in flex flex-wrap gap-3">
            <a
              href="#agendamento"
              className={cn(buttonVariants({ variant: "light", size: "pill-lg" }), "max-sm:w-full")}
            >
              {poster.heroCta}
              <ArrowRightIcon aria-hidden strokeWidth={1.5} className={arrowNudge} />
            </a>
            <a
              href={whatsappLink(poster.heroWhatsappHello)}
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
