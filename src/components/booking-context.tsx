"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { cities, priorityNeighborhoods, type ServiceId } from "@/content/site";

type BookingState = {
  service: ServiceId | "";
  setService: (service: ServiceId | "") => void;
  neighborhood: string;
  setNeighborhood: (value: string) => void;
  city: string;
  setCity: (value: string) => void;
  /**
   * Atalho de bairro (bloco "Atendemos no seu bairro?" e a ficha). Bairro de Guarulhos:
   * preenche o bairro e a cidade. Zona Norte/Leste de SP ou "Outro bairro": acerta a cidade
   * e deixa o bairro para o tutor digitar. Devolve true quando o bairro precisa ser digitado.
   */
  pickArea: (value: string) => boolean;
  /** Seleciona o serviço no formulário, rola até o agendamento e foca o campo. */
  chooseService: (service: ServiceId) => void;
};

const BookingContext = createContext<BookingState | null>(null);

export const SERVICE_FIELD_ID = "service";

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [service, setService] = useState<ServiceId | "">("");
  const [neighborhood, setNeighborhood] = useState("");
  const [city, setCity] = useState<string>(cities[0]);

  const pickArea = useCallback((value: string) => {
    if ((priorityNeighborhoods as readonly string[]).includes(value)) {
      setNeighborhood(value);
      setCity("Guarulhos");
      return false;
    }
    if (value === "Zona Norte SP") setCity("São Paulo - Zona Norte");
    if (value === "Zona Leste SP") setCity("São Paulo - Zona Leste");
    setNeighborhood("");
    return true;
  }, []);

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
    () => ({ service, setService, neighborhood, setNeighborhood, city, setCity, pickArea, chooseService }),
    [service, neighborhood, city, pickArea, chooseService],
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
      data-cta="escolher-servico"
      data-cta-value={service}
      onClick={() => chooseService(service)}
      {...props}
    />
  );
}
