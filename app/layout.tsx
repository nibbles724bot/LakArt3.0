import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  EB_Garamond,
  Long_Cang,
  Ma_Shan_Zheng,
  Noto_Serif_TC,
  ZCOOL_XiaoWei,
} from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const serif = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const han = Noto_Serif_TC({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
  variable: "--font-han",
  display: "swap",
});

const seal = ZCOOL_XiaoWei({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-seal",
  display: "swap",
});

// 草書 — wild cursive grass-script for showpiece headlines
const cursive = Long_Cang({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-cursive",
  display: "swap",
});

// 行書 — semi-cursive, still legible, used for sub-headlines and the brand wordmark
const semi = Ma_Shan_Zheng({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-semi",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lakarts.studio"),
  title: "樂觀堂 Lak Arts · 千年硯韻 — 全球華人硯文化數位博物館",
  description:
    "一方硯，承載千年文脈。私人典藏 × 學術研究 × 數位傳承。A Lak Arts digital museum of rare Chinese inkstones — Tang, Song, Ming and Qing masterworks.",
  keywords: [
    "Lak Arts", "樂觀堂",
    "硯台", "歙硯", "端硯", "洮河硯", "澄泥硯",
    "Chinese inkstone", "scholar's studio", "Four Treasures of the Study",
    "私人博物館", "文房四寶", "宋代美學",
  ],
  icons: {
    icon: "/lak-arts-logo.png",
    shortcut: "/lak-arts-logo.png",
    apple: "/lak-arts-logo.png",
  },
  openGraph: {
    title: "樂觀堂 Lak Arts · 千年硯韻",
    description: "一方硯，承載千年文脈。",
    type: "website",
    locale: "zh_TW",
    images: [{ url: "/lak-arts-logo.png", width: 800, height: 800 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="zh-Hant"
      className={`${display.variable} ${serif.variable} ${han.variable} ${seal.variable} ${cursive.variable} ${semi.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const t = localStorage.getItem('theme') || 'dark';
                if (t === 'light') document.documentElement.classList.add('light');
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
