import { BookingProvider } from "@/components/booking-context";
import { About } from "@/components/sections/about";
import { Booking } from "@/components/sections/booking";
import { CatSitting } from "@/components/sections/cat-sitting";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { VetAtHome } from "@/components/sections/vet-at-home";
import { MobileDock, SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <BookingProvider>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-lg bg-petrol px-4 py-2.5 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo">
        <Hero />
        <About />
        <VetAtHome />
        <CatSitting />
        <Services />
        <Booking />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <MobileDock />
    </BookingProvider>
  );
}
