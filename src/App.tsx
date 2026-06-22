import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { Gallery } from "@/components/Gallery";
import { Booking } from "@/components/Booking";
import { Testimonials } from "@/components/Testimonials";
import { CtaFinal } from "@/components/CtaFinal";
import { Footer } from "@/components/Footer";
import { useReveal } from "@/hooks/use-reveal";

export default function App() {
  useReveal();

  return (
    <main className="bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Process />
      <Gallery />
      <Booking />
      <Testimonials />
      <CtaFinal />
      <Footer />
    </main>
  );
}
