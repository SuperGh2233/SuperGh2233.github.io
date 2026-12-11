---
version: "2.0"
name: "SuperGh2233 Portfolio and Technical Blog"
description: "Warm-paper editorial layout with engineering-terminal accents for a Chinese-language developer portfolio and technical blog. Large serif headlines, one terracotta accent, and a single warm-black showcase panel per view."
colors:
  page: "#f7f5ee"
  page-dark: "#131312"
  surface: "#fffdf8"
  surface-dark: "#1b1b19"
  surface-soft: "#ece9de"
  surface-soft-dark: "#272624"
  ink: "#141413"
  ink-dark: "#f7f5ee"
  body: "#3d3d3a"
  body-dark: "#c6c3b8"
  muted: "#66645d"
  muted-dark: "#99968c"
  line: "#e0dccd"
  line-dark: "#2c2b28"
  accent: "#a8471f"
  accent-dark: "#e8956d"
  panel: "#191815"
  panel-dark: "#1f1e1a"
typography:
  serif: "Newsreader Variable, Noto Serif SC, Source Han Serif SC, Songti SC, serif"
  sans: "Inter, ui-sans-serif, system-ui, PingFang SC, Microsoft YaHei, sans-serif"
  mono: "SFMono-Regular, Consolas, Liberation Mono, monospace"
  hero: "clamp(46px, 8.6vw, 112px) / 1.12, weight 700"
  page-heading: "clamp(42px, 6.4vw, 80px) / 1.15, weight 700"
rounded:
  md: 16px
  lg: 24px
  showcase: 32px
  pill: 999px
spacing:
  content-width: 1160px
  prose-width: 760px
  section: "clamp(56px, 8vw, 104px)"
---

## 1. Visual Theme & Atmosphere

A personal portfolio and technical publication for an AI application and Agent engineer. The look is an editorial magazine crossed with an engineering terminal: warm paper, large serif headlines, hairline rules, and one deep warm-black panel that shows the product itself. Confident and spacious, never decorative for its own sake.

## 2. Color Palette & Roles

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| --page | #f7f5ee | #131312 | Main canvas, with two very faint warm glows |
| --surface | #fffdf8 | #1b1b19 | Cards and the reading column |
| --surface-soft | #ece9de | #272624 | Hover fills, table heads, inline code |
| --ink | #141413 | #f7f5ee | Headings, primary buttons, active nav |
| --muted | #66645d | #99968c | Metadata and secondary copy |
| --accent | #a8471f | #e8956d | The only accent: links, numbering, progress, highlights |
| --panel | #191815 | #1f1e1a | Homepage showcase and footer, dark in both themes |

Use the custom properties in `src/styles/global.css`. Do not scatter hex values through components. Do not add a second accent.

## 3. Typography Rules

- h1–h3 use `--serif`. Fonts are self-hosted through `@fontsource` (Newsreader variable; Noto Serif SC 600 and 700), imported in `BaseLayout.astro`.
- Body, navigation and buttons use `--sans`. Dates, tags, numbering and code use `--mono`.
- One word in the homepage headline may take the accent color; do not color whole headings.

## 4. Component Stylings

| Component | Treatment |
| --- | --- |
| Header | Floating pill with backdrop blur; current page is a filled ink pill; 2px accent scroll progress at the very top |
| Showcase (`.spotlight-panel`) | Warm-black panel, numbered highlights, product screenshot inside a tilted window that straightens on hover. One per page |
| Project card | 24px radius, 12px inner frame, lifts 6px with an accent border on hover; image zooms slightly |
| Article row | Mono index number, serif title, accent wash and arrow on hover; whole row clickable |
| Feature post | The recommended article as a large bordered card |
| Buttons | Pills, 48px tall; primary is ink and turns accent on hover |
| Section heading | Large serif title with a strong rule underneath |
| Footer | Warm-black, large serif statement from `profile.jobFocus` |

## 5. Layout Principles

- 1160px container; prose stays within 760px.
- Home: oversized headline → showcase panel → featured projects → writing (sticky left title, list on the right).
- Blog index and tag pages: sticky tag column plus article list (`.split`).
- Reading pages keep the three-column layout; the article column is a raised surface.
- Separate sections with space and hairlines, not nested boxes.

## 6. Motion

Entrance rise on hero and page headings, scroll reveal on lists, hover lift on cards. With `prefers-reduced-motion`, set `animation: none` and `transition: none` — do not use near-zero durations, because they corrupt Mermaid's text measurement.

## 7. Do's and Don'ts

- Do support the automatic, light and dark theme modes, and keep visible focus styles.
- Do keep real project evidence (screenshots, proof lines, source links) as the visual content.
- Don't add decorative gradients or badges beyond the ones listed here.
- Don't hide information behind hover only.

## 8. Responsive Behavior

At 900px the showcase and split layouts become one column and the window tilt is removed. At 760px the header wraps into two rows, grids become one column, and article numbering is hidden. No horizontal page scroll at 390px.

## 9. Agent Prompt Guide

For interface changes, follow this file and `src/styles/global.css`. Reuse tokens and existing classes. Check desktop and 390px in both themes. Any intentional design-system change updates the CSS and this document together.
