"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownIcon, MapPinIcon } from "lucide-react";
import { useBooking } from "@/components/booking-context";
import { Bubble, Incoming, Time } from "@/components/chat/chat-ui";
import { chat, onRequestRegions, priorityNeighborhoods } from "@/content/site";
import { cn } from "@/lib/utils";

type Choice = { id: string; label: string; long: string; priority: boolean };

const choices: Choice[] = [
  ...priorityNeighborhoods.map((name) => ({ id: name, label: name, long: name, priority: true })),
  ...onRequestRegions.map((r) => ({ id: r.id, label: r.label, long: r.long, priority: false })),
];

function scrollToForm() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document
    .getElementById("agendamento-form")
    ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}

/**
 * O tutor toca no bairro e a conversa responde na hora: aparece a mensagem
 * dele e a resposta da FELIA, com o bairro já preenchido na ficha.
 */
export function ChatCoverage() {
  const { setNeighborhood } = useBooking();
  const [selected, setSelected] = useState<Choice | null>(null);
  const replyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Leva a resposta para a tela, acima da barra de mensagem fixa.
    if (!selected || !replyRef.current) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    replyRef.current.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  }, [selected]);

  const chip = (choice: Choice) => {
    const active = selected?.id === choice.id;
    return (
      <button
        key={choice.id}
        type="button"
        aria-pressed={active}
        onClick={() => {
          setSelected(choice);
          setNeighborhood(choice.id === "Outro Bairro" ? "" : choice.id);
        }}
        className={cn(
          "min-h-10 rounded-full border px-3.5 text-[14px] font-medium transition-[color,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          active
            ? "border-petrol bg-petrol text-white"
            : "border-petrol/20 bg-aqua-soft text-petrol-deep hover:border-petrol",
        )}
      >
        {choice.label}
      </button>
    );
  };

  return (
    <>
      <Incoming from="felia">
        <Bubble from="felia" first wide time="09:14">
          <p className="flex items-center gap-1.5 font-medium text-petrol-deep">
            <MapPinIcon aria-hidden strokeWidth={1.5} className="size-4 shrink-0 text-petrol" />
            {chat.coverage.priority}
          </p>
          <div role="group" aria-label="Bairros de Guarulhos" className="mt-2.5 flex flex-wrap gap-2">
            {choices.filter((c) => c.priority).map(chip)}
          </div>
          <p className="mt-4 font-medium text-petrol-deep">{chat.coverage.onRequest}</p>
          <div role="group" aria-label="Regiões sob consulta" className="mt-2.5 flex flex-wrap gap-2">
            {choices.filter((c) => !c.priority).map(chip)}
          </div>
          <p className="mt-3 text-[13px] text-ink-soft">{chat.coverage.hint}</p>
        </Bubble>
      </Incoming>

      <div aria-live="polite" className="grid gap-3">
        {selected && (
          <div key={selected.id} ref={replyRef} className="grid gap-3">
            <div className="flex justify-end">
              <div className="max-w-[min(88%,30rem)] rounded-[20px] rounded-tr-md bg-petrol px-4 pt-2.5 pb-2 text-white shadow-[0_1px_1.5px_rgb(24_50_64/0.12)] felia-reveal">
                <p>
                  {selected.id === "Outro Bairro" ? "Moro em outro bairro." : `Moro em ${selected.long}.`}
                </p>
                <Time time="09:15" read className="text-white/75" />
              </div>
            </div>
            <Incoming from="felia">
              <Bubble
                from="felia"
                first
                time="09:15"
                reveal="now"
                style={{ animationDelay: "350ms" }}
              >
                <p>
                  {selected.priority ? (
                    <>
                      <strong className="font-semibold text-petrol-deep">{selected.long}</strong> está
                      na nossa rota prioritária, com consultas e cat sitting todos os dias.
                    </>
                  ) : (
                    <>
                      Atendemos{" "}
                      <strong className="font-semibold text-petrol-deep">
                        {selected.id === "Outro Bairro" ? "outros bairros" : selected.long}
                      </strong>{" "}
                      sob consulta de rota. Mande a ficha que a gente confirma a disponibilidade.
                    </>
                  )}
                </p>
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="mt-2 inline-flex min-h-10 items-center gap-1.5 text-[15px] font-medium text-petrol underline decoration-petrol/35 underline-offset-4 hover:decoration-petrol"
                >
                  Preencher a ficha
                  <ArrowDownIcon aria-hidden strokeWidth={1.5} className="size-4" />
                </button>
              </Bubble>
            </Incoming>
          </div>
        )}
      </div>
    </>
  );
}
