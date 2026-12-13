import Image from "next/image";
import { CheckIcon } from "lucide-react";
import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "@/components/deploy/section";
import { Portrait, PortraitShapeDefs, duoPhoto } from "@/components/deploy/team-photo";
import { aboutUi, team } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Modelo 1 · "Juntas, depois cada uma": foto das duas num arco largo ao lado do título;
 * abaixo, cada profissional numa linha alternando o lado, com retrato em forma colorida.
 * Referência 21st: Creative Team Showcase (@shadcnspace) + Editorial Image Hero (@felipemenezes098).
 */
export function AboutDuoArch() {
  return (
    <Section id="sobre">
      <PortraitShapeDefs />
      <Container>
        <div className="grid items-center gap-[clamp(32px,5vw,80px)] lg:grid-cols-[0.95fr_1.05fr]">
          <figure className="mx-auto w-full max-w-[480px]">
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[28px] bg-blush shadow-soft">
              <Image src={duoPhoto.src} alt={duoPhoto.alt} fill sizes="(max-width: 1024px) 90vw, 480px" className="object-cover" priority />
            </div>
            <figcaption className="mt-3 text-center text-[14px] text-ink-soft">Dra. Gabriella e Giovana</figcaption>
          </figure>
          <div>
            <Eyebrow>{aboutUi.eyebrow}</Eyebrow>
            <SectionTitle>{aboutUi.title}</SectionTitle>
            <SectionLead>{aboutUi.lead}</SectionLead>
          </div>
        </div>

        <div className="mt-[clamp(64px,9vw,128px)] grid gap-[clamp(56px,8vw,104px)]">
          {team.map((person, i) => (
            <article key={person.name} className="grid items-center gap-9 md:grid-cols-[0.8fr_1.2fr] md:gap-[clamp(40px,6vw,88px)]">
              <Portrait
                initials={person.initials}
                shape={i === 0 ? "arch" : "scallop"}
                tone={i === 0 ? "blush" : "aqua"}
                sizes="(max-width: 768px) 80vw, 380px"
                className={cn("mx-auto aspect-[4/5] w-full max-w-[360px]", i === 1 && "md:order-last")}
              />
              <div>
                <p className="text-[13px] font-semibold tracking-[0.08em] text-rose-text uppercase">{person.role}</p>
                <h3 className="mt-1.5 font-serif text-[clamp(2rem,1.6rem+1.3vw,2.6rem)] leading-tight font-semibold text-petrol-deep">{person.name}</h3>
                <p className="mt-4 max-w-[54ch] text-[17px] leading-[1.7] text-ink-soft">{person.bio}</p>
                <ul className="mt-5 grid gap-2 text-[15px]">
                  {person.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <CheckIcon aria-hidden strokeWidth={2} className="mt-1 size-4 shrink-0 text-petrol" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <blockquote className="mx-auto mt-[clamp(56px,7vw,96px)] max-w-[820px] border-t pt-10 text-center font-serif text-[clamp(1.5rem,1.1rem+1.4vw,2.125rem)] leading-snug font-medium text-petrol italic">
          “{aboutUi.quote}”
        </blockquote>
      </Container>
    </Section>
  );
}
