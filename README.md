# 千年硯韻 — 全球華人硯文化數位博物館

> 一方硯，承載千年文脈。
> 私人典藏 × 學術研究 × 數位傳承

A premium digital museum landing page for a renowned private collector of Chinese inkstones (硯台).
The aesthetic draws on Song Dynasty literati minimalism, museum-grade catalog typography, and the
quiet authority of a scholar's studio.

## Stack

- **Next.js 15** (App Router) + **React 19**
- **Tailwind CSS 3.4** with a hand-tuned ink/paper/cinnabar palette
- **Framer Motion 12** for slow, contemplative reveals
- **Noto Serif TC** + **Cormorant Garamond** + **EB Garamond** + **ZCOOL XiaoWei** via `next/font/google`

## Sections

1. **Hero** — vertical Chinese typography, ink-bleed reveal, cinematic studio plate
2. **About the Collector** — silhouette plate, four key statistics, mission line
3. **Featured Collection** — six masterworks rendered as auction-catalog cards with modal entries
4. **The Art of Inkstones** — opening prose, Four Treasures of the Study, two-millennium timeline, three-pillar essay
5. **Gallery** — masonry plates with full lightbox (keyboard nav)
6. **Recognition & Publications** — institution marquee + record entries + closing citation
7. **Consultation** — letter-of-introduction form with bilingual labels
8. **Footer** — brand block, sitemap, channels, three QR placeholders

## 硯學 `/learn`

Beginner-to-connoisseur guide. Plain text for newcomers; collapsible 行家細讀 notes for enthusiasts.
All copy and its sources live in `lib/learn.ts`. Diagrams are SVG illustrations, not identification references.

## Design system

| Token        | Value      | Use                        |
|--------------|------------|----------------------------|
| `ink`        | `#0E0B08`  | dominant background        |
| `paper`      | `#F5EFE4`  | foreground / light mode bg |
| `cinnabar`   | `#8B2C20`  | seal red, accent           |
| `teagold`    | `#B89968`  | rule lines, italic kicker  |
| `smoke`      | `#5A4F45`  | secondary muted            |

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

Theme toggle is in the top right. Default is dark (museum / ink mode); preference is persisted to
`localStorage` under the `theme` key. CSS variables in `app/globals.css` drive both modes.

## Notes on imagery

The repo uses CSS- and SVG-generated artwork in lieu of real photography so the scaffold is
self-contained. Replace the `<InkstoneArt>` instances and the `<GalleryArt>` patterns with real
museum-grade photographs when you are ready to produce.

---

設計理念：宋意藏鋒，華而不俗。Built in the spirit of the Song.
