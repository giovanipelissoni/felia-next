import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRightIcon,
  CameraIcon,
  CheckIcon,
  ChevronDownIcon,
  CircleCheckIcon,
  ForwardIcon,
  MessageCircleIcon,
} from "lucide-react";
import heroCatHome from "@/assets/hero-cat-home.jpg";
import heroCatPill from "@/assets/hero-cat-pill.jpg";
import emblem from "@/assets/logo-felia-emblem.png";
import { BookingProvider, ChooseServiceButton } from "@/components/booking-context";
import { ChatCoverage } from "@/components/chat/chat-coverage";
import { Avatar, Bubble, Exchange, Incoming, Question, SystemPill, Time } from "@/components/chat/chat-ui";
import { LeadForm } from "@/components/sections/lead-form";
import { buttonVariants } from "@/components/ui/button";
import {
  EMAIL,
  INSTAGRAM,
  WHATSAPP_DISPLAY,
  bookingSteps,
  chat,
  faq,
  reasons,
  services,
  team,
  testimonials,
  visitSteps,
  whatsappLink,
} from "@/content/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "FELIA | Converse com a gente · Medicina Felina & Cat Sitting em Casa",
  // Versão alternativa em avaliação: fora do Google para não duplicar a página principal.
  robots: { index: false, follow: false },
};

export default function ConversaPage() {
  return (
    <BookingProvider>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-lg bg-petrol px-4 py-2.5 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para a conversa
      </a>

      <div className="mx-auto w-full max-w-[1240px] lg:grid lg:grid-cols-[288px_minmax(0,1fr)] lg:gap-10 lg:px-8">
        <ProfilePanel />

        <div className="flex min-h-dvh min-w-0 flex-col bg-blush-soft lg:my-6 lg:min-h-[calc(100dvh-3rem)] lg:overflow-clip lg:rounded-[28px] lg:border lg:border-border">
          <ChatHeader />

          <main
            id="conteudo"
            className="mx-auto grid w-full max-w-[760px] flex-1 gap-16 px-3 pt-6 pb-12 sm:px-8 sm:pt-8"
          >
            <Hero />
            <VetAtHome />
            <Team />
            <CatSitting />
            <Services />
            <Exchange id="bairros">
              <Question time="09:13">{chat.coverage.question}</Question>
              <ChatCoverage />
            </Exchange>
            <Testimonials />
            <Faq />
            <Booking />
            <Outro />
          </main>

          <Composer />
        </div>
      </div>
    </BookingProvider>
  );
}

/* ───────────────────────── Moldura do chat ───────────────────────── */

