import Image from "next/image";
import {
  ActivityIcon,
  ArrowRightIcon,
  HouseHeartIcon,
  PillIcon,
  ShieldCheckIcon,
  StethoscopeIcon,
  SyringeIcon,
  TestTubeIcon,
  VideoIcon,
  type LucideIcon,
} from "lucide-react";
import heroCatHome from "@/assets/hero-cat-home.jpg";
import { ChooseServiceButton } from "@/components/booking-context";
import { Reveal } from "@/components/deploy/reveal";
import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "@/components/deploy/section";
import { buttonVariants } from "@/components/ui/button";
import { services, servicesUi, type ServiceId } from "@/content/site";
import { cn } from "@/lib/utils";

/** Ícone de cada serviço (lucide). */
const serviceIcon: Record<ServiceId, LucideIcon> = {
  "Consulta Clínica Domiciliar": StethoscopeIcon,
  "Medicina Preventiva / Check-up": ShieldCheckIcon,
  "Vacinação Domiciliar": SyringeIcon,
  "Acompanhamento de Paciente Crônico": ActivityIcon,
  "Coleta de Exames Domiciliares": TestTubeIcon,
  "Administração Medicamentosa": PillIcon,
  "Orientação Comportamental / Manejo": HouseHeartIcon,
  "Consultoria Online": VideoIcon,
};

const [featured, ...rest] = services;
const middle = rest.slice(0, -1);
const last = rest[rest.length - 1];

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

/**
 * Resposta ao mouse e ao toque dos cartões brancos (opção B, dez/2026): sobem levemente e
 * invertem para petróleo escuro (#183240) com texto creme e ícone/seta em rosa claro (#D9829B).
 * Ao clicar, "afundam" levemente. Sem movimento para quem pediu menos animação.
 */
const cardInteraction =
  "cursor-pointer ring-1 ring-petrol/10 transition-[background-color,color,border-color,translate,scale,box-shadow] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-petrol-deep hover:shadow-[0_18px_40px_-16px_rgb(24_50_64/0.35)] hover:ring-petrol-deep focus-visible:bg-petrol-deep focus-visible:ring-petrol-deep active:translate-y-0 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-petrol motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";

/**
 * Nossos serviços (opção B · "Destaque + mosaico", escolhida em dez/2026): o primeiro
 * serviço da lista (consulta clínica) vira um cartão grande em petróleo com foto; os do meio
 * formam um mosaico de cartões com ícone; o último (consultoria online) ocupa uma faixa larga.
 * O mosaico conta com 8 serviços: ao mudar a quantidade em `services`, rever a grade.
 * Cada cartão leva à ficha de agendamento com o serviço já escolhido.
 *
 * Acabamento (polish, dez/2026): rosa escuro nos cartões brancos, hover/clique com sombra e
 * leve afundar, entrada ao rolar em cascata (<Reveal />), descrições em 16px no celular.
 */
