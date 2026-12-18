# `damt.xyz` — Brand Identity & Design System Specification

> **Purpose:** Source of truth for visual direction, Light/Dark color systems, Material 3 Expressive UX patterns, typography, motion, and voice for `damt.xyz`.

---

## 1. Brand Essence & Positioning

`damt.xyz` is an independent software and open-source tools brand—not a generic SaaS template, not a dark-mode neon dev-tool clone, and not a sterile corporate portal.

It blends three distinct sensibilities into one cohesive identity:
1. **Approachable Editorial Clarity (`about.google`, Apple, Claude, ChatGPT):** Calm breathing room, friendly rectangular modular bento layouts, crystal-clear hierarchy, and effortless scannability.
2. **Material 3 Expressive UX (`m3.material.io`):** Warm tonal surface layering, generous rounded geometry, expressive color roles, shape-morphing interactive controls, and tactile spring motion.
3. **Pixel Point Engineering & Visual Craft (`pixelpoint.io`, `phrasso.com`, `polarsignals.com`):** Intentional ambient lighting, crisp spatial product visuals, strong technical credibility, and conversion-focused storytelling—**strictly dropping** harsh 90-degree rigid wireframe boxes in favor of friendly rounded containers.

### The `XYZ` Concept (Thinking in Three Dimensions)
The `.xyz` extension is the anchor of the brand's visual and conceptual language. Building tools in 3D means thinking through the full volume of a product from start to finish rather than shipping flat features:
- **X — Design & Usability:** Human-first interfaces shaped by a decade of product design craft.
- **Y — Engineering & Utility:** Fast, native, reliable software across Windows, Linux, macOS, web, and future Android.
- **Z — Depth & Open Community:** Open-source transparency, thoughtful architecture, and giving back to the builder community.

### Voice & Tone
- **Preserve the existing philosophy:** Read and carry forward the reflective, maker-driven philosophy already living on the current `damt.xyz` site.
- **Creative, never pretentious:** Write thoughtfully about *how* an idea begins, *why* a small friction mattered enough to solve, and *what* open-source software unlocks—without sounding preachy, overly poetic, or buzzword-heavy.
- **Honest about active development:** Celebrate tools that are usable right now while staying transparent and excited about active development and early-access platforms (such as macOS Alpha).

---

## 2. Dual-Theme Color System (Light + Dark Mode)

Both themes are first-class citizens—never a lazy color inversion.
- **Light Mode** evokes **sunlit studio paper & frosted prism glass** (warm alabaster surfaces, deep crisp ink, vivid M3 Expressive accents, soft pastel tonal containers).
- **Dark Mode** evokes **Phrasso's warm obsidian & luminous ambient refraction** (velvety warm-charcoal tonal layers, off-white glare-free ink, and M3-calibrated luminous accents that glow cleanly without vibrating).

**Color Budget Rule (85 / 15):** Keep ~85% of every screen calm neutral tonal surfaces so content and product cards shine. Reserve the 4-color Gemini/Antigravity-inspired prismatic spectrum for intentional semantic roles, active states, category tags, logo marks, and subtle ambient light refractions.

### Semantic Role Map (Prismatic 4-Color System)
| Spectrum Role | Meaning Across `damt.xyz` |
| :--- | :--- |
| **Cobalt Blue (`--accent-blue`)** | Primary CTAs, interactive focus rings, Windows / core utilities |
| **Coral Red (`--accent-coral`)** | Philosophy highlights, Design & Craft blog posts, creative tools |
| **Emerald Green (`--accent-emerald`)** | Open-source badges, `Available` status pills, GitHub & community actions |
| **Amber Gold (`--accent-amber`)** | `Active Dev` / `Early Access` / `Alpha` status pills, experimental previews, warm bokeh highlights |

### Production CSS Design Tokens

