"use client";

import { useState } from "react";
import { MapPinIcon } from "lucide-react";
import { useBooking } from "@/components/booking-context";
import { onRequestRegions, priorityNeighborhoods } from "@/content/site";
import { cn } from "@/lib/utils";

type Choice = { id: string; label: string; priority: boolean; message: React.ReactNode };

const choices: Choice[] = [
  ...priorityNeighborhoods.map((name) => ({
    id: name,
    label: name,
    priority: true,
    message: (
      <>
        <strong className="font-semibold text-petrol-deep">{name} (Guarulhos):</strong> rota
        prioritária diária para consultas veterinárias em casa.
      </>
    ),
  })),
  ...onRequestRegions.map((region) => ({
    id: region.id,
    label: region.label,
    priority: false,
    message: (
      <>
        <strong className="font-semibold text-petrol-deep">{region.long}:</strong> atendemos sob
        consulta de rota. Fale com a gente no WhatsApp para verificar a disponibilidade.
      </>
    ),
  })),
];

export function Coverage() {
  const { setNeighborhood } = useBooking();
  const [selected, setSelected] = useState<string | null>(null);
  const current = choices.find((c) => c.id === selected);

  return (
    <div className="rounded-[28px] border border-border/60 bg-white p-7 shadow-soft sm:p-8">
      <p className="mb-1.5 font-mono text-[0.72rem] tracking-[0.16em] text-rose-text uppercase">
        Área de cobertura
      </p>
      <h3 className="font-serif text-[26px] leading-[1.15] font-normal text-petrol-deep">
        Atendemos o seu bairro?
      </h3>
      <p id="coverage-hint" className="mt-1.5 mb-5 text-[15px] text-ink-soft">
        Toque no seu bairro para conferir e preencher a ficha:
      </p>

      <div role="group" aria-describedby="coverage-hint" className="flex flex-wrap gap-2">
        {choices.map((choice) => {
          const active = choice.id === selected;
          return (
            <button
              key={choice.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setSelected(choice.id);
                setNeighborhood(choice.id === "Outro Bairro" ? "" : choice.id);
              }}
              className={cn(
                "min-h-[42px] rounded-full border px-4 text-sm font-medium transition-[color,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                active
                  ? "border-petrol bg-petrol text-white"
                  : "border-border bg-cream text-ink hover:border-petrol hover:text-petrol-deep",
              )}
            >
              {choice.label}
            </button>
          );
        })}
      </div>

      <div
        role="status"
        aria-live="polite"
        className={cn(
          "mt-5 rounded-2xl px-4 py-3.5 text-[14px] leading-[1.55] transition-colors duration-300",
          current ? "bg-aqua-soft text-ink" : "border border-dashed border-border text-ink-soft",
        )}
      >
        {current ? (
          <span className="flex items-start gap-2.5">
            {current.priority ? (
              <span
                aria-hidden
                className="felia-pulse-dot mt-1.5 size-2 shrink-0 rounded-full bg-petrol"
              />
            ) : (
              <MapPinIcon
                aria-hidden
                strokeWidth={1.5}
                className="mt-0.5 size-4 shrink-0 text-petrol"
              />
            )}
            <span>{current.message}</span>
          </span>
        ) : (
          <span>Guarulhos é nossa rota prioritária diária; São Paulo sob consulta de rota.</span>
        )}
      </div>
    </div>
  );
}
