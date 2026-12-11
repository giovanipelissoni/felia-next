import type { Metadata, Viewport } from "next";
import { Figtree, Fraunces } from "next/font/google";
import "./globals.css";

// Títulos (abertura, fechamento e seções). Variável, com os eixos SOFT (maciez) e
// opsz (tamanho óptico: fina e delicada no tamanho gigante, firme nos títulos menores).
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
  style: ["normal", "italic"],
});

// Texto, botões e formulário.
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FELIA | Medicina Felina em Casa • Guarulhos e SP",
  description:
    "Veterinária especializada em felinos, com consultas, vacinas e exames no conforto da sua casa, em Guarulhos e São Paulo. M.V. Gabriella Paiva e Giovana Madureira.",
  keywords: [
    "veterinário a domicílio guarulhos",
    "medicina felina são paulo",
    "veterinária para gatos em casa",
    "veterinária especialista em felinos",
    "consulta felina domiciliar",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: "FELIA — Medicina Felina em Casa",
    description: "Consultas, vacinas e exames no lugar onde seu gato se sente seguro.",
  },
};

export const viewport: Viewport = {
  themeColor: "#28536B",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${figtree.variable}`}
    >
      <body className="min-h-dvh text-[16px] leading-[1.65] sm:text-[17px]">{children}</body>
    </html>
  );
}
