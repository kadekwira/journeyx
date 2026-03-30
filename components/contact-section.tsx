import { Button } from "@/components/ui/button";
import { Mail, ArrowRight } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="py-17 bg-card">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-primary font-medium mb-2 tracking-widest uppercase text-sm">
            Contact
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            パートナーシップの始まり
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            ジャーニクスは単なるシステム開発会社ではありません。
            <br className="hidden sm:block" />
            旅行業界の深い理解に基づいた戦略パートナーとして、
            <br className="hidden sm:block" />
            お客様の持続的な成長を全力でサポートします。
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Endo */}
            <div className="rounded-lg border border-border bg-background p-8 text-center">
              <div className="flex justify-center mb-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Mail className="h-8 w-8" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                遠藤
              </h3>
              <p className="text-muted-foreground mb-6">
                システム開発・DX推進のご相談
              </p>
              <Button size="lg" asChild>
                <a href="mailto:endo_s@journeyx-jpn.com">
                  メールを送信
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <p className="mt-4 text-sm text-muted-foreground break-all">
                endo_s@journeyx-jpn.com
              </p>
            </div>

            {/* Mizukoshi */}
            <div className="rounded-lg border border-border bg-background p-8 text-center">
              <div className="flex justify-center mb-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Mail className="h-8 w-8" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                水越
              </h3>
              <p className="text-muted-foreground mb-6">
                パートナーシップ・営業のご相談
              </p>
              <Button size="lg" asChild>
                <a href="mailto:mizukoshi_m@sum-indo.com">
                  メールを送信
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <p className="mt-4 text-sm text-muted-foreground break-all">
                mizukoshi_m@sum-indo.com
              </p>
            </div>
          </div>
        </div>

        {/* Key promises */}
        <div className="mx-auto mt-16 max-w-4xl grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="text-center">
            <h4 className="text-lg font-semibold text-foreground mb-2">
              業界課題に精通したインサイト力
            </h4>
            <p className="text-sm text-muted-foreground">
              顧客企業の課題を本質的に理解し、最善な解決提案をお約束します。
            </p>
          </div>
          <div className="text-center">
            <h4 className="text-lg font-semibold text-foreground mb-2">
              実務に精通したシステム開発力
            </h4>
            <p className="text-sm text-muted-foreground">
              顧客企業の成果に直結するシステムの実装をお約束します。
            </p>
          </div>
          <div className="text-center">
            <h4 className="text-lg font-semibold text-foreground mb-2">
              中長期的なパートナー
            </h4>
            <p className="text-sm text-muted-foreground">
              顧客企業の継続的な価値創造をお約束します。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
