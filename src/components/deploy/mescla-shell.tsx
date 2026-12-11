import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";
import emblem from "@/assets/logo-felia-emblem.png";
import { BookingProvider } from "@/components/booking-context";
import { About } from "@/components/deploy/about";
import { BookingWizard } from "@/components/deploy/booking/booking-wizard";
import { Faq } from "@/components/deploy/faq";
import { FinalCta } from "@/components/deploy/final-cta";
import { Services } from "@/components/deploy/services";
import { MobileDock, SiteFooter } from "@/components/deploy/site-footer";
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

      <header className="fixed inset-x-0 top-0 z-30">
        <div className={cn(wrap, "flex items-center justify-between py-4")}>
          <a
            href="#inicio"
            aria-label="FELIA, início"
            className="grid size-12 place-items-center rounded-full bg-cream shadow-soft"
          >
            <Image src={emblem} alt="" sizes="48px" className="h-auto w-[70%]" priority />
          </a>
          <a
            href="#agendamento"
            className={cn(buttonVariants({ variant: "light", size: "pill-sm" }), "shadow-soft")}
          >
            Agendar
            <ArrowRightIcon aria-hidden strokeWidth={1.5} />
          </a>
        </div>
      </header>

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
          <FinalCta />
        </DeployTheme>
      </main>
      <DeployTheme>
        <SiteFooter />
        <MobileDock />
      </DeployTheme>
    </BookingProvider>
  );
}

/** Abertura do /poster, sem a marca d'água do emblema no canto. */
function PosterHero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-dvh items-end overflow-hidden bg-petrol-deep pt-28 pb-14 text-cream sm:pb-20"
    >
      <div className={wrap}>
        <p className="mb-5 text-[13px] font-medium tracking-[0.18em] text-aqua uppercase">
          {poster.heroKicker}
        </p>
        <h1 className="font-serif text-[clamp(3.4rem,1.6rem+9vw,10.5rem)] leading-[0.92] font-normal tracking-[-0.02em]">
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
