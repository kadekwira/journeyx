import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function AiHeroSection() {
  return (
    <section className="relative h-[465px] md:h-[600px] flex items-center justify-center overflow-hidden pt-20">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background/5" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <p className="text-primary font-medium mb-4 tracking-widest uppercase text-sm">
          AI Solution
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl text-balance">
          AI導入に関する提案
        </h1>
        <p className="mt-8 text-lg leading-8 text-muted-foreground mx-auto lg:max-w-none lg:whitespace-nowrap">
          ジャーニクス社では、各社のニーズのあったAI実装のご提案から開発までを低価格で実現いたします。
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-4">
          <Button size="lg" asChild>
            <Link href="/#contact">
              お問い合わせ
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