```css
/* ==========================================================================
   LIGHT MODE (Default — Sunlit Warm Paper + M3 Expressive)
   ========================================================================== */
:root,
[data-theme="light"] {
  color-scheme: light;

  /* Tonal Surfaces (Layering replaces harsh borders) */
  --surface-canvas: #FAF9F5;        /* Main page background (warm paper) */
  --surface-container-low: #F3F1EA; /* Subtle section alternation & secondary panels */
  --surface-container: #EAE7DF;     /* Bento cards & recessed controls */
  --surface-elevated: #FFFFFF;      /* Interactive cards, floating navbar, modals */
  --surface-glass: rgba(250, 249, 245, 0.78);

  /* Ink & Borders */
  --ink-primary: #161618;           /* ~17:1 contrast on canvas */
  --ink-secondary: #4A4A52;         /* ~8.3:1 contrast — body copy */
  --ink-muted: #6C6C75;             /* ~4.9:1 contrast — metadata & dates */
  --border-subtle: rgba(22, 22, 24, 0.08);
  --border-strong: rgba(22, 22, 24, 0.16);

  /* Prismatic Accents — Primary & Tonal Containers */
  --accent-blue: #1D5BFF;
  --on-accent-blue: #FFFFFF;
  --container-blue: #E3ECFF;
  --on-container-blue: #0B35A8;

  --accent-coral: #E5483A;
  --on-accent-coral: #FFFFFF;
  --container-coral: #FDE7E5;
  --on-container-coral: #9E1F14;

  --accent-emerald: #15803D;
  --on-accent-emerald: #FFFFFF;
  --container-emerald: #DCFCE7;
  --on-container-emerald: #0F5132;

  --accent-amber: #D97706;
  --on-accent-amber: #FFFFFF;
  --container-amber: #FEF3C7;
  --on-container-amber: #92400E;

  /* Prismatic Brand Gradient (Logo, Hero 3D Prism, Subtle Hover Rings) */
  --prism-gradient: linear-gradient(
    135deg,
    #1D5BFF 0%,
    #15803D 34%,
    #F59E0B 68%,
    #E5483A 100%
  );

  /* Ambient Refraction Glows (Subtle sunlit glass) */
  --ambient-opacity: 0.14;
  --shadow-card: 0 2px 10px rgba(22, 22, 24, 0.04), 0 12px 32px rgba(22, 22, 24, 0.04);
  --shadow-hover: 0 8px 24px rgba(22, 22, 24, 0.08), 0 20px 44px rgba(29, 91, 255, 0.06);
}

/* ==========================================================================
   DARK MODE (Warm Obsidian + Phrasso Ambient Depth + Luminous M3 Expressive)
   ========================================================================== */
[data-theme="dark"] {
  color-scheme: dark;

  /* Tonal Surfaces (Warm charcoal elevation — never flat #000000) */
  --surface-canvas: #0E0E10;        /* Deep warm obsidian */
  --surface-container-low: #151519; /* Elevation 1 — alternating bands */
  --surface-container: #1D1D22;     /* Elevation 2 — bento cards & panels */
  --surface-elevated: #26262E;      /* Elevation 3 — hover states, floating nav, modals */
  --surface-glass: rgba(14, 14, 16, 0.76);

  /* Ink & Borders (Warm off-white prevents harsh halation on OLEDs) */
  --ink-primary: #F4F3EE;           /* ~17:1 contrast on obsidian */
  --ink-secondary: #B4B3BC;         /* ~9.1:1 contrast — comfortable reading */
  --ink-muted: #84838F;             /* ~5.0:1 contrast — metadata */
  --border-subtle: rgba(244, 243, 238, 0.09);
  --border-strong: rgba(244, 243, 238, 0.18);

  /* Luminous Prismatic Accents (M3 Dark-calibrated for high contrast) */
  --accent-blue: #6CA0FF;
  --on-accent-blue: #071A42;
  --container-blue: rgba(108, 160, 255, 0.15);
  --on-container-blue: #C4DBFF;

  --accent-coral: #FF7A6B;
  --on-accent-coral: #3D0B06;
  --container-coral: rgba(255, 122, 107, 0.15);
  --on-container-coral: #FFC7C0;

  --accent-emerald: #4ADE80;
  --on-accent-emerald: #052E16;
  --container-emerald: rgba(74, 222, 128, 0.15);
  --on-container-emerald: #BBF7D0;

  --accent-amber: #FBBF24;
  --on-accent-amber: #3B1D00;
  --container-amber: rgba(251, 191, 36, 0.15);
  --on-container-amber: #FDE68A;

  /* Prismatic Brand Gradient (Luminous refractions on dark glass) */
  --prism-gradient: linear-gradient(
    135deg,
    #6CA0FF 0%,
    #4ADE80 34%,
    #FBBF24 68%,
    #FF7A6B 100%
  );

  /* Ambient Refraction Glows (Phrasso-style soft warm/prismatic light depth) */
  --ambient-opacity: 0.22;
  --shadow-card: 0 2px 12px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.05);
  --shadow-hover: 0 12px 32px rgba(0, 0, 0, 0.50), inset 0 1px 0 rgba(255, 255, 255, 0.10);
}
```

