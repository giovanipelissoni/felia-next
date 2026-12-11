import { cn } from "@/lib/utils";

/**
 * Envolve as seções abaixo da abertura. Os tokens ficam em `.felia-deploy` (globals.css).
 * As fontes (Fraunces e Figtree) vêm do layout raiz.
 */
export function DeployTheme({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("felia-deploy", className)}>{children}</div>;
}
