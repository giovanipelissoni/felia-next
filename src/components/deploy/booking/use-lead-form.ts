"use client";

import { useState } from "react";
import { useBooking } from "@/components/booking-context";
import { cities, priorityNeighborhoods, shifts, whatsappLink } from "@/content/site";

/**
 * Lógica da ficha de pré-agendamento do /mescla: campos, validação e a mensagem
 * do WhatsApp (mesmo formato da ficha original).
 */
export type Fields = {
  tutorName: string;
  whatsapp: string;
  city: string;
  catName: string;
  date: string;
  shift: string;
  notes: string;
};

export type FieldKey = keyof Fields | "neighborhood" | "service";
export type Errors = Partial<Record<FieldKey, string>>;

const initialFields: Fields = {
  tutorName: "",
  whatsapp: "",
  city: cities[0],
  catName: "",
  date: "",
  shift: shifts[0].value,
  notes: "",
};

export function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  if (d.length > 10) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length > 6) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  if (d.length > 2) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length > 0) return `(${d}`;
  return "";
}

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d}/${m}/${y}` : "A combinar";
}

const rules: Record<Exclude<FieldKey, "city" | "date" | "shift" | "notes">, string> = {
  catName: "Informe o nome do gato.",
  service: "Escolha um serviço.",
  neighborhood: "Informe o bairro.",
  tutorName: "Informe seu nome.",
  whatsapp: "Informe um WhatsApp com DDD.",
};

export function useLeadForm() {
  const { service, setService, neighborhood, setNeighborhood } = useBooking();
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<Errors>({});
  const [sentLink, setSentLink] = useState<string | null>(null);

  /** onFocus do campo de data: bloqueia datas passadas, no fuso do visitante. */
  const applyMinDate = (e: React.FocusEvent<HTMLInputElement>) => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    e.currentTarget.min = now.toISOString().slice(0, 10);
  };

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const clearError = (key: FieldKey) => {
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  /** Valida só as chaves pedidas (útil em fichas por etapas). Devolve os erros encontrados. */
  function validate(keys: (keyof typeof rules)[] = Object.keys(rules) as (keyof typeof rules)[]): Errors {
    const found: Errors = {};
    for (const key of keys) {
      const ok =
        key === "service" ? Boolean(service)
        : key === "neighborhood" ? Boolean(neighborhood.trim())
        : key === "whatsapp" ? fields.whatsapp.replace(/\D/g, "").length >= 10
        : Boolean(fields[key].trim());
      if (!ok) found[key] = rules[key];
    }
    setErrors((e) => {
      const next = { ...e };
      for (const key of keys) next[key] = found[key];
      return next;
    });
    return found;
  }

  function buildMessage() {
    return [
      "🐾 *PRÉ-AGENDAMENTO FELIA* 🐾",
      "",
      `👤 *Tutor(a):* ${fields.tutorName.trim()}`,
      `📱 *WhatsApp:* ${fields.whatsapp}`,
      `📍 *Endereço:* ${neighborhood.trim()} - ${fields.city}`,
      `🐱 *Gato(s):* ${fields.catName.trim()}`,
      `🩺 *Serviço:* ${service}`,
      `🗓️ *Data desejada:* ${formatDate(fields.date)}`,
      `⏰ *Período:* ${fields.shift}`,
      fields.notes.trim() ? `📝 *Observações:* ${fields.notes.trim()}` : "",
      "",
      "_Olá Dra. Gabriella e Giovana, preenchi a ficha no site da FELIA e gostaria de confirmar este agendamento!_",
    ]
      .filter((line, i, all) => line !== "" || all[i - 1] !== "")
      .join("\n");
  }

  /** Valida tudo. Se estiver certo, guarda e devolve o link do WhatsApp; senão, devolve null. */
  function submit(): { link: string | null; errors: Errors } {
    const found = validate();
    if (Object.keys(found).some((k) => found[k as FieldKey])) return { link: null, errors: found };
    const link = whatsappLink(buildMessage());
    setSentLink(link);
    return { link, errors: {} };
  }

  /**
   * Atalho de bairro. Bairro de Guarulhos: preenche o bairro e a cidade.
   * Zona Norte/Leste de SP ou "Outro bairro": acerta a cidade e deixa o bairro para o
   * tutor digitar. Devolve true quando o campo de bairro precisa ser preenchido à mão.
   */
  function pickNeighborhood(value: string): boolean {
    clearError("neighborhood");
    if ((priorityNeighborhoods as readonly string[]).includes(value)) {
      setNeighborhood(value);
      setFields((f) => ({ ...f, city: "Guarulhos" }));
      return false;
    }
    const city =
      value === "Zona Norte SP" ? "São Paulo - Zona Norte"
      : value === "Zona Leste SP" ? "São Paulo - Zona Leste"
      : null;
    if (city) setFields((f) => ({ ...f, city }));
    setNeighborhood("");
    return true;
  }

  function reset() {
    setFields(initialFields);
    setService("");
    setNeighborhood("");
    setErrors({});
    setSentLink(null);
  }

  return {
    fields, set, errors, clearError, validate, submit, reset, buildMessage, sentLink, applyMinDate,
    service, setService, neighborhood, setNeighborhood, pickNeighborhood,
  };
}
