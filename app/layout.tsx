import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "测评之神｜发现你的隐藏答案",
  description: "恋爱、人格、友情、职场与生活方式测评。每一次回答，都更靠近真实的自己。",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
