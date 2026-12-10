"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { MenuIcon, XIcon } from "lucide-react";
import logo from "@/assets/logo-medicina-felina.png";
import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { nav, navMobile, whatsappLink } from "@/content/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-cream/92 backdrop-blur-md transition-colors duration-300",
        scrolled ? "border-border" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <a href="#inicio" aria-label="FELIA Medicina Felina — início" className="shrink-0">
          <Image src={logo} alt="FELIA Medicina Felina" className="h-10 w-auto sm:h-11" priority />
        </a>

        <nav aria-label="Navegação principal" className="hidden gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-2 text-[15px] font-medium text-ink transition-colors duration-300 hover:text-petrol after:absolute after:inset-x-0 after:bottom-1 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-rose-text after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] after:content-[''] hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a href="#agendamento" className={cn(buttonVariants({ size: "pill-sm" }), "max-sm:hidden")}>
            Agendar
          </a>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              aria-label="Abrir menu"
              className="grid size-11 place-items-center rounded-full border border-border bg-white text-petrol-deep transition-colors hover:border-petrol lg:hidden"
            >
              <MenuIcon className="size-5" strokeWidth={1.5} />
            </SheetTrigger>
            <SheetContent side="right" showCloseButton={false} className="w-[min(340px,88vw)] gap-6 bg-cream p-6">
              <div className="flex items-center justify-between">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <Image src={logo} alt="FELIA" className="h-10 w-auto" />
                <SheetClose
                  aria-label="Fechar menu"
                  className="grid size-11 place-items-center rounded-full text-petrol-deep transition-colors hover:bg-muted"
                >
                  <XIcon className="size-5" strokeWidth={1.5} />
                </SheetClose>
              </div>
              <nav aria-label="Navegação móvel" className="flex flex-1 flex-col">
                {navMobile.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[52px] items-center border-b border-border font-serif text-[26px] font-normal text-petrol-deep transition-colors hover:text-rose-text"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <a
                href={whatsappLink("Olá! Vim pelo site da FELIA.")}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "outline-brand", size: "pill" }), "w-full")}
              >
                Conversar no WhatsApp
              </a>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
