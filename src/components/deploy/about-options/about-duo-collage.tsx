import Image from "next/image";
import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "@/components/deploy/section";
import { Portrait, PortraitShapeDefs, duoPhoto } from "@/components/deploy/team-photo";
import { aboutUi, team } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Modelo 3 · "Colagem": a foto das duas no centro de uma composição, com os retratos
 * individuais em formas coloridas sobrepostos nas bordas, como um álbum. O texto fica ao
 * lado e as bios vêm em duas colunas, cada uma marcada pela cor da sua forma.
 * Referência 21st: Creative Team Showcase (@shadcnspace) + Editorial Collage Hero (@felipemenezes098).
 */
export function AboutDuoCollage() {
  return (
    <Section id="sobre">
      <PortraitShapeDefs />
      <Container>
        <div className="grid items-center gap-[clamp(48px,6vw,96px)] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative mx-auto w-full max-w-[520px] px-[12%] pt-6 pb-10">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[32px] bg-sand shadow-soft">
              <Image src={duoPhoto.src} alt={duoPhoto.alt} fill sizes="(max-width: 1024px) 80vw, 400px" className="object-cover" priority />
            </div>
            <Portrait
              initials={team[0].initials}
              shape="circle"
              tone="blush"
              sizes="160px"
              className="absolute top-0 left-0 aspect-square w-[32%] border-4 border-cream shadow-soft"
            />
            <Portrait
              initials={team[1].initials}
              shape="scallop"
              tone="aqua"
              sizes="170px"
              className="absolute right-0 bottom-0 aspect-square w-[34%]"
            />
          </div>
          <div>
            <Eyebrow>{aboutUi.eyebrow}</Eyebrow>
            <SectionTitle>{aboutUi.title}</SectionTitle>
            <SectionLead>{aboutUi.lead}</SectionLead>
            <blockquote className="mt-8 font-serif text-[clamp(1.3rem,1.1rem+0.7vw,1.6rem)] leading-snug font-medium text-petrol italic">
              “{aboutUi.quote}”
            </blockquote>
          </div>
        </div>

        <div className="mt-[clamp(56px,7vw,96px)] grid gap-10 border-t pt-[clamp(40px,5vw,64px)] md:grid-cols-2 md:gap-14">
          {team.map((person, i) => (
            <article key={person.name}>
              <p className="flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.08em] text-rose-text uppercase">
                <span aria-hidden className={cn("size-3 rounded-full", i === 0 ? "bg-rose" : "bg-aqua")} />
                {person.role}
              </p>
              <h3 className="mt-2 font-serif text-[clamp(1.85rem,1.5rem+1vw,2.3rem)] leading-tight font-semibold text-petrol-deep">{person.name}</h3>
              <p className="mt-3 text-[16px] leading-[1.7] text-ink-soft">{person.bio}</p>
              <ul className="mt-4 grid gap-1.5 text-[15px] text-ink">
                {person.points.map((p) => (
                  <li key={p}>— {p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
