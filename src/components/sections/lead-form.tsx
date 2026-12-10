"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDownIcon, SendIcon } from "lucide-react";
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
  "h-12 rounded-xl border-input bg-cream px-3.5 text-base md:text-base focus-visible:border-petrol focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-petrol/15";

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
      <div className="grid gap-3.5 text-center" role="status">
        <h3 ref={successRef} tabIndex={-1} className="font-serif text-[32px] font-semibold text-petrol-deep outline-none">
          Ficha pronta!
        </h3>
        <p className="text-ink-soft">
          Obrigado, <strong className="text-ink">{fields.tutorName.trim()}</strong>! Toque abaixo para
          enviar a ficha de <strong className="text-ink">{fields.catName.trim()}</strong> ({service}) no
          WhatsApp das profissionais.
        </p>
        <a
          href={sentLink}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ size: "pill-lg" }), "w-full")}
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
    <form noValidate onSubmit={handleSubmit} className="grid gap-[18px]">
      <div className="mb-1.5">
        <h3 className="font-serif text-[30px] font-semibold text-petrol-deep">Ficha de pré-agendamento</h3>
        <p className="mt-0.5 text-sm text-ink-soft">Campos com * são obrigatórios.</p>
      </div>

      <Field label="Seu nome *" error={errors.tutorName} {...ids("tutorName")}>
        {(p) => (
          <Input {...p} className={fieldClass} autoComplete="name" placeholder="Ex: Ana Clara Rodrigues"
            value={fields.tutorName} onChange={(e) => set("tutorName", e.target.value)} />
        )}
      </Field>

      <Field label="WhatsApp *" error={errors.whatsapp} {...ids("whatsapp")}>
        {(p) => (
          <Input {...p} className={fieldClass} type="tel" inputMode="tel" autoComplete="tel" placeholder="(11) 98765-4321"
            value={fields.whatsapp} onChange={(e) => set("whatsapp", formatPhone(e.target.value))} />
        )}
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Cidade *" {...ids("city")}>
          {(p) => (
            <NativeSelect {...p} value={fields.city} onChange={(e) => set("city", e.target.value)}>
              {cities.map((c) => <option key={c} value={c}>{c}</option>)}
            </NativeSelect>
          )}
        </Field>
        <Field label="Bairro *" error={errors.neighborhood} {...ids("neighborhood")}>
          {(p) => (
            <Input {...p} className={fieldClass} placeholder="Ex: Centro" autoComplete="address-level3"
              value={neighborhood}
              onChange={(e) => {
                setNeighborhood(e.target.value);
                if (errors.neighborhood) setErrors((er) => ({ ...er, neighborhood: undefined }));
              }} />
          )}
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nome do(s) gato(s) *" error={errors.catName} {...ids("catName")}>
          {(p) => (
            <Input {...p} className={fieldClass} placeholder="Ex: Mingau e Nina"
              value={fields.catName} onChange={(e) => set("catName", e.target.value)} />
          )}
        </Field>
        <Field label="Serviço *" error={errors.service} {...ids("service")}>
          {(p) => (
            <NativeSelect {...p} value={service}
              onChange={(e) => {
                setService(e.target.value as ServiceId);
                if (errors.service) setErrors((er) => ({ ...er, service: undefined }));
              }}>
              <option value="" disabled>Selecione…</option>
              {services.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </NativeSelect>
          )}
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Data de preferência" {...ids("date")}>
          {(p) => (
            <Input {...p} ref={dateRef} className={fieldClass} type="date"
              value={fields.date} onChange={(e) => set("date", e.target.value)} />
          )}
        </Field>
        <Field label="Melhor período" {...ids("shift")}>
          {(p) => (
            <NativeSelect {...p} value={fields.shift} onChange={(e) => set("shift", e.target.value)}>
              {shifts.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </NativeSelect>
          )}
        </Field>
      </div>

      <Field label="Conte mais sobre seu gato" {...ids("notes")}>
        {(p) => (
          <Textarea {...p} rows={3} className={cn(fieldClass, "h-auto min-h-24 py-3")}
            placeholder="Ex: Ele é assustado com estranhos; ou vou viajar de 15 a 20 e preciso de 1 visita por dia."
            value={fields.notes} onChange={(e) => set("notes", e.target.value)} />
        )}
      </Field>

      <Button type="submit" size="pill-lg" className="w-full">
        <SendIcon aria-hidden />
        Enviar pré-agendamento
      </Button>
      <p className="text-center text-[13px] text-ink-soft">Seus dados são usados somente para este atendimento.</p>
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
      <Label htmlFor={id} className="text-sm font-medium text-ink">{label}</Label>
      {children({ id, ...(error ? { "aria-invalid": true, "aria-describedby": errorId } : {}) })}
      {error && (
        <p id={errorId} className="text-[13px] font-medium text-destructive">{error}</p>
      )}
    </div>
  );
}

function NativeSelect({ className, ...props }: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        className={cn(
          "h-12 w-full appearance-none rounded-xl border border-input bg-cream pr-10 pl-3.5 text-base text-ink outline-none transition-colors focus-visible:border-petrol focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-petrol/15 aria-invalid:border-destructive",
          className,
        )}
        {...props}
      />
      <ChevronDownIcon aria-hidden className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-petrol" />
    </div>
  );
}
