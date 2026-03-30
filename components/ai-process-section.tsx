import { Card, CardContent } from "@/components/ui/card";

const steps = [
  {
    id: "01",
    title: "現業オペレーションの可視化との分析",
  },
  {
    id: "02",
    title: "AI導入対象範囲（業務や分析やコンテンツ）を抽出",
  },
  {
    id: "03",
    title: "AI導入優先順位の決定",
  },
  {
    id: "04",
    title: "小規模な実装テスト（PoC）",
    description: "※インドネシアで行うことで小さなコストで実現いたします。",
  },
  {
    id: "05",
    title: "実装テストの結果分析",
    description: "この段階で効果測定を行い、本格開発可否を判断いただきます。",
  },
  {
    id: "06",
    title: "本格開発",
    description: "導入後は、メンテナンスとともに発展するAIとともに継続的なアップグレードを行います。",
  },
];

export function AiProcessSection() {
  return (
    <section className="py-24 sm:py-32 bg-background relative overflow-hidden" id="process">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary uppercase tracking-widest">
            Implementation Process
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            AI導入プロセス
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground text-pretty">
            AI導入は単なるAIの実装だけでは、失敗する確率が高くなります。
            <br className="hidden md:block" />
            経験と技術でそれぞれのプロセスを確実に進めることが重要です。
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl sm:mt-20 lg:mt-24">
          <div className="space-y-6">
            {steps.map((step, idx) => (
              <Card key={idx} className="border-border bg-card hover:border-primary/50 transition-all duration-300">
                <CardContent className="p-6 sm:p-8 flex items-start gap-6">
                  <div className="flex-none flex h-14 w-14 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-xl shadow-sm">
                    {step.id}
                  </div>
                  <div className="flex-1 pt-1">
                    <h3 className="text-lg font-semibold text-foreground">
                      {step.title}
                    </h3>
                    {step.description && (
                      <p className="mt-2 text-base leading-7 text-muted-foreground">
                        {step.description}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
