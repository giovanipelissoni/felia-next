import Image from "next/image";
import { BadgeCheckIcon, CatIcon, HeartHandshakeIcon, StethoscopeIcon } from "lucide-react";
import { SectionLead, SectionTitle } from "@/components/deploy/section";
import { TeamPhoto, duoPhoto } from "@/components/deploy/team-photo";
import { ImageReveal } from "@/components/motion/image-reveal";
import { Scrub } from "@/components/motion/scrub";
import { SplitLines } from "@/components/motion/split-lines";
import { aboutUi, team } from "@/content/site";
import { cn } from "@/lib/utils";

/** Peças do Sobre nós (about.tsx). */

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

/** Ícone de cada credencial, na ordem de `aboutUi.credentials`. */
export const credentialIcon = [BadgeCheckIcon, StethoscopeIcon, HeartHandshakeIcon, CatIcon] as const;

export function AboutTitle({ className }: { className?: string }) {
  return (
    <SectionTitle data-reveal data-split className={cn("text-balance", className)}>
      <SplitLines text={aboutUi.title} />
    </SectionTitle>
  );
}

export function AboutLead({ className, at = 260 }: { className?: string; at?: number }) {
  return (
    <SectionLead data-reveal style={delay(at)} className={cn("text-pretty", className)}>
      {aboutUi.lead}
    </SectionLead>
  );
}

export function AboutQuote({ className, at = 360 }: { className?: string; at?: number }) {
  return (
    <blockquote
      data-reveal
      style={delay(at)}
      className={cn(
        "mt-8 border-l-2 border-petrol pl-5 font-serif text-[clamp(1.3rem,1.1rem+0.7vw,1.6rem)] leading-snug font-normal text-pretty text-petrol italic",
        className,
      )}
    >
      “{aboutUi.quote}”
    </blockquote>
  );
}

/** Credenciais da equipe em linha, abaixo da citação. */
export function Credentials({ className, at = 460 }: { className?: string; at?: number }) {
  return (
    <ul
      aria-label={aboutUi.credentialsLabel}
      data-reveal
      style={delay(at)}
      className={cn("mt-8 grid grid-cols-2 gap-x-5 gap-y-3 sm:flex sm:flex-wrap sm:gap-x-7", className)}
    >
      {aboutUi.credentials.map((item, i) => {
        const Icon = credentialIcon[i];
        return (
          <li key={item} className="flex items-center gap-2 text-[15px] leading-snug font-medium text-petrol-deep">
            <Icon aria-hidden strokeWidth={1.5} className="size-[18px] shrink-0 text-rose-text" />
            {item}
          </li>
        );
      })}
    </ul>
  );
}

/** Polaroid da dupla, 100% na vertical (escolhida em 13/dez/2026: a inclinada saiu). */
export function DuoPolaroid() {
  return (
    <div data-reveal style={delay(150)}>
      {/* A polaroid "pousa": chega um pouco mais baixa e se assenta com a rolagem, sem girar. */}
      <Scrub from={{ yPercent: 10 }} to={{ yPercent: 0 }} end="center 55%">
        <figure className="mx-auto w-full max-w-[380px] rounded-[6px] bg-white p-3.5 pb-5 shadow-soft">
          <ImageReveal delay={300} className="aspect-[4/5] rounded-[3px] bg-sand">
            <Image src={duoPhoto.src} alt={duoPhoto.alt} fill sizes="(max-width: 1024px) 85vw, 380px" className="object-cover" />
          </ImageReveal>
          <figcaption className="mt-3.5 text-center font-serif text-[22px] text-petrol-deep italic">
            {aboutUi.duoCaption}
          </figcaption>
        </figure>
      </Scrub>
    </div>
  );
}

/** Um cartão para cada profissional (avatar redondo + assinatura, bio e pontos em pílulas). */
export function TeamCards() {
  return (
    <div className="mt-[clamp(56px,8vw,104px)] grid gap-6 md:grid-cols-2">
      {team.map((person, i) => (
        <div key={person.name} data-reveal style={delay(i * 150)} className="flex">
          <article className="group flex w-full flex-col rounded-[28px] bg-white p-[clamp(24px,3vw,40px)] ring-1 ring-petrol/8 shadow-soft transition-[background-color,color,border-color,translate,box-shadow] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-petrol-deep hover:ring-petrol-deep hover:shadow-[0_18px_40px_-16px_rgb(24_50_64/0.35)] motion-reduce:hover:translate-y-0">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <div className="relative size-[72px] shrink-0 overflow-hidden rounded-full bg-sand ring-2 ring-petrol ring-offset-[3px] ring-offset-white transition-[box-shadow] duration-300 group-hover:ring-rose group-hover:ring-offset-petrol-deep sm:size-[88px] sm:ring-offset-4">
                <TeamPhoto initials={person.initials} sizes="88px" monogramClassName="text-[28px]" imageClassName="object-[center_20%]" />
              </div>
              <div className="min-w-0">
                <h3 className="font-serif text-[clamp(1.5rem,1.2rem+1.1vw,2.1rem)] leading-[1.1] font-medium text-balance text-petrol-deep transition-colors duration-300 group-hover:text-cream">
                  {person.name}
                </h3>
                <p className="mt-1.5 text-[12px] leading-snug font-semibold tracking-[0.08em] text-rose-text uppercase transition-colors duration-300 group-hover:text-rose sm:text-[13px]">
                  {person.role}
                </p>
              </div>
            </div>
            <p className="mt-6 border-t border-petrol/12 pt-6 text-base leading-[1.65] text-pretty text-ink-soft transition-colors duration-300 group-hover:border-cream/15 group-hover:text-cream/80 sm:text-[15.5px]">
              {person.bio}
            </p>
            {/* mt-auto: as pílulas ficam no pé do cartão, alinhadas entre os dois cartões. */}
            <ul className="mt-auto flex flex-wrap gap-2 pt-5">
              {person.points.map((p) => (
                <li
                  key={p}
                  className="rounded-[18px] bg-sand px-3.5 py-1.5 text-[14px] leading-snug text-ink ring-1 ring-petrol/10 transition-colors duration-300 group-hover:bg-cream/10 group-hover:text-cream group-hover:ring-cream/15"
                >
                  {p}
                </li>
              ))}
            </ul>
          </article>
        </div>
      ))}
    </div>
  );
}
