# `damt.xyz` — Site Architecture, Hub-and-Spoke Catalog & Cloudflare Spec

> **Purpose:** Complete functional, content, and engineering blueprint for building and deploying `damt.xyz` on Cloudflare using Astro + Tailwind CSS.

---

## 1. Architectural Model: Hub-and-Spoke

`damt.xyz` operates as a **central brand hub and conversion launchpad**—NOT a duplicate copy of every app's product website.

- **What lives on `damt.xyz` (The Hub):** The 3D `XYZ` brand philosophy, the filterable software catalog routing visitors straight out to each app's official destination, the **Blog** (devlogs, design craft, releases, open-source essays), **About**, **Contact** (`support@damt.xyz`), and footer-only **Services**.
- **What lives on each app's own website (The Spokes):** Deep documentation, screenshots, changelogs, installers, and app-specific privacy policies.
- **No duplicate `/tools/[slug]` pages:** Do NOT build redundant internal product landing pages for apps that already have their own dedicated websites. Every tool card links directly to that app's **Website**, **Microsoft Store** listing (where published), and **GitHub** repository.

---

## 2. Navigation & Sitemap

Keep top-level navigation calm, uncluttered, and high-trust (Apple / `about.google` restraint). **Services** is intentionally placed in the **Footer only**.

### Header (Floating Translucent Pill / Rounded Bar)
- **Left:** `damt.xyz` prismatic 3D mark + wordmark
- **Center:** `Tools` *(anchors to `/#tools`)* · `Blog` · `About` · `Contact`
- **Right:** GitHub icon button + Light/Dark Theme Toggle pill

### Footer (Multi-Column Calm Tonal Container)
- **Column 1 (Brand):** `damt.xyz` mark, 2-line open-source software philosophy, copyright.
- **Column 2 (Explore):** `Tools` (`/#tools`), `Blog`, `About`, `Contact`
- **Column 3 (Work Together):** **`Services`** *(footer-only entry)*, `support@damt.xyz`
- **Column 4 (Ecosystem):** GitHub (`https://github.com/damt-xyz`), Microsoft Store (`https://apps.microsoft.com/search/publisher?name=damt.xyz&hl=en-US&gl=CZ`), RSS feed (`/rss.xml`)

### Route Map
| Route | Purpose |
| :--- | :--- |
| `/` | Homepage: Hero + 3D `XYZ` moment, Filterable Hub Catalog (5 launch apps), Philosophy `X/Y/Z` Strip, Latest Blog Posts |
| `/blog` | Editorial blog index with category filter chips (*Build Logs*, *Design & Craft*, *Releases*, *Open Source*) |
| `/blog/[slug]` | Calm long-form article reading view + subtle related-tool outbound card at bottom |
| `/about` | Founder story (10-year design-to-software arc), philosophy, and open invitation to community contributors |
| `/contact` | Interactive Cloudflare-backed contact form + `support@damt.xyz` copyable card |
| `/services` | Understated collaboration/services page (**linked in Footer only**) |

---

## 3. Launch Catalog — The 5 Visible Apps (Hub-and-Spoke)

All five tools are actively being developed in the open, two are already live on the Microsoft Store, and all five have their own designated websites. Seed them into `src/content/tools/` as structured data entries.

During Phase 0/1, inspect each GitHub repository (README, repo `homepage` field, latest release) and the Microsoft Store publisher page (`https://apps.microsoft.com/search/publisher?name=damt.xyz&hl=en-US&gl=CZ`) to populate every app's exact **Website URL**, **Microsoft Store URL** (for the 2 published apps), **supported OS platforms**, and **availability badge**.

| # | App | ID | GitHub Repository | Core Description | Suggested M3 Accent & Grid Role |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | **🫧 Unio** | `unio` | `https://github.com/damt-xyz/unio` | AI coding agents from different labs working as one team: delegate the work, improve the code through independent reviews. | `blue` — Featured wide bento card (Row 1) |
| 2 | **🌱 Ocy** | `ocy` | `https://github.com/damt-xyz/ocy` | A calm break reminder for your eyes on Windows: short eye exercises, a real break every hour, no account, no telemetry. | `emerald` — Row 2 Left |
| 3 | **🎙️ Eqho** | `eqho` | `https://github.com/damt-xyz/eqho` | Free, offline voice-to-text dictation: press a hotkey, speak, and the text appears. 100% local, powered by Whisper. | `coral` — Row 2 Right |
| 4 | **🪄 Vecto** | `vecto` | `https://github.com/damt-xyz/vecto` | Free, open-source image-to-vector converter: turns PNG and JPG into clean, editable SVG. | `amber` — Row 3 Left |
| 5 | **🖨️ Laydown** | `laydown` | `https://github.com/damt-xyz/laydown` | Lays PDF pages out on the press sheet: n-up, booklets, printer marks, trim and bleed. | `blue` — Row 3 Right |

