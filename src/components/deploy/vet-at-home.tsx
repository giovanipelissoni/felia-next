import Image from "next/image";
import { DogIcon, HourglassIcon, PackageXIcon, SearchCheckIcon, type LucideIcon } from "lucide-react";
import catPhoto from "@/assets/gatos-sofa.jpg";
import { ChooseServiceButton } from "@/components/booking-context";
import { Reveal } from "@/components/deploy/reveal";
import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "@/components/deploy/section";
import { buttonVariants } from "@/components/deploy/button";
import { reasons, vetAtHomeUi } from "@/content/site";

/** Ícone de cada motivo, na ordem de `reasons`. */
const reasonIcon: LucideIcon[] = [PackageXIcon, DogIcon, SearchCheckIcon, HourglassIcon];

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

/**
 * Por que atender o seu gato em casa? (opção C · "Foto + motivos", escolhida em dez/2026):
 * uma foto grande de gatos tranquilos em casa (gatos-sofa.jpg) ocupa metade da seção; do
 * outro lado, o título, os 4 motivos compactos com ícone rosa e o botão de agendar. A imagem
 * faz o argumento antes do texto. Referência: Comparison Slider with Highlights (21st,
 * @ziegfiroyt/reveal2).
 *
 * Acabamento (polish, dez/2026): entrada ao rolar com os motivos em cascata (<Reveal />),
 * título equilibrado, texto dos motivos em 16px, ícones alinhados ao título do motivo e um
 * contorno fino na foto para ela não se perder no fundo petróleo.
 */
export function VetAtHome() {
  return (
    <Section id="veterinaria" data-surface="dark" className="bg-petrol-deep text-white">
      <Reveal />
      <Container className="grid items-center gap-[clamp(40px,6vw,88px)] lg:grid-cols-[1fr_1fr]">
        <div
          data-reveal
          className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-white/5 ring-1 ring-white/10 lg:aspect-[4/5]"
        >
          <Image
            src={catPhoto}
            alt="Dois gatos, um escaminha e um laranja, dormindo abraçados no sofá de casa"
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover object-[center_40%]"
          />
        </div>
        <div>
          <div data-reveal style={delay(100)}>
            <Eyebrow>{vetAtHomeUi.eyebrow}</Eyebrow>
            <SectionTitle className="text-balance text-white">{vetAtHomeUi.title}</SectionTitle>
            <SectionLead className="text-pretty text-white/80">{vetAtHomeUi.lead}</SectionLead>
          </div>
          <ul className="mt-8 grid gap-6">
            {reasons.map((reason, i) => {
              const Icon = reasonIcon[i];
              return (
                <li key={reason.title} data-reveal style={delay(180 + i * 90)} className="flex gap-4">
                  {/* mt-0.5: centraliza o ícone (24px) com a primeira linha do título (27,5px). */}
                  <Icon aria-hidden strokeWidth={1.5} className="mt-0.5 size-6 shrink-0 text-rose" />
                  <span>
                    <strong className="block font-serif text-[22px] leading-tight font-semibold">{reason.title}</strong>
                    <span className="mt-1 block text-base leading-[1.6] text-pretty text-white/80">{reason.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
          <div data-reveal style={delay(540)}>
            <ChooseServiceButton
              service="Consulta Clínica Domiciliar"
              className={buttonVariants({ variant: "light", size: "pill", className: "mt-9" })}
            >
              {vetAtHomeUi.cta}
            </ChooseServiceButton>
          </div>
        </div>
      </Container>
    </Section>
  );
}
