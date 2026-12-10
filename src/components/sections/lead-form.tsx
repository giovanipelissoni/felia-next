"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Select } from "@base-ui/react/select";
import { CheckCircle2Icon, CheckIcon, ChevronDownIcon, SendIcon } from "lucide-react";
import { SERVICE_FIELD_ID, useBooking } from "@/components/booking-context";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cities, services, shifts, whatsappLink, type ServiceId } from "@/content/site";
import { cn } from "@/lib/utils";

type Fields = {
  tutorName: string;
  whatsapp: string;
  city: string;
  catName: string;
  date: string;
  shift: string;
  notes: string;
};

type FieldKey = keyof Fields | "neighborhood" | "service";
type Errors = Partial<Record<FieldKey, string>>;

const initialFields: Fields = {
  tutorName: "",
  whatsapp: "",
  city: cities[0],
  catName: "",
  date: "",
  shift: shifts[0].value,
  notes: "",
};

const fieldClass =
  "h-12 rounded-[14px] border-input bg-cream px-3.5 text-base text-ink transition-colors duration-200 focus-visible:border-petrol focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-petrol/14 md:text-base";

function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  if (d.length > 10) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length > 6) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  if (d.length > 2) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length > 0) return `(${d}`;
  return "";
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d}/${m}/${y}` : "A combinar";
}

export function LeadForm() {
  const { service, setService, neighborhood, setNeighborhood } = useBooking();
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<Errors>({});
  const [sentLink, setSentLink] = useState<string | null>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const formId = useId();

  useEffect(() => {
    // Bloqueia datas passadas. Calculado no navegador para usar o fuso do visitante.
    if (!dateRef.current) return;
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    dateRef.current.min = now.toISOString().slice(0, 10);
  }, [sentLink]);

  useEffect(() => {
    if (sentLink) successRef.current?.focus();
  }, [sentLink]);

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const ids = (key: FieldKey) => ({
    id: key === "service" ? SERVICE_FIELD_ID : `${formId}-${key}`,
    errorId: `${formId}-${key}-error`,
  });

  function validate(): Errors {
    const e: Errors = {};
    if (!fields.tutorName.trim()) e.tutorName = "Informe seu nome.";
    if (fields.whatsapp.replace(/\D/g, "").length < 10) e.whatsapp = "Informe um WhatsApp com DDD.";
    if (!neighborhood.trim()) e.neighborhood = "Informe o bairro.";
    if (!fields.catName.trim()) e.catName = "Informe o nome do gato.";
    if (!service) e.service = "Escolha um serviço.";
    return e;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    const firstInvalid = (Object.keys(found) as FieldKey[])[0];
    if (firstInvalid) {
      document.getElementById(ids(firstInvalid).id)?.focus();
      return;
    }

    const message = [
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

    setSentLink(whatsappLink(message));
  }

  function reset() {
    setFields(initialFields);
    setService("");
    setNeighborhood("");
    setErrors({});
    setSentLink(null);
  }

  if (sentLink) {
    return (
      <div className="grid justify-items-center gap-4 py-6 text-center" role="status">
        <span className="grid size-12 place-items-center rounded-full bg-aqua-soft text-petrol">
          <CheckCircle2Icon className="size-6" strokeWidth={1.5} aria-hidden />
        </span>
        <p className="font-mono text-[0.72rem] tracking-[0.16em] text-rose-text uppercase">
          Pré-agendamento preparado
        </p>
        <h3
          ref={successRef}
          tabIndex={-1}
          className="font-serif text-[34px] leading-tight font-normal text-petrol-deep outline-none"
        >
          Ficha pronta!
        </h3>
        <p className="max-w-[44ch] text-base leading-[1.65] text-ink-soft">
          Obrigado, <strong className="font-semibold text-ink">{fields.tutorName.trim()}</strong>!
          Toque abaixo para enviar a ficha de{" "}
          <strong className="font-semibold text-ink">{fields.catName.trim()}</strong> ({service}) no
          WhatsApp das profissionais.
        </p>
        <a
          href={sentLink}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ size: "pill-lg" }), "mt-2 w-full")}
        >
          Confirmar no WhatsApp
        </a>
        <Button type="button" variant="ghost" size="pill" className="w-full text-ink-soft" onClick={reset}>
          Preencher outra ficha
        </Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-5">
      <div className="mb-1">
        <p className="mb-1.5 font-mono text-[0.72rem] tracking-[0.16em] text-rose-text uppercase">
          Pré-agendamento
        </p>
        <h3 className="font-serif text-[30px] leading-[1.15] font-normal text-petrol-deep">
          Ficha de pré-agendamento
        </h3>
        <p className="mt-1 text-sm text-ink-soft">Campos com * são obrigatórios.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Seu nome *" error={errors.tutorName} {...ids("tutorName")}>
          {(p) => (
            <Input
              {...p}
              className={fieldClass}
              autoComplete="name"
              placeholder="Ex: Ana Clara Rodrigues"
              value={fields.tutorName}
              onChange={(e) => set("tutorName", e.target.value)}
            />
          )}
        </Field>

        <Field label="WhatsApp *" error={errors.whatsapp} {...ids("whatsapp")}>
          {(p) => (
            <Input
              {...p}
              className={fieldClass}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="(11) 98765-4321"
              value={fields.whatsapp}
              onChange={(e) => set("whatsapp", formatPhone(e.target.value))}
            />
          )}
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Cidade *" {...ids("city")}>
          {(p) => (
            <EditorialSelect
              {...p}
              value={fields.city}
              onValueChange={(next) => set("city", next)}
              options={cities.map((c) => ({ value: c, label: c }))}
            />
          )}
        </Field>
        <Field label="Bairro *" error={errors.neighborhood} {...ids("neighborhood")}>
          {(p) => (
            <Input
              {...p}
              className={fieldClass}
              placeholder="Ex: Bosque Maia"
              autoComplete="address-level3"
              value={neighborhood}
              onChange={(e) => {
                setNeighborhood(e.target.value);
                if (errors.neighborhood) setErrors((er) => ({ ...er, neighborhood: undefined }));
              }}
            />
          )}
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nome do(s) gato(s) *" error={errors.catName} {...ids("catName")}>
          {(p) => (
            <Input
              {...p}
              className={fieldClass}
              placeholder="Ex: Mingau e Nina"
              value={fields.catName}
              onChange={(e) => set("catName", e.target.value)}
            />
          )}
        </Field>
        <Field label="Serviço *" error={errors.service} {...ids("service")}>
          {(p) => (
            <EditorialSelect
              {...p}
              value={service}
              placeholder="Selecione…"
              onValueChange={(next) => {
                setService(next as ServiceId);
                if (errors.service) setErrors((er) => ({ ...er, service: undefined }));
              }}
              options={services.map((s) => ({ value: s.id, label: s.label }))}
            />
          )}
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Data de preferência" {...ids("date")}>
          {(p) => (
            <Input
              {...p}
              ref={dateRef}
              className={fieldClass}
              type="date"
              value={fields.date}
              onChange={(e) => set("date", e.target.value)}
            />
          )}
        </Field>
        <Field label="Melhor período" {...ids("shift")}>
          {(p) => (
            <EditorialSelect
              {...p}
              value={fields.shift}
              onValueChange={(next) => set("shift", next)}
              options={shifts.map((s) => ({ value: s.value, label: s.label }))}
            />
          )}
        </Field>
      </div>

      <Field label="Conte mais sobre seu gato" {...ids("notes")}>
        {(p) => (
          <Textarea
            {...p}
            rows={3}
            className={cn(fieldClass, "h-auto min-h-24 py-3")}
            placeholder="Ex: Ele é assustado com estranhos e toma remédio todo dia."
            value={fields.notes}
            onChange={(e) => set("notes", e.target.value)}
          />
        )}
      </Field>

      <Button type="submit" size="pill-lg" className="w-full">
        <SendIcon aria-hidden strokeWidth={1.5} />
        Enviar pré-agendamento
      </Button>
      <p className="text-center text-[13px] text-ink-soft">
        Seus dados são usados somente para este atendimento.
      </p>
    </form>
  );
}

type FieldA11yProps = { id: string; "aria-invalid"?: true; "aria-describedby"?: string };

function Field({
  label,
  id,
  errorId,
  error,
  children,
}: {
  label: string;
  id: string;
  errorId: string;
  error?: string;
  children: (props: FieldA11yProps) => React.ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id} className="text-sm font-medium text-petrol-deep">
        {label}
      </Label>
      {children({ id, ...(error ? { "aria-invalid": true, "aria-describedby": errorId } : {}) })}
      {error && (
        <p id={errorId} className="text-[13px] font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function EditorialSelect({
  id,
  value,
  onValueChange,
  options,
  placeholder,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
}: FieldA11yProps & {
  value: string;
  onValueChange: (value: string) => void;
  options: readonly { value: string; label: string }[];
  placeholder?: string;
}) {
  return (
    <Select.Root
      value={value || null}
      items={options}
      onValueChange={(next) => {
        if (typeof next === "string") onValueChange(next);
      }}
    >
      <Select.Trigger
        id={id}
        aria-invalid={ariaInvalid}
        aria-describedby={ariaDescribedBy}
        className="flex h-12 w-full items-center justify-between gap-2 rounded-[14px] border border-input bg-cream px-3.5 text-left text-base text-ink outline-none transition-colors duration-200 focus-visible:border-petrol focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-petrol/14 aria-invalid:border-destructive data-popup-open:border-petrol data-popup-open:bg-white"
      >
        <Select.Value
          placeholder={placeholder}
          className="truncate data-placeholder:text-ink-soft"
        />
        <Select.Icon className="shrink-0 text-petrol">
          <ChevronDownIcon aria-hidden strokeWidth={1.5} className="size-4" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={6} alignItemWithTrigger={false} className="z-50">
          <Select.Popup className="max-h-72 min-w-[var(--anchor-width)] overflow-y-auto rounded-2xl border border-border bg-white p-1.5 shadow-soft outline-none">
            <Select.List className="grid gap-0.5">
              {options.map((opt) => (
                <Select.Item
                  key={opt.value}
                  value={opt.value}
                  className="flex min-h-[42px] cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-[15px] text-ink outline-none select-none data-highlighted:bg-aqua-soft data-highlighted:text-petrol-deep data-selected:font-medium data-selected:text-petrol-deep"
                >
                  <Select.ItemText>{opt.label}</Select.ItemText>
                  <Select.ItemIndicator className="shrink-0 text-petrol">
                    <CheckIcon aria-hidden strokeWidth={1.75} className="size-4" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}
