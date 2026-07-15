import { Toaster } from "@/components/ui/sonner";
import {
  Header,
  Hero,
  TrustStats,
  About,
  Services,
  ClinicSection,
  WhyChoose,
  Journey,
  Testimonials,
  Gallery,
  FAQ,
  BookingSection,
  Footer,
  FloatingActions,
} from "@/components/doctor/Sections";

export function LandingPage() {
  return (
    <div id="home" className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <TrustStats />
      <About />
      <Services />
      <ClinicSection />
      <WhyChoose />
      <Journey />
      <Testimonials />
      <Gallery />
      <FAQ />
      <BookingSection />
      <Footer />
      <FloatingActions />
      <Toaster richColors position="top-center" />
    </div>
  );
}
