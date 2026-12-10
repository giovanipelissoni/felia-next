"use client";

import { useState } from "react";
import { useBooking } from "@/components/booking-context";
import { onRequestRegions, priorityNeighborhoods } from "@/content/site";
import { cn } from "@/lib/utils";

type Choice = { id: string; label: string; message: React.ReactNode };

const choices: Choice[] = [
  ...priorityNeighborhoods.map((name) => ({
    id: name,
    label: name,
    message: (
      <>
        <strong className="text-petrol-deep">{name} (Guarulhos):</strong> rota prioritária diária
        para consultas veterinárias e visitas de cat sitting.
      </>
    ),
  })),
  ...onRequestRegions.map((region) => ({
    id: region.id,
    label: region.label,
    message: (
      <>
        <strong className="text-petrol-deep">{region.long}:</strong> atendemos sob consulta de rota.
        Fale com a gente no WhatsApp para verificar a disponibilidade.
      </>
    ),
  })),
];

export function Coverage() {
  const { setNeighborhood } = useBooking();
  const [selected, setSelected] = useState<string | null>(null);
  const current = choices.find((c) => c.id === selected);

  return (
    <div className="rounded-[20px] bg-white p-7">
      <h3 className="font-serif text-2xl font-semibold text-petrol-deep">Atendemos o seu bairro?</h3>
      <p id="coverage-hint" className="mt-1 mb-4 text-[15px] text-ink-soft">
        Toque no seu bairro para conferir:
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
                "h-9 rounded-full border px-3.5 text-sm font-medium transition-colors",
                active
                  ? "border-petrol bg-petrol text-white"
                  : "border-border bg-cream text-ink hover:border-petrol",
              )}
            >
              {choice.label}
            </button>
          );
        })}
      </div>
      <p role="status" aria-live="polite" className={cn("text-[15px]", current && "mt-4 rounded-xl bg-aqua-soft px-4 py-3.5")}>
        {current?.message}
      </p>
    </div>
  );
}
