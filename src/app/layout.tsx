import type { Metadata, Viewport } from "next";
import { Geist_Mono, Instrument_Serif, Outfit } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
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
      className={`${instrumentSerif.variable} ${outfit.variable} ${geistMono.variable}`}
    >
      <body className="min-h-dvh text-[16px] leading-[1.65] sm:text-[17px]">{children}</body>
    </html>
  );
}
