import { Cormorant_Garamond } from "next/font/google";
import { cn } from "@/lib/utils";

/**
 * Cópia das seções da versão em deploy (commit 37dcdac), usada em /mescla.
 * O tema abaixo devolve a essas seções a fonte Cormorant e as cores da época,
 * sem mexer no resto do site. Os tokens ficam em `.felia-deploy` (globals.css).
 */
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

export function DeployTheme({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn(cormorant.variable, "felia-deploy", className)}>{children}</div>;
}