### Theme Switching Behavior
- **System-first with manual override:** Default to `prefers-color-scheme`, save user selection in `localStorage` (`damt-theme`), and inject a tiny inline `<script is:inline>` inside `<head>` so there is **zero Flash of Unstyled Content (FOUC)** on page load.
- **Navbar Toggle:** A tactile pill toggle in the top-right header with a spring-animated Sun/Moon morphing icon.

---

## 3. Shape System (Material 3 Expressive + Friendly Rectangles)

Replace rigid sharp edges with a cohesive, generous corner-radius hierarchy:
- `--radius-hero`: `32px` (Hero visual canvas, featured bento spotlight)
- `--radius-card`: `24px` (Tool cards, blog cards, philosophy `X/Y/Z` blocks)
- `--radius-inner`: `16px` (Input fields, nested previews, code blocks, active morphed buttons)
- `--radius-badge`: `12px` (Small metadata tags, OS chips)
- `--radius-pill`: `9999px` (Primary/secondary CTA buttons, filter chips, navbar links)

### M3 Expressive Shape Morphing
Interactive pill buttons and filter chips use subtle radius morphing on interaction:
- **Resting state:** `border-radius: 9999px` (pill)
- **Active / Pressed / Selected chip state:** smoothly transitions to `border-radius: 14px` (friendly squircle) with spring easing, creating unmistakable physical feedback.

---

## 4. Typography System

Expressive, high-craft display proportions paired with effortless long-form reading (inspired by Google Sans Flex / Apple SF / Claude):
- **Display & Headings:** `Plus Jakarta Sans` (Weights `600`, `700`, `800`) — geometric warmth with tight negative tracking (`-0.035em` on H1, `-0.025em` on H2) and generous line-height (`1.08`–`1.18`).
- **UI & Long-Form Body (Blog):** `Inter` or `DM Sans` (Weights `400`, `500`, `600`) — `17px–18px` base reading size for blog articles, `line-height: 1.7`, max width `68ch`.
- **Technical / Metadata:** `JetBrains Mono` (Weights `400`, `500`) — version tags (`v1.4.2`), platform indicators, `X / Y / Z` axis labels, and code blocks.
- Load via `@fontsource` packages so fonts are self-hosted directly from Cloudflare edge with zero external Google Fonts latency.

---

## 5. Motion, Depth & The 3D `XYZ` Signature Moment

- **Spring Physics Tokens:**
  - `--ease-spring-snappy: cubic-bezier(0.22, 1.28, 0.36, 1);` (buttons, pills, theme toggle)
  - `--ease-spring-gentle: cubic-bezier(0.25, 1, 0.5, 1);` (card lifts, filter transitions, page reveals)
- **Respect Accessibility:** Wrap non-essential ambient motion in `@media (prefers-reduced-motion: no-preference)`.
- **Hero 3D `XYZ` Moment (Lightweight, Zero Heavy WebGL Bloat):**
  - Build a responsive, CSS-3D / SVG-layered isometric **Prismatic Glass Axis Emblem** representing `X`, `Y`, and `Z` planes intersecting in depth.
  - Reacts smoothly to subtle cursor parallax on desktop (and gentle slow-breathing float on touch devices).
  - In **Light Mode**, renders as clean frosted translucent glass panels casting soft sunlit rainbow caustics.
  - In **Dark Mode**, shifts into dark fluted glass with luminous warm-amber, cobalt, emerald, and coral ambient flares (directly echoing the Phrasso ambient light study).