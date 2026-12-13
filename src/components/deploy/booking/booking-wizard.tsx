"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, MessageCircleIcon, SendIcon } from "lucide-react";
import { SERVICE_FIELD_ID } from "@/components/booking-context";
import { Button } from "@/components/deploy/button";
import { Reveal } from "@/components/deploy/reveal";
import { Container, Section, SectionLead, SectionTitle } from "@/components/deploy/section";
import { SplitLines } from "@/components/motion/split-lines";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { bookingUi, cities, services, shifts, whatsappLink, type ServiceId } from "@/content/site";
import { cn } from "@/lib/utils";
import { CoverageCheck } from "./coverage-check";
import { Field, NativeSelect, NeighborhoodChips, SuccessCard, fieldClass } from "./ui";
import { formatPhone, useLeadForm, type FieldKey } from "./use-lead-form";

// Contato primeiro (dez/2026): nome e WhatsApp são o lead; o resto detalha a visita.
const stepKeys: ("catName" | "service" | "neighborhood" | "tutorName" | "whatsapp")[][] = [
  ["tutorName", "whatsapp"],
  ["catName", "service"],
  ["neighborhood"],
];
const SERVICE_STEP = 1;

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

/**
 * Agendamento do /mescla · "Ficha em 3 etapas" (opção A, escolhida em dez/2026).
 * A ficha vira um passo a passo curto, com a checagem de bairro dentro dela.
 * Referências 21st: Wizard Steps (@ddoemonn) e Multi-Step Setup Wizard (@olewandowski1).
 */
