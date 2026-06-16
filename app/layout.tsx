import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "카드뉴스 생성기",
  description: "Next.js와 Tailwind CSS로 만든 1080x1080 카드뉴스 생성기"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