### Status Badges & Outbound Conversion Rules
Separate **product availability** from **platform maturity** so visitors always know what they can use today without hiding active progress:
- **Catalog Subtitle Note:** *"All tools are actively developed in the open."*
- **Availability Badges:**
  - **`Available`** (Emerald tonal pill) — Ready to download/install now (e.g., on Microsoft Store or public release) while continuing to receive active updates.
  - **`Active Dev` / `Early Access`** (Amber tonal pill) — Under active development; publicly testable and open to feedback/contributors.
- **Platform Pills (separate from status):** `Windows`, `Linux`, `macOS (Alpha)`, `Android (Planned)`, `CLI`, `Open Source`.
- **Outbound Conversion Hierarchy per Card:**
  - **If published on Microsoft Store:** Primary pill CTA = **`Microsoft Store ↗`** · Secondary pill = **`Website ↗`** · Icon/text link = **`GitHub ↗`**.
  - **If distributed via Website / GitHub:** Primary pill CTA = **`Visit Website ↗`** · Secondary pill = **`GitHub ↗`**.
  - Every external outbound link opens cleanly (`target="_blank" rel="noopener noreferrer"`) with a subtle `↗` indicator.
- **Visual Grid Balance:** Unio spans full width as the featured Row 1 spotlight, followed by a 2×2 rounded bento grid (`Ocy` + `Eqho`, then `Vecto` + `Laydown`), ensuring zero adjacent duplicate accent colors on desktop.

---

## 4. Page-by-Page Blueprint

### A. Homepage (`/`)
1. **Hero Section (Asymmetric Editorial + Tactile 3D Visual)**
   - **Eyebrow Pill:** `Independent Software & Open-Source Tools` (with subtle prismatic dot).
   - **Headline (H1):** Short, philosophical, concrete—capturing 3D thinking (design, utility, open craft).
   - **Subheadline:** Explains what `damt.xyz` builds—thoughtful, mostly open-source tools for Windows, Linux, macOS (Alpha), and upcoming Android.
   - **Primary & Secondary Pill CTAs:** `Explore Tools` (Cobalt Blue primary pill scrolling smoothly to `#tools`) + `Read the Blog` (Tonal secondary pill to `/blog`).
   - **Companion Visual:** Interactive 3D `XYZ` Prismatic Glass visual (lightweight SVG/CSS 3D, adapts cleanly between Light and Dark themes).

2. **Interactive Hub Catalog (`#tools` — Primary Conversion Engine)**
   - **Header Row:** Section title + subtle note (*"All tools are actively developed in the open"*) + **Filter Chips (M3 Shape-Morphing Pills):** `All`, `Microsoft Store`, `Windows`, `Linux`, `macOS (Alpha)`, `Open Source`.
   - **1 + 2×2 Bento Card Grid:** Displays **Unio**, **Ocy**, **Eqho**, **Vecto**, and **Laydown**.
   - **Each Tool Card Includes:**
     - Soft M3 tonal accent header strip/canvas matching its assigned prismatic container color.
     - Crisp app emoji/icon mark + clean typographic/UI accent treatment (light & dark compatible).
     - Availability badge (`Available` or `Active Dev`) + `Open Source` badge + OS platform pills.
     - Crisp 1–2 sentence description of what the tool solves.
     - **Direct Outbound Conversion Bar:** Primary CTA (`Microsoft Store ↗` or `Visit Website ↗`) + Secondary CTA (`Website ↗` / `GitHub ↗`).

3. **The `X / Y / Z` Philosophy & Open-Source Band**
   - A 3-card rounded bento row carrying forward the spirit of your existing website's philosophy:
     - **X — Shaped by Design:** Why everyday utility software deserves the same warmth and care as flagship consumer products.
     - **Y — Built to Last:** Local-first, fast, zero dark patterns, respecting users' machines across platforms.
     - **Z — Given Back Openly:** Most tools are open source—giving back to the community that taught and empowered this generation of builders.
   - Includes a subtle pill link to `/about` and GitHub.

4. **From the Blog (Latest 3 Posts)**
   - Editorial 3-column grid styled like `blog.google` + Claude News: rounded `20px` thumbnail/abstract visual, M3 category pill, reading time, date, headline, and short excerpt.
   - Link to `View all posts →` (`/blog`).

---

### B. Blog (`/blog` & `/blog/[slug]`)
- **Index Page (`/blog`):**
  - Featured top post in a wide horizontal 2-column rounded bento card.
  - Topic filter pills: `All`, `Build Logs`, `Design & Craft`, `Releases`, `Open Source`.
  - Clean 3-column grid below with generous vertical whitespace.
  - Seed with 2–3 starter MDX posts (e.g., *"Why damt.xyz: Thinking About Software in 3D"*, *"Building Local-First Tools in the Open: Notes from Unio, Ocy, and Eqho"*) clearly editable so the blog feels alive on day one.
- **Article View (`/blog/[slug]`):**
  - Centered `68ch` reading column, clean typography, subtle top reading progress bar (prismatic gradient).
  - Rich MDX components: Callout boxes (M3 tonal containers), syntax-highlighted code blocks (`Shiki` with dual light/dark themes), rounded image captions.
  - Quiet bottom card referencing a related tool (with direct outbound Website/GitHub links) or inviting readers to follow along on GitHub.

