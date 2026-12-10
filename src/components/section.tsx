import { cn } from "@/lib/utils";

export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12", className)}
      {...props}
    />
  );
}

export function Section({ className, ...props }: React.ComponentProps<"section">) {
  return <section className={cn("py-[clamp(4.5rem,8vw,7.5rem)]", className)} {...props} />;
}

export function Eyebrow({
  tone = "rose",
  className,
  ...props
}: React.ComponentProps<"p"> & { tone?: "rose" | "aqua" }) {
  return (
    <p
      className={cn(
        "mb-4 font-mono text-[0.72rem] font-normal tracking-[0.16em] uppercase",
        tone === "rose" ? "text-rose-text" : "text-aqua",
        className,
      )}
      {...props}
    />
  );
}

export function SectionTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "font-serif text-[clamp(2.125rem,1.5rem+2.2vw,3.25rem)] leading-[1.06] font-normal tracking-[-0.015em] text-petrol-deep",
        className,
      )}
      {...props}
    />
  );
}

export function SectionLead({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "mt-4 max-w-[58ch] text-base leading-[1.65] text-ink-soft sm:text-[17px]",
        className,
      )}
      {...props}
    />
  );
}
