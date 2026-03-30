import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const pillars = [
  "インドネシアにおけるAIエンジニア人材",
  "観光業界の知見",
  "使えるAI実装",
];

const points = [
  "観光業界での経験・ネットワークに基づいて、観光事業 / 観光DX / 観光IT などの領域での知見があります。また仕入れ・企画造成・販売の各業務のオペレーションについても把握しています。",
  "インドネシアの連携開発会社SUMではAI研究チームを設置し、AIに関する研究を進め、「AIエンジニアの育成」を進めています。",
  "エンジニアの95％が20歳代という若さで最新技術をスピードもって吸収し実用化を進めています。",
];

export function AiStrengthsSection() {
  return (
    <section className="py-24 sm:py-32 bg-background flex flex-col items-center" id="strengths">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl lg:text-center text-center">
          <h2 className="text-base font-semibold leading-7 text-primary uppercase tracking-widest">
            Our Strengths
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            弊社の強み
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground text-pretty">
            当社は下記の強みを生かして「観光AIソリューション会社」を目指します。
          </p>
        </div>

        {/* 3 Pillars */}
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:max-w-none">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {pillars.map((pillar, idx) => (
              <Card key={idx} className="border-border bg-card text-center hover:border-primary/50 transition-colors">
                <CardContent className="p-8 flex flex-col items-center justify-center h-full">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xl">
                    {idx + 1}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground lg:whitespace-nowrap">
                    {pillar}
                  </h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Description Text */}
        <div className="mx-auto mt-16 max-w-5xl">
          <p className="text-lg leading-8 text-foreground text-center font-medium">
            <span className="lg:whitespace-nowrap">弊社では、「業界知見」と「優秀なAIエンジニア人材」によって、費用対効果を必ず出せるAI実装を実現いたします。</span>
            <br className="hidden lg:block" />
            業務分析からAI実装テスト・効果測定・AI導入・メンテナンスまでのサポートが可能です。
          </p>
        </div>

        {/* Bullet points */}
        <div className="mx-auto mt-12 max-w-3xl">
          <ul className="space-y-6">
            {points.map((point, idx) => (
              <li key={idx} className="flex gap-x-3">
                <CheckCircle2 className="h-6 w-6 flex-none text-primary mt-1" aria-hidden="true" />
                <span className="text-base leading-7 text-muted-foreground">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footnote */}
        <div className="mx-auto mt-12 max-w-3xl">
          <p className="text-sm text-muted-foreground border-l-4 border-primary/30 pl-4 py-1">
            ※AIエンジニアとは、「AIを使って現実のビジネス課題を解決できるエンジニア」と定義します。
          </p>
        </div>
      </div>
    </section>
  );
}
