import {
  Calendar,
  Building2,
  Headphones,
  ShoppingBag,
  Globe,
  Wrench,
} from "lucide-react";

const products = [
  {
    icon: Calendar,
    title: "アサインメント・システム",
    description:
      "ドライバー・ガイド・車両などのアサイン、マッチングをDX化。リアルタイムコミュニケーション・トラッキング・経理自動化・評価システムを搭載。",
  },
  {
    icon: Building2,
    title: "ウェディングコンサル・システム",
    description:
      "自動見積もりシステムによりその場で見積もりが可能。簡易コンサルティング機能と豊富な情報量で業務効率化と顧客満足度向上を支援。",
  },
  {
    icon: Wrench,
    title: "施設メンテナンス管理・システム",
    description:
      "施設の改修や工事を一元管理。アプリによる現場からのリアルタイム報告機能と画像活用による進捗管理で効率的なメンテナンスを実現。",
  },
  {
    icon: Headphones,
    title: "音声ガイダンス・システム",
    description:
      "Googleマップと連携し、位置情報に基づく自動音声サービスを提供。専用端末不要でアプリ活用により手軽に導入可能。",
  },
  {
    icon: ShoppingBag,
    title: "B2B・システム",
    description:
      "企業間の取引に特化したECプラットフォームで、購買プロセスを効率化し、コスト削減に貢献。",
  },
  {
    icon: Globe,
    title: "宿泊施設直販サイト",
    description:
      "自社サイト展開による直販での訪日インバウンド需要獲得を目指す宿泊施設を安価なサイト開発とコンサルティングで支援。",
  },
];

export function ProductsSection() {
  return (
    <section id="products" className="py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-primary font-medium mb-2 tracking-widest uppercase text-sm">
            Products
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            提供プロダクト
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            ツーリズム業界の様々な課題に対応するプロダクトラインナップ
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <div
              key={index}
              className="group relative rounded-lg border border-border bg-card p-6 hover:border-primary/50 transition-colors"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary mb-4">
                <product.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">
                {product.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
