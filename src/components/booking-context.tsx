"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ServiceId } from "@/content/site";

type BookingState = {
  service: ServiceId | "";
  setService: (service: ServiceId | "") => void;
  neighborhood: string;
  setNeighborhood: (value: string) => void;
  /** Seleciona o serviço no formulário, rola até o agendamento e foca o campo. */
  chooseService: (service: ServiceId) => void;
};

const BookingContext = createContext<BookingState | null>(null);

export const SERVICE_FIELD_ID = "service";

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [service, setService] = useState<ServiceId | "">("");
  const [neighborhood, setNeighborhood] = useState("");

  const chooseService = useCallback((next: ServiceId) => {
    setService(next);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById("agendamento-form")
      ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    window.setTimeout(
      () => document.getElementById(SERVICE_FIELD_ID)?.focus({ preventScroll: true }),
      reduceMotion ? 0 : 600,
    );
  }, []);

  const value = useMemo(
    () => ({ service, setService, neighborhood, setNeighborhood, chooseService }),
    [service, neighborhood, chooseService],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking precisa estar dentro de <BookingProvider>");
  return ctx;
}

/** Botão que leva ao formulário com um serviço já escolhido. */
export function ChooseServiceButton({
  service,
  ...props
}: Omit<React.ComponentProps<"button">, "onClick" | "type"> & { service: ServiceId }) {
  const { service: selected, chooseService } = useBooking();
  return (
    <button
      type="button"
      data-selected={selected === service ? "" : undefined}
      onClick={() => chooseService(service)}
      {...props}
    />
  );
}
