import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";

export const metadata: Metadata = {
  title: "rin_nonokawa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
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
