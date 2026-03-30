import { Card, CardContent } from "@/components/ui/card";

const reasons = [
  {
    id: "01",
    text: "AIによる業務効率は、人間よりも5倍ー10以上といわれています。",
  },
  {
    id: "02",
    text: "人口減・労働者確保がより困難になっていく時代です。",
  },
  {
    id: "03",
    text: "今後労働賃金は急速に上昇していきます。",
  },
  {
    id: "04",
    text: "政府による積極サポート（デジタル化・AI導入補助金2026）が始まっています。\nhttps://it-shien.smrj.go.jp/",
  },
  {
    id: "05",
    text: "AI実装展開には時間が必要です（業務分析・実装テスト・効果測定・開発）。",
  },
  {
    id: "06",
    text: "AIエンジニアの不足（AIエンジニアの不足とコストの高騰が訪れます。",
  },
];

export function AiBackgroundSection() {
  return (
    <section className="py-24 sm:py-32 bg-secondary/30" id="background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary uppercase tracking-widest">
            Background
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            AI実装による事業改革、いまはじめましょう。
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground text-pretty">
            AI導入を開始・または検討をあらゆる業界・企業で始まっています。
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 xl:grid-cols-3">
            {reasons.map((reason) => (
              <Card key={reason.id} className="border-border bg-card hover:border-primary/50 transition-colors">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xl">
                    {reason.id}
                  </div>
                  <div className="text-base leading-7 text-muted-foreground whitespace-pre-wrap flex-1">
                    {reason.text}
                  </div>
                </CardContent>
              </Card>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
