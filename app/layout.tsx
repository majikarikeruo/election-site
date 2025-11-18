import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "世界の選挙制度比較 - 日本の選挙データでシミュレーション",
  description: "世界各国の選挙制度を学び、日本の過去の選挙データでシミュレーション。制度が変われば、結果はどう変わるのか？選挙制度の違いが政治に与える影響を体感できます。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
