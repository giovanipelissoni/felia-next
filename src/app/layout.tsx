import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FELIA | Medicina Felina & Cat Sitting em Casa • Guarulhos e SP",
  description:
    "Veterinária especializada em felinos e cat sitting com olhar clínico, no conforto da sua casa, em Guarulhos e São Paulo. M.V. Gabriella Paiva e Giovana Madureira.",
  keywords: [
    "veterinário a domicílio guarulhos",
    "medicina felina são paulo",
    "cat sitter guarulhos",
    "veterinária especialista em felinos",
    "consulta felina domiciliar",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: "FELIA — Medicina Felina & Cat Sitting em Casa",
    description: "Consultas, vacinas, exames e cat sitting no lugar onde seu gato se sente seguro.",
  },
};

export const viewport: Viewport = {
  themeColor: "#28536B",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${outfit.variable}`}>
      <body className="min-h-dvh text-[17px] leading-relaxed">{children}</body>
    </html>
  );
}
