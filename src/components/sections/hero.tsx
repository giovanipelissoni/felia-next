import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";
import emblem from "@/assets/logo-felia-emblem.png";
import { Container, Eyebrow } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { whatsappLink } from "@/content/site";
import { cn } from "@/lib/utils";

const facts = ["Manejo Cat Friendly", "Protocolos ISFM", "Fotos e relatos a cada visita"];

export function Hero() {
  return (
    <section id="inicio" className="pt-[clamp(40px,6vw,88px)] pb-[clamp(64px,8vw,112px)]">
      <Container className="grid items-center gap-[clamp(40px,6vw,88px)] md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Eyebrow>Medicina felina &amp; cat sitting · Guarulhos e SP</Eyebrow>
          <h1 className="font-serif text-[clamp(2.5rem,1.6rem+3.4vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.015em] text-petrol-deep">
            Cuidado felino no lugar onde seu gato se sente seguro:{" "}
            <em className="text-rose-text">em casa.</em>
          </h1>
          <p className="mt-6 max-w-[50ch] text-[19px] text-ink-soft">
            Consultas, vacinas, exames e cat sitting com olhar clínico, feitos por uma médica
            veterinária especializada em felinos e uma auxiliar veterinária, no ritmo do seu gato.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#agendamento" className={cn(buttonVariants({ size: "pill" }), "max-sm:w-full")}>
              Agendar atendimento
              <ArrowRightIcon aria-hidden />
            </a>
            <a
              href={whatsappLink("Olá! Vim pelo site da FELIA e gostaria de tirar algumas dúvidas.")}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline-brand", size: "pill" }), "max-sm:w-full")}
            >
              Falar no WhatsApp
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-2.5 text-[15px] text-ink">
            {facts.map((fact) => (
              <li
                key={fact}
                className="flex items-center gap-2.5 before:size-[7px] before:rounded-full before:bg-rose before:content-['']"
              >
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <HeroArt />
      </Container>
    </section>
  );
}

function HeroArt() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[420px] py-7 md:max-w-none">
      <div className="felia-pattern grid aspect-[4/5] place-items-center overflow-hidden rounded-t-[200px] rounded-b-[20px] bg-blush">
        <div className="grid aspect-square w-[62%] place-items-center rounded-full bg-cream shadow-[0_0_0_10px_rgb(255_255_255/0.55)]">
          <Image src={emblem} alt="" className="h-auto w-[68%]" sizes="240px" priority />
        </div>
      </div>
      <PersonTag className="bottom-[26%] left-0 md:-left-7" dot="bg-petrol" name="M.V. Gabriella Paiva" role="Medicina felina" />
      <PersonTag className="right-0 bottom-[6%] md:-right-5" dot="bg-rose" name="Giovana Madureira" role="Cat sitting & auxiliar vet." />
    </div>
  );
}

function PersonTag({ className, dot, name, role }: { className: string; dot: string; name: string; role: string }) {
  return (
    <div className={cn("absolute flex items-center gap-3 rounded-[14px] bg-white px-4 py-3 text-[15px] leading-tight shadow-soft", className)}>
      <span className={cn("size-2.5 shrink-0 rounded-full", dot)} />
      <span>
        <strong className="block font-semibold text-petrol-deep">{name}</strong>
        <small className="text-[13px] text-ink-soft">{role}</small>
      </span>
    </div>
  );
}
