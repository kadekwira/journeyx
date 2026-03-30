import { Cpu, LineChart, Users, Lightbulb, UsersRound } from "lucide-react";

const services = [
  {
    icon: Cpu,
    title: "DXによる生産性向上",
    description:
      "業務プロセスの改革と最適化を通じて、旅行会社の生産性を飛躍的に向上させます。",
  },
  {
    icon: LineChart,
    title: "生成AI活用支援",
    description:
      "生成AIのプラットフォーム化により、ビジネスモデルの変革を支援します。",
  },
  {
    icon: Users,
    title: "ITコンサルティング",
    description:
      "業界課題に精通したインサイト力で、本質的な課題を理解し最善の解決提案を行います。",
  },
  {
    icon: Lightbulb,
    title: "システム開発・運用",
    description:
      "オフショア開発体制による効率的な開発と、継続的なメンテナンスを提供します。",
  },
  {
    icon: UsersRound,
    title: "エンジニア派遣（ラボ契約）",
    description:
      "お客様のプロジェクトに最適なエンジニアを派遣。ラボ契約により、柔軟かつ継続的な開発体制を構築します。",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-17 bg-card">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-primary font-medium mb-2 tracking-widest uppercase text-sm">
            Services
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            ツーリズム業界に特化したサービス
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            旅行会社、宿泊施設、交通事業者の課題解決に向けた
            多角的なサービスを提供します。
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg border border-border bg-background p-8 hover:border-primary/50 transition-all"
            >
              <div className="flex items-start gap-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <service.icon className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
