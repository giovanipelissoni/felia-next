import Image from "next/image";
import { DogIcon, HourglassIcon, PackageXIcon, SearchCheckIcon, type LucideIcon } from "lucide-react";
import catPhoto from "@/assets/gatos-sofa.jpg";
import { ChooseServiceButton } from "@/components/booking-context";
import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "@/components/deploy/section";
import { buttonVariants } from "@/components/deploy/button";
import { reasons, vetAtHomeUi } from "@/content/site";

/** Ícone de cada motivo, na ordem de `reasons`. */
const reasonIcon: LucideIcon[] = [PackageXIcon, DogIcon, SearchCheckIcon, HourglassIcon];

/**
 * Por que atender o seu gato em casa? (opção C · "Foto + motivos", escolhida em dez/2026):
 * uma foto grande de gatos tranquilos em casa (gatos-sofa.jpg) ocupa metade da seção; do outro lado, o título
 * e os 4 motivos compactos com ícone rosa, e o botão de agendar. A imagem faz o argumento
 * antes do texto. Referência: Comparison Slider with Highlights (21st, @ziegfiroyt/reveal2).
 */
export function VetAtHome() {
  return (
    <Section id="veterinaria" data-surface="dark" className="bg-petrol-deep text-white">
      <Container className="grid items-center gap-[clamp(40px,6vw,88px)] lg:grid-cols-[1fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-white/5 lg:aspect-[4/5]">
          <Image
            src={catPhoto}
            alt="Dois gatos, um escaminha e um laranja, dormindo abraçados no sofá de casa"
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover object-[center_40%]"
          />
        </div>
        <div>
          <Eyebrow>{vetAtHomeUi.eyebrow}</Eyebrow>
          <SectionTitle className="text-white">{vetAtHomeUi.title}</SectionTitle>
          <SectionLead className="text-white/80">{vetAtHomeUi.lead}</SectionLead>
          <ul className="mt-8 grid gap-6">
            {reasons.map((reason, i) => {
              const Icon = reasonIcon[i];
              return (
                <li key={reason.title} className="flex gap-4">
                  <Icon aria-hidden strokeWidth={1.5} className="mt-1 size-6 shrink-0 text-rose" />
                  <span>
                    <strong className="block font-serif text-[22px] leading-tight font-semibold">{reason.title}</strong>
                    <span className="mt-1 block text-[15.5px] leading-[1.6] text-white/75">{reason.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
          <ChooseServiceButton
            service="Consulta Clínica Domiciliar"
            className={buttonVariants({ variant: "light", size: "pill", className: "mt-9" })}
          >
            {vetAtHomeUi.cta}
          </ChooseServiceButton>
        </div>
      </Container>
    </Section>
  );
}
