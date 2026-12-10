import Image from "next/image";
import { cacheLife } from "next/cache";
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
    <footer className="bg-petrol-deep pt-16 pb-7 text-[15px] text-white/80 max-sm:pb-28">
      <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image src={emblem} alt="FELIA" className="mb-4 h-auto w-[88px] opacity-90 brightness-0 invert" sizes="88px" />
          <p>Medicina felina e cat sitting em casa, em Guarulhos e São Paulo.</p>
        </div>
        <FooterList title="Contato">
          <li><a className="text-white hover:underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp {WHATSAPP_DISPLAY}</a></li>
          <li><a className="text-white hover:underline" href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer">{INSTAGRAM.handle}</a></li>
          <li><a className="text-white hover:underline" href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
        </FooterList>
        <FooterList title="Horários">
          <li>Consultas: segunda a sexta</li>
          <li>Cat sitting: domingo a domingo</li>
          <li className="text-sm text-white/60">Mediante disponibilidade</li>
        </FooterList>
      </div>
      <div className="mx-auto mt-12 flex w-full max-w-[1200px] flex-wrap justify-between gap-4 border-t border-white/15 px-5 pt-5 text-[13px] text-white/60">
        <p>© {year} FELIA Medicina Felina &amp; Cat Sitting</p>
        <p>M.V. Gabriella Paiva · Giovana Madureira</p>
      </div>
    </footer>
  );
}

function FooterList({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-3.5 text-[13px] font-semibold tracking-[0.12em] text-aqua uppercase">{title}</h3>
      <ul className="grid gap-2">{children}</ul>
    </div>
  );
}

/** Barra fixa no celular com as duas ações principais. */
export function MobileDock() {
  return (
    <nav
      aria-label="Ações rápidas"
      className="fixed inset-x-3 bottom-3 z-30 grid grid-cols-2 gap-2.5 rounded-full bg-white p-2.5 shadow-soft sm:hidden"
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
      </a>
    </nav>
  );
}
