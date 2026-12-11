import { cn } from "@/lib/utils";

export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-5", className)} {...props} />;
}

export function Section({ className, ...props }: React.ComponentProps<"section">) {
  return <section className={cn("py-[clamp(72px,8vw,120px)]", className)} {...props} />;
}

export function Eyebrow({
  tone = "petrol",
  className,
  ...props
}: React.ComponentProps<"p"> & { tone?: "petrol" | "aqua" }) {
  return (
    <p
      className={cn(
        "mb-3.5 text-[13px] font-semibold tracking-[0.14em] uppercase",
        // petrol: fundos claros · aqua: fundos petróleo
        tone === "petrol" ? "text-petrol" : "text-aqua",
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
        "font-serif text-[clamp(2rem,1.4rem+2.2vw,3rem)] leading-[1.08] font-semibold tracking-[-0.01em] text-petrol-deep",
        className,
      )}
      {...props}
    />
  );
}

export function SectionLead({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("mt-4 max-w-[56ch] text-lg text-ink-soft", className)} {...props} />;
}
