import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings, MessageSquare, BarChart3, PenTool } from "lucide-react";

const areas = [
  {
    icon: Settings,
    title: "業務効率化",
    description: "データ手入力の自動化、各種手配（自動車・ドライバー・ガイドなど）の自動化、価格設定（競争力があり利益を生む価格）のサポート、旅行プラン・見積もり作成、マニュアルなど文書作成、など",
  },
  {
    icon: MessageSquare,
    title: "コミュニケーション高度化 / 顧客対応の自動化",
    description: "多言語対応、AIによる問い合わせ対応",
    note: "※AI観光コンシェルジェ・AI旅行プラン・AI観光問い合わせ",
  },
  {
    icon: BarChart3,
    title: "各種分析",
    description: "マーケット予測・顧客分析・データ分析・ファイナンス予測",
  },
  {
    icon: PenTool,
    title: "コンテンツ開発",
    description: "地域情報、観光情報、PRコンテンツ・SNSコンテンツ",
    note: "※音声ガイドシステム・ドローン撮影など",
  },
];

export function AiTransformationSection() {
  return (
    <section className="py-24 sm:py-32 bg-secondary/30" id="transformation">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary uppercase tracking-widest">
            Transformation Areas
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            AI・DXによって変革できる領域（一般例）
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground text-pretty">
            AIおよびDXは様々な領域で活用可能です。
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2">
            {areas.map((area, idx) => (
              <Card key={idx} className="border-border bg-card hover:border-primary/50 transition-colors flex flex-col">
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <area.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-xl">
                    <span className="text-primary mr-2">{idx + 1}.</span>
                    {area.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4 flex-1">
                  <p className="text-base leading-7 text-muted-foreground whitespace-pre-wrap">
                    {area.description}
                  </p>
                  {area.note && (
                    <p className="mt-4 text-sm leading-6 text-muted-foreground/80 font-medium">
                      {area.note}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
