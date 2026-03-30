import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { ValuesSection } from "@/components/values-section";
import { ServicesSection } from "@/components/services-section";
import { ProductsSection } from "@/components/products-section";
import { PartnersSection } from "@/components/partners-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="bg-background">
      <Header />
      <HeroSection />
      <ValuesSection />
      <ServicesSection />
      <ProductsSection />
      <PartnersSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
