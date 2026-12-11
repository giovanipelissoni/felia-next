import Image from "next/image";
import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "@/components/deploy/section";
import { TeamPhoto, duoPhoto } from "@/components/deploy/team-photo";
import { Reveal } from "@/components/deploy/reveal";
import { aboutUi, team } from "@/content/site";

/**
 * Sobre nós (modelo "Polaroid + vitrine", escolhido em dez/2026): a foto das duas vira uma
 * polaroid levemente inclinada, ao lado do título e da citação. Abaixo, um cartão para cada
 * uma no formato "avatar e assinatura" (escolhido em dez/2026): foto redonda pequena com anel
 * fino petróleo ao lado do nome e do cargo, e abaixo a bio e os pontos em pílulas. As fotos
 * grandes ficam só na polaroid. Referência: Team Member Cards (21st, @olewandowski1/team-1).
 * Fotos e textos: `team-photo.tsx` e `aboutUi`/`team` em `src/content/site.ts`.
 *
 * Acabamento (polish, dez/2026): entrada ao rolar (<Reveal /> + data-reveal), título
 * equilibrado, rosa escuro #A4506A (`rose-text`) nos textos pequenos sobre fundo claro para
 * passar do contraste mínimo, pílulas visíveis e alinhadas ao pé dos cartões.
 */
export function About() {
  return (
    <Section id="sobre">
      <Reveal />
      <Container>
        <div className="grid items-center gap-[clamp(40px,6vw,96px)] lg:grid-cols-[1.1fr_0.9fr]">
          <div data-reveal>
            <Eyebrow className="text-rose-text">{aboutUi.eyebrow}</Eyebrow>
            <SectionTitle className="text-balance">{aboutUi.title}</SectionTitle>
            <SectionLead className="text-pretty">{aboutUi.lead}</SectionLead>
            <blockquote className="mt-8 border-l-2 border-petrol pl-5 font-serif text-[clamp(1.3rem,1.1rem+0.7vw,1.6rem)] leading-snug font-normal text-pretty text-petrol italic">
              “{aboutUi.quote}”
            </blockquote>
          </div>
          {/* A inclinação fica para todos; quem pediu menos movimento só não vê a animação de endireitar.
              O wrapper faz a entrada ao rolar, para não misturar com a transição da inclinação. */}
          <div data-reveal style={{ "--reveal-delay": "150ms" } as React.CSSProperties}>
          <figure className="mx-auto w-full max-w-[380px] rotate-2 rounded-[6px] bg-white p-3.5 pb-5 shadow-soft transition-[rotate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0 motion-reduce:transition-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-sand">
              <Image src={duoPhoto.src} alt={duoPhoto.alt} fill sizes="(max-width: 1024px) 85vw, 380px" className="object-cover" />
            </div>
            <figcaption className="mt-3.5 text-center font-serif text-[22px] text-petrol-deep italic">
              {aboutUi.duoCaption}
            </figcaption>
          </figure>
          </div>
        </div>

        <div className="mt-[clamp(56px,8vw,104px)] grid gap-6 md:grid-cols-2">
          {team.map((person, i) => (
            <div
              key={person.name}
              data-reveal
              style={{ "--reveal-delay": `${i * 150}ms` } as React.CSSProperties}
              className="flex"
            >
              <article className="group flex w-full flex-col rounded-[28px] bg-white p-[clamp(24px,3vw,40px)] ring-1 ring-petrol/8 shadow-soft transition-[background-color,color,border-color,translate,box-shadow] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-petrol-deep hover:ring-petrol-deep hover:shadow-[0_18px_40px_-16px_rgb(24_50_64/0.35)] motion-reduce:hover:translate-y-0">
                <div className="flex items-center gap-3.5 sm:gap-4">
                  <div className="relative size-[72px] shrink-0 overflow-hidden rounded-full bg-sand ring-2 ring-petrol ring-offset-[3px] ring-offset-white transition-[box-shadow] duration-300 group-hover:ring-rose group-hover:ring-offset-petrol-deep sm:size-[88px] sm:ring-offset-4">
                    <TeamPhoto
                      initials={person.initials}
                      sizes="88px"
                      monogramClassName="text-[28px]"
                      imageClassName="object-[center_20%]"
                    />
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
                <p className="mt-6 border-t border-petrol/12 pt-6 text-[15.5px] leading-[1.65] text-pretty text-ink-soft transition-colors duration-300 group-hover:border-cream/15 group-hover:text-cream/80">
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
      </Container>
    </Section>
  );
}
