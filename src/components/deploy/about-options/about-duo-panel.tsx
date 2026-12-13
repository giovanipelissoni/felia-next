import Image from "next/image";
import { Container, Section } from "@/components/deploy/section";
import { Portrait, PortraitShapeDefs, duoPhoto } from "@/components/deploy/team-photo";
import { aboutUi, team } from "@/content/site";

/**
 * Modelo 2 · "Painel da equipe": a foto das duas abre num painel petróleo escuro, com o
 * título em branco e a frase da FELIA; abaixo, em fundo claro, dois cards lado a lado
 * com o retrato de cada uma em forma colorida. Mais contraste e leitura rápida.
 * Referência 21st: Creative Team Showcase (@shadcnspace) + Sign Up Split Panel (@diarmuradi).
 */
export function AboutDuoPanel() {
  return (
    <Section id="sobre">
      <PortraitShapeDefs />
      <Container>
        <div className="grid overflow-hidden rounded-[28px] bg-petrol-deep text-white md:grid-cols-[0.85fr_1.15fr]">
          <div className="relative aspect-[3/4] md:aspect-auto md:min-h-[520px]">
            <Image src={duoPhoto.src} alt={duoPhoto.alt} fill sizes="(max-width: 768px) 100vw, 45vw" className="object-cover" priority />
          </div>
          <div className="flex flex-col justify-center p-[clamp(28px,5vw,64px)]">
            <p className="mb-3.5 text-[13px] font-semibold tracking-[0.14em] text-aqua uppercase">{aboutUi.eyebrow}</p>
            <h2 className="font-serif text-[clamp(2.2rem,1.5rem+2.6vw,3.6rem)] leading-[1.05] font-semibold">{aboutUi.title}</h2>
            <p className="mt-5 max-w-[52ch] text-[17px] leading-[1.65] text-white/80">{aboutUi.lead}</p>
            <blockquote className="mt-8 border-l-2 border-rose pl-5 font-serif text-[clamp(1.25rem,1.1rem+0.6vw,1.5rem)] leading-snug text-white/90 italic">
              “{aboutUi.quote}”
            </blockquote>
          </div>
        </div>

        <div className="mt-[clamp(40px,5vw,64px)] grid gap-6 md:grid-cols-2">
          {team.map((person, i) => (
            <article key={person.name} className="flex flex-col items-center rounded-[28px] border bg-white p-[clamp(24px,3vw,40px)] text-center">
              <Portrait
                initials={person.initials}
                shape={i === 0 ? "arch" : "scallop"}
                tone={i === 0 ? "blush" : "aqua"}
                sizes="260px"
                className="aspect-[4/5] w-full max-w-[240px]"
              />
              <p className="mt-6 text-[13px] font-semibold tracking-[0.08em] text-rose-text uppercase">{person.role}</p>
              <h3 className="mt-1 font-serif text-[clamp(1.75rem,1.5rem+0.8vw,2.1rem)] leading-tight font-semibold text-petrol-deep">{person.name}</h3>
              <p className="mt-3 max-w-[46ch] text-[15.5px] leading-[1.65] text-ink-soft">{person.bio}</p>
              <ul className="mt-5 flex flex-wrap justify-center gap-2">
                {person.points.map((p) => (
                  <li key={p} className="rounded-full bg-cream px-3.5 py-1.5 text-[14px] text-ink">{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
