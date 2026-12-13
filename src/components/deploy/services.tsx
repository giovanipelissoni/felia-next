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
import { Container, Section, SectionLead, SectionTitle } from "@/components/deploy/section";
import { SplitLines } from "@/components/motion/split-lines";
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
 * Resposta ao mouse, foco e clique/seleção dos cartões brancos (Rota D, dez/2026):
 * seguem fundo branco do DESIGN.md e invertem para petróleo escuro (#183240) com texto creme
 * e realce rosa (#D9829B) no hover, foco, clique ou serviço selecionado, sem afetar vizinhos.
 */
const cardInteraction =
  "cursor-pointer bg-white text-petrol-deep ring-1 ring-petrol/10 transition-[background-color,color,border-color,translate,scale,box-shadow] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-petrol-deep hover:text-cream hover:shadow-[0_18px_40px_-16px_rgb(24_50_64/0.35)] hover:ring-petrol-deep focus-visible:bg-petrol-deep focus-visible:text-cream focus-visible:ring-petrol-deep active:translate-y-0 active:scale-[0.985] active:bg-petrol-deep active:text-cream active:ring-petrol-deep data-[selected]:bg-petrol-deep data-[selected]:text-cream data-[selected]:shadow-[0_18px_40px_-16px_rgb(24_50_64/0.35)] data-[selected]:ring-petrol-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-petrol motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";

/**
 * Nossos serviços (Rota D · 3 andares no desktop + destaque sobreposto no mobile, dez/2026):
 * 1) Consulta clínica: no celular, imagem sobreposta com véu petróleo; no computador, banner em
 *    2 colunas com a foto limpa à direita;
 * 2) 6 serviços presenciais em grade 3×2 (desktop) com cápsula de ícone, número, título,
 *    descrição, divisória e CTA "Selecionar serviço →" em todos os tamanhos;
 * 3) Consultoria online em faixa cheia com CTA "Agendar online →".
 * Cada cartão leva à ficha de agendamento com o serviço já marcado.
 */
export function Services() {
  const FeaturedIcon = serviceIcon[featured.id];
  const LastIcon = serviceIcon[last.id];

  return (
    <Section id="servicos">
      <Reveal />
      <Container className="grid gap-3 sm:gap-4 lg:gap-5">
        <header data-reveal className="mb-4 flex flex-wrap items-end justify-between gap-8 lg:mb-5">
          <div>
            <SectionTitle data-split className="text-balance">
              <SplitLines text={servicesUi.title} />
            </SectionTitle>
          </div>
          <SectionLead className="mt-0 max-w-[36ch] text-pretty">{servicesUi.lead}</SectionLead>
        </header>

        {/* Andar 1: Mobile = imagem sobreposta | Desktop = 2 colunas com foto limpa à direita */}
        <div data-reveal style={delay(100)}>
          <ChooseServiceButton
            service={featured.id}
            className="group relative isolate grid min-h-[380px] w-full cursor-pointer overflow-hidden rounded-[28px] bg-petrol-deep text-left text-cream ring-1 ring-petrol-deep transition-[translate,scale,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-soft active:translate-y-0 active:scale-[0.995] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-petrol motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 sm:min-h-[420px] lg:min-h-[340px] lg:grid-cols-[1.08fr_0.92fr]"
          >
            <span className="relative z-10 flex flex-col justify-end p-6 sm:p-8 lg:justify-between lg:p-[clamp(28px,3.5vw,44px)]">
              <span className="mb-auto inline-flex w-fit items-center gap-2 rounded-full bg-cream/15 px-3.5 py-1.5 text-sm font-medium text-cream transition-colors duration-300 group-hover:bg-cream/22 lg:mb-0 lg:bg-cream/12">
                <FeaturedIcon aria-hidden strokeWidth={1.5} className="size-4 text-rose" />
                {servicesUi.featuredBadge}
              </span>
              <span className="mt-8 block">
                <strong className="block font-serif text-[clamp(2rem,1.5rem+1.7vw,2.85rem)] leading-[1.05] font-medium text-cream">
                  {featured.label}
                </strong>
                <span className="mt-3 block max-w-[42ch] text-base leading-[1.6] text-cream/85 sm:text-lg lg:text-cream/80">
                  {featured.desc}
                </span>
              </span>
              <span
                className={cn(
                  buttonVariants({ variant: "light", size: "pill" }),
                  "mt-6 w-fit group-hover:border-sand group-hover:before:h-full lg:mt-8",
                )}
              >
                {servicesUi.cta}
                <ArrowRightIcon
                  aria-hidden
                  strokeWidth={1.5}
                  className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </span>
            </span>

            {/* A foto do destaque abre por recorte (data-image-reveal, globals.css). */}
            <span
              data-reveal
              data-image-reveal
              style={delay(260)}
              className="pointer-events-none absolute inset-0 lg:relative lg:inset-auto lg:min-h-[340px] lg:w-full lg:overflow-hidden lg:bg-petrol"
            >
              <Image
                src={heroCatHome}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover object-center opacity-55 transition-opacity duration-300 group-hover:opacity-65 lg:opacity-100 lg:group-hover:opacity-95 motion-reduce:transition-none"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-petrol-deep/45 transition-colors duration-300 group-hover:bg-petrol-deep/30 lg:hidden"
              />
            </span>
          </ChooseServiceButton>
        </div>

        {/* Andar 2: Grade 3×2 (desktop) / 2 colunas (tablet) / 1 coluna (mobile) */}
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {middle.map((service, i) => {
            const Icon = serviceIcon[service.id];
            const number = String(i + 2).padStart(2, "0");
            return (
              <li key={service.id} data-reveal style={delay(160 + i * 70)}>
                <ChooseServiceButton
                  service={service.id}
                  className={cn(
                    "group flex h-full min-h-[230px] w-full flex-col rounded-[24px] p-6 text-left",
                    cardInteraction,
                  )}
                >
                  <span className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-full bg-sand text-rose-text ring-1 ring-petrol/10 transition-colors duration-300 group-hover:bg-cream/12 group-hover:text-rose group-hover:ring-cream/20 group-focus-visible:bg-cream/12 group-focus-visible:text-rose group-active:bg-cream/12 group-active:text-rose group-data-[selected]:bg-cream/12 group-data-[selected]:text-rose group-data-[selected]:ring-cream/20">
                      <Icon aria-hidden strokeWidth={1.5} className="size-5" />
                    </span>
                    <span className="font-serif text-base font-medium text-rose-text tabular-nums transition-colors duration-300 group-hover:text-rose group-focus-visible:text-rose group-active:text-rose group-data-[selected]:text-rose">
                      {number}
                    </span>
                  </span>

                  <strong className="mt-6 block font-serif text-[23px] leading-tight font-medium text-balance text-petrol-deep transition-colors duration-300 group-hover:text-cream group-focus-visible:text-cream group-active:text-cream group-data-[selected]:text-cream">
                    {service.label}
                  </strong>
                  <span className="mt-2 block pb-5 text-base leading-[1.55] text-pretty text-ink-soft transition-colors duration-300 group-hover:text-cream/80 group-focus-visible:text-cream/80 group-active:text-cream/80 group-data-[selected]:text-cream/80 sm:text-[15px]">
                    {service.desc}
                  </span>

                  <span className="mt-auto flex items-center justify-between border-t border-petrol/10 pt-4 text-sm font-medium text-petrol transition-colors duration-300 group-hover:border-cream/15 group-hover:text-rose group-focus-visible:border-cream/15 group-focus-visible:text-rose group-active:border-cream/15 group-active:text-rose group-data-[selected]:border-cream/15 group-data-[selected]:text-rose">
                    <span>{servicesUi.selectCta}</span>
                    <ArrowRightIcon
                      aria-hidden
                      strokeWidth={1.5}
                      className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </span>
                </ChooseServiceButton>
              </li>
            );
          })}
        </ul>

        {/* Andar 3: Faixa dedicada à Consultoria online */}
        <div data-reveal style={delay(160 + middle.length * 70)}>
          <ChooseServiceButton
            service={last.id}
            className={cn(
              "group flex w-full flex-col gap-5 rounded-[24px] p-6 text-left sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-6",
              cardInteraction,
            )}
          >
            <span className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-sand text-rose-text ring-1 ring-petrol/10 transition-colors duration-300 group-hover:bg-cream/12 group-hover:text-rose group-hover:ring-cream/20 group-focus-visible:bg-cream/12 group-focus-visible:text-rose group-active:bg-cream/12 group-active:text-rose group-data-[selected]:bg-cream/12 group-data-[selected]:text-rose group-data-[selected]:ring-cream/20">
                <LastIcon aria-hidden strokeWidth={1.5} className="size-6" />
              </span>
              <span>
                <span className="mb-1 inline-block text-xs font-semibold tracking-[0.14em] text-rose-text uppercase transition-colors duration-300 group-hover:text-rose group-focus-visible:text-rose group-active:text-rose group-data-[selected]:text-rose">
                  {servicesUi.remoteBadge}
                </span>
                <strong className="block font-serif text-[23px] leading-tight font-medium text-petrol-deep transition-colors duration-300 group-hover:text-cream group-focus-visible:text-cream group-active:text-cream group-data-[selected]:text-cream">
                  {last.label}
                </strong>
                <span className="mt-1 block text-base leading-[1.55] text-pretty text-ink-soft transition-colors duration-300 group-hover:text-cream/80 group-focus-visible:text-cream/80 group-active:text-cream/80 group-data-[selected]:text-cream/80 sm:text-[15px]">
                  {last.desc}
                </span>
              </span>
            </span>

            <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-petrol/30 px-5 py-2.5 text-sm font-medium text-petrol transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-petrol-deep group-focus-visible:border-white group-focus-visible:bg-white group-focus-visible:text-petrol-deep group-active:border-white group-active:bg-white group-active:text-petrol-deep group-data-[selected]:border-white group-data-[selected]:bg-white group-data-[selected]:text-petrol-deep sm:self-center">
              {servicesUi.remoteCta}
              <ArrowRightIcon
                aria-hidden
                strokeWidth={1.5}
                className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </span>
          </ChooseServiceButton>
        </div>
      </Container>
    </Section>
  );
}
