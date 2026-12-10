import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRightIcon, PlusIcon } from "lucide-react";
import heroCatHome from "@/assets/hero-cat-home.jpg";
import heroCatPill from "@/assets/hero-cat-pill.jpg";
import emblem from "@/assets/logo-felia-emblem.png";
import { BookingProvider, ChooseServiceButton } from "@/components/booking-context";
import { Coverage } from "@/components/sections/coverage";
import { LeadForm } from "@/components/sections/lead-form";
import { buttonVariants } from "@/components/ui/button";
import {
  EMAIL,
  INSTAGRAM,
  WHATSAPP_DISPLAY,
  bookingSteps,
  faq,
  poster,
  reasons,
  services,
  team,
  testimonials,
  visitSteps,
  whatsappLink,
} from "@/content/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "FELIA | Seu gato não precisa sair de casa",
  // Versão alternativa em avaliação: fora do Google para não duplicar a página principal.
  robots: { index: false, follow: false },
};

const wrap = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
/** Título gigante. O leading vem por último: o tailwind-merge o descarta se vier antes do tamanho. */
const g = (classes: string) =>
  cn(
    "font-serif font-normal tracking-[-0.02em]",
    classes,
    !classes.includes("leading-") && "leading-[0.92]",
  );

export default function PosterPage() {
  return (
    <BookingProvider>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-lg bg-cream px-4 py-2.5 text-petrol-deep focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>

      <header className="fixed inset-x-0 top-0 z-30 mix-blend-normal">
        <div className={cn(wrap, "flex items-center justify-between py-4")}>
          <a
            href="#inicio"
            aria-label="FELIA, início"
            className="grid size-12 place-items-center rounded-full bg-cream shadow-soft"
          >
            <Image src={emblem} alt="" sizes="48px" className="h-auto w-[70%]" priority />
          </a>
          <a href="#agendamento" className={cn(buttonVariants({ variant: "light", size: "pill-sm" }), "shadow-soft")}>
            Agendar
            <ArrowRightIcon aria-hidden strokeWidth={1.5} />
          </a>
        </div>
      </header>

      <main id="conteudo">
        <Hero />
        <VetAtHome />
        <Team />
        <CatSitting />
        <Services />
        <CoveragePanel />
        <Testimonials />
        <Faq />
        <Booking />
      </main>
      <Footer />
    </BookingProvider>
  );
}

function Kicker({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("mb-5 text-[13px] font-medium tracking-[0.18em] uppercase", className)}>{children}</p>
  );
}

/* 1 · Petróleo: o pôster de abertura */
function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-dvh items-end overflow-hidden bg-petrol-deep pt-28 pb-14 text-cream sm:pb-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[18vw] -bottom-[8vw] -z-10 w-[min(78vw,820px)] opacity-[0.13] brightness-0 invert"
      >
        <Image src={emblem} alt="" sizes="78vw" className="h-auto w-full" priority />
      </div>
      <div className={wrap}>
        <Kicker className="text-aqua">{poster.heroKicker}</Kicker>
        <h1 className={g("text-[clamp(3.4rem,1.6rem+9vw,10.5rem)]")}>
          {poster.heroLines.map((line, i) => (
            <span key={line} className={cn("block", i === 2 && "text-rose italic")}>
              {line}
            </span>
          ))}
        </h1>
        <div className="mt-10 grid gap-8 border-t border-cream/20 pt-8 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-[46ch] text-[17px] leading-[1.6] text-cream/80 sm:text-[19px]">{poster.heroText}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#agendamento" className={cn(buttonVariants({ variant: "light", size: "pill-lg" }), "max-sm:w-full")}>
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

