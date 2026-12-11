import Image from "next/image";
import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "@/components/deploy/section";
import { TeamPhoto, duoPhoto } from "@/components/deploy/team-photo";
import { aboutUi, team } from "@/content/site";

/**
 * Sobre nós (modelo "Polaroid + vitrine", escolhido em dez/2026): a foto das duas vira uma
 * polaroid levemente inclinada, ao lado do título e da citação. Abaixo, um cartão para cada
 * uma no formato "avatar e assinatura" (escolhido em dez/2026): foto redonda pequena com anel
 * fino petróleo ao lado do nome e do cargo, e abaixo a bio e os pontos em pílulas. As fotos
 * grandes ficam só na polaroid. Referência: Team Member Cards (21st, @olewandowski1/team-1).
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
            <blockquote className="mt-8 border-l-2 border-petrol pl-5 font-serif text-[clamp(1.3rem,1.1rem+0.7vw,1.6rem)] leading-snug font-medium text-petrol italic">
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
          {team.map((person) => (
            <article key={person.name} className="rounded-[28px] bg-white p-[clamp(24px,3vw,40px)] shadow-soft">
              <div className="flex items-center gap-4">
                <div className="relative size-[88px] shrink-0 overflow-hidden rounded-full bg-sand ring-2 ring-petrol ring-offset-4 ring-offset-white">
                  <TeamPhoto
                    initials={person.initials}
                    sizes="88px"
                    monogramClassName="text-[28px]"
                    imageClassName="object-[center_20%]"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-[clamp(1.75rem,1.5rem+0.8vw,2.1rem)] leading-tight font-semibold text-petrol-deep">
                    {person.name}
                  </h3>
                  <p className="mt-1 text-[13px] font-semibold tracking-[0.08em] text-rose uppercase">{person.role}</p>
                </div>
              </div>
              <p className="mt-6 border-t pt-6 text-[15.5px] leading-[1.65] text-ink-soft">{person.bio}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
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