---

### C. About Page (`/about`)
- **Opening Story:** Warm, authentic introduction—approx. **10 years building digital products**, starting in design (where craft, strategy, and human ergonomics came first) and expanding into web and standalone software products.
- **Founder + Open Community Framing:** Clearly state that while you are the starter of `damt.xyz`, the vision is an open-source home that can grow into a community-driven ecosystem—welcoming developers, designers, testers, and curious makers who share the same passion for thoughtful tools.
- **Ecosystem Bento Card:** Direct links to GitHub (`https://github.com/damt-xyz`), Microsoft Store publisher profile (`https://apps.microsoft.com/search/publisher?name=damt.xyz&hl=en-US&gl=CZ`), and founder sign-off links. *(Individual app repositories are linked at `github.com/damt-xyz/*`.)*

---

### D. Contact Page (`/contact`)
- **2-Column Friendly Bento Layout:**
  - **Left Column:** Direct email card featuring `support@damt.xyz` with a one-click **Copy Email** pill button + quick links to GitHub Issues for app bug reports and Microsoft Store support.
  - **Right Column:** Clean, accessible contact form:
    - Name, Email, Topic Pill/Select (`App Support & Feedback`, `Open Source / Community`, `Project / Service Inquiry`, `Say Hello`), Message.
    - Supports URL pre-fill (e.g., `/contact?topic=project` when arriving from `/services`).
    - Protected with **Cloudflare Turnstile** (invisible/managed mode, light/dark adaptive) and styled inline success/error feedback states.

---

### E. Services Page (`/services` — Footer Only)
- Intentionally understated, calm, and high-trust (never salesy or pop-up heavy).
- **Structure:** Short intro explaining that alongside building open-source tools, you occasionally partner with founders and teams on select engagements—grouped into 3 clean rounded cards:
  1. **Product & UX Design** (Design systems, interfaces, product strategy)
  2. **Custom Web Craft** (Fast, polished Astro/Cloudflare web experiences)
  3. **Software & Tool Prototyping** (From concept to working cross-platform MVP)
- Single clean pill CTA linking to `/contact?topic=project` + subtle note referencing the founder's portfolio site for broader design portfolio work.

---

## 5. Cloudflare-Native Technical Architecture

Because `damt.xyz` is built with and hosted on **Cloudflare**, embrace Cloudflare's edge capabilities with zero unnecessary server overhead:

- **Framework:** **Astro** (latest stable) + **Tailwind CSS** + **TypeScript**.
- **Deployment Target:** **Cloudflare Pages** or **Cloudflare Workers with Static Assets** (`@astrojs/cloudflare` adapter + existing `wrangler.jsonc` / `wrangler.toml`), using **static-first rendering**:
  - All pages (`/`, `/blog`, `/blog/[slug]`, `/about`, `/contact`, `/services`) are **pre-rendered static HTML** served globally at edge speed (Lighthouse 98–100 target).
  - Only the contact submission endpoint (`POST /api/contact` via Astro Server Endpoint with `export const prerender = false;` or Cloudflare Pages Function) runs dynamically on Cloudflare Workers.
- **Contact Form Delivery (Cloudflare-Native):**
  - Validate input server-side + verify **Cloudflare Turnstile** token (gracefully degrades/logs cleanly in local dev when env vars are unset).
  - Send email to `support@damt.xyz` via **Resend API** (standard `fetch`, zero heavy Node SDKs, native to Cloudflare Workers runtime) or Cloudflare Email Workers—configured via Wrangler environment secrets (`RESEND_API_KEY`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `CONTACT_TO_EMAIL=support@damt.xyz`).
  - Include a clear `.env.example` documenting every secret.
- **Content Collections (Astro Typed Schemas):**
  - `src/content/tools/*.json` (Data collection — fast, zero-bloat hub-and-spoke entries):
    - `id`, `name`, `emoji`, `description`, `accentColor` (`'blue' | 'coral' | 'emerald' | 'amber'`), `availability` (`'available' | 'active-dev' | 'early-access'`), `openSource` (boolean), `platforms` (`('windows' | 'linux' | 'macos-alpha' | 'android-planned' | 'cli' | 'web')[]`), `featured` (boolean), `order` (number), `links` (`website`, `github`, `microsoftStore` optional).
  - `src/content/blog/*.mdx` (Content collection):
    - `title`, `description`, `pubDate`, `updatedDate`, `category` (`'Build Logs' | 'Design & Craft' | 'Releases' | 'Open Source'`), `accentColor`, `featured`, `draft`, `relatedToolId` (optional reference to a tool ID).
- **SEO, RSS & Performance:**
  - Auto-generated `@astrojs/sitemap`, `/rss.xml` for the blog, semantic OpenGraph/Twitter meta tags, clean `robots.txt`.
  - Self-hosted fonts (`@fontsource`) and optimized assets served straight from Cloudflare's edge.