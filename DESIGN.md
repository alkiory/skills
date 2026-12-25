---
name: Alkiory Skills
description: A practical, documentation-first home for skills built for developers and coding agents.
colors:
  page: "oklch(0.17 0.02 255)"
  surface: "oklch(0.205 0.022 255)"
  sidebar: "oklch(0.145 0.02 255)"
  ink: "oklch(0.94 0.01 250)"
  muted: "oklch(0.78 0.018 250)"
  quiet: "oklch(0.68 0.015 250)"
  line: "oklch(0.34 0.02 255)"
  line-soft: "oklch(0.27 0.018 255)"
  accent: "oklch(0.79 0.16 295)"
  accent-strong: "oklch(0.85 0.13 295)"
  accent-soft: "oklch(0.28 0.055 295)"
  code: "oklch(0.115 0.015 255)"
  code-ink: "oklch(0.91 0.012 250)"
typography:
  display:
    fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', serif"
    fontSize: "clamp(2.5rem, 4vw, 3.4rem)"
    fontWeight: 600
    lineHeight: 1.08
  body:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  supporting:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
  compact:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 720
    lineHeight: 1.4
    letterSpacing: "0.09em"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Consolas, Liberation Mono, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  xs: "0.25rem"
  sm: "0.42rem"
  md: "0.5rem"
  lg: "0.55rem"
spacing:
  gutter: "clamp(1.15rem, 3.2vw, 3.4rem)"
  reading-width: "48rem"
  content-max: "76rem"
---

# Design System: Alkiory Skills

## Overview

**Creative North Star: "The Working Reference"**

This is a clear, compact documentation surface for people who want to put practical skills to work. Layered blue-charcoal surfaces reduce glare and create a calm workbench for setup commands, real prompts, and boundaries. A crisp violet accent marks actions and orientation; restrained serif headlines bring editorial character without undermining the developer-focused interface.

The system favors stable, visible content over app-like chrome: navigation is explicit, code is readable, and the catalog remains present when JavaScript is unavailable. The main page is a dark docs shell with a persistent topic rail, a focused reading column, and a small outline rail on wide screens.

**Key Characteristics:**
- Documentation-first hierarchy with practical examples near the top.
- Deep blue-charcoal surfaces and a restrained violet accent.
- Flat dividers and tonal surfaces; elevation is reserved for floating search results.

## Colors

Blue-charcoal neutrals establish a low-glare canvas; the violet accent is reserved for active navigation, links, and small status markers.

### Primary
- **Electric Violet** (`oklch(0.79 0.16 295)`): Main accent for orientation, status, and emphasized links.
- **Lavender Signal** (`oklch(0.85 0.13 295)`): Hover and high-contrast accent state.
- **Violet Tint** (`oklch(0.28 0.055 295)`): Low-emphasis active navigation and badge backgrounds.

### Neutral
- **Midnight Canvas** (`oklch(0.17 0.02 255)`): Quiet page background and lower surface.
- **Slate Surface** (`oklch(0.205 0.022 255)`): Main reading canvas and interactive controls.
- **Deep Rail** (`oklch(0.145 0.02 255)`): Sidebar and deepest surface.
- **Frosted Ink** (`oklch(0.94 0.01 250)`): Primary text.
- **Readable Slate** (`oklch(0.78 0.018 250)`): Supporting copy with comfortable contrast.
- **Soft Slate** (`oklch(0.68 0.015 250)`): Metadata and low-priority labels.
- **Steel Divider** (`oklch(0.34 0.02 255)`): Component boundaries and dividers.
- **Shadow Divider** (`oklch(0.27 0.018 255)`): Subtle separators and inline-code borders.
- **Terminal Well** (`oklch(0.115 0.015 255)`): Code-block background.
- **Code Mist** (`oklch(0.91 0.012 250)`): Code-block text.

## Typography

**Display Font:** System serif (`ui-serif, Georgia, Cambria, "Times New Roman", serif`)
**Body Font:** System sans (`ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`)
**Label/Mono Font:** System sans for labels; system monospace for commands and code.

**Character:** Serif headlines create a measured editorial note, while sans-serif body copy stays familiar and efficient for developer documentation. Body copy is 16px; supporting text is 14px; secondary metadata stays at least 13px. Monospace is reserved for actual technical material and terminal details.

### Hierarchy
- **Display** (600, `clamp(2.5rem, 4vw, 3.4rem)`, 1.08): Page title and the lead statement.
- **Headline** (600, `clamp(1.7rem, 3vw, 2.15rem)`): Major documentation sections.
- **Body** (400, `1rem` / 16px, 1.65): Explanations, instructions, and skill descriptions.
- **Supporting** (400, `0.875rem` / 14px, 1.55): Setup steps and secondary skill descriptions.
- **Compact** (400, `0.8125rem` / 13px, 1.5): Breadcrumbs, source notes, and supporting metadata.
- **Label** (720, `0.8125rem` / 13px minimum, 1.4, `0.09em` tracking): Section overlines and compact metadata.
- **Code** (400, `0.875rem` / 14px, 1.6): Commands and prompts.

## Layout

The wide-screen shell uses a sticky left topic navigation, a centered reading column capped at `48rem`, and a narrow page outline. The overall content is capped at `76rem`; page gutters scale with the viewport. Below `76rem`, the right outline drops away; below `54rem`, navigation becomes an in-flow disclosure and the content uses the reading width. At small widths, prompt and metadata grids collapse to one column. Keep commands and prose in the main reading flow rather than turning the page into a dashboard.

## Elevation & Depth

The interface is predominantly flat. Steel dividers and subtle charcoal surface shifts define regions; the floating mobile navigation may use `0 12px 28px oklch(0.04 0.012 255 / 55%)`. Do not add ambient card shadows to ordinary documentation sections.

## Shapes

Controls and code surfaces use restrained small corners (`0.25rem`–`0.55rem`); status dots remain circular. Use borders and whitespace for grouping, not oversized rounded-card treatments.

## Components

- **Top bar:** Sticky, compact, lightly translucent charcoal surface with a bottom divider. Keep the creator mark and repository action simple.
- **Navigation:** Sidebar links use modest corner rounding and a subtle neutral hover surface. Preserve clear focus-visible outlines.
- **Code panel:** Near-black terminal block with light monospace text and a small, uppercase label. Keep real commands selectable and copyable.
- **Search:** A native input with visible label and focus ring; suggestions can float above content with the documented restrained shadow.
- **Skill entry:** Present public status and local-only status as text labels, not color alone. Keep descriptions and triggers readable in the document flow.

## Do's and Don'ts

### Do:
- **Do** keep skill setup, genuine usage examples, and scope boundaries easy to find.
- **Do** keep all catalog content available without JavaScript; treat search as progressive enhancement.
- **Do** preserve visible keyboard focus and reduced-motion behavior.
- **Do** use the violet accent sparingly for navigation, links, and status.

### Don't:
- **Don't** imply local-only skills are published or installable.
- **Don't** replace the documentation flow with decorative cards or dashboard chrome.
- **Don't** add external assets or blocking dependencies for basic reading.
- **Don't** rely on color alone to distinguish publication status.
