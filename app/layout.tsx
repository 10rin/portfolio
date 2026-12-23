import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import Header from "./components/Header";
import { siteDescription } from "./site";

const description = siteDescription;

// アクセス解析（Google アナリティクス 4。GA4 のウェブストリーム「portfolio」の測定 ID）。
// Vercel の本番（rinnonokawa.com）でだけ読み込み、手元の開発サーバーやプレビューでは数えない
const gaId = "G-Q1N9RD8D7W";
const isProduction = process.env.VERCEL_ENV === "production";

// SNS で共有したときのカード（OGP）。画像は app/opengraph-image.jpg（作品ページは各作品のサムネイル）
export const metadata: Metadata = {
  metadataBase: new URL("https://www.rinnonokawa.com"),
  title: "rin_nonokawa",
  description,
  openGraph: {
    title: "rin_nonokawa",
    description,
    url: "/",
    siteName: "rin_nonokawa",
    locale: "ja_JP",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      {isProduction && <GoogleAnalytics gaId={gaId} />}
      <head>
        {/* 日本語フォント：Noto Sans JP（Google Fonts から直接読み込む） */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Header year={new Date().getFullYear()} />

        <div className="flex-1 flex flex-col">{children}</div>
      </body>
    </html>
  );
}
