---
name: Sketchbench
description: An independent guide to Arduino boards for first-time makers.
colors:
  bench-putty: "#dedad3"
  bench-putty-deep: "#d3cec6"
  ink: "#0a0a0a"
  ink-muted: "#55514c"
  solder-teal: "#256f82"
  solder-teal-ink: "#ffffff"
  night-ground: "#0a0a0a"
  night-surface: "#151515"
  night-ink: "#dedad3"
  night-muted: "#84827e"
typography:
  display:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "clamp(38px, 3.24vw + 25.4px, 72px)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "clamp(30px, 1.72vw + 23.3px, 48px)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  small:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.01em"
  code:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.58
rounded:
  sm: "8px"
  md: "12px"
  lg: "20px"
spacing:
  s-1: "4px"
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-5: "24px"
  s-6: "32px"
  s-8: "64px"
  s-10: "128px"
  card-gap: "16px"
  gutter: "24px"
  page-edge: "48px"
  section-top: "120px"
  section-bottom: "72px"
components:
  button-primary:
    backgroundColor: "{colors.solder-teal}"
    textColor: "{colors.solder-teal-ink}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "44px"
  button-secondary:
    textColor: "{colors.ink}"
  tile:
    rounded: "{rounded.lg}"
  panel:
    rounded: "{rounded.lg}"
---

# Design System: Sketchbench

## Overview

**Creative North Star: "The Workbench"**

Sketchbench reads like a maker's bench under good light. The ground is putty, the colour of an anti-static mat. The ink is near-black. The one colour is a teal taken from the solder mask of a bare board. Every picture is a real board, a real breadboard or a real bench, never a render or an illustration. The page is a calm, practical place to make one decision: which board to buy first.

The system is built on the taste-skill kit in `public/assets/` (grid, type scale, buttons, nav, hover and press). The kit is never edited. Page CSS (`app/page.css`, `app/motion.css`) adds only what sits inside a visual or what the kit lacks, and it always reads the kit's tokens.

**Key Characteristics:**
- One screen per section: every h2 sits 120px under its section's top.
- One accent colour, used only for the primary action and its echoes.
- Real photographs only, every one with descriptive alt text.
- Motion that answers a press or a hover. The hero entrance is the only authored moment.
- Hierarchy comes from weight and size, never from extra colour.

## Colors

The palette is warm stone, near-black ink and a single solder-mask teal.

