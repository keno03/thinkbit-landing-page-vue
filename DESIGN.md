---
name: ThinkBIT Solutions
description: Primary landing page for ThinkBIT Solutions
colors:
  primary: "#0A2540"
  secondary: "#F97316"
  neutral-bg: "#FFFFFF"
  neutral-alt: "#F3F4F6"
  text-body: "#4B5563"
  text-muted: "#9CA3AF"
typography:
  display:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "56px"
    fontWeight: 800
    lineHeight: 1.2
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 700
    lineHeight: 1.3
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  card: "12px"
  pill: "9999px"
spacing:
  section-y: "80px"
  card-padding: "24px"
  container: "24px"
components:
  cta-primary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.pill}"
    padding: "14px 36px"
  cta-primary-hover:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.neutral-bg}"
  button-ghost:
    textColor: "{colors.secondary}"
    rounded: "{rounded.pill}"
  service-card:
    backgroundColor: "{colors.neutral-bg}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  nav-link:
    textColor: "{colors.primary}"
  event-card:
    backgroundColor: "{colors.neutral-bg}"
    rounded: "{rounded.card}"
    padding: "32px 24px"
---

# Design System: ThinkBIT Solutions

## 1. Overview

**Creative North Star: "The Executive Brief"**

ThinkBIT Solutions' landing page communicates confidence through clarity. Every element is purposeful — nothing decorative, nothing that doesn't earn its place. The deep navy establishes authority and stability; the orange accent is used sparingly to signal action, not to decorate.

The design rejects generic template aesthetics (cookie-cutter cards, stock-photo heroes, formulaic layouts) in favor of a bespoke, intentional composition that mirrors the quality ThinkBIT delivers to its clients.

**Key Characteristics:**
- **Purposeful restraint** — one accent color, one typeface, minimal decoration
- **Trust architecture** — social proof, hard statistics, and certification badges visible throughout
- **Professional confidence** — generous whitespace, strong typographic hierarchy, no filler
- **Mobile-first intent** — sections stack cleanly, padding halves, nav collapses to hamburger

## 2. Colors

A restrained two-palette system. Deep navy anchors trust; a single orange accent drives action without competing for attention. Neutrals provide clean surfaces and alternating rhythm.

