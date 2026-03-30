import { ArrowRight } from "lucide-react";

const partners = [
  {
    name: "リ・クリエーション",
    role: "ITコンサルティング・開発ディレクション・品質管理",
    description:
      "プロジェクトのディレクション・技術設計、SUM社とのブリッジSE機能を担い、高いIT専門性により営業サポートを行います。",
    url: "https://re-creation.co.jp/",
  },
  {
    name: "SUM Digital Consulting",
    role: "プログラミング開発・システムメンテナンス",
    description:
      "オフショア開発チーム（インドネシア・バリ島に拠点）として、効率的な開発体制によるコスト競争力に強みを持ちます。",
    url: "https://sum-ind.com/ja",
  },
];

export function PartnersSection() {
  return (
    <section id="partners" className="pt-17 bg-card">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-primary font-medium mb-2 tracking-widest uppercase text-sm">
            Partners
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            価値提供の仕組み
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            3社の緊密な連携による価値提供体制の構築
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-4xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* ジャーニクス */}
            <div className="rounded-lg border-2 border-primary bg-background p-6 text-center">
              <h3 className="text-xl font-bold text-foreground mb-2">
                ジャーニクス
              </h3>
              <p className="text-sm text-primary font-medium mb-4">
                営業・企画統括・プロジェクト管理
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                業務課題に精通し、実務ニーズに即した提案・課題の解決に強みを持ちます。
              </p>
            </div>

            {/* Partners */}
            {partners.map((partner, index) => (
              <div
                key={index}
                className="rounded-lg border border-border bg-background p-6 text-center hover:border-primary/50 transition-colors"
              >
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {partner.name}
                </h3>
                <p className="text-sm text-primary font-medium mb-4">
                  {partner.role}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {partner.description}
                </p>
                <a
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm text-primary hover:underline"
                >
                  サイトを見る
                  <ArrowRight className="ml-1 h-3 w-3" />
                </a>
              </div>
            ))}
          </div>

          {/* Value proposition */}
          <div className="mt-12 rounded-lg bg-primary/10 p-8 text-center">
            <p className="text-lg font-semibold text-foreground">
              品質・コスト・スピードで
              <br className="sm:hidden" />
              顧客への価値提供を実現
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