export function Services() {
  const FeaturedIcon = serviceIcon[featured.id];
  const LastIcon = serviceIcon[last.id];
  return (
    <Section id="servicos">
      <Reveal />
      <Container>
        <header data-reveal className="mb-[clamp(40px,5vw,64px)] flex flex-wrap items-end justify-between gap-8">
          <div>
            <Eyebrow className="text-rose-text">{servicesUi.eyebrow}</Eyebrow>
            <SectionTitle className="text-balance">{servicesUi.title}</SectionTitle>
          </div>
          <SectionLead className="mt-0 max-w-[36ch] text-pretty">{servicesUi.lead}</SectionLead>
        </header>

        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          <li data-reveal style={delay(100)} className="sm:col-span-2 lg:row-span-2">
            <ChooseServiceButton
              service={featured.id}
              className="group relative isolate flex h-full min-h-[360px] w-full cursor-pointer flex-col justify-end overflow-hidden rounded-[28px] bg-petrol-deep p-[clamp(24px,3vw,36px)] text-left text-cream ring-1 ring-petrol-deep transition-[translate,scale,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_22px_48px_-18px_rgb(24_50_64/0.55)] active:translate-y-0 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-petrol motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 sm:min-h-[420px]"
            >
              <Image
                src={heroCatHome}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="-z-10 object-cover opacity-55 transition-opacity duration-300 group-hover:opacity-65 motion-reduce:transition-none"
              />
              <span
                aria-hidden
                className="absolute inset-0 -z-10 bg-petrol-deep/45 transition-colors duration-300 group-hover:bg-petrol-deep/30"
              />
              <span className="mb-auto inline-flex w-fit items-center gap-2 rounded-full bg-cream/15 px-3 py-1.5 text-[13px] font-medium transition-colors duration-300 group-hover:bg-cream/22">
                <FeaturedIcon aria-hidden strokeWidth={1.5} className="size-4 text-rose" />
                {servicesUi.featuredBadge}
              </span>
              <strong className="block font-serif text-[clamp(2rem,1.6rem+1.6vw,2.75rem)] leading-[1.05] font-medium">
                {featured.label}
              </strong>
              <span className="mt-3 block max-w-[40ch] text-[16px] leading-[1.6] text-cream/85">{featured.desc}</span>
              <span className={cn(buttonVariants({ variant: "light", size: "pill" }), "mt-6 w-fit group-hover:border-sand group-hover:before:h-full")}>
                {servicesUi.cta}
                <ArrowRightIcon aria-hidden strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
              </span>
            </ChooseServiceButton>
          </li>

          {middle.map((service, i) => {
            const Icon = serviceIcon[service.id];
            return (
              <li key={service.id} data-reveal style={delay(180 + i * 70)}>
                <ChooseServiceButton
                  service={service.id}
                  className={cn(
                    "group flex h-full w-full flex-col rounded-[24px] bg-white p-5 text-left sm:min-h-[200px] sm:p-6",
                    cardInteraction,
                  )}
                >
                  <span className="flex items-start justify-between">
                    <Icon
                      aria-hidden
                      strokeWidth={1.5}
                      className="size-7 text-rose-text transition-colors duration-300 group-hover:text-rose group-focus-visible:text-rose"
                    />
                    <ArrowRightIcon
                      aria-hidden
                      className="size-4 text-rose-text transition-[opacity,translate,color] duration-300 group-hover:text-rose group-focus-visible:text-rose sm:opacity-0 sm:group-hover:translate-x-0.5 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
                    />
                  </span>
                  <strong className="mt-auto block pt-4 font-serif text-[22px] leading-tight font-medium text-petrol-deep transition-colors duration-300 group-hover:text-cream group-focus-visible:text-cream sm:pt-6">
                    {service.label}
                  </strong>
                  <span className="mt-1.5 block text-base leading-[1.55] text-pretty text-ink-soft transition-colors duration-300 group-hover:text-cream/80 group-focus-visible:text-cream/80 sm:text-[15px]">
                    {service.desc}
                  </span>
                </ChooseServiceButton>
              </li>
            );
          })}

          <li data-reveal style={delay(180 + middle.length * 70)} className="sm:col-span-2">
            <ChooseServiceButton
              service={last.id}
              className={cn(
                "group flex h-full w-full flex-col gap-4 rounded-[24px] bg-white p-5 text-left sm:flex-row sm:items-center sm:gap-5 sm:p-6",
                cardInteraction,
              )}
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-sand text-rose-text ring-1 ring-petrol/10 transition-colors duration-300 group-hover:bg-cream/12 group-hover:text-rose group-hover:ring-cream/20 group-focus-visible:bg-cream/12 group-focus-visible:text-rose">
                <LastIcon aria-hidden strokeWidth={1.5} className="size-6" />
              </span>
              <span className="flex-1">
                <strong className="block font-serif text-[22px] leading-tight font-medium text-petrol-deep transition-colors duration-300 group-hover:text-cream group-focus-visible:text-cream">
                  {last.label}
                </strong>
                <span className="mt-1.5 block text-base leading-[1.55] text-pretty text-ink-soft transition-colors duration-300 group-hover:text-cream/80 group-focus-visible:text-cream/80 sm:text-[15px]">
                  {last.desc}
                </span>
              </span>
              <ArrowRightIcon
                aria-hidden
                className="size-5 shrink-0 text-rose-text transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-rose group-focus-visible:text-rose max-sm:hidden"
              />
            </ChooseServiceButton>
          </li>
        </ul>
      </Container>
    </Section>
  );
}
