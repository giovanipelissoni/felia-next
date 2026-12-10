import Image from "next/image";
import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "@/components/deploy/section";
import { Portrait, duoPhoto } from "@/components/deploy/team-photo";
import { aboutUi, team } from "@/content/site";

/**
 * Sobre nós (modelo "Polaroid + vitrine", escolhido em dez/2026): a foto das duas vira uma
 * polaroid levemente inclinada, ao lado do título e da citação. Abaixo, as duas lado a lado
 * em cartões iguais: retrato em arco colorido, nome, cargo, bio e pontos em pílulas.
 * Fotos e textos: `team-photo.tsx` e `aboutUi`/`team` em `src/content/site.ts`.
 */
export function About() {
  return (
    <Section id="sobre">
      <Container>
        <div className="grid items-center gap-[clamp(40px,6vw,96px)] lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Eyebrow>{aboutUi.eyebrow}</Eyebrow>
            <SectionTitle>{aboutUi.title}</SectionTitle>
            <SectionLead>{aboutUi.lead}</SectionLead>
            <blockquote className="mt-8 border-l-2 border-rose pl-5 font-serif text-[clamp(1.3rem,1.1rem+0.7vw,1.6rem)] leading-snug font-medium text-petrol italic">
              “{aboutUi.quote}”
            </blockquote>
          </div>
          <figure className="mx-auto w-full max-w-[380px] rotate-2 rounded-[6px] bg-white p-3.5 pb-5 shadow-soft transition-transform duration-500 hover:rotate-0 motion-reduce:rotate-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-sand">
              <Image src={duoPhoto.src} alt={duoPhoto.alt} fill sizes="(max-width: 1024px) 85vw, 380px" className="object-cover" />
            </div>
            <figcaption className="mt-3.5 text-center font-serif text-[22px] text-petrol-deep italic">
              Dra. Gabriella e Giovana
            </figcaption>
          </figure>
        </div>

        <div className="mt-[clamp(56px,8vw,104px)] grid gap-6 md:grid-cols-2">
          {team.map((person, i) => (
            <article key={person.name} className="flex flex-col items-center rounded-[28px] bg-white p-[clamp(24px,3vw,40px)] text-center shadow-soft">
              <Portrait
                initials={person.initials}
                shape="arch"
                tone={i === 0 ? "blush" : "aqua"}
                sizes="260px"
                monogramClassName="text-[72px]"
                className="aspect-[4/5] w-full max-w-[240px]"
              />
              <h3 className="mt-6 font-serif text-[clamp(1.75rem,1.5rem+0.8vw,2.1rem)] leading-tight font-semibold text-petrol-deep">
                {person.name}
              </h3>
              <p className="mt-1 text-[13px] font-semibold tracking-[0.08em] text-rose-text uppercase">{person.role}</p>
              <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.65] text-ink-soft">{person.bio}</p>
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