function ProfilePanel() {
  const sections = [
    { href: "#inicio", label: "Início" },
    ...chat.quickReplies,
    { href: "#agendamento", label: "Agendar" },
  ];
  return (
    <aside
      aria-label="Sobre a FELIA"
      className="no-scrollbar sticky top-0 hidden max-h-dvh self-start overflow-y-auto py-10 lg:block"
    >
      <Image src={emblem} alt="FELIA" sizes="104px" className="h-auto w-[104px]" priority />
      <p className="mt-5 font-serif text-[28px] leading-[1.1] text-petrol-deep">{chat.tagline}</p>
      <p className="mt-2 text-[15px] text-ink-soft">{chat.region}</p>

      <ul className="mt-7 grid gap-3 border-t border-border pt-6">
        {team.map((p, i) => (
          <li key={p.name} className="flex items-center gap-3">
            <Avatar from={i === 0 ? "vet" : "care"} className="size-10 text-[13px]" />
            <div className="min-w-0">
              <p className="text-[15px] leading-tight font-semibold text-petrol-deep">{p.name}</p>
              <p className="text-[13px] text-ink-soft">{p.role.split(" · ")[0]}</p>
            </div>
          </li>
        ))}
      </ul>

      <nav aria-label="Nesta conversa" className="mt-7 border-t border-border pt-6">
        <p className="mb-2 text-[12px] font-medium tracking-[0.12em] text-ink-soft uppercase">
          Nesta conversa
        </p>
        <ul className="grid">
          {sections.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                className="flex min-h-9 items-center text-[15px] text-ink transition-colors hover:text-petrol"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <ul className="mt-6 grid gap-2 border-t border-border pt-6 text-[14px] text-ink">
        {chat.facts.map((f) => (
          <li key={f} className="flex items-center gap-2">
            <CheckIcon aria-hidden strokeWidth={1.5} className="size-4 shrink-0 text-petrol" />
            {f}
          </li>
        ))}
      </ul>
    </aside>
  );
}

function ChatHeader() {
  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-border bg-white/95 px-3 py-2.5 backdrop-blur-md sm:px-6 sm:py-3">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cream ring-1 ring-border">
        <Image src={emblem} alt="" sizes="44px" className="h-auto w-[70%]" priority />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[16px] leading-tight font-semibold text-petrol-deep">{chat.title}</p>
        <p className="flex items-center gap-1.5 truncate text-[13px] text-ink-soft">
          <span aria-hidden className="felia-pulse-dot size-2 shrink-0 rounded-full bg-[#3f9b8f]" />
          <span className="truncate">
            <span className="max-sm:hidden">{chat.members} · </span>
            {chat.status}
          </span>
        </p>
      </div>
      <a
        href={whatsappLink(chat.whatsappHello)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir conversa no WhatsApp"
        className="grid size-11 shrink-0 place-items-center rounded-full text-petrol transition-colors hover:bg-aqua-soft"
      >
        <MessageCircleIcon aria-hidden strokeWidth={1.5} className="size-5" />
      </a>
    </header>
  );
}

function Composer() {
  return (
    <div className="sticky bottom-0 z-20 border-t border-border bg-white/95 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md">
      <nav aria-label="Atalhos da conversa">
        <ul className="no-scrollbar flex gap-2 overflow-x-auto px-3 pb-2.5 sm:px-6 [mask-image:linear-gradient(to_right,black_88%,transparent)]">
          {chat.quickReplies.map((q) => (
            <li key={q.href} className="shrink-0">
              <a
                href={q.href}
                className="flex h-9 items-center rounded-full border border-petrol/25 bg-white px-3.5 text-[14px] whitespace-nowrap text-petrol-deep transition-colors hover:border-petrol hover:bg-aqua-soft"
              >
                {q.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex items-center gap-2 px-3 sm:px-6">
        <a
          href={whatsappLink(chat.whatsappHello)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 min-w-0 flex-1 items-center gap-2 rounded-full border border-input bg-cream px-4 text-[15px] text-ink-soft transition-colors hover:border-petrol hover:text-petrol-deep"
        >
          <MessageCircleIcon aria-hidden strokeWidth={1.5} className="size-[18px] shrink-0 text-petrol" />
          <span className="truncate">{chat.composer}</span>
        </a>
        <a href="#agendamento" className={cn(buttonVariants({ size: "pill" }), "px-5")}>
          {chat.composerCta}
          <ArrowRightIcon aria-hidden strokeWidth={1.5} />
        </a>
      </div>
    </div>
  );
}

/* ───────────────────────── Trechos da conversa ───────────────────────── */

function Hero() {
  return (
    <Exchange id="inicio">
      <SystemPill>Hoje</SystemPill>
      <Incoming from="felia">
        <Bubble from="felia" first time="09:00">
          <p>{chat.greeting}</p>
        </Bubble>
        <Bubble from="felia" wide time="09:00" className="px-5 pt-5 sm:px-7 sm:pt-7">
          <h1 className="font-serif text-[clamp(2.15rem,1.5rem+2.8vw,3.5rem)] leading-[1.03] font-normal tracking-[-0.015em] text-petrol-deep">
            {chat.headline.lead} <em className="text-rose-text italic">{chat.headline.accent}</em>
          </h1>
          <p className="mt-4 text-[16px] leading-[1.65] text-ink-soft sm:text-[17px]">{chat.intro}</p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-4 text-[14px] text-ink">
            {chat.facts.map((f) => (
              <li key={f} className="flex items-center gap-1.5">
                <CheckIcon aria-hidden strokeWidth={1.5} className="size-4 shrink-0 text-petrol" />
                {f}
              </li>
            ))}
          </ul>
        </Bubble>
        <Bubble from="felia" className="w-full max-w-[26rem] p-1.5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[15px]">
            <Image
              src={heroCatHome}
              alt="Gato tranquilo descansando numa poltrona clara, em casa"
              fill
              sizes="(max-width: 640px) 85vw, 416px"
              className="object-cover"
              priority
            />
          </div>
          <p className="px-2.5 pt-2 text-[15px]">{chat.heroPhotoCaption}</p>
          <Time time="09:01" className="px-2.5 pb-0.5" />
        </Bubble>
        <div className="chat-in grid w-full max-w-[26rem] gap-1.5">
          <a
            href="#agendamento"
            className="flex h-12 items-center justify-center gap-2 rounded-[16px] bg-white text-[16px] font-medium text-petrol shadow-[0_1px_1.5px_rgb(24_50_64/0.12)] transition-colors hover:bg-aqua-soft"
          >
            {chat.heroCta}
            <ArrowRightIcon aria-hidden strokeWidth={1.5} className="size-4" />
          </a>
          <a
            href={whatsappLink(chat.whatsappHello)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-center gap-2 rounded-[16px] bg-white text-[16px] font-medium text-petrol shadow-[0_1px_1.5px_rgb(24_50_64/0.12)] transition-colors hover:bg-aqua-soft"
          >
            <MessageCircleIcon aria-hidden strokeWidth={1.5} className="size-4" />
            {chat.heroWhatsapp}
          </a>
        </div>
      </Incoming>
    </Exchange>
  );
}

function VetAtHome() {
  return (
    <Exchange id="veterinaria">
      <Question time="09:02">{chat.vet.question}</Question>
      <Incoming from="vet">
        <Bubble from="vet" first time="09:03">
          <p>{chat.vet.reply}</p>
        </Bubble>
        <Bubble from="vet" wide time="09:03" className="pt-4">
          <ol className="grid gap-4">
            {reasons.map((r, i) => (
              <li key={r.title} className="grid grid-cols-[2.25rem_1fr] gap-x-2">
                <span aria-hidden className="font-serif text-[26px] leading-none text-rose-text">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-semibold text-petrol-deep">{r.title}</p>
                  <p className="text-[15px] leading-[1.55] text-ink-soft">{r.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Bubble>
      </Incoming>
    </Exchange>
  );
}

function Team() {
  return (
    <Exchange id="sobre">
      <Question time="09:05">{chat.team.question}</Question>
      {team.map((p, i) => {
        const from = i === 0 ? "vet" : "care";
        return (
          <Incoming key={p.name} from={from}>
            {i === 0 && (
              <Bubble from={from} first time="09:06">
                <p>{chat.team.reply}</p>
              </Bubble>
            )}
            <Bubble from={from} first={i !== 0} wide time={i === 0 ? "09:06" : "09:07"} className="pt-4">
              <div className="flex items-center gap-3.5">
                <Avatar from={from} className="size-14 text-[17px]" />
                <div className="min-w-0">
                  <h3 className="font-serif text-[26px] leading-[1.1] font-normal text-petrol-deep">
                    {p.name}
                  </h3>
                  <p className="mt-0.5 text-[12px] font-medium tracking-[0.1em] text-rose-text uppercase">
                    {p.role}
                  </p>
                </div>
              </div>
              <p className="mt-3.5 text-[15px] leading-[1.65] text-ink-soft">{p.bio}</p>
              <ul className="mt-3.5 grid gap-1.5 border-t border-border pt-3.5 text-[15px]">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckIcon aria-hidden strokeWidth={1.5} className="mt-1 size-4 shrink-0 text-petrol" />
                    {pt}
                  </li>
                ))}
              </ul>
            </Bubble>
          </Incoming>
        );
      })}
      <Incoming from="felia">
        <Bubble from="felia" first wide time="09:08" className="px-5 pt-4">
          <blockquote className="font-serif text-[clamp(1.35rem,1.15rem+0.8vw,1.75rem)] leading-[1.25] text-petrol-deep italic">
            “{chat.team.quote}”
          </blockquote>
        </Bubble>
      </Incoming>
    </Exchange>
  );
}

function CatSitting() {
  return (
    <Exchange id="cat-sitting">
      <Question time="09:09">{chat.sitting.question}</Question>
      <Incoming from="care">
        <Bubble from="care" first time="09:09">
          <p>{chat.sitting.reply}</p>
        </Bubble>
        <Bubble from="care" wide time="09:10" className="pt-3.5">
          <ul className="grid gap-3">
            {visitSteps.map((s) => (
              <li key={s.title} className="flex items-start gap-2.5">
                <CircleCheckIcon aria-hidden strokeWidth={1.5} className="mt-0.5 size-5 shrink-0 text-petrol" />
                <div>
                  <p className="font-semibold text-petrol-deep">{s.title}</p>
                  <p className="text-[15px] leading-[1.5] text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Bubble>
        <Bubble from="care" className="w-full max-w-[26rem] p-1.5">
          <p className="flex items-center gap-1.5 px-2.5 pt-1 pb-2 text-[12px] font-medium tracking-[0.1em] text-rose-text uppercase">
            <CameraIcon aria-hidden strokeWidth={1.5} className="size-3.5" />
            {chat.sitting.reportLabel}
          </p>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[15px]">
            <Image
              src={heroCatPill}
              alt="Gato laranja e branco cochilando numa manta perto da janela"
              fill
              sizes="(max-width: 640px) 85vw, 416px"
              className="object-cover"
            />
          </div>
          <p className="px-2.5 pt-2 text-[15px]">{chat.sitting.report}</p>
          <Time time={chat.sitting.reportTime} className="px-2.5 pb-0.5" />
        </Bubble>
      </Incoming>
    </Exchange>
  );
}

function Services() {
  return (
    <Exchange id="servicos">
      <Question time="09:11">{chat.services.question}</Question>
      <Incoming from="felia">
        <Bubble from="felia" first time="09:11">
          <p>{chat.services.reply}</p>
        </Bubble>
        <Bubble from="felia" wide className="overflow-hidden p-0">
          <ul className="divide-y divide-border">
            {services.map((s) => (
              <li key={s.id} className="flex items-center gap-3 px-4 py-3.5">
                <div className="min-w-0 flex-1">
                  <h3 className="text-[16px] leading-snug font-semibold text-petrol-deep">{s.label}</h3>
                  <p className="text-[14px] leading-[1.5] text-ink-soft">{s.desc}</p>
                  <p className="mt-0.5 text-[12px] font-medium text-rose-text">
                    {chat.services.who[s.who]}
                  </p>
                </div>
                <ChooseServiceButton
                  service={s.id}
                  aria-label={`${chat.services.pick}: ${s.label}`}
                  className="inline-flex h-10 shrink-0 items-center rounded-full border-[1.5px] border-petrol px-4 text-[14px] font-medium text-petrol transition-colors hover:bg-petrol hover:text-white"
                >
                  {chat.services.pick}
                </ChooseServiceButton>
              </li>
            ))}
          </ul>
          <Time time="09:12" className="px-4 pb-2" />
        </Bubble>
      </Incoming>
    </Exchange>
  );
}

function Testimonials() {
  return (
    <Exchange id="depoimentos">
      <SystemPill as="h2">{chat.testimonials.divider}</SystemPill>
      <Incoming from="felia">
        {testimonials.map((t, i) => (
          <Bubble key={t.detail} from="felia" first={i === 0} time={`09:1${6 + i}`}>
            <p className="flex items-center gap-1 text-[12px] text-ink-soft italic">
              <ForwardIcon aria-hidden strokeWidth={1.5} className="size-3.5" />
              {chat.testimonials.forwarded}
            </p>
            <blockquote className="mt-1">
              <p>{t.quote}</p>
              <footer className="mt-2 text-[14px] text-ink-soft">
                <strong className="font-semibold text-petrol-deep">{t.name}</strong>, {t.detail}
              </footer>
            </blockquote>
          </Bubble>
        ))}
      </Incoming>
    </Exchange>
  );
}

function Faq() {
  return (
    <Exchange id="duvidas">
      <Question time="09:20">{chat.faq.question}</Question>
      <Incoming from="felia">
        <Bubble from="felia" first time="09:20">
          <p>{chat.faq.reply}</p>
        </Bubble>
        <Bubble from="felia" wide className="overflow-hidden p-0">
          <div className="divide-y divide-border">
            {faq.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-medium text-petrol-deep transition-colors hover:bg-aqua-soft/60 [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDownIcon
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-5 shrink-0 text-petrol transition-transform duration-300 group-open:rotate-180"
                  />
                </summary>
                <p className="px-4 pb-4 text-[15px] leading-[1.6] text-ink-soft">{item.a}</p>
              </details>
            ))}
          </div>
          <Time time="09:21" className="px-4 pb-2" />
        </Bubble>
      </Incoming>
    </Exchange>
  );
}

function Booking() {
  return (
    <Exchange id="agendamento">
      <Question time="09:22">{chat.booking.question}</Question>
      <Incoming from="felia">
        <Bubble from="felia" first time="09:22">
          <p>{chat.booking.reply}</p>
        </Bubble>
        <Bubble from="felia" wide time="09:22" className="pt-4">
          <ol className="grid gap-3.5">
            {bookingSteps.map((s, i) => (
              <li key={s.title} className="flex items-start gap-3">
                <span
                  aria-hidden
                  className="grid size-7 shrink-0 place-items-center rounded-full bg-blush text-[13px] font-semibold text-petrol-deep"
                >
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold text-petrol-deep">{s.title}</p>
                  <p className="text-[15px] leading-[1.5] text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Bubble>
        <Bubble
          id="agendamento-form"
          from="felia"
          wide
          className="scroll-mt-24 px-4 pt-5 pb-5 sm:px-7 sm:pt-7 sm:pb-7"
        >
          <LeadForm />
        </Bubble>
      </Incoming>
    </Exchange>
  );
}

function Outro() {
  return (
    <footer className="grid gap-6">
      <SystemPill>{chat.outro}</SystemPill>
      <div className="flex items-start gap-2 sm:gap-2.5">
        <Avatar from="felia" />
        <div
          role="img"
          aria-label={chat.typing}
          className="flex h-11 items-center gap-1.5 rounded-[20px] rounded-tl-md bg-white px-4 shadow-[0_1px_1.5px_rgb(24_50_64/0.12)]"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              aria-hidden
              className="felia-pulse-dot size-2 rounded-full bg-petrol/60"
              style={{ animationDelay: `${i * 0.25}s`, animationDuration: "1.2s" }}
            />
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-1.5 text-center text-[14px] text-ink-soft">
        <p className="flex flex-wrap justify-center gap-x-4 gap-y-1">
          <a className="text-petrol-deep hover:underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <a className="text-petrol-deep hover:underline" href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer">
            {INSTAGRAM.handle}
          </a>
          <a className="text-petrol-deep hover:underline" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </p>
        <p>{chat.hours.join(" · ")} · mediante disponibilidade</p>
        <p className="text-[13px]">FELIA Medicina Felina &amp; Cat Sitting · M.V. Gabriella Paiva · Giovana Madureira</p>
      </div>
    </footer>
  );
}
