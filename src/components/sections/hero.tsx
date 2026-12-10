import Image from "next/image";
import { ArrowRightIcon, CheckIcon } from "lucide-react";
import heroCatHome from "@/assets/hero-cat-home.jpg";
import heroCatPill from "@/assets/hero-cat-pill.jpg";
import { Container, Eyebrow } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { whatsappLink } from "@/content/site";
import { cn } from "@/lib/utils";

const facts = ["Manejo Cat Friendly", "Protocolos ISFM", "Fotos e relatos a cada visita"];

export function Hero() {
  return (
    <section id="inicio" className="pt-[clamp(32px,5vw,72px)] pb-[clamp(64px,8vw,112px)]">
      <Container className="grid items-center gap-[clamp(40px,6vw,88px)] md:grid-cols-[1.15fr_0.85fr]">
        <div className="felia-reveal">
          <Eyebrow>Medicina felina em casa · Guarulhos e SP</Eyebrow>

          <h1 className="font-serif text-[clamp(2.75rem,1.8rem+3.6vw,4.75rem)] leading-[1.02] font-normal tracking-[-0.02em] text-petrol-deep">
            Cuidado felino no lugar onde seu gato se sente seguro:{" "}
            <span
              aria-hidden
              className="mx-1 inline-block h-[0.68em] w-[1.4em] overflow-hidden rounded-full border border-border align-[-0.08em] shadow-xs"
            >
              <Image
                src={heroCatPill}
                alt=""
                className="size-full object-cover"
                sizes="120px"
                priority
              />
            </span>{" "}
            <em className="text-rose-text italic">em casa.</em>
          </h1>

          <p className="mt-6 max-w-[52ch] text-base leading-[1.65] text-ink-soft sm:text-[18px]">
            Consultas, vacinas, exames e acompanhamento com olhar clínico, feitos por uma médica
            veterinária especializada em felinos e uma pós-graduanda em medicina felina, no ritmo do
            seu gato.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#agendamento" className={cn(buttonVariants({ size: "pill" }), "max-sm:w-full")}>
              Agendar atendimento
              <ArrowRightIcon aria-hidden strokeWidth={1.5} />
            </a>
            <a
              href={whatsappLink("Olá! Vim pelo site da FELIA e gostaria de tirar algumas dúvidas.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-petrol-deep underline decoration-petrol/35 underline-offset-[6px] transition-colors duration-300 hover:text-petrol hover:decoration-petrol max-sm:mx-auto"
            >
              ou conversar no WhatsApp
              <ArrowRightIcon
                aria-hidden
                strokeWidth={1.5}
                className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
              />
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-border pt-6 text-[14px] text-ink sm:text-[15px]">
            {facts.map((fact) => (
              <li key={fact} className="flex items-center gap-2">
                <CheckIcon aria-hidden className="size-4 shrink-0 text-petrol" strokeWidth={1.5} />
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </div>

        <HeroEditorialFrame />
      </Container>
    </section>
  );
}

function HeroEditorialFrame() {
  return (
    <div className="felia-reveal mx-auto w-full max-w-[440px] md:max-w-none" style={{ animationDelay: "90ms" }}>
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[220px] rounded-b-[24px] bg-sand shadow-soft">
        <Image
          src={heroCatHome}
          alt="Gato doméstico tranquilo descansando em uma poltrona clara em casa"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 92vw, 42vw"
          priority
        />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-4">
        <div>
          <p className="text-[14px] font-semibold leading-snug text-petrol-deep sm:text-[15px]">
            M.V. Gabriella Paiva
          </p>
          <p className="mt-0.5 text-[13px] text-ink-soft">Medicina felina</p>
        </div>
        <div>
          <p className="text-[14px] font-semibold leading-snug text-petrol-deep sm:text-[15px]">
            Giovana Madureira
          </p>
          <p className="mt-0.5 text-[13px] text-ink-soft">Pós-graduanda em medicina felina</p>
        </div>
      </div>
    </div>
  );
}
