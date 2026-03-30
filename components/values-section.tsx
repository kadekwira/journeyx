import { Target, Coins, Heart, Eye, RefreshCw } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "痒いところに手が届く課題解決",
    description:
      "大規模なシステムではなく、課題にジャストタッチできる小中規模システムの開発・提供により、本質的な課題解決を目指します。",
  },
  {
    icon: Coins,
    title: "小さなコストで大きな効果",
    description:
      "オフショア開発のメリットを活かし、市場価格を下回るリーズナブルな価格でシステムを提供します。",
  },
  {
    icon: Heart,
    title: "気持ちよく使えるシステム",
    description:
      "実務を良く知り、実務に寄り添った設計・開発により、スタッフの皆様に気持ちよく使っていただけるシステムを提供します。",
  },
  {
    icon: Eye,
    title: "潜在的な課題の発見",
    description:
      "顕在的な課題への対応だけでなく、潜在的な課題を見出せるよう、お客様の業務を自分ごとと捉え理解を深めます。",
  },
  {
    icon: RefreshCw,
    title: "継続的なブラッシュアップ",
    description:
      "システム開発がゴールではなく、課題の解決をゴールと見据え、解決できるまでシステムのブラッシュアップをはかり続けます。",
  },
];

export function ValuesSection() {
  return (
    <section id="about" className="mt-10 md:my-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-primary font-medium mb-2 tracking-widest uppercase text-sm">
            Our Values
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            私たちが大切にしていること
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            ジャーニクスは5つの基本方針を掲げ、お客様に価値を提供します。
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => (
            <div
              key={index}
              className="group relative rounded-lg border border-border bg-card p-8 hover:border-primary/50 transition-colors"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-6">
                <value.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-3">
                {value.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
