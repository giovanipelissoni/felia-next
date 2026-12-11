import Image from "next/image";
import { cacheLife } from "next/cache";
import { ArrowRightIcon } from "lucide-react";
import wordmark from "@/assets/logo-medicina-felina.png";
import { buttonVariants } from "@/components/ui/button";
import { closingUi, EMAIL, INSTAGRAM, poster, WHATSAPP_DISPLAY, whatsappLink } from "@/content/site";
import { cn } from "@/lib/utils";

const wrap = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

/**
 * Fechamento + rodapé (opção A · "Espelho da abertura", escolhida em dez/2026): repete a
 * composição da abertura, como capa e contracapa. Título gigante em Instrument Serif com a
 * última linha em itálico rosa, linha fina, texto + os dois botões; embaixo, a logo oficial
 * em branco (a mesma do cabeçalho), contatos, horários e créditos.
 * Fica fora do `DeployTheme` para usar a mesma fonte da abertura. Textos: `closingUi`.
 */
export async function SiteFooter() {
  const year = await getCurrentYear();
  return (
    <footer data-surface="dark" className="bg-petrol-deep pt-[clamp(80px,10vw,140px)] pb-7 text-cream max-sm:pb-28">
      <div className={wrap}>
        <p className="mb-5 text-[13px] font-medium tracking-[0.18em] text-rose uppercase">{closingUi.kicker}</p>
        <h2 className="font-serif text-[clamp(3rem,1.4rem+7vw,8.5rem)] leading-[0.92] font-normal tracking-[-0.02em]">
          {closingUi.titleLines.map((line, i) => (
            <span key={line} className={cn("block", i === closingUi.titleLines.length - 1 && "text-rose italic")}>
              {line}
            </span>
          ))}
        </h2>

        <div className="mt-10 grid gap-8 border-t border-cream/20 pt-8 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-[46ch] text-[17px] leading-[1.6] text-cream/80 sm:text-[19px]">{closingUi.text}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#agendamento" className={cn(buttonVariants({ variant: "light", size: "pill-lg" }), "max-sm:w-full")}>
              {poster.heroCta}
              <ArrowRightIcon aria-hidden strokeWidth={1.5} />
            </a>
            <a
              href={whatsappLink(closingUi.whatsappHello)}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline-light", size: "pill-lg" }), "max-sm:w-full")}
            >
              {poster.heroWhatsapp}
            </a>
          </div>
        </div>

        <div className="mt-[clamp(64px,8vw,112px)] grid gap-10 border-t border-cream/15 pt-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Image
              src={wordmark}
              alt="FELIA Medicina Felina"
              sizes="170px"
              className="h-auto w-[150px] brightness-0 invert sm:w-[170px]"
            />
            <p className="mt-4 text-[15px] text-cream/70">{closingUi.tagline}</p>
          </div>
          <FooterList title="Contato">
            <li>
              <a className="text-cream hover:underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <a className="text-cream hover:underline" href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer">
                {INSTAGRAM.handle}
              </a>
            </li>
            <li>
              <a className="text-cream hover:underline" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </li>
          </FooterList>
          <FooterList title="Horários">
            <li className="text-cream">{closingUi.hours[0]}</li>
            <li className="text-[14px] text-cream/60">{closingUi.hours[1]}</li>
          </FooterList>
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-cream/15 pt-5 text-[13px] text-cream/60">
          <p>© {year} FELIA Medicina Felina</p>
          <p>{closingUi.credits}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-3 text-[13px] font-medium tracking-[0.18em] text-rose uppercase">{title}</h3>
      <ul className="grid gap-2 text-[16px]">{children}</ul>
    </div>
  );
}
