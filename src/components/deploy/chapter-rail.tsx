import { chapters, chaptersUi, type ChapterId } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Trilho lateral de capítulos (desktop, lg+), na borda direita, centralizado na altura.
 * - Em repouso: só traços finos, um por capítulo; o capítulo atual fica mais longo e rosa.
 * - Ao aproximar o mouse (ou ao navegar com Tab), os nomes abrem suavemente num painel
 *   sólido, e qualquer capítulo pode ser aberto direto.
 * - `dark` acompanha a faixa atrás do trilho; `hidden` esconde o trilho durante a paisagem.
 * Referências 21st: Kokonut Scroll Index (@kokonutd) e Cue Scrollspy Line Navigation.
 */
export function ChapterRail({
  activeId,
  dark,
  hidden,
}: {
  activeId: ChapterId;
  dark: boolean;
  hidden: boolean;
}) {
  return (
    <nav
      data-chapter-rail
      aria-label={chaptersUi.railLabel}
      aria-hidden={hidden || undefined}
      inert={hidden}
      className={cn(
        "group/rail fixed top-1/2 right-2 z-30 hidden -translate-y-1/2 transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:block motion-reduce:transition-none xl:right-4",
        hidden ? "pointer-events-none translate-x-3 opacity-0" : "opacity-100",
      )}
    >
      <ol
        className={cn(
          // O painel só ganha fundo quando o trilho abre: em repouso os traços ficam soltos sobre a página.
          "flex flex-col items-end rounded-2xl py-2.5 pr-2.5 pl-6 ring-1 ring-transparent transition-[background-color,box-shadow] duration-300 motion-reduce:transition-none",
          dark
            ? "group-hover/rail:bg-petrol-deep group-hover/rail:ring-cream/12 group-focus-within/rail:bg-petrol-deep group-focus-within/rail:ring-cream/12"
            : "group-hover/rail:bg-cream group-hover/rail:shadow-soft group-hover/rail:ring-petrol/12 group-focus-within/rail:bg-cream group-focus-within/rail:shadow-soft group-focus-within/rail:ring-petrol/12",
        )}
      >
        {chapters.map((item, idx) => {
          const isActive = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "group/item flex h-8 items-center justify-end gap-3 rounded-md pl-1 focus-visible:outline-2 focus-visible:outline-offset-2",
                  dark ? "focus-visible:outline-cream" : "focus-visible:outline-petrol",
                )}
              >
                {/* Nome: fechado (largura 0) em repouso, abre com o painel. Continua lido por leitores de tela. */}
                <span
                  className={cn(
                    "block max-w-0 overflow-hidden text-right text-sm font-medium whitespace-nowrap opacity-0 transition-[max-width,opacity,translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    "translate-x-1 group-hover/rail:max-w-56 group-hover/rail:translate-x-0 group-hover/rail:opacity-100 group-focus-within/rail:max-w-56 group-focus-within/rail:translate-x-0 group-focus-within/rail:opacity-100",
                    isActive
                      ? dark
                        ? "text-rose"
                        : "text-rose-text"
                      : dark
                        ? "text-cream/75 group-hover/item:text-cream"
                        : "text-ink-soft group-hover/item:text-petrol-deep",
                  )}
                  style={{ transitionDelay: `${idx * 18}ms` }}
                >
                  {item.label}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "h-0.5 shrink-0 rounded-full transition-[width,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    isActive
                      ? cn("w-7", dark ? "bg-rose" : "bg-rose-text")
                      : cn(
                          "w-3.5 group-hover/item:w-5",
                          dark ? "bg-cream/35 group-hover/item:bg-cream/80" : "bg-petrol/30 group-hover/item:bg-petrol/70",
                        ),
                  )}
                />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
