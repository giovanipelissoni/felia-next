import { CheckIcon } from "lucide-react";
import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "@/components/section";
import { team } from "@/content/site";
import { cn } from "@/lib/utils";

export function About() {
  return (
    <Section id="sobre" className="border-t border-border/70">
      <Container>
        <header className="mb-[clamp(40px,5vw,64px)] max-w-[720px]">
          <Eyebrow>Sobre nós</Eyebrow>
          <SectionTitle>Duas profissionais, um só cuidado.</SectionTitle>
          <SectionLead>
            A FELIA leva a medicina felina até a sua casa, com duas profissionais dedicadas só a
            gatos: uma médica veterinária especializada e uma pós-graduanda em medicina felina.
          </SectionLead>
        </header>

        <div className="grid gap-[clamp(36px,5vw,64px)] lg:grid-cols-2">
          {team.map((person) => (
            <article key={person.name} className="grid items-start gap-6 sm:grid-cols-[180px_1fr] xl:grid-cols-[210px_1fr]">
              {/* TODO: substituir o monograma pela foto real da profissional via next/image (sem sobrepor texto na imagem) */}
              <div
                aria-label={person.photoNote}
                className={cn(
                  "grid aspect-[4/5] w-full max-w-[180px] place-items-center overflow-hidden rounded-t-[120px] rounded-b-[20px] border border-border/60 sm:max-w-none",
                  person.tone === "aqua" ? "bg-aqua-soft" : "bg-blush-soft",
                )}
              >
                <span aria-hidden className="font-serif text-[64px] leading-none font-normal text-petrol">
                  {person.initials}
                </span>
              </div>

              <div>
                <p className="font-mono text-[0.72rem] font-normal tracking-[0.14em] text-rose-text uppercase">
                  {person.role}
                </p>
                <h3 className="mt-2 mb-3 font-serif text-[30px] leading-[1.15] font-normal text-petrol-deep">
                  {person.name}
                </h3>
                <p className="text-base leading-[1.65] text-ink-soft">{person.bio}</p>
                <ul className="mt-5 grid gap-2.5 text-[15px] text-ink">
                  {person.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckIcon
                        aria-hidden
                        strokeWidth={1.5}
                        className="mt-1 size-4 shrink-0 text-petrol"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <blockquote className="mx-auto mt-[clamp(56px,7vw,88px)] max-w-[820px] border-t border-border pt-10 text-center">
          <p className="font-serif text-[clamp(1.625rem,1.2rem+1.5vw,2.25rem)] leading-[1.28] font-normal text-petrol italic">
            “Seu gato atendido por quem realmente entende de saúde felina, no lugar onde ele se sente
            seguro.”
          </p>
        </blockquote>
      </Container>
    </Section>
  );
}
