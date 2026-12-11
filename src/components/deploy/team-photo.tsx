import Image, { type StaticImageData } from "next/image";
import draGabriella from "@/assets/dra-gabriella.jpg";
import feliaDuo from "@/assets/felia-duo.jpg";
import giovana from "@/assets/giovana.jpg";
import { cn } from "@/lib/utils";

/**
 * Fotos das profissionais, pelas iniciais. Sem foto, aparece o monograma.
 * `cutout`: quando chegar a versão com fundo removido (PNG transparente), coloque aqui;
 * o retrato passa a "sair" da forma colorida, como na referência do 21st.
 */
const photos: Record<string, { src: StaticImageData; alt: string; cutout?: StaticImageData }> = {
  GP: { src: draGabriella, alt: "Dra. Gabriella Paiva sorrindo com um gato siamês no colo" },
  GM: { src: giovana, alt: "Giovana Madureira sorrindo, de óculos e pijama cirúrgico verde, com um gato rajado no ombro" },
};

/** Foto das duas juntas (tratada: recorte, luz e cor). Trocar pela versão retocada quando chegar. */
export const duoPhoto = {
  src: feliaDuo,
  alt: "Dra. Gabriella, de jaleco, abraçando um gato siamês ao lado da Giovana, de óculos, na clínica",
};

export function hasPhoto(initials: string) {
  return Boolean(photos[initials]);
}

/**
 * Foto (ou monograma) que preenche o contêiner pai, que precisa ser `relative`
 * e ter tamanho definido.
 */
export function TeamPhoto({
  initials,
  sizes,
  monogramClassName,
  imageClassName,
}: {
  initials: string;
  sizes: string;
  monogramClassName?: string;
  /** Ex.: `object-[center_20%]` para não cortar a cabeça em recortes mais baixos. */
  imageClassName?: string;
}) {
  const photo = photos[initials];
  if (photo) {
    return <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className={cn("object-cover", imageClassName)} />;
  }
  return (
    <span
      aria-hidden
      className={cn("absolute inset-0 grid place-items-center font-serif font-semibold text-petrol", monogramClassName)}
    >
      {initials}
    </span>
  );
}

export type PortraitShape = "arch" | "circle" | "scallop" | "pill";

const shapeClass: Record<PortraitShape, string> = {
  arch: "rounded-t-full rounded-b-[28px]",
  circle: "rounded-full",
  scallop: "[clip-path:url(#felia-scallop)]",
  pill: "rounded-[999px]",
};

/** Forma orgânica (quatro lóbulos), inspirada na referência; usada via clip-path. */
export function PortraitShapeDefs() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
      <defs>
        <clipPath id="felia-scallop" clipPathUnits="objectBoundingBox">
          <path d="M0.5,0 C0.64,0 0.72,0.07 0.76,0.15 C0.86,0.15 1,0.22 1,0.37 C1,0.45 0.96,0.5 0.93,0.53 C0.97,0.58 1,0.63 1,0.7 C1,0.86 0.87,0.95 0.75,0.95 C0.7,0.99 0.62,1 0.5,1 C0.38,1 0.3,0.99 0.25,0.95 C0.13,0.95 0,0.86 0,0.7 C0,0.63 0.03,0.58 0.07,0.53 C0.04,0.5 0,0.45 0,0.37 C0,0.22 0.14,0.15 0.24,0.15 C0.28,0.07 0.36,0 0.5,0 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}

/**
 * Retrato sobre forma colorida (referência: Creative Team Showcase, 21st).
 * - Com foto recortada (cutout): a pessoa aparece inteira sobre a cor.
 * - Com foto comum: a foto entra com as cores naturais dentro da forma, com uma borda
 *   da cor ("moldura"). Não misturar a foto com a cor (multiply): deixa a pele rosada.
 * - Sem foto: monograma sobre a cor.
 */
export function Portrait({
  initials,
  shape,
  tone,
  sizes,
  className,
  monogramClassName,
}: {
  initials: string;
  shape: PortraitShape;
  tone: "petrol" | "blush" | "aqua" | "sand";
  sizes: string;
  className?: string;
  monogramClassName?: string;
}) {
  const photo = photos[initials];
  const bg = { petrol: "bg-petrol", blush: "bg-blush", aqua: "bg-aqua", sand: "bg-sand" }[tone];
  return (
    <div className={cn("relative isolate overflow-hidden", bg, shapeClass[shape], className)}>
      {photo?.cutout ? (
        <Image src={photo.cutout} alt={photo.alt} fill sizes={sizes} className="object-contain object-bottom" />
      ) : photo ? (
        <div className={cn("absolute inset-[5%] overflow-hidden", shapeClass[shape])}>
          <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover" />
        </div>
      ) : (
        <span
          aria-hidden
          className={cn("absolute inset-0 grid place-items-center font-serif font-semibold text-petrol", monogramClassName)}
        >
          {initials}
        </span>
      )}
    </div>
  );
}
