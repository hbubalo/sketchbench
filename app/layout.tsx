import type { Metadata, Viewport } from "next";
import { Figtree, Martian_Mono, Sora } from "next/font/google";
import { SITE } from "@/lib/content";
import { asset } from "@/lib/base";
import KitScripts from "@/components/KitScripts";
import "./globals.css";
import "./page.css";
import "./motion.css";

// Self-hosted by next/font, each with a metric-matched local fallback (size-adjust and overrides),
// so the swap from fallback to web font no longer moves the nav or the hero heading.
const sora = Sora({ subsets: ["latin"], variable: "--nf-sora", display: "swap" });
// Figtree carries the nav and buttons; its weight-500 labels still came out ~3% narrower than the
// matched fallback, so a late swap moved the nav 5px. "optional": a slow first visit keeps the
// fallback for that view (no swap, no move); a normal connection gets Figtree before first paint.
const figtree = Figtree({ subsets: ["latin"], variable: "--nf-figtree", display: "optional" });
const martian = Martian_Mono({ subsets: ["latin"], variable: "--nf-martian", display: "swap" });

// the :root block exactly as `start.mjs css --page tech --palette putty-black-teal --type sora` printed it
const ROOT_TOKENS = `:root {
  --p-bg: #dedad3; --p-surface: #d3cec6; --p-ink: #0a0a0a; --p-muted: #55514c;
  --p-accent: #256f82; --p-accent-ink: #ffffff; --p-action: #256f82; --p-action-ink: #ffffff;
  --p-inv-bg: #0a0a0a; --p-inv-surface: #151515; --p-inv-ink: #dedad3; --p-inv-muted: #84827e;
  --p-inv-accent: #256f82; --p-inv-accent-ink: #ffffff; --p-inv-action: #256f82; --p-inv-action-ink: #ffffff;
  --font-display: var(--nf-sora), system-ui, sans-serif;
  --font-text: var(--nf-figtree), system-ui, sans-serif;
  --font-mono: var(--nf-martian), ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 400;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.045em;
  --ly-scale: 0.9;
  --ease: cubic-bezier(0.23, 1, 0.32, 1); /* strong ease-out: the one UI curve; the kit's --m-ease reads it */
}`;

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
  // the deployed origin (set by the deploy workflow), so share images resolve to the live site
  ...(process.env.NEXT_PUBLIC_SITE_ORIGIN ? { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_ORIGIN) } : {}),
  icons: { icon: { url: asset("/favicon.svg"), type: "image/svg+xml" } },
  openGraph: {
    type: "website",
    title: "Sketchbench: Arduino boards compared for first-time makers",
    description: "Six boards side by side, four first projects and how a sketch runs.",
    images: [asset("/share.jpg")],
  },
  twitter: { card: "summary_large_image" },
  // canonical: add once the guide has its own domain
  other: { "site-kind": "tech", "page-type": "product" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#dedad3",
};

// The kit (public/assets) owns grid, type, buttons, nav and hover. Its stylesheets load as plain
// files in this order: system, cards, motion, backgrounds, layout, icons, then the UI fragment and
// diagram styles. Its scripts are loaded by <KitScripts> once React has hydrated, so the kit's DOM
// changes (the phone sheet, the hero entrance) never fight hydration.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${figtree.variable} ${martian.variable}`}
      data-type="product"
      data-radius="soft"
      data-ground="sand"
      data-buttons="arrow"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <link rel="stylesheet" href={asset("/assets/system.css")} />
        <link rel="stylesheet" href={asset("/assets/ui/cards.css")} />
        <link rel="stylesheet" href={asset("/assets/motion/motion.css")} />
        <link rel="stylesheet" href={asset("/assets/backgrounds/backgrounds.css")} />
        <link rel="stylesheet" href={asset("/assets/layout/layout.css")} />
        <link rel="stylesheet" href={asset("/assets/icons/icon.css")} />
        <link rel="stylesheet" href={asset("/assets/ui/base.css")} />
        <link rel="stylesheet" href={asset("/assets/ui/code/fragment.css")} />
        <link rel="stylesheet" href={asset("/assets/diagrams/diagram.css")} />
        <style dangerouslySetInnerHTML={{ __html: ROOT_TOKENS }} />
        {/* the hero's entrance: words wait for <HeroEntrance>, or fade in by CSS at 1200ms if it is late */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('he-wait');setTimeout(function(){document.documentElement.classList.add('he-late')},1200)",
          }}
        />
        <script src={asset("/assets/backgrounds/backgrounds.js")} />
      </head>
      <body>
        {/* type: product (hardware guide), site-kind tech
            deal: hero photo (calm right), nav nav-mega, close close-word, footer footer-columns,
                  rhythm dark-band (#projects), buttons arrow, mark arc, grounds none
            palette putty-black-teal, type sora, radius soft
            moments: iris-opens dealt, held back on request (animations minimal for now) */}
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
