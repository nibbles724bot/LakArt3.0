# 千年硯韻 — 全球華人硯文化數位博物館

> 一方硯，承載千年文脈。
> 私人典藏 × 學術研究 × 數位傳承

A premium digital museum landing page for a renowned private collector of Chinese inkstones (硯台).
The aesthetic draws on Song Dynasty literati minimalism, museum-grade catalog typography, and the
quiet authority of a scholar's studio.

## 線上網站

- GitHub Pages：https://nibbles724bot.github.io/LakArt3.0/
- 硯學頁：https://nibbles724bot.github.io/LakArt3.0/learn

## 內容與介面規則

- 標題用 LXGW WenKai TC（繁體楷體）。不要換成簡體毛筆字型，會缺「硯、關、於、鑒」等字。
- 字級用 `tailwind.config.ts` 的 rem 級距（`text-copy` 等），不寫死 px，讀者放大字體才有效。
- 術語解釋集中在 `lib/glossary.ts`；內文包一層 `<Gloss>` 就會自動加上可點的解釋。
- 中文字最小 14px，按鈕與連結高度至少 44px，英文標 `lang="en"`。
- 聯絡表單會開啟訪客的郵件程式（`mailto:`），網站本身不收資料；信箱在 `lib/path.ts` 的 `EMAIL`，留空時整個交流區與選單連結會自動隱藏。
- 分享預覽圖是 `public/og.jpg`。

## Stack

- **Next.js 15** (App Router) + **React 19**
- **Tailwind CSS 3.4** with a hand-tuned ink/paper/cinnabar palette
- **Framer Motion 12** for slow, contemplative reveals
- **Noto Serif TC** (variable) + **LXGW WenKai TC** + **Cormorant Garamond** via `next/font/google`

## Sections

1. **Hero** — vertical Chinese typography, ink-bleed reveal, cinematic studio plate
2. **About the Collector** — silhouette plate, four key statistics, mission line
3. **Featured Collection** — six masterworks rendered as auction-catalog cards with modal entries
4. **The Art of Inkstones** — opening prose, Four Treasures of the Study, two-millennium timeline, three-pillar essay
5. **Gallery** — masonry plates with full lightbox (keyboard nav)
6. **Recognition & Publications** — institution list + record entries + closing citation
7. **Consultation** — letter-of-introduction form with bilingual labels
8. **Footer** — brand block, sitemap, channels

## 硯學 `/learn`

Beginner-to-connoisseur guide. Plain text for newcomers; collapsible 行家細讀 notes for enthusiasts.
All copy and its sources live in `lib/learn.ts`. Diagrams are SVG illustrations, not identification references.

## Design system

| Token        | Light     | Dark      | Use                         |
|--------------|-----------|-----------|-----------------------------|
| `--bg`       | `#F4F5F0` | `#202927` | 宣紙白 / 墨青, page          |
| `--stage`    | celadon   | celadon   | 青瓷灰, behind every inkstone |
| `--fg`       | `#1C2422` | `#F1F2EA` | 墨, text                    |
| `--accent`   | `#A5342A` | `#A5342A` | 硃砂, accent                |
| `--gold`     | `#7A5F2E` | `#D6BB85` | small labels, links         |

Vertical Chinese typography is achieved via `writing-mode: vertical-rl`. Section chapter marks use
classical numerals (壹 貳 參 肆 伍 陸 柒) paired with their Latin equivalents in italics.

## Run

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## GitHub Pages

`.github/workflows/pages.yml` builds a static export (`PAGES_BASE_PATH=/LakArt3.0`) on every push to `main`.
Settings → Pages → Source must be **GitHub Actions**. Use `withBase()` from `lib/path.ts` for internal links and `public/` files.

## Theming

Theme toggle is in the top right. Default is light; preference is persisted to
`localStorage` under the `lakarts-theme` key. CSS variables in `app/globals.css` drive both modes.

## Notes on imagery

The repo uses CSS- and SVG-generated artwork in lieu of real photography so the scaffold is
self-contained. Replace the `<InkstoneArt>` instances and the `<GalleryArt>` patterns with real
museum-grade photographs when you are ready to produce.

---

設計理念：宋意藏鋒，華而不俗。Built in the spirit of the Song.
