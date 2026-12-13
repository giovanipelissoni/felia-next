import { cn } from "@/lib/utils";

/**
 * Foto que abre por recorte quando entra na tela: o quadro parte de um recorte menor
 * (clip-path) e se abre até a borda, enquanto a imagem de dentro sai de um zoom de 1,08 para 1.
 * Precisa estar numa seção com o <Reveal />; o estilo fica em globals.css ([data-image-reveal]).
 * Sem JS ou com menos movimento, a foto aparece pronta.
 * Atraso opcional: `delay` em ms (igual ao `--reveal-delay`).
 */
export function ImageReveal({
  className,
  delay,
  style,
  ...props
}: React.ComponentProps<"div"> & { delay?: number }) {
  return (
    <div
      data-reveal
      data-image-reveal
      style={delay ? ({ "--reveal-delay": `${delay}ms`, ...style } as React.CSSProperties) : style}
      className={cn("relative overflow-hidden", className)}
      {...props}
    />
  );
}