### Primary
- **Deep Navy** (#0A2540): Headers, footer background, primary text, statistics section background. The brand's weight and authority.

### Secondary
- **Vibrant Orange** (#F97316): Primary CTA buttons ("Inquire Now", "Let's Talk"), active states, card link text. Used on ≤10% of any given screen — its rarity makes it meaningful.

### Neutral
- **White** (#FFFFFF): Default page background, card backgrounds, hero background.
- **Light Gray** (#F3F4F6): Alternating section background (Services section), social proof banner.
- **Gray 700** (#4B5563): Body text, subtitles, card descriptions.
- **Gray 400** (#9CA3AF): Muted text, footer links, social proof separators.

### Named Rules
**The Rarity Rule.** Orange is reserved for actionable elements — CTAs and clickable links only. It never appears as a decorative border, background fill, or heading color. Its scarcity is what makes it signal.

## 3. Typography

**Font Family:** Inter (Sans-serif). Fallback: system-ui.

**Character:** Professional, clean, highly legible. A single sans-serif stack carries the full hierarchy — no display/body pairing needed. The weight contrast (800 → 700 → 600 → 400) creates clear hierarchy without relying on color or size alone.

### Hierarchy
- **Display** (800, 56px, 1.2): Hero title only. Maximum impact for the single most important line on the page.
- **Headline** (700, 40px, 1.3): Section titles. Bold enough to anchor a section, restrained enough not to compete with the hero.
- **Title** (600, 24px, 1.4): Card titles and event names. Readable at a glance, distinct from body.
- **Body** (400, 16px, 1.6): Paragraph text, subtitles, descriptions. Generous line height for sustained reading.
- **Label** (600, 14px, uppercase, 0.5px letter-spacing): CTA buttons and "LEARN MORE" links. All-caps for action identification.

### Named Rules
**The One-Family Rule.** Inter everywhere. No secondary font, no display typeface. Cohesion through consistency.

## 4. Elevation

Flat with tonal layering. Depth is conveyed through background color shifts (white on light gray, white on navy), not through shadows. Cards are flat at rest; a subtle shadow appears on hover as a confirmation cue, not as a structural depth signal.

No ambient shadows. No lifted surfaces at rest. The page reads as a clean, two-dimensional document — intentional for a professional services brand.

### Shadow Vocabulary
- **Card hover** (`box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1)`): Applied only on `:hover` to confirm interactivity.
- **Nav shadow** (`box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08)`): Subtle separation line for sticky header. Not a floating effect.

### Named Rules
**The Flat-by-Default Rule.** Surfaces are flat at rest. Shadows are a response to interaction, not a design feature.

## 5. Components

### Buttons
- **Shape:** Pill shape (border-radius: 9999px), full uppercase text, 14px, weight 600, 0.5px letter-spacing.
- **Primary CTA ("INQUIRE NOW"):** Orange (#F97316) background, white text, 14px 36px padding. Hover: slight opacity reduction to 0.9. Used in the hero section.
- **Secondary CTA ("Let's Talk"):** Same orange pill shape, 10px 28px padding (slightly smaller for nav context). Used in the navigation bar and footer.
- **Ghost/Link ("LEARN MORE"):** Orange text, no background, no border. Pill shape not applied. Used inside service cards.

### Service Cards
- **Corner Style:** 12px radius
- **Background:** White
- **Shadow Strategy:** Flat at rest, hover shadow (0 4px 20px rgba(0, 0, 0, 0.1)) on interaction
- **Internal Padding:** 24px
- **Layout:** CSS auto-fit grid (min-width 280px)
- **Children:** Title (H3, 24px/600/1.4), description (body, 16px/400/1.6), "LEARN MORE" link (ghost)

### Event Cards
- **Corner Style:** 12px radius
- **Background:** White, with a 1px border (#F3F4F6) at rest
- **Shadow Strategy:** Flat at rest, subtle hover shadow
- **Internal Padding:** 32px 24px
- **Layout:** Three-column grid on desktop, single column on mobile
- **Children:** Title (H3, 24px/600), description (body)

### Navigation
- **Style:** Horizontal link bar, white background, subtle bottom shadow (1px 3px rgba(0,0,0,0.08))
- **Typography:** 15px, weight 500, primary color
- **Dropdown Indicators:** Small down-chevron (U+25BE) after "Services" and "Events"
- **Mobile:** Center links hidden, hamburger menu toggles vertical nav, CTA remains visible

### Stats Display
- **Background:** Full navy (#0A2540) section
- **Value Text:** 48px, weight 800, white, 1.1 line height
- **Label Text:** 15px, gray-400 (#9CA3AF)
- **Layout:** Four-column flex, centered horizontally

### Footer
- **Background:** Navy (#0A2540)
- **Headings:** White, 15px, weight 700
- **Links:** Gray-400 (#9CA3AF), 14px, hover → white
- **Badges:** Outlined style, 1px white border at 30% opacity, 12px text
- **Bottom Bar:** Top border at 10% white, centered copyright text (13px, gray-400)
- **Layout:** 5-column grid (brand 2fr, links 1fr each, badges 1.5fr), single column on mobile

## 6. Do's and Don'ts

### Do:
- **Do** use Deep Navy (#0A2540) for all headings, footers, and the statistics section.
- **Do** use Vibrant Orange (#F97316) exclusively for CTAs and clickable links.
- **Do** use the pill shape (border-radius: 9999px) for all CTA buttons.
- **Do** use 12px rounded corners for cards and containers.
- **Do** keep all cards flat at rest; use shadow only on hover.
- **Do** use Inter as the sole font family across all elements.
- **Do** halve all Y-axis padding at the 768px breakpoint.

### Don't:
- **Don't** use orange for anything non-actionable (headings, backgrounds, decorative elements).
- **Don't** use shadows on surfaces at rest — shadows signal interactivity only.
- **Don't** introduce a second font family or a display typeface.
- **Don't** use generic stock imagery or template-style layouts.
- **Don't** overlap colors, fonts, or radii not defined in this document.
- **Don't** add animations beyond hover transitions — this is a clean, professional page, not a showcase.
- **Don't** create dark variants of any section (the page is light by design).