### Primary
- **Solder Teal** (#256f82): the primary action ("Find your board"), in the nav, the hero and the phone action bar. White text on it measures 5.71:1. It is never used for decoration, headings or body links.

### Neutral
- **Bench Putty** (#dedad3): the page ground.
- **Bench Putty Deep** (#d3cec6): the surface step for the compare section and quiet panels.
- **Ink** (#0a0a0a): headings and body text (14.2:1 on putty).
- **Ink Muted** (#55514c): secondary text, labels and table headers (5.65:1 on putty, 5.03:1 on the deep surface).
- **Lines**: ink at 11% (`--line`) for rules, and at 20% (`--line-strong`) for table header rules.

### Night band (the `#projects` dark band)
- **Night Ground** (#0a0a0a), **Night Surface** (#151515), **Night Ink** (#dedad3), **Night Muted** (#84827e, about 5:1).

### Named Rules
**The One Teal Rule.** Teal marks the action a visitor can take, and nothing else. If a second element wants colour, give it weight instead.

**The Weight Not Colour Rule.** A warning a buyer must notice (3.3 V logic in the spec table) is set in weight 500 with a muted suffix, never in red or teal.

## Typography

**Display Font:** Sora (self-hosted by `next/font`, metric-matched fallback), weight 400 with tight tracking. Geometric and quiet, so the large type stays calm.
**Text Font:** Figtree, `display: optional`, so a slow first visit keeps the fallback and the nav never jumps.
**Code Font:** Martian Mono, used only for real code (the Blink sketch) and real values (pin names, baud rates). Never used as a "technical" costume.

### Hierarchy
- **Display** (400, clamp 38–72px, tracking −0.045em): the hero h1 only.
- **Headline** (400, clamp 30–48px, tracking −0.035em): one h2 per section, balanced.
- **Title** (Figtree 500, 18px): tile and card headings.
- **Lead** (18px / 1.5): the hero paragraph and section intros, at most about 65ch wide.
- **Body** (16px / 1.55): FAQ answers and card copy.
- **Small** (14px) and **Label** (13px, weight 500): meta lines, table headers and menu column labels.
- **Close word** ("Sketchbench" in the footer): set by hand per breakpoint (14vw under 1024px, 12.6vw under 640px), never scaled with `transform`.

## Layout

- **Container:** 1280px, with 48px page edges that also respect `env(safe-area-inset-*)` so the left and right edges stay equal under a notch.
- **Grid:** 12 columns with a 24px gutter and a 16px card gap.
- **Spacing:** a 4px base (4, 8, 12, 16, 24, 32, 64, 128).
- **Sections:** one section per screen (`--h: 1`; `--hm` sets the count on a phone). Padding is 120px on top and 72px at the foot, so one screen holds 708px of content at 1440×900. Content starts at the top. The empty ground under a short section is intended, because it keeps every h2 on the same line from screen to screen.
- **Breakpoints:** a phone is under 640px, a tablet runs from 640 to 1023px, and desktop starts at 1024px. From 640px to 1279px a section may grow past its screen rather than overlap the next.
- **Tables on a phone:** each board becomes its own block of rows. The table never scrolls sideways.

## Elevation & Depth

The system is flat, built from tonal layers. Depth comes from the putty and deep-putty steps, 1px ink rules, and the dark band. The only shadow is the kit's card lift on linked cards. Static panels and photographs carry no shadow.

**The Flat Bench Rule.** Nothing floats unless it is a link a visitor can lift.

## Shapes

Corners are softly curved: 8px for buttons, 12px for small surfaces, and 20px for tiles, panels and photograph frames. Photographs are clipped by their frame, so a hover zoom (1.03) never moves the box. Rules are 1px. There are no one-sided accent bars.

## Components

**Buttons.** The primary button is solid teal, 44px tall, 24px side padding and an 8px radius, with a trailing arrow in the hero. The secondary is a text link with an underline: on hover only the underline darkens, and it never gets a box. Pressing either scales it to 0.97 (with 1px down for the primary) in 110ms. On touch, the hover look equals the resting look, so a tapped button never stays tinted.

**Tiles (the board line-up and projects).** A 20px-radius photo, a Title heading and a meta line. A linked tile zooms its photo to 1.03 inside its mask on hover and underlines its title. On press, the photo frame gives 2% (scale 0.98).

**Cards (the Uses section).** Heading, copy and a 20px panel holding a diagram or a photograph. They are not links, so they carry `m-nolift`: no lift, no shadow.

**Spec table.** 48px rows, each closed by a 1px rule, with tabular numerals. The row under the pointer tints with 5% ink (fine pointers only). On a phone, each board becomes a two-column block showing the four specs that decide a first board.

**Navigation.** One fixed, opaque bar. "Boards" opens a full-width mega panel on hover or focus, which stops taking the pointer the moment it starts to close. On a phone a sheet opens instead, and an action bar appears once the hero's button has scrolled away.

**Diagram.** The kit's `data-diagram`, with its spec passed as a JSON attribute (no `<script>` child). It is still by default and carries an `aria-label` sentence.

## Motion

- **One curve:** `--ease: cubic-bezier(0.23, 1, 0.32, 1)`, a strong ease-out. The kit's `--m-ease` reads it.
- **Durations:** press 110ms, hover in 150ms and out 120ms, image zoom in 600ms and out 400ms.
- **Properties:** `transform`, `scale`, `opacity` and colour only. There is no `transition: all`.
- **Hero entrance** (`components/HeroEntrance.tsx`), the single authored moment. The h1 rises word by word out of its line masks over 720ms, with a 90ms offset per line. The lead, the button and the link follow at 260, 360 and 420ms. The photograph settles from 1.04 to 1 over 1200ms. It runs through WAAPI so it stays on the compositor. A CSS safety fade shows the words at 1200ms if the script is late. Reduced motion collapses it to a 200ms opacity fade with no movement.
- **Hover** is gated to `(hover: hover) and (pointer: fine)`. Touch gets press feedback only.

## Do's and Don'ts

### Do:
- **Do** use teal (#256f82) only for the primary action.
- **Do** keep every h2 at the 120px section top, and let a short section end on empty ground.
- **Do** use real photographs with descriptive alt text, framed at a 20px radius.
- **Do** animate only `transform`, `opacity` and colour with `--ease`, and list the transition properties explicitly.
- **Do** add `m-nolift` to any `.card` that is not a link.
- **Do** keep body and label text at or above 4.5:1 on its own ground. Ink Muted on putty measures 5.65:1.
- **Do** put page CSS in `app/page.css` or `app/motion.css`, reading the kit's tokens. Use Tailwind (prefixed `tw:`) only inside a visual.

### Don't:
- **Don't** edit anything in `public/assets/`. Override it from the page layer instead.
- **Don't** add eyebrow kickers, section numbers used as decoration, gradient text, or glass effects.
- **Don't** use colour to flag specs. Use weight.
- **Don't** add a second scroll-triggered entrance or identical section fades. The hero owns the only moment.
- **Don't** render `<script>` tags inside React components. Pass data through attributes.
- **Don't** let a table scroll sideways on a phone.
