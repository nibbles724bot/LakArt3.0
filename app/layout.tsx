import { withBase } from "@/lib/path";
import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  EB_Garamond,
  Long_Cang,
  Ma_Shan_Zheng,
  Noto_Serif_TC,
  ZCOOL_XiaoWei,
} from "next/font/google";
import ReducedMotionConfig from "@/components/MotionConfig";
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

const cursive = Long_Cang({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-cursive",
  display: "swap",
});

const semi = Ma_Shan_Zheng({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-semi",
  display: "swap",
});

const SITE_URL = "https://lakarts.studio";
const TITLE = "樂觀堂 Lak Arts · 千年硯韻 · 全球華人硯文化數位博物館";
const DESCRIPTION_ZH = "一方硯，承載千年文脈。私人典藏 × 學術研究 × 數位傳承。";
const DESCRIPTION_EN =
  "A Lak Arts digital museum of rare Chinese inkstones. Tang, Song, Ming and Qing masterworks.";
const DESCRIPTION = `${DESCRIPTION_ZH} ${DESCRIPTION_EN}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Lak Arts", "樂觀堂",
    "硯台", "歙硯", "端硯", "洮河硯", "澄泥硯",
    "Chinese inkstone", "scholar's studio", "Four Treasures of the Study",
    "私人博物館", "文房四寶", "宋代美學",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "zh-Hant": "/",
      en: "/",
    },
  },
  icons: {
    icon: withBase("/lak-arts-logo.png"),
    shortcut: withBase("/lak-arts-logo.png"),
    apple: withBase("/lak-arts-logo.png"),
  },
  openGraph: {
    title: "樂觀堂 Lak Arts · 千年硯韻",
    description: DESCRIPTION_ZH,
    type: "website",
    locale: "zh_TW",
    alternateLocale: ["en_US"],
    siteName: "樂觀堂 Lak Arts",
    images: [{ url: "/lak-arts-logo.png", width: 800, height: 800 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "樂觀堂 Lak Arts · 千年硯韻",
    description: DESCRIPTION_EN,
    images: ["/lak-arts-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const museumJsonLd = {
  "@context": "https://schema.org",
  "@type": "Museum",
  name: "樂觀堂 Lak Arts · 千年硯韻",
  alternateName: "Yan-Yun Digital Museum",
  url: SITE_URL,
  logo: `${SITE_URL}/lak-arts-logo.png`,
  description: DESCRIPTION_EN,
  inLanguage: ["zh-Hant", "en"],
  sameAs: [],
  mainEntityOfPage: {
    "@type": "CollectionPage",
    name: "館藏選粹 · Featured Collection",
    url: `${SITE_URL}/#collection`,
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(museumJsonLd) }}
        />
      </head>
      <body className="antialiased">
        <ReducedMotionConfig>{children}</ReducedMotionConfig>
      </body>
    </html>
  );
}
