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
const tints = ["bg-blush-soft", "bg-aqua-soft", "bg-white", "bg-aqua-soft", "bg-white", "bg-blush-soft"];

/**
 * Nossos serviços (opção B · "Destaque + mosaico", escolhida em dez/2026): o primeiro
 * serviço da lista (consulta clínica) vira um cartão grande em petróleo com foto; os do meio
 * formam um mosaico de cartões com ícone; o último (consultoria online) ocupa uma faixa larga.
 * O mosaico conta com 8 serviços: ao mudar a quantidade em `services`, rever a grade.
 * Cada cartão leva à ficha de agendamento com o serviço já escolhido.
 */
export function Services() {
  const FeaturedIcon = serviceIcon[featured.id];
  const LastIcon = serviceIcon[last.id];
  return (
    <Section id="servicos">
      <Container>
        <header className="mb-[clamp(40px,5vw,64px)] flex flex-wrap items-end justify-between gap-8">
          <div>
            <Eyebrow>{servicesUi.eyebrow}</Eyebrow>
            <SectionTitle>{servicesUi.title}</SectionTitle>
          </div>
          <SectionLead className="mt-0 max-w-[36ch]">{servicesUi.lead}</SectionLead>
        </header>

        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          <li className="sm:col-span-2 lg:row-span-2">
            <ChooseServiceButton
              service={featured.id}
              className="group relative isolate flex h-full min-h-[360px] w-full flex-col justify-end overflow-hidden rounded-[28px] bg-petrol-deep p-[clamp(24px,3vw,36px)] text-left text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-petrol sm:min-h-[420px]"
            >
              <Image
                src={heroCatHome}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="-z-10 object-cover opacity-55 transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
              />
              <span aria-hidden className="absolute inset-0 -z-10 bg-petrol-deep/45" />
              <span className="mb-auto inline-flex w-fit items-center gap-2 rounded-full bg-cream/15 px-3 py-1.5 text-[13px] font-medium">
                <FeaturedIcon aria-hidden strokeWidth={1.5} className="size-4" />
                {servicesUi.featuredBadge}
              </span>
              <strong className="block font-serif text-[clamp(2rem,1.6rem+1.6vw,2.75rem)] leading-[1.05] font-semibold">
                {featured.label}
              </strong>
              <span className="mt-3 block max-w-[40ch] text-[16px] leading-[1.6] text-cream/85">{featured.desc}</span>
              <span className={cn(buttonVariants({ variant: "light", size: "pill" }), "mt-6 w-fit")}>
                {servicesUi.cta}
                <ArrowRightIcon aria-hidden strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
              </span>
            </ChooseServiceButton>
          </li>

          {middle.map((service, i) => {
            const Icon = serviceIcon[service.id];
            return (
              <li key={service.id}>
                <ChooseServiceButton
                  service={service.id}
                  className={cn(
                    "group flex h-full w-full flex-col rounded-[24px] p-5 text-left ring-1 ring-petrol/8 transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-petrol motion-reduce:hover:translate-y-0 sm:min-h-[200px] sm:p-6",
                    tints[i],
                  )}
                >
                  <span className="flex items-start justify-between">
                    <Icon aria-hidden strokeWidth={1.5} className="size-7 text-petrol" />
                    <ArrowRightIcon
                      aria-hidden
                      className="size-4 text-petrol transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
                    />
                  </span>
                  <strong className="mt-auto block pt-4 font-serif text-[22px] leading-tight font-semibold text-petrol-deep sm:pt-6">
                    {service.label}
                  </strong>
                  <span className="mt-1.5 block text-[14.5px] leading-[1.55] text-ink-soft">{service.desc}</span>
                </ChooseServiceButton>
              </li>
            );
          })}

          <li className="sm:col-span-2">
            <ChooseServiceButton
              service={last.id}
              className="group flex h-full w-full flex-col gap-4 rounded-[24px] bg-aqua p-5 text-left transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-petrol motion-reduce:hover:translate-y-0 sm:flex-row sm:items-center sm:gap-5 sm:p-6"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-cream text-petrol">
                <LastIcon aria-hidden strokeWidth={1.5} className="size-6" />
              </span>
              <span className="flex-1">
                <strong className="block font-serif text-[22px] leading-tight font-semibold text-petrol-deep">
                  {last.label}
                </strong>
                <span className="mt-1.5 block text-[14.5px] leading-[1.55] text-petrol-deep/80">{last.desc}</span>
              </span>
              <ArrowRightIcon
                aria-hidden
                className="size-5 shrink-0 text-petrol transition-transform group-hover:translate-x-1 max-sm:hidden"
              />
            </ChooseServiceButton>
          </li>
        </ul>
      </Container>
    </Section>
  );
}
