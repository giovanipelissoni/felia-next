import Image from "next/image";
import { CheckCheckIcon } from "lucide-react";
import emblem from "@/assets/logo-felia-emblem.png";
import { cn } from "@/lib/utils";

/** Quem fala na conversa: a marca, a Dra. Gabriella ou a Giovana. */
export type Sender = "felia" | "vet" | "care";

export const senders: Record<Sender, { name: string; initials: string; tone: string; label: string }> = {
  felia: { name: "FELIA", initials: "F", tone: "bg-white", label: "text-petrol" },
  vet: { name: "Dra. Gabriella", initials: "GP", tone: "bg-aqua text-petrol-deep", label: "text-petrol" },
  care: { name: "Giovana", initials: "GM", tone: "bg-blush text-petrol-deep", label: "text-rose-text" },
};

const bubbleShadow = "shadow-[0_1px_1.5px_rgb(24_50_64/0.12)]";

export function Avatar({ from, className }: { from: Sender; className?: string }) {
  const s = senders[from];
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-8 shrink-0 place-items-center overflow-hidden rounded-full text-[12px] font-semibold ring-1 ring-border",
        s.tone,
        className,
      )}
    >
      {from === "felia" ? (
        <Image src={emblem} alt="" sizes="32px" className="h-auto w-[72%]" />
      ) : (
        s.initials
      )}
    </span>
  );
}

/** Grupo de mensagens recebidas de uma mesma pessoa. */
export function Incoming({ from, children }: { from: Sender; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2 sm:gap-2.5">
      <Avatar from={from} className="mt-0.5" />
      <div className="grid min-w-0 flex-1 justify-items-start gap-1.5">{children}</div>
    </div>
  );
}

export function Bubble({
  from,
  first,
  time,
  wide,
  reveal = "scroll",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  from: Sender;
  /** Primeira bolha do grupo: mostra o nome e o "bico" da bolha. */
  first?: boolean;
  time?: string;
  wide?: boolean;
  /** "scroll": aparece ao rolar. "now": aparece assim que entra na tela (respostas ao toque). */
  reveal?: "scroll" | "now";
}) {
  return (
    <div
      className={cn(
        reveal === "now" ? "felia-reveal" : "chat-in",
        "relative max-w-[min(100%,34rem)] rounded-[20px] bg-white px-4 pt-2.5 pb-2 text-[16px] leading-[1.6] text-ink",
        bubbleShadow,
        first && "rounded-tl-md",
        wide && "w-full max-w-[40rem]",
        className,
      )}
      {...props}
    >
      {first && (
        <p className={cn("mb-0.5 text-[13px] font-semibold", senders[from].label)}>{senders[from].name}</p>
      )}
      {children}
      {time && <Time time={time} />}
    </div>
  );
}

export function Time({ time, read, className }: { time: string; read?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "mt-1 flex items-center justify-end gap-1 text-[11px] leading-none text-ink-soft",
        className,
      )}
    >
      <span>{time}</span>
      {read && <CheckCheckIcon aria-label="lida" strokeWidth={2} className="size-3.5 text-aqua" />}
    </span>
  );
}

/** Mensagem enviada pelo tutor. É o título (h2) de cada trecho da conversa. */
export function Question({ time, children }: { time: string; children: React.ReactNode }) {
  return (
    <div className="chat-in flex justify-end">
      <div
        className={cn(
          "max-w-[min(88%,30rem)] rounded-[22px] rounded-tr-md bg-petrol px-4.5 pt-3 pb-2 text-white sm:px-5",
          bubbleShadow,
        )}
      >
        <h2 className="font-serif text-[clamp(1.5rem,1.25rem+1vw,2rem)] leading-[1.12] font-normal">
          {children}
        </h2>
        <Time time={time} read className="text-white/75" />
      </div>
    </div>
  );
}

/** Trecho da conversa, com âncora para a navegação. */
export function Exchange({ id, className, children }: React.ComponentProps<"section">) {
  return (
    <section id={id} className={cn("grid scroll-mt-24 gap-3", className)}>
      {children}
    </section>
  );
}

/** Aviso central, como os marcadores de data do WhatsApp. */
export function SystemPill({
  as: Tag = "p",
  className,
  children,
}: {
  as?: "p" | "h2";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag
      className={cn(
        "chat-in mx-auto w-fit max-w-full rounded-full bg-white/90 px-3.5 py-1.5 text-center text-[12px] font-medium tracking-[0.08em] text-ink-soft uppercase",
        bubbleShadow,
        className,
      )}
    >
      {children}
    </Tag>
  );
}
