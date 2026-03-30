import Link from "next/link";
import Image from "next/image";

const navigation = {
  company: [
    { name: "ジャーニクスについて", href: "/#about" },
    { name: "サービス", href: "/#services" },
    { name: "プロダクト", href: "/#products" },
    { name: "パートナー", href: "/#partners" },
    { name: "AI導入提案", href: "/ai-solution" },
  ],
  contact: [
    { name: "お問い合わせ", href: "/#contact" },
    { name: "メール", href: "mailto:contact@emk-solutions.com" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LOGO%20JX-cSxDQ4l8xSKdFsiZoR2WllzqPQN9Ya.png"
                alt="JOURNEYX"
                width={320}
                height={120}
                className="h-26 w-auto"
              />
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-md leading-relaxed">
              ジャーニクスはツーリズム業界（旅行会社、宿泊施設、交通事業者）に特化したITソリューション、コンサルティングを主要業務とし、顧客企業に寄り添った課題解決を実現します。
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">会社情報</h3>
            <ul className="mt-4 space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              お問い合わせ
            </h3>
            <ul className="mt-4 space-y-3">
              {navigation.contact.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8">
          <p className="text-xs text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} ジャーニクス株式会社. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
