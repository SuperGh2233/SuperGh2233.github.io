---
version: "1.0"
name: "SuperGh2233 Portfolio and Technical Blog"
description: "A calm, precise Chinese-language developer portfolio and technical blog. It pairs warm light and charcoal dark surfaces with a restrained cobalt accent, clear editorial hierarchy, and subtle interaction."
colors:
  page: "#faf9f5"
  page-dark: "#141413"
  surface: "#f5f4ed"
  surface-dark: "#1b1b19"
  surface-soft: "#e8e6dc"
  surface-soft-dark: "#262624"
  ink: "#141413"
  ink-dark: "#faf9f5"
  body: "#3d3d3a"
  body-dark: "#c2c0b6"
  muted: "#5e5d59"
  muted-dark: "#87867f"
  line: "#dedcd1"
  line-dark: "#2c2c2a"
  accent: "#2f4bc0"
  accent-dark: "#8fa6ff"
  accent-soft: "#eceaf3"
  accent-soft-dark: "#1c1c24"
typography:
  display:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(48px, 7vw, 84px)"
    fontWeight: 760
    lineHeight: 1.05
    letterSpacing: "-0.07em"
  page-heading:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(34px, 5vw, 52px)"
    fontWeight: 760
    lineHeight: 1.18
    letterSpacing: "-0.055em"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: 16px
    lineHeight: 1.7
  mono:
    fontFamily: "SFMono-Regular, Consolas, Liberation Mono, monospace"
rounded:
  tag: 6px
  control: 9px
  media: 12px
  card: 18px
  pill: 999px
spacing:
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  section-desktop: 84px
  section-mobile: 56px
  content-width: 1080px
  prose-width: 760px
---

## 1. Visual Theme & Atmosphere

The site is a personal portfolio and technical publication for an AI application and Agent engineer. Keep it calm, precise, credible, and easy to scan. Use warm near-white surfaces in light mode and charcoal surfaces in dark mode. Cobalt is the single expressive accent; monochrome buttons, fine borders, and restrained spacing carry most of the interface.

Preserve the existing visual identity in src/styles/global.css. This document describes that system so future UI work stays consistent; it does not authorize a site-wide redesign.

## 2. Color Palette & Roles

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| Page | #faf9f5 | #141413 | Main canvas |
| Surface | #f5f4ed | #1b1b19 | Cards, header and footer |
| Soft surface | #e8e6dc | #262624 | Tags, inline code and subtle fills |
| Ink | #141413 | #faf9f5 | Headings and primary text |
| Body | #3d3d3a | #c2c0b6 | Article and supporting text |
| Muted | #5e5d59 | #87867f | Metadata and secondary labels |
| Line | #dedcd1 | #2c2c2a | Dividers and quiet borders |
| Accent | #2f4bc0 | #8fa6ff | Links, focus, active states and status |
| Accent soft | #eceaf3 | #1c1c24 | Selected and accent-tinted surfaces |

Use the CSS custom properties already defined in global.css. Do not scatter new hex values through components. Keep the primary action monochrome through the existing button background tokens; reserve cobalt for emphasis and interaction.

## 3. Typography Rules

- Use Inter with system sans-serif fallbacks. Preserve the Chinese system-font fallbacks already configured in global.css.
- Hero headings are large, compact, and tightly tracked. Keep the secondary hero line visibly quieter than the name.
- Page headings scale from 34px to 52px; section headings scale from 26px to 36px.
- Body copy should remain comfortable to read, with line-height around 1.7. Long-form article prose uses a narrower measure and line-height around 1.9.
- Use the existing monospace stack for code, technical labels, and compact metadata. Avoid monospace for paragraphs.

## 4. Component Stylings

| Component | Existing treatment |
| --- | --- |
| Header | Sticky, translucent surface with a fine lower border and 14px backdrop blur |
| Brand mark | 34px square, dark or light ink fill, 9px radius; small hover rotation |
| Navigation | Muted labels, clear current-page state, thin animated underline |
| Primary button | Monochrome fill, pill shape, 46px minimum height; subtle hover lift |
| Text link | Ink by default, cobalt on hover; small arrow shifts on hover |
| Project card | Surface fill, 1px border, 18px radius; restrained glow and 3px hover lift |
| Article row | Full-width clickable row with hairline separators and compact metadata |
| Tag | Soft surface, monospace label, 6px radius |
| Project media | Cropped image or demo frame with 12px radius |
| Long-form prose | 760px maximum measure; clear heading rhythm, simple tables and bordered code blocks |

Use existing components and CSS classes where they fit. Keep interaction states visible for hover, focus, active, selected, and current-page states.

## 5. Layout Principles

- Use a centered 1080px site container; long-form prose stays within 760px.
- Desktop hero may use a two-column layout when a featured project is present. Stack it into one column on narrow screens.
- Use two columns for project cards on desktop and one column on mobile.
- Separate content sections with generous vertical spacing and fine rules rather than adding extra card layers.
- Keep the homepage focused: concise introduction, featured work, and a short list of recent or recommended writing.
- Align related content to a consistent grid and avoid unnecessary nested containers.

## 6. Depth & Elevation

Build hierarchy with surface changes, thin borders, and small soft shadows. Project cards can rise slightly on hover. Keep the hero dot pattern faint and localized around the pointer. Avoid heavy drop shadows, glass effects on content cards, and large decorative gradients.

## 7. Do's and Don'ts

### Do

- Reuse the established light/dark tokens and support the current automatic, light, and dark theme modes.
- Keep the cobalt accent sparse and purposeful.
- Preserve meaningful project evidence, readable article previews, and clear source links.
- Use subtle motion only when it helps explain interactivity.
- Keep visible focus styles and respect reduced-motion preferences.

### Don't

- Add a second saturated accent color without a deliberate design decision.
- Replace the existing palette with a copied third-party brand palette.
- Add decorative cards, badges, gradients, or animations that make the homepage harder to scan.
- Depend on hover alone to expose actions or information.
- Introduce new font downloads or icon packages for small visual refinements.

## 8. Responsive Behavior

The main layout breakpoint is 760px. Below it, use a 36px horizontal page gutter, cap content around 600px, collapse project grids and split cards to one column, and stack section headings and footer content. Keep buttons and navigation touch-friendly, allow labels to wrap, and prevent code blocks or media from widening the viewport. Honor prefers-reduced-motion and keep all content visible when JavaScript is unavailable.

## 9. Agent Prompt Guide

For interface changes in this repository, follow DESIGN.md and the existing CSS in src/styles/global.css. Reuse the established tokens and components, preserve light/dark behavior, check the 760px mobile layout, and keep motion subtle. Treat any intentional design-system change as a coordinated update to both the CSS tokens and this document.

Format reference: [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md/tree/main/design-md). This document records the site's existing design system.