/* 2 · Blush: por que em casa */
function VetAtHome() {
  return (
    <section id="veterinaria" className="bg-blush py-[clamp(72px,10vw,140px)]">
      <div className={wrap}>
        <Kicker className="text-rose-text">{poster.vetKicker}</Kicker>
        <h2 className={g("max-w-[14ch] text-[clamp(2.8rem,1.4rem+6vw,7rem)] text-petrol-deep")}>
          {poster.vetTitle}
        </h2>
        <ol className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <li key={r.title} className="border-t-2 border-petrol-deep pt-5">
              <span aria-hidden className={g("block text-[64px] text-rose-text")}>
                {i + 1}
              </span>
              <h3 className="mt-3 text-[19px] font-semibold text-petrol-deep">{r.title}</h3>
              <p className="mt-1.5 text-[16px] leading-[1.6] text-ink">{r.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 3 · Água: as duas profissionais */
function Team() {
  return (
    <section id="sobre" className="bg-aqua py-[clamp(72px,10vw,140px)] text-petrol-deep">
      <div className={wrap}>
        <Kicker className="text-petrol">{poster.teamKicker}</Kicker>
        <h2 className={g("max-w-[13ch] text-[clamp(2.8rem,1.4rem+6vw,7rem)]")}>{poster.teamTitle}</h2>
        <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-16">
          {team.map((p) => (
            <article key={p.name}>
              <span aria-hidden className={g("block text-[clamp(6rem,4rem+8vw,11rem)] text-cream")}>
                {p.initials}
              </span>
              <h3 className="mt-2 font-serif text-[clamp(2rem,1.6rem+1.5vw,2.75rem)] leading-tight font-normal">
                {p.name}
              </h3>
              <p className="mt-1 text-[13px] font-medium tracking-[0.14em] uppercase">{p.role}</p>
              <p className="mt-5 text-[17px] leading-[1.65] text-ink">{p.bio}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.points.map((pt) => (
                  <li key={pt} className="rounded-full bg-cream px-4 py-2 text-[14px]">
                    {pt}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 4 · Petróleo com foto: cat sitting */
function CatSitting() {
  return (
    <section id="cat-sitting" className="bg-petrol text-cream">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[60vw] lg:min-h-full">
          <Image
            src={heroCatPill}
            alt="Gato laranja e branco cochilando numa manta perto da janela"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="px-5 py-[clamp(64px,9vw,128px)] sm:px-8 lg:px-14">
          <Kicker className="text-aqua">{poster.sittingKicker}</Kicker>
          <h2 className={g("max-w-[11ch] text-[clamp(2.8rem,1.4rem+5vw,6rem)]")}>{poster.sittingTitle}</h2>
          <ul className="mt-10 grid gap-0">
            {visitSteps.map((s) => (
              <li key={s.title} className="grid gap-1 border-t border-cream/20 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <h3 className="text-[17px] font-semibold">{s.title}</h3>
                <p className="text-[16px] text-cream/75">{s.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-serif text-[28px] text-rose italic">{poster.sittingNote}</p>
        </div>
      </div>
    </section>
  );
}

/* 5 · Creme: serviços em lista gigante */
function Services() {
  return (
    <section id="servicos" className="bg-cream py-[clamp(72px,10vw,140px)]">
      <div className={wrap}>
        <Kicker className="text-rose-text">{poster.servicesKicker}</Kicker>
        <h2 className={g("max-w-[15ch] text-[clamp(2.8rem,1.4rem+6vw,7rem)] text-petrol-deep")}>
          {poster.servicesTitle}
        </h2>
        <ul className="mt-14 border-b border-petrol-deep/20">
          {services.map((s, i) => (
            <li key={s.id} className="group border-t border-petrol-deep/20">
              <ChooseServiceButton
                service={s.id}
                aria-label={`${poster.servicesPick}: ${s.label}`}
                className="grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-x-3 py-5 text-left transition-colors hover:bg-blush-soft sm:grid-cols-[4rem_1fr_1fr_auto] sm:gap-x-6 sm:px-3"
              >
                <span className="font-serif text-[22px] text-rose-text">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-serif text-[clamp(1.6rem,1.2rem+1.6vw,2.6rem)] leading-[1.05] text-petrol-deep">
                  {s.label}
                </span>
                <span className="col-start-2 row-start-2 mt-1 text-[15px] text-ink-soft sm:col-start-3 sm:row-start-1 sm:mt-0">
                  {s.desc}
                </span>
                <span className="col-start-3 row-span-2 row-start-1 grid size-11 place-items-center rounded-full border-[1.5px] border-petrol text-petrol transition-colors group-hover:bg-petrol group-hover:text-white sm:col-start-4 sm:row-span-1">
                  <ArrowRightIcon aria-hidden strokeWidth={1.5} className="size-5" />
                </span>
              </ChooseServiceButton>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 6 · Blush com padrão: bairros */
function CoveragePanel() {
  return (
    <section id="bairros" className="bg-blush-soft py-[clamp(72px,10vw,140px)]">
      <div className={cn(wrap, "grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]")}>
        <div>
          <Kicker className="text-rose-text">{poster.coverageKicker}</Kicker>
          <h2 className={g("max-w-[12ch] text-[clamp(2.8rem,1.4rem+5.5vw,6.5rem)] text-petrol-deep")}>
            {poster.coverageTitle}
          </h2>
        </div>
        <Coverage />
      </div>
    </section>
  );
}

/* 7 · Petróleo profundo: depoimentos como cartazes */
function Testimonials() {
  const [first, ...rest] = testimonials;
  return (
    <section id="depoimentos" className="bg-petrol-deep py-[clamp(72px,10vw,140px)] text-cream">
      <div className={wrap}>
        <Kicker className="text-aqua">{poster.testimonialsKicker}</Kicker>
        <h2 className="sr-only">Depoimentos</h2>
        <figure>
          <blockquote className={g("text-[clamp(2rem,1.2rem+3.4vw,4.5rem)] leading-[1.05]")}>
            “{first.quote}”
          </blockquote>
          <figcaption className="mt-6 text-[16px] text-cream/70">
            <strong className="font-semibold text-rose">{first.name}</strong>, {first.detail}
          </figcaption>
        </figure>
        <div className="mt-16 grid gap-10 border-t border-cream/20 pt-10 md:grid-cols-2">
          {rest.map((t) => (
            <figure key={t.detail}>
              <blockquote className="font-serif text-[clamp(1.4rem,1.2rem+0.8vw,1.9rem)] leading-[1.25]">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-4 text-[15px] text-cream/70">
                <strong className="font-semibold text-rose">{t.name}</strong>, {t.detail}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 8 · Creme: dúvidas */
function Faq() {
  return (
    <section id="duvidas" className="bg-sand py-[clamp(72px,10vw,140px)]">
      <div className={cn(wrap, "grid gap-12 lg:grid-cols-[1fr_1.3fr]")}>
        <div>
          <Kicker className="text-rose-text">{poster.faqKicker}</Kicker>
          <h2 className={g("max-w-[10ch] text-[clamp(2.8rem,1.4rem+5vw,6rem)] text-petrol-deep")}>
            {poster.faqTitle}
          </h2>
        </div>
        <div className="border-b border-petrol-deep/20">
          {faq.map((item) => (
            <details key={item.q} className="group border-t border-petrol-deep/20">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 font-serif text-[clamp(1.35rem,1.15rem+0.7vw,1.8rem)] leading-[1.2] text-petrol-deep [&::-webkit-details-marker]:hidden">
                {item.q}
                <PlusIcon
                  aria-hidden
                  strokeWidth={1.5}
                  className="size-7 shrink-0 text-rose-text transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-[60ch] pb-6 text-[16px] leading-[1.65] text-ink">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 9 · Água com foto: agendamento */
function Booking() {
  return (
    <section id="agendamento" className="bg-aqua py-[clamp(72px,10vw,140px)] text-petrol-deep">
      <div className={cn(wrap, "grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16")}>
        <div>
          <Kicker className="text-petrol">{poster.bookingKicker}</Kicker>
          <h2 className={g("text-[clamp(3.4rem,1.6rem+7vw,8.5rem)]")}>{poster.bookingTitle}</h2>
          <ol className="mt-10 grid gap-6">
            {bookingSteps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[3.5rem_1fr] gap-3">
                <span aria-hidden className={g("text-[56px] text-cream")}>
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-[18px] font-semibold">{s.title}</h3>
                  <p className="text-[16px] leading-[1.55] text-ink">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-[28px] lg:block">
            <Image
              src={heroCatHome}
              alt="Gato tranquilo descansando numa poltrona clara, em casa"
              fill
              sizes="40vw"
              className="object-cover"
            />
          </div>
        </div>
        <div id="agendamento-form" className="scroll-mt-24 self-start rounded-[28px] bg-white p-6 shadow-soft sm:p-9">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-petrol-deep pt-16 pb-10 text-cream/75">
      <div className={cn(wrap, "grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]")}>
        <p className={g("text-[clamp(3.5rem,2rem+6vw,8rem)] text-cream")}>FELIA</p>
        <ul className="grid content-start gap-2 text-[15px]">
          <li>
            <a className="text-cream hover:underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </li>
          <li>
            <a className="text-cream hover:underline" href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer">
              {INSTAGRAM.handle}
            </a>
          </li>
          <li>
            <a className="text-cream hover:underline" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </li>
        </ul>
        <ul className="grid content-start gap-2 text-[15px]">
          <li>Consultas: segunda a sexta</li>
          <li>Cat sitting: domingo a domingo</li>
          <li className="text-cream/55">Mediante disponibilidade</li>
        </ul>
      </div>
      <p className={cn(wrap, "mt-12 text-[13px] text-cream/55")}>
        FELIA Medicina Felina &amp; Cat Sitting · M.V. Gabriella Paiva · Giovana Madureira
      </p>
    </footer>
  );
}
