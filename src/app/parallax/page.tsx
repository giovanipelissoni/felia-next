import type { Metadata } from "next";
import { ConsultScroll } from "@/components/deploy/consult-scroll";
import { MesclaShell } from "@/components/deploy/mescla-shell";
import { WindowParallax } from "@/components/deploy/window-parallax";

export const metadata: Metadata = {
  title: "FELIA | Teste da paisagem (janela)",
  robots: { index: false, follow: false },
};

/**
 * Página de teste: a mesma página inicial, trocando a paisagem do topo pela variante B
 * (gatinho na janela com o skyline de São Paulo). Abrir em /parallax#b.
 */
export default function ParallaxTest() {
  return <MesclaShell consult={<ConsultScroll />} scene={<WindowParallax />} />;
}
