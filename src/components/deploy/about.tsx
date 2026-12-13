import { Container, Section } from "@/components/deploy/section";
import { Reveal } from "@/components/deploy/reveal";
import { AboutLead, AboutQuote, AboutTitle, Credentials, DuoPolaroid, TeamCards } from "@/components/deploy/about-parts";

/**
 * Sobre nós (modelo "Polaroid + vitrine", escolhido em dez/2026): a foto das duas vira uma
 * polaroid reta (sem inclinação, escolhida em 13/dez/2026) ao lado do título e da
 * citação. Abaixo, um cartão para cada uma no formato "avatar e assinatura": foto redonda pequena com anel fino petróleo ao lado do nome e do
 * cargo, e abaixo a bio e os pontos em pílulas. Peças em `about-parts.tsx`.
 * Fotos e textos: `team-photo.tsx` e `aboutUi`/`team` em `src/content/site.ts`.
 */
export function About() {
  return (
    <Section id="sobre">
      <Reveal />
      <Container>
        <div className="grid items-center gap-[clamp(40px,6vw,96px)] lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <AboutTitle />
            <AboutLead />
            <AboutQuote />
            {/* Credenciais: fatos da equipe em linha, para a confiança chegar antes dos cartões. */}
            <Credentials />
          </div>
          <DuoPolaroid />
        </div>
        <TeamCards />
      </Container>
    </Section>
  );
}
