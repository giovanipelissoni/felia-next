import Image from "next/image";
import { cacheLife } from "next/cache";
import { ArrowRightIcon } from "lucide-react";
import wordmark from "@/assets/logo-felia-wordmark-light.svg";
import { Reveal } from "@/components/deploy/reveal";
import { SplitLines } from "@/components/motion/split-lines";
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
 * composição da abertura, como capa e contracapa. Título gigante em Fraunces (font-display) com a
 * última linha em itálico rosa, linha fina, texto + os dois botões; embaixo, a logo oficial
 * em branco (a mesma do cabeçalho), contatos, horários e créditos.
 * Fica fora do `DeployTheme`, como a abertura. Textos: `closingUi`.
 */
export async function SiteFooter() {
  const year = await getCurrentYear();
  return (
    <footer data-surface="dark" className="felia-blade-footer bg-petrol-deep pt-[clamp(80px,10vw,140px)] pb-7 text-cream max-sm:pb-28">
      <div className={wrap}>
        {/* Entrada ao rolar, como uma cortina: as 3 linhas do título, texto + botões e, por fim, o rodapé. */}
        <Reveal />
        <h2 className="font-display text-[clamp(2.65rem,1.25rem+6.15vw,7.5rem)] leading-[0.95] font-light tracking-[-0.025em]">
          {closingUi.titleLines.map((line, i) => (
            <span
              key={line}
              data-reveal
              data-split
              style={delay(100 + i * 160)}
              className={cn("block", i === closingUi.titleLines.length - 1 && "text-rose")}
            >
              {/* Palavras subindo da máscara, linha a linha, espelhando a abertura. */}
              <SplitLines text={line} />
            </span>
          ))}
        </h2>

        <div
          data-reveal
          style={delay(480)}
          className="mt-10 grid gap-8 border-t border-cream/20 pt-8 md:grid-cols-[1fr_auto] md:items-end"
        >
          <p className="max-w-[46ch] text-[17px] leading-[1.6] text-cream/80 sm:text-[19px]">{closingUi.text}</p>
          <div className="flex flex-wrap gap-3">
            <a data-cta="fechamento-agendar" href="#agendamento" className={cn(buttonVariants({ variant: "light", size: "pill-lg" }), "max-sm:w-full")}>
              {poster.heroCta}
              {/* Seta desliza 4px no hover, igual à abertura (espelho). */}
              <ArrowRightIcon
                aria-hidden
                strokeWidth={1.5}
                className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/button:translate-x-1 motion-reduce:transition-none"
              />
            </a>
            <a
              data-cta="fechamento-whatsapp" href={whatsappLink(closingUi.whatsappHello)}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline-light", size: "pill-lg" }), "max-sm:w-full")}
            >
              {poster.heroWhatsapp}
            </a>
          </div>
        </div>

        <div
          data-reveal
          className="mt-[clamp(64px,8vw,112px)] grid gap-10 border-t border-cream/20 pt-12 md:grid-cols-[1.4fr_1fr_1fr]"
        >
          <div>
            <Image
              src={wordmark}
              alt={closingUi.brand}
              unoptimized
              className="h-auto w-[150px] sm:w-[170px]"
            />
            <p className="mt-4 text-base text-cream/75 sm:text-[15px]">{closingUi.tagline}</p>
          </div>
          {/* No celular cada contato ocupa 44px de altura (toque confortável); no computador, lista compacta. */}
          <FooterList title={closingUi.contactTitle} listClassName="max-sm:gap-0">
            <li>
              <a className={contactLink} data-cta="rodape-whatsapp" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                {closingUi.whatsappLabel} {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <a className={contactLink} href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer">
                {INSTAGRAM.handle}
              </a>
            </li>
            <li>
              <a className={contactLink} href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </li>
          </FooterList>
          <FooterList title={closingUi.hoursTitle}>
            <li className="text-cream">{closingUi.hours[0]}</li>
            <li className="text-base text-cream/72 sm:text-[15px]">{closingUi.hours[1]}</li>
          </FooterList>
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-cream/20 pt-5 text-[13px] text-cream/72">
          <p>
            © {year} {closingUi.brand}
          </p>
          <p>{closingUi.credits}</p>
        </div>
      </div>
    </footer>
  );
}

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

/**
 * Links de contato: sublinhado leve que se firma no hover; foco em contorno creme (o petróleo
 * padrão some no fundo escuro); 44px de altura no celular.
 */
const contactLink =
  "inline-flex items-center rounded-sm text-cream underline decoration-cream/30 underline-offset-4 transition-colors hover:decoration-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream focus-visible:outline-solid max-sm:min-h-11";

function FooterList({
  title,
  listClassName,
  children,
}: {
  title: string;
  listClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-3 text-[13px] font-medium tracking-[0.18em] text-rose uppercase">{title}</h3>
      <ul className={cn("grid gap-2 text-[16px]", listClassName)}>{children}</ul>
    </div>
  );
}
