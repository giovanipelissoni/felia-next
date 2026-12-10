import Image from "next/image";
import { cacheLife } from "next/cache";
import { ArrowRightIcon } from "lucide-react";
import emblem from "@/assets/logo-felia-emblem.png";
import { buttonVariants } from "@/components/ui/button";
import { EMAIL, INSTAGRAM, WHATSAPP_DISPLAY, whatsappLink } from "@/content/site";
import { cn } from "@/lib/utils";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCurrentYear();
  return (
    <footer className="bg-petrol-deep pt-16 pb-8 text-[15px] text-cream/80 max-sm:pb-28">
      <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-5 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr] lg:px-12">
        <div>
          <Image
            src={emblem}
            alt="FELIA"
            className="mb-4 h-auto w-[88px] opacity-90 brightness-0 invert"
            sizes="88px"
          />
          <p className="max-w-[34ch] leading-[1.65] text-cream/75">
            Medicina felina em casa, em Guarulhos e São Paulo.
          </p>
        </div>
        <FooterList title="Contato">
          <li>
            <a
              className="text-cream transition-opacity hover:underline"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </li>
          <li>
            <a
              className="text-cream transition-opacity hover:underline"
              href={INSTAGRAM.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {INSTAGRAM.handle}
            </a>
          </li>
          <li>
            <a className="text-cream transition-opacity hover:underline" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </li>
        </FooterList>
        <FooterList title="Horários">
          <li>Consultas: segunda a sexta</li>
          <li className="text-sm text-cream/60">Mediante disponibilidade</li>
        </FooterList>
      </div>
      <div className="mx-auto mt-12 flex w-full max-w-[1280px] flex-wrap justify-between gap-4 border-t border-cream/15 px-5 pt-6 text-[13px] text-cream/60 sm:px-8 lg:px-12">
        <p>© {year} FELIA Medicina Felina</p>
        <p>M.V. Gabriella Paiva · Giovana Madureira</p>
      </div>
    </footer>
  );
}

function FooterList({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-4 font-mono text-[0.72rem] font-normal tracking-[0.16em] text-aqua uppercase">
        {title}
      </h3>
      <ul className="grid gap-2.5">{children}</ul>
    </div>
  );
}

/** Barra fixa no celular com as duas ações principais. */
export function MobileDock() {
  return (
    <nav
      aria-label="Ações rápidas"
      className="fixed inset-x-3 bottom-3 z-30 grid grid-cols-2 gap-2.5 rounded-full border border-border bg-white/95 p-2 shadow-soft backdrop-blur-md sm:hidden"
    >
      <a
        href={whatsappLink("Olá! Vim pelo site da FELIA.")}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(buttonVariants({ variant: "outline-brand", size: "pill" }), "px-3")}
      >
        WhatsApp
      </a>
      <a href="#agendamento" className={cn(buttonVariants({ size: "pill" }), "px-3")}>
        Agendar
        <ArrowRightIcon aria-hidden strokeWidth={1.5} />
      </a>
    </nav>
  );
}