export function BookingWizard() {
  const form = useLeadForm();
  const { fields, set, errors, clearError, service, setService, neighborhood, setNeighborhood } = form;
  const [step, setStep] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    // Ao trocar de etapa (não no carregamento), leva o foco para o título da etapa.
    if (moved.current) headingRef.current?.focus();
  }, [step]);

  const fieldId = (key: FieldKey) => (key === "service" ? SERVICE_FIELD_ID : `wizard-${key}`);

  function next() {
    const found = form.validate(stepKeys[step]);
    const first = stepKeys[step].find((k) => found[k]);
    if (first) {
      document.getElementById(fieldId(first))?.focus();
      return;
    }
    if (step < 2) {
      moved.current = true;
      setStep(step + 1);
      return;
    }
    // Pelo "Alterar" do serviço dá para pular etapas: se faltar algo antes, volta até lá.
    const { errors: missing } = form.submit();
    const back = stepKeys.findIndex((keys) => keys.some((k) => missing[k]));
    if (back >= 0) {
      moved.current = true;
      setStep(back);
    }
  }

  return (
    // Fundo petróleo (dez/2026): o momento de decisão da página, com a ficha branca em destaque.
    <Section id="agendamento" data-surface="dark" className="bg-petrol-deep text-cream">
      <Reveal />
      <CoverageCheck />
      <Container className="grid items-start gap-[clamp(32px,5vw,72px)] lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-24">
          <div data-reveal>
            <SectionTitle data-split className="text-balance text-cream">
              <SplitLines text={bookingUi.title} />
            </SectionTitle>
            <SectionLead className="text-pretty text-cream/80">{bookingUi.lead}</SectionLead>
          </div>

          <ol className="mt-8 grid gap-1 max-lg:hidden">
            {bookingUi.wizardSteps.map((s, i) => {
              const done = form.sentLink ? true : i < step;
              const current = !form.sentLink && i === step;
              return (
                // O fundo da etapa atual fica num div interno: o data-reveal usa a transição do próprio li.
                <li key={s.title} data-reveal style={delay(150 + i * 90)} aria-current={current ? "step" : undefined}>
                  <div
                    className={cn(
                      "flex items-start gap-4 rounded-2xl px-4 py-3.5 transition-colors duration-300 motion-reduce:transition-none",
                      current && "bg-cream/10",
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "grid size-9 shrink-0 place-items-center rounded-full font-serif text-lg font-medium tabular-nums transition-colors duration-300 motion-reduce:transition-none",
                        done
                          ? "bg-cream text-petrol-deep"
                          : current
                            ? "bg-rose text-petrol-deep"
                            : "text-cream ring-1 ring-cream/35",
                      )}
                    >
                      {done ? <CheckIcon className="size-4" strokeWidth={2.5} /> : i + 1}
                    </span>
                    <span>
                      <strong className="block font-serif text-[22px] leading-tight font-medium text-cream">{s.title}</strong>
                      <span className="text-[15px] text-pretty text-cream/75">{s.text}</span>
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>

          <div data-reveal style={delay(450)}>
            <a
              href={whatsappLink(bookingUi.whatsappHello)}
              data-cta="agendamento-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-sm text-[15px] font-medium text-cream underline decoration-cream/40 underline-offset-4 transition-colors hover:decoration-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream focus-visible:outline-solid"
            >
              <MessageCircleIcon aria-hidden className="size-[18px]" />
              {bookingUi.whatsappTitle} {bookingUi.whatsappCta}
            </a>
          </div>
        </div>

        <div
          id="agendamento-form"
          data-reveal
          style={delay(200)}
          className="scroll-mt-24 rounded-[24px] bg-white text-ink p-[clamp(22px,4vw,44px)] shadow-soft"
        >
          {form.sentLink ? (
            <SuccessCard
              link={form.sentLink}
              tutorName={fields.tutorName.trim()}
              catName={fields.catName.trim()}
              service={service}
              onReset={() => { form.reset(); moved.current = false; setStep(0); }}
            />
          ) : (
            <form noValidate onSubmit={(e) => { e.preventDefault(); next(); }} className="grid gap-5">
              <div>
                <div className="flex items-center justify-between text-[13px] font-medium text-ink-soft">
                  <span className="tabular-nums">Etapa {step + 1} de 3</span>
                  <span className="text-rose-text">{bookingUi.required}</span>
                </div>
                <div className="mt-2.5 flex gap-1.5" aria-hidden>
                  {[0, 1, 2].map((i) => (
                    <span key={i} className={cn("h-1.5 flex-1 rounded-full transition-colors motion-reduce:transition-none", i <= step ? "bg-petrol" : "bg-petrol/15")} />
                  ))}
                </div>
                <div key={step} className="felia-step-in">
                  <h3 ref={headingRef} tabIndex={-1} className="mt-5 font-serif text-[30px] leading-tight font-medium text-petrol-deep outline-none">
                    {bookingUi.wizardSteps[step].title}
                  </h3>
                  <p className="text-[15px] text-ink-soft">{bookingUi.wizardSteps[step].text}</p>
                </div>
              </div>

              {step !== SERVICE_STEP && service && (
                // Confirma o serviço escolhido na lista de Serviços. Na última etapa, recebe o foco
                // quando o tutor escolhe outro serviço com a ficha já avançada.
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl bg-cream px-4 py-2.5 text-[15px] text-ink">
                  <span className="text-ink-soft">Serviço:</span>
                  <strong className="font-semibold text-petrol-deep">{services.find((s) => s.id === service)?.label}</strong>
                  <button
                    type="button"
                    id={step === 2 ? SERVICE_FIELD_ID : undefined}
                    onClick={() => { moved.current = true; setStep(SERVICE_STEP); }}
                    className="ml-auto min-h-11 cursor-pointer rounded-sm px-1 text-[14px] font-medium text-petrol underline decoration-petrol/40 underline-offset-4 transition-colors hover:decoration-petrol focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-petrol"
                  >
                    Alterar
                  </button>
                </p>
              )}

              {step === 0 && (
                <div className="felia-step-in grid gap-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Seu nome *" id={fieldId("tutorName")} error={errors.tutorName}>
                      {(p) => (
                        <Input {...p} className={fieldClass} autoComplete="name" placeholder="Ex: Ana Clara Rodrigues"
                          value={fields.tutorName} onChange={(e) => set("tutorName", e.target.value)} />
                      )}
                    </Field>
                    <Field label="WhatsApp *" id={fieldId("whatsapp")} error={errors.whatsapp}>
                      {(p) => (
                        <Input {...p} className={fieldClass} type="tel" inputMode="tel" autoComplete="tel" placeholder="(11) 98765-4321"
                          value={fields.whatsapp} onChange={(e) => set("whatsapp", formatPhone(e.target.value))} />
                      )}
                    </Field>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="felia-step-in grid gap-5">
                  <Field label="Nome do(s) gato(s) *" id={fieldId("catName")} error={errors.catName}>
                    {(p) => (
                      <Input {...p} className={fieldClass} placeholder="Ex: Mingau e Nina"
                        value={fields.catName} onChange={(e) => set("catName", e.target.value)} />
                    )}
                  </Field>
                  <fieldset className="grid gap-2">
                    <legend className="mb-1.5 text-sm font-medium text-ink">Serviço *</legend>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {services.map((s, i) => {
                        const checked = service === s.id;
                        const carriesId = checked || (!service && i === 0);
                        return (
                          <label
                            key={s.id}
                            className={cn(
                              "group flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-[15px] transition-[background-color,color,border-color,translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-petrol has-focus-visible:ring-4 has-focus-visible:ring-petrol/15 motion-reduce:hover:translate-y-0",
                              checked
                                ? "border-petrol-deep bg-petrol-deep text-cream"
                                : "border-petrol/25 bg-cream text-ink hover:-translate-y-px hover:border-petrol-deep hover:bg-petrol-deep hover:text-cream",
                            )}
                          >
                            <input
                              type="radio"
                              name="wizard-service"
                              value={s.id}
                              id={carriesId ? SERVICE_FIELD_ID : undefined}
                              checked={checked}
                              aria-describedby={errors.service ? "wizard-service-error" : undefined}
                              onChange={() => { setService(s.id as ServiceId); clearError("service"); }}
                              className={cn(
                                "size-4 shrink-0",
                                checked ? "accent-rose" : "accent-petrol group-hover:accent-rose",
                              )}
                            />
                            {s.label}
                          </label>
                        );
                      })}
                    </div>
                    {errors.service && (
                      <p id="wizard-service-error" role="alert" className="text-[13px] font-medium text-destructive">
                        {errors.service}
                      </p>
                    )}
                  </fieldset>
                </div>
              )}

              {step === 2 && (
                <div className="felia-step-in grid gap-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Cidade *" id={fieldId("city")}>
                      {(p) => (
                        <NativeSelect {...p} value={fields.city} onChange={(e) => set("city", e.target.value)}>
                          {cities.map((c) => <option key={c} value={c}>{c}</option>)}
                        </NativeSelect>
                      )}
                    </Field>
                    <Field label="Bairro *" id={fieldId("neighborhood")} error={errors.neighborhood}>
                      {(p) => (
                        <Input {...p} className={fieldClass} placeholder="Digite ou toque abaixo" autoComplete="address-level3"
                          value={neighborhood} onChange={(e) => { setNeighborhood(e.target.value); clearError("neighborhood"); }} />
                      )}
                    </Field>
                  </div>
                  <NeighborhoodChips
                    value={neighborhood}
                    city={fields.city}
                    onPick={(v) => {
                      if (form.pickNeighborhood(v)) document.getElementById(fieldId("neighborhood"))?.focus();
                    }}
                  />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Data de preferência" id={fieldId("date")}>
                      {(p) => (
                        <Input {...p} className={fieldClass} type="date" onFocus={form.applyMinDate}
                          value={fields.date} onChange={(e) => set("date", e.target.value)} />
                      )}
                    </Field>
                    <Field label="Melhor período" id={fieldId("shift")}>
                      {(p) => (
                        <NativeSelect {...p} value={fields.shift} onChange={(e) => set("shift", e.target.value)}>
                          {shifts.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                        </NativeSelect>
                      )}
                    </Field>
                  </div>
                  <Field label="Conte mais sobre seu gato" id={fieldId("notes")}>
                    {(p) => (
                      <Textarea {...p} rows={3} className={cn(fieldClass, "h-auto min-h-24 py-3")}
                        placeholder="Ex: Ele é assustado com estranhos e toma remédio todo dia."
                        value={fields.notes} onChange={(e) => set("notes", e.target.value)} />
                    )}
                  </Field>
                  <dl className="grid gap-x-6 gap-y-2 rounded-2xl bg-cream px-5 py-4 text-[15px] sm:grid-cols-2">
                    <div><dt className="text-[13px] text-ink-soft">Tutor(a)</dt><dd className="font-medium text-petrol-deep">{fields.tutorName} · {fields.whatsapp}</dd></div>
                    <div><dt className="text-[13px] text-ink-soft">Gato</dt><dd className="font-medium text-petrol-deep">{fields.catName}</dd></div>
                  </dl>
                </div>
              )}

              <div className="flex items-center gap-3 pt-1">
                {step > 0 && (
                  <Button type="button" variant="outline-brand" size="pill" onClick={() => setStep(step - 1)} aria-label="Voltar para a etapa anterior">
                    <ArrowLeftIcon
                      aria-hidden
                      strokeWidth={1.5}
                      className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/button:-translate-x-1 motion-reduce:transition-none"
                    />
                    <span className="max-sm:sr-only">Voltar</span>
                  </Button>
                )}
                <Button type="submit" size="pill" className="flex-1" data-cta={step < 2 ? `ficha-etapa-${step + 1}` : "ficha-enviar"}>
                  {step < 2 ? (
                    <>
                      Continuar
                      <ArrowRightIcon
                        aria-hidden
                        strokeWidth={1.5}
                        className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/button:translate-x-1 motion-reduce:transition-none"
                      />
                    </>
                  ) : (
                    <>
                      <SendIcon aria-hidden strokeWidth={1.5} /> {bookingUi.submit}
                    </>
                  )}
                </Button>
              </div>
              {step === 0 && <p className="text-center text-[13px] text-ink-soft">{bookingUi.privacy}</p>}
            </form>
          )}
        </div>
      </Container>
    </Section>
  );
}
