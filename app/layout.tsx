import type React from "react";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Noto_Sans_JP } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const _notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://journeyx-jpn.com"),
  alternates: {
    canonical: "/",
    languages: {
      "x-default": "/",
      "id-ID": "/id-ID",
      "ja-JP": "/ja-JP",
    },
  },
  title: "ジャーニクス | ツーリズム業界特化型ITソリューション",
  description:
    "ジャーニクスは旅行会社・宿泊施設・交通事業者向けのITソリューション・コンサルティングを提供。DX推進、生成AI活用、小中規模システム開発でツーリズム業界の課題を解決します。",
  generator: "v0.app",
  openGraph: {
    title: "ジャーニクス | ツーリズム業界特化型ITソリューション",
    description:
      "ジャーニクスは旅行会社・宿泊施設・交通事業者向けのITソリューション・コンサルティングを提供。DX推進、生成AI活用、小中規模システム開発でツーリズム業界の課題を解決します。",
    url: "https://journeyx-jpn.com",
    siteName: "JourneyX",
    images: [
      {
        url: "https://journeyx-jpn.com/logo_og.png",
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
  icons: {
    icon: "/logo-icon.png",
    apple: "/logo-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#1a1d2e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
