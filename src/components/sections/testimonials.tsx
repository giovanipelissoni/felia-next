import { Container, Eyebrow, Section, SectionTitle } from "@/components/section";
import { testimonials } from "@/content/site";
import { cn } from "@/lib/utils";

export function Testimonials() {
  return (
    <Section id="depoimentos">
      <Container>
        <header className="mb-[clamp(40px,5vw,64px)] max-w-[720px]">
          <Eyebrow>O que dizem sobre nós</Eyebrow>
          <SectionTitle>Histórias de quem já recebeu a FELIA em casa.</SectionTitle>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => {
            const featured = i === 0;
            return (
              <figure
                key={t.quote}
                className={cn(
                  "flex flex-col justify-between gap-7 rounded-[28px] p-[clamp(28px,4vw,44px)]",
                  featured
                    ? "border border-border/50 bg-blush-soft md:col-span-2"
                    : "border border-border bg-white shadow-soft",
                )}
              >
                <blockquote
                  className={cn(
                    "font-serif leading-[1.3] font-normal text-petrol-deep",
                    featured
                      ? "max-w-[44ch] text-[clamp(1.625rem,1.2rem+1.3vw,2.25rem)]"
                      : "text-[clamp(1.375rem,1.1rem+0.8vw,1.625rem)]",
                  )}
                >
                  “{t.quote}”
                </blockquote>
                <figcaption className="border-t border-border/70 pt-4">
                  <strong className="block text-[15px] font-semibold text-petrol-deep">
                    {t.name}
                  </strong>
                  <span className="mt-0.5 block font-mono text-[11px] tracking-[0.12em] text-ink-soft uppercase">
                    {t.detail}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
