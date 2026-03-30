import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative h-[465px] md:h-[600px] flex items-center justify-center overflow-hidden pt-20">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/modern-tokyo-cityscape-at-night-with-travel-and-te.jpg"
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <p className="text-primary font-medium mb-4 tracking-widest uppercase text-sm">
          Tourism × Technology
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl text-balance">
          ツーリズム業界の
          <br />
          <span className="text-primary">DXを加速する</span>
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto text-pretty">
          ジャーニクスは旅行会社・宿泊施設・交通事業者に特化した
          ITソリューションとコンサルティングで、
          お客様の課題解決に寄り添います。
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-4">
          <Button size="lg" asChild>
            <Link href="#contact">
              お問い合わせ
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="#services">サービスを見る</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
