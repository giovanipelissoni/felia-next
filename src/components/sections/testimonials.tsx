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
                  "flex flex-col justify-between gap-6 rounded-[20px] p-[clamp(28px,4vw,40px)]",
                  featured ? "bg-blush-soft md:col-span-2" : "border bg-white",
                )}
              >
                <blockquote
                  className={cn(
                    "font-serif leading-snug font-medium text-petrol-deep",
                    featured
                      ? "max-w-[40ch] text-[clamp(1.5rem,1.1rem+1.3vw,2rem)]"
                      : "text-[clamp(1.25rem,1rem+0.8vw,1.5rem)]",
                  )}
                >
                  “{t.quote}”
                </blockquote>
                <figcaption className="text-[15px] text-ink-soft">
                  <strong className="font-semibold text-ink">{t.name}</strong> · {t.detail}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
