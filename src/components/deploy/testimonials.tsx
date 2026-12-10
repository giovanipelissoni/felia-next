import { Container, Eyebrow, Section, SectionTitle } from "@/components/deploy/section";
import { testimonials } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Depoimentos no lugar do antigo cat sitting: fundo blush liso logo depois do
 * bloco petróleo de "Veterinária em casa", para manter o contraste entre as seções.
 */
export function Testimonials() {
  return (
    <Section id="depoimentos" className="bg-blush-soft">
      <Container>
        <header className="mb-[clamp(40px,5vw,64px)] max-w-[720px]">
          <Eyebrow>O que dizem sobre nós</Eyebrow>
          <SectionTitle>Histórias de quem já recebeu a FELIA em casa.</SectionTitle>
        </header>

        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {testimonials.map((t, i) => {
            const featured = i === 0;
            return (
              <figure
                key={t.quote}
                className={cn(
                  "relative flex flex-col justify-between gap-6 rounded-[20px] bg-white p-[clamp(28px,4vw,44px)]",
                  featured ? "shadow-soft md:col-span-2 md:grid md:grid-cols-[auto_1fr] md:gap-x-10" : "border border-rose/20",
                )}
              >
                {featured && (
                  <span
                    aria-hidden
                    className="font-serif text-[120px] leading-[0.7] font-semibold text-rose max-md:hidden"
                  >
                    “
                  </span>
                )}
                <div className="grid gap-6">
                  <blockquote
                    className={cn(
                      "font-serif leading-snug font-medium text-petrol-deep",
                      featured
                        ? "max-w-[44ch] text-[clamp(1.5rem,1.1rem+1.3vw,2.125rem)]"
                        : "text-[clamp(1.25rem,1rem+0.8vw,1.5rem)]",
                    )}
                  >
                    {featured ? <span className="md:hidden">“</span> : "“"}
                    {t.quote}”
                  </blockquote>
                  <figcaption className="flex items-center gap-3 text-[15px] text-ink-soft">
                    <span
                      aria-hidden
                      className="grid size-10 shrink-0 place-items-center rounded-full bg-blush font-serif text-lg font-semibold text-petrol"
                    >
                      {t.name.charAt(0)}
                    </span>
                    <span>
                      <strong className="block font-semibold text-ink">{t.name}</strong>
                      {t.detail}
                    </span>
                  </figcaption>
                </div>
              </figure>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
