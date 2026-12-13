import type { Metadata } from "next";
import { ConsultScroll } from "@/components/deploy/consult-scroll";
import { MesclaShell } from "@/components/deploy/mescla-shell";
import { SofaParallax } from "@/components/deploy/sofa-parallax";

export const metadata: Metadata = {
  title: "FELIA | Teste da paisagem (sofá)",
  robots: { index: false, follow: false },
};

/**
 * Página de teste: a mesma página inicial, trocando a paisagem do topo pela variante C
 * (gato no encosto do sofá, olhando a janela). Abrir em /parallax/sofa.
 */
export default function SofaParallaxTest() {
  return <MesclaShell consult={<ConsultScroll />} scene={<SofaParallax />} />;
}
