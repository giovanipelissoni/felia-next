import type { Metadata } from "next";
import { ConsultScroll } from "@/components/deploy/consult-scroll";
import { MesclaShell } from "@/components/deploy/mescla-shell";

export const metadata: Metadata = {
  title: "FELIA | Seu gato não precisa sair de casa",
  // Versão alternativa em avaliação: fora do Google para não duplicar a página principal.
  robots: { index: false, follow: false },
};

/**
 * Versão mesclada: a abertura do Poster (/poster) seguida das seções
 * exatamente como estão no ar (felia-next.vercel.app), com a seção
 * "Como é uma consulta em casa" (direção C, rolagem com foto fixa).
 */
export default function MesclaPage() {
  return <MesclaShell consult={<ConsultScroll />} />;
}
