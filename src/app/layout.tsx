import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: {
    default: "PLAYLINK — 社会人スポーツプラットフォーム",
    template: "%s | PLAYLINK",
  },
  description:
    "今日、どこかで、一緒にスポーツをしよう。仲間探しから試合運営まで、社会人スポーツの募集・参加・運営を一つにつなぐプラットフォーム。",
  applicationName: "PLAYLINK",
};

export const viewport: Viewport = {
  themeColor: "#072A5A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
