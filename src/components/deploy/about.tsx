import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "@/components/deploy/section";
import { team } from "@/content/site";
import { cn } from "@/lib/utils";

export function About() {
  return (
    <Section id="sobre">
      <Container>
        <header className="mb-[clamp(40px,5vw,64px)] max-w-[720px]">
          <Eyebrow>Sobre nós</Eyebrow>
          <SectionTitle>Duas profissionais, um só cuidado.</SectionTitle>
          <SectionLead>
            A FELIA leva a medicina felina até a sua casa, com duas profissionais dedicadas só a
            gatos: uma médica veterinária especializada e uma pós-graduanda em medicina felina.
          </SectionLead>
        </header>

        <div className="grid gap-[clamp(24px,4vw,48px)] lg:grid-cols-2">
          {team.map((person) => (
            <article key={person.name} className="grid items-start gap-7 sm:grid-cols-[160px_1fr] xl:grid-cols-[200px_1fr]">
              {/* TODO: trocar o monograma pela foto real (next/image) */}
              <div
                className={cn(
                  "relative grid aspect-[4/5] max-w-[200px] place-items-center overflow-hidden rounded-t-[100px] rounded-b-xl max-sm:max-w-[160px]",
                  person.tone === "aqua" ? "bg-aqua-soft" : "bg-blush",
                )}
              >
                <span className="font-serif text-[56px] font-semibold text-petrol">{person.initials}</span>
                <span className="absolute inset-x-2.5 bottom-2.5 rounded-full bg-white/80 px-2 py-1 text-center text-xs text-ink-soft">
                  {person.photoNote}
                </span>
              </div>
              <div>
                <p className="text-[13px] font-semibold tracking-[0.08em] text-rose-text uppercase">{person.role}</p>
                <h3 className="mt-1.5 mb-3 font-serif text-[30px] leading-tight font-semibold text-petrol-deep">{person.name}</h3>
                <p className="text-base text-ink-soft">{person.bio}</p>
                <ul className="mt-[18px] grid gap-2 text-[15px]">
                  {person.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-baseline gap-2.5 before:h-2 before:w-3.5 before:shrink-0 before:translate-y-[-2px] before:-rotate-45 before:border-b-2 before:border-l-2 before:border-petrol before:content-['']"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <blockquote className="mx-auto mt-[clamp(56px,7vw,88px)] max-w-[820px] border-t pt-10 text-center">
          <p className="font-serif text-[clamp(1.5rem,1.1rem+1.4vw,2.125rem)] leading-snug font-medium text-petrol italic">
            “Seu gato atendido por quem realmente entende de saúde felina, no lugar onde ele se sente
            seguro.”
          </p>
        </blockquote>
      </Container>
    </Section>
  );
}
