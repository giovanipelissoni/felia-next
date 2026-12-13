"use client";

import { useEffect, useRef } from "react";
import { ArrowRightIcon, CheckIcon, ChevronDownIcon } from "lucide-react";
import { Button, buttonVariants } from "@/components/deploy/button";
import { Label } from "@/components/ui/label";
import { bookingUi, onRequestRegions, priorityNeighborhoods } from "@/content/site";
import { cn } from "@/lib/utils";

export const fieldClass =
  "h-12 rounded-xl border-petrol/30 bg-cream px-3.5 text-base transition-colors hover:border-petrol/60 md:text-base focus-visible:border-petrol focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-petrol/15";

export type FieldA11yProps = { id: string; "aria-invalid"?: true; "aria-describedby"?: string };

export function Field({
  label,
  id,
  error,
  className,
  labelClassName,
  children,
}: {
  label: React.ReactNode;
  id: string;
  error?: string;
  className?: string;
  labelClassName?: string;
  children: (props: FieldA11yProps) => React.ReactNode;
}) {
  const errorId = `${id}-error`;
  return (
    <div className={cn("grid gap-1.5", className)}>
      <Label htmlFor={id} className={cn("text-sm font-medium text-ink", labelClassName)}>{label}</Label>
      {children({ id, ...(error ? { "aria-invalid": true, "aria-describedby": errorId } : {}) })}
      {error && (
        <p id={errorId} role="alert" className="text-[13px] font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function NativeSelect({ className, ...props }: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        className={cn(
          "h-12 w-full appearance-none rounded-xl border border-petrol/30 bg-cream pr-10 pl-3.5 text-base text-ink outline-none transition-colors hover:border-petrol/60 focus-visible:border-petrol focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-petrol/15 aria-invalid:border-destructive",
          className,
        )}
        {...props}
      />
      <ChevronDownIcon aria-hidden className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-petrol" />
    </div>
  );
}

/** Pílula selecionável (bairros, períodos, serviços). */
export function Chip({
  active,
  onDark,
  className,
  ...props
}: React.ComponentProps<"button"> & { active?: boolean; onDark?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        // 44px de altura (toque no celular); no hover inverte para petróleo escuro (opção B) e "afunda" ao tocar.
        "min-h-11 cursor-pointer rounded-full border px-3.5 text-[14px] font-medium transition-[color,background-color,border-color,translate,scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px active:translate-y-0 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-petrol motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
        onDark
          ? cn(
              // Sobre o petróleo: contorno creme; o escolhido fica creme cheio (rosa não preenche botões).
              "focus-visible:outline-cream",
              active
                ? "border-cream bg-cream text-petrol-deep"
                : "border-cream/35 text-cream hover:border-cream hover:bg-cream hover:text-petrol-deep",
            )
          : active
            ? "border-petrol bg-petrol text-white hover:border-petrol-deep hover:bg-petrol-deep"
            : "border-petrol/25 bg-cream text-ink hover:border-petrol-deep hover:bg-petrol-deep hover:text-cream focus-visible:border-petrol-deep focus-visible:bg-petrol-deep focus-visible:text-cream",
        className,
      )}
      {...props}
    />
  );
}

/**
 * Bairros como atalho: tocar num bairro de Guarulhos preenche o campo.
 * Zona Norte/Leste e "Outro bairro" acertam a cidade e pedem o bairro digitado.
 */
export function NeighborhoodChips({
  value,
  city,
  onPick,
  compact,
  onDark,
  otherActive,
}: {
  value: string;
  city?: string;
  onPick: (value: string) => void;
  compact?: boolean;
  onDark?: boolean;
  /** "Outro bairro" não muda a cidade: quem usa os chips diz quando ele está marcado. */
  otherActive?: boolean;
}) {
  const labelClass = cn("mb-2 text-[13px] font-medium", onDark ? "text-cream/75" : "text-ink-soft");
  return (
    <div className="grid gap-3">
      <div>
        {!compact && <p className={labelClass}>{bookingUi.priorityLabel}</p>}
        <div role="group" aria-label={bookingUi.priorityLabel} className="flex flex-wrap gap-2">
          {priorityNeighborhoods.map((n) => (
            <Chip key={n} onDark={onDark} active={value === n} data-cta="bairro" data-cta-value={n} onClick={() => onPick(n)}>{n}</Chip>
          ))}
        </div>
      </div>
      <div>
        {!compact && <p className={labelClass}>{bookingUi.onRequestLabel}</p>}
        <div role="group" aria-label={bookingUi.onRequestLabel} className="flex flex-wrap gap-2">
          {onRequestRegions.map((r) => (
            <Chip
              key={r.id}
              active={
                r.id === "Zona Norte SP" ? city === "São Paulo - Zona Norte"
                : r.id === "Zona Leste SP" ? city === "São Paulo - Zona Leste"
                : Boolean(otherActive)
              }
              onDark={onDark}
              data-cta="bairro"
              data-cta-value={r.id}
              onClick={() => onPick(r.id)}
            >
              {r.label}
            </Chip>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Tela de "ficha pronta" com o botão que abre o WhatsApp. */
export function SuccessCard({
  link,
  tutorName,
  catName,
  service,
  onReset,
}: {
  link: string;
  tutorName: string;
  catName: string;
  service: string;
  onReset: () => void;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div className="felia-step-in grid justify-items-center gap-3.5 text-center" role="status">
      <span
        aria-hidden
        className="grid size-12 place-items-center rounded-full bg-petrol-deep text-rose"
      >
        <CheckIcon className="size-6" strokeWidth={2} />
      </span>
      <h3 ref={ref} tabIndex={-1} className="font-serif text-[32px] font-medium text-petrol-deep outline-none">
        Ficha pronta!
      </h3>
      <p className="max-w-[44ch] text-pretty text-ink-soft">
        Obrigado, <strong className="text-ink">{tutorName}</strong>! Toque abaixo para enviar a ficha de{" "}
        <strong className="text-ink">{catName}</strong> ({service}) no WhatsApp das profissionais.
      </p>
      <a href={link} target="_blank" rel="noopener noreferrer" data-cta="ficha-confirmar-whatsapp" className={cn(buttonVariants({ size: "pill-lg" }), "mt-2 w-full")}>
        Confirmar no WhatsApp
        <ArrowRightIcon
          aria-hidden
          strokeWidth={1.5}
          className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/button:translate-x-1 motion-reduce:transition-none"
        />
      </a>
      <Button type="button" variant="ghost" size="pill" className="w-full text-ink-soft hover:text-petrol-deep" onClick={onReset}>
        Preencher outra ficha
      </Button>
    </div>
  );
}
