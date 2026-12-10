import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDownIcon, ArrowRightIcon, CheckCheckIcon, CheckIcon, PlusIcon } from "lucide-react";
import heroCatHome from "@/assets/hero-cat-home.jpg";
import heroCatPill from "@/assets/hero-cat-pill.jpg";
import logo from "@/assets/logo-medicina-felina.png";
import { BookingProvider, ChooseServiceButton } from "@/components/booking-context";
import { Coverage } from "@/components/sections/coverage";
import { LeadForm } from "@/components/sections/lead-form";
import { MobileDock } from "@/components/site-footer";
import { buttonVariants } from "@/components/ui/button";
import {
  EMAIL,
  INSTAGRAM,
  WHATSAPP_DISPLAY,
  bookingSteps,
  faq,
  reasons,
  services,
  team,
  testimonials,
  visit,
  visitSteps,
  whatsappLink,
} from "@/content/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "FELIA | Um dia de cuidado, sem sair de casa",
  // Versão alternativa em avaliação: fora do Google para não duplicar a página principal.
  robots: { index: false, follow: false },
};

const wrap = "mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-12";
const { stops } = visit;

export default function VisitaPage() {
  return (
    <BookingProvider>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-lg bg-petrol px-4 py-2.5 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>
      <main id="conteudo">
        <Hero />

        <Stop id="veterinaria" time={stops.arrival.time} tone="bg-cream" title={stops.arrival.title} text={stops.arrival.text}>
          <ul className="grid gap-5 sm:grid-cols-2">
            {reasons.map((r) => (
              <li key={r.title} className="border-t border-border pt-4">
                <h3 className="font-semibold text-petrol-deep">{r.title}</h3>
                <p className="mt-1 text-[15px] leading-[1.6] text-ink-soft">{r.text}</p>
              </li>
            ))}
          </ul>
        </Stop>

        <Stop id="sobre" time={stops.consult.time} tone="bg-aqua-soft" title={stops.consult.title} text={stops.consult.text}>
          <Person index={0} />
          <figure className="relative mt-8 aspect-[16/10] overflow-hidden rounded-[24px]">
            <Image
              src={heroCatHome}
              alt="Gato tranquilo descansando numa poltrona clara, em casa"
              fill
              sizes="(max-width: 768px) 90vw, 760px"
              className="object-cover"
            />
          </figure>
        </Stop>

        <Stop id="servicos" time={stops.services.time} tone="bg-aqua-soft" title={stops.services.title} text={stops.services.text}>
          <ul className="divide-y divide-border border-y border-border">
            {services.map((s) => (
              <li key={s.id} className="flex items-center gap-4 py-4">
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-[24px] leading-tight text-petrol-deep">{s.label}</h3>
                  <p className="mt-0.5 text-[15px] text-ink-soft">{s.desc}</p>
                </div>
                <ChooseServiceButton
                  service={s.id}
                  aria-label={`${stops.services.pick}: ${s.label}`}
                  className="inline-flex h-10 shrink-0 items-center rounded-full border-[1.5px] border-petrol px-4 text-[14px] font-medium text-petrol transition-colors hover:bg-petrol hover:text-white"
                >
                  {stops.services.pick}
                </ChooseServiceButton>
              </li>
            ))}
          </ul>
        </Stop>

        <Stop id="cat-sitting" time={stops.sitting.time} tone="bg-blush-soft" title={stops.sitting.title} text={stops.sitting.text}>
          <Person index={1} />
          <ol className="mt-8 grid gap-3">
            {visitSteps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[4.5rem_1fr] items-baseline gap-3 border-t border-border pt-3">
                <span className="font-mono text-[13px] text-rose-text">13:{String(5 + i * 10).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-semibold text-petrol-deep">{s.title}</h3>
                  <p className="text-[15px] text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Stop>

        <Stop id="depoimentos" time={stops.report.time} tone="bg-blush" title={stops.report.title}>
          <Phone />
          <p className="mt-12 mb-4 text-[13px] font-medium tracking-[0.14em] text-rose-text uppercase">
            {stops.report.testimonialsLabel}
          </p>
          <div className="grid gap-4">
            {testimonials.map((t) => (
              <figure key={t.detail} className="rounded-[20px] bg-white/80 p-5">
                <blockquote className="text-[16px] leading-[1.6] text-ink">“{t.quote}”</blockquote>
                <figcaption className="mt-2 text-[14px] text-ink-soft">
                  <strong className="font-semibold text-petrol-deep">{t.name}</strong>, {t.detail}
                </figcaption>
              </figure>
            ))}
          </div>
        </Stop>

        <Stop id="bairros" time={stops.coverage.time} tone="bg-petrol" dark title={stops.coverage.title} text={stops.coverage.text}>
          <Coverage />
        </Stop>

        <Stop id="duvidas" time={stops.faq.time} tone="bg-petrol-deep" dark title={stops.faq.title}>
          <div className="border-b border-cream/20">
            {faq.map((item) => (
              <details key={item.q} className="group border-t border-cream/20">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-medium text-cream [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <PlusIcon
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-5 shrink-0 text-aqua transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="pb-5 text-[15px] leading-[1.65] text-cream/75">{item.a}</p>
              </details>
            ))}
          </div>
        </Stop>

        <Stop id="agendamento" time={stops.booking.time} tone="bg-cream" title={stops.booking.title} last>
          <ol className="mb-8 grid gap-4 sm:grid-cols-3">
            {bookingSteps.map((s, i) => (
              <li key={s.title}>
                <span className="font-serif text-[40px] leading-none text-rose-text">{i + 1}</span>
                <h3 className="mt-2 font-semibold text-petrol-deep">{s.title}</h3>
                <p className="text-[15px] leading-[1.55] text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <div id="agendamento-form" className="scroll-mt-20 rounded-[28px] bg-white p-6 shadow-soft sm:p-8">
            <LeadForm />
          </div>
        </Stop>
      </main>
      <Footer />
      <MobileDock />
    </BookingProvider>
  );
}

function Hero() {
  return (
    <section id="inicio" className="bg-cream pt-6 pb-[clamp(56px,8vw,112px)]">
      <div className={cn(wrap, "flex items-center justify-between")}>
        <Image src={logo} alt="FELIA Medicina Felina" sizes="120px" className="h-auto w-[110px]" priority />
        <a href="#agendamento" className={cn(buttonVariants({ size: "pill-sm" }), "max-sm:hidden")}>
          Agendar
        </a>
      </div>
      <div className={cn(wrap, "mt-[clamp(48px,8vw,104px)]")}>
        <p className="font-mono text-[12px] tracking-[0.16em] text-rose-text uppercase">{visit.heroKicker}</p>
        <h1 className="mt-5 font-serif text-[clamp(2.9rem,1.6rem+5.4vw,6.5rem)] leading-[0.98] font-normal tracking-[-0.02em] text-petrol-deep">
          {visit.heroTitle}
          <br />
          <em className="text-rose-text italic">{visit.heroAccent}</em>
        </h1>
        <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.65] text-ink-soft sm:text-[19px]">{visit.heroText}</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href="#agendamento" className={cn(buttonVariants({ size: "pill" }), "max-sm:w-full")}>
            {visit.heroCta}
            <ArrowRightIcon aria-hidden strokeWidth={1.5} />
          </a>
          <a
            href="#veterinaria"
            className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-petrol-deep underline decoration-petrol/35 underline-offset-[6px] hover:decoration-petrol max-sm:mx-auto"
          >
            {visit.heroScroll}
            <ArrowDownIcon aria-hidden strokeWidth={1.5} className="size-4" />
          </a>
        </div>

        {/* Prévia do dia: os horários viram um índice */}
        <ol className="mt-16 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6 font-mono text-[13px] text-ink-soft">
          {[
            ["#veterinaria", stops.arrival.time],
            ["#sobre", stops.consult.time],
            ["#servicos", stops.services.time],
            ["#cat-sitting", stops.sitting.time],
            ["#depoimentos", stops.report.time],
            ["#bairros", stops.coverage.time],
            ["#duvidas", stops.faq.time],
            ["#agendamento", stops.booking.time],
          ].map(([href, time]) => (
            <li key={href}>
              <a href={href} className="inline-flex min-h-9 items-center hover:text-petrol-deep">
                {time}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/**
 * Uma parada da linha do tempo. O horário fica preso ao lado (ou no topo, no
 * celular) enquanto a parada rola, como um relógio que acompanha o dia.
 */
function Stop({
  id,
  time,
  tone,
  dark,
  last,
  title,
  text,
  children,
}: {
  id: string;
  time: string;
  tone: string;
  dark?: boolean;
  last?: boolean;
  title: string;
  text?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn(tone, "scroll-mt-0", dark && "text-cream")}>
      <div className={cn(wrap, "grid md:grid-cols-[11rem_1fr] lg:grid-cols-[14rem_1fr]")}>
        <div className={cn("sticky top-0 z-10 py-3 md:static md:py-0", tone)}>
          <p
            className={cn(
              "font-serif leading-none tabular-nums md:sticky md:top-10 md:pt-[clamp(64px,8vw,112px)]",
              "text-[clamp(2rem,1.5rem+3vw,4.5rem)]",
              dark ? "text-aqua" : "text-rose-text",
            )}
          >
            <time>{time}</time>
          </p>
        </div>
        <div
          className={cn(
            "relative border-l pb-[clamp(64px,8vw,112px)] pl-6 sm:pl-10 md:pt-[clamp(64px,8vw,112px)]",
            dark ? "border-cream/25" : "border-petrol/20",
            last && "border-transparent",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "absolute top-2 -left-[7px] size-3.5 rounded-full ring-4 md:top-[calc(clamp(64px,8vw,112px)+14px)]",
              dark ? "bg-aqua ring-petrol" : "bg-rose ring-cream",
            )}
          />
          <h2
            className={cn(
              "max-w-[18ch] font-serif text-[clamp(2rem,1.4rem+2.6vw,3.6rem)] leading-[1.04] font-normal tracking-[-0.015em]",
              dark ? "text-cream" : "text-petrol-deep",
            )}
          >
            {title}
          </h2>
          {text && (
            <p className={cn("mt-4 max-w-[54ch] text-[17px] leading-[1.65]", dark ? "text-cream/75" : "text-ink-soft")}>
              {text}
            </p>
          )}
          <div className="mt-10">{children}</div>
        </div>
      </div>
    </section>
  );
}

function Person({ index }: { index: 0 | 1 }) {
  const p = team[index];
  return (
    <article className="grid gap-5 sm:grid-cols-[auto_1fr]">
      <span
        aria-hidden
        className={cn(
          "grid size-20 place-items-center rounded-full font-serif text-[30px] text-petrol-deep",
          index === 0 ? "bg-aqua" : "bg-blush",
        )}
      >
        {p.initials}
      </span>
      <div>
        <h3 className="font-serif text-[30px] leading-tight text-petrol-deep">{p.name}</h3>
        <p className="mt-0.5 text-[12px] font-medium tracking-[0.14em] text-rose-text uppercase">{p.role}</p>
        <p className="mt-3 text-[16px] leading-[1.65] text-ink">{p.bio}</p>
        <ul className="mt-4 grid gap-1.5 text-[15px] text-ink">
          {p.points.map((pt) => (
            <li key={pt} className="flex items-start gap-2">
              <CheckIcon aria-hidden strokeWidth={1.5} className="mt-1 size-4 shrink-0 text-petrol" />
              {pt}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/** O relato das 18h, como chega no celular do tutor. */
function Phone() {
  return (
    <div className="mx-auto w-full max-w-[340px] rounded-[40px] bg-petrol-deep p-2.5 shadow-soft md:mx-0">
      <div className="overflow-hidden rounded-[32px] bg-blush-soft">
        <div className="bg-white px-5 py-3.5">
          <p className="text-[15px] font-semibold text-petrol-deep">FELIA</p>
          <p className="text-[12px] text-ink-soft">{stops.report.from}</p>
        </div>
        <div className="p-3">
          <div className="rounded-[18px] rounded-tl-md bg-white p-1.5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[13px]">
              <Image
                src={heroCatPill}
                alt="Gato laranja e branco cochilando numa manta perto da janela"
                fill
                sizes="320px"
                className="object-cover"
              />
            </div>
            <p className="px-2 pt-2 text-[15px] leading-[1.5] text-ink">{stops.report.text}</p>
            <p className="flex items-center justify-end gap-1 px-2 pb-1 text-[11px] text-ink-soft">
              18:00 <CheckCheckIcon aria-hidden strokeWidth={2} className="size-3.5 text-petrol" />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-petrol-deep pt-14 pb-10 text-[15px] text-cream/75 max-sm:pb-28">
      <div className={cn(wrap, "flex flex-wrap justify-between gap-6")}>
        <p className="font-serif text-[28px] text-cream">FELIA</p>
        <ul className="grid gap-1.5">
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
        <ul className="grid gap-1.5">
          <li>Consultas: segunda a sexta</li>
          <li>Cat sitting: domingo a domingo</li>
          <li className="text-cream/55">Mediante disponibilidade</li>
        </ul>
      </div>
      <p className={cn(wrap, "mt-10 text-[13px] text-cream/55")}>
        FELIA Medicina Felina &amp; Cat Sitting · M.V. Gabriella Paiva · Giovana Madureira
      </p>
    </footer>
  );
}
