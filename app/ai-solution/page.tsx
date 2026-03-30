import { Header } from "@/components/header";
import { AiHeroSection } from "@/components/ai-hero-section";
import { AiBackgroundSection } from "@/components/ai-background-section";
import { AiStrengthsSection } from "@/components/ai-strengths-section";
import { AiTransformationSection } from "@/components/ai-transformation-section";
import { AiProcessSection } from "@/components/ai-process-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI導入に関する提案 | JOURNEYX",
  description: "ジャーニクス社では、各社のニーズのあったAI実装のご提案から開発までを低価格で実現いたします。",
};

export default function AiSolutionPage() {
  return (
    <main className="bg-background">
      <Header />
      <AiHeroSection />
      <AiBackgroundSection />
      <AiStrengthsSection />
      <AiTransformationSection />
      <AiProcessSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
