import { OG_IMAGE, SITE_URL, withBase } from "@/lib/path";
import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, LXGW_WenKai_TC, Noto_Serif_TC } from "next/font/google";
import ReducedMotionConfig from "@/components/MotionConfig";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

// 可變字重：一組檔案涵蓋所有粗細
const han = Noto_Serif_TC({
  subsets: ["latin"],
  variable: "--font-han",
  display: "swap",
});

// 楷體標題。必須用繁體字型：簡體字型缺「硯、關、於、鑒」等字，會被系統黑體頂替。
const kai = LXGW_WenKai_TC({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-kai",
  display: "swap",
});

const TITLE = "樂觀堂 Lak Arts · 千年硯韻 · 從零認識硯台";
const DESCRIPTION_ZH = "從零認識硯台：怎麼看、怎麼用、怎麼分辨。圖文並茂，新手看得懂，行家有收穫。";
const DESCRIPTION_EN =
  "An illustrated beginner's guide to Chinese inkstones: how to read, use and tell them apart.";
const DESCRIPTION = `${DESCRIPTION_ZH} ${DESCRIPTION_EN}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Lak Arts", "樂觀堂",
    "硯台", "歙硯", "端硯", "洮河硯", "澄泥硯",
    "Chinese inkstone", "scholar's studio", "Four Treasures of the Study",
    "文房四寶", "宋代美學",
  ],
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  icons: {
    icon: withBase("/logo-192.png"),
    apple: withBase("/logo-192.png"),
  },
  openGraph: {
    title: "樂觀堂 Lak Arts · 千年硯韻",
    description: DESCRIPTION_ZH,
    url: `${SITE_URL}/`,
    type: "website",
    locale: "zh_TW",
    alternateLocale: ["en_US"],
    siteName: "樂觀堂 Lak Arts",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "一方硯，承載千年文脈" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "樂觀堂 Lak Arts · 千年硯韻",
    description: DESCRIPTION_EN,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = { themeColor: "#F4F5F0", colorScheme: "light dark" };

const siteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "樂觀堂 Lak Arts · 千年硯韻",
  alternateName: "Lak Arts Inkstone Guide",
  url: `${SITE_URL}/`,
  description: DESCRIPTION_EN,
  inLanguage: ["zh-Hant", "en"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="zh-Hant"
      className={`${display.variable} ${han.variable} ${kai.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('lakarts-theme') === 'dark') document.documentElement.classList.add('dark');
              } catch(e) {}
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
      </head>
      <body className="antialiased">
        <a href="#main" className="skip-link">跳到主要內容</a>
        <noscript><style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style></noscript>
        <ReducedMotionConfig>{children}</ReducedMotionConfig>
      </body>
    </html>
  );
}
