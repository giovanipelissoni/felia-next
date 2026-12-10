import { ConsultScroll } from "@/components/deploy/consult-scroll";
import { MesclaShell } from "@/components/deploy/mescla-shell";

/**
 * Página inicial da FELIA: a abertura do Poster seguida das seções da versão
 * anterior, com "Como é uma consulta em casa" e o agendamento em 3 etapas.
 */
export default function Home() {
  return <MesclaShell consult={<ConsultScroll />} />;
}
