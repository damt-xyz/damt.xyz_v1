# damt.xyz

Brand hub and software catalog for **damt.xyz** — practical, local-first desktop and command-line software for Windows, Linux, and macOS.

- **Website:** [https://damt.xyz](https://damt.xyz)
- **GitHub:** [https://github.com/damt-xyz](https://github.com/damt-xyz)
- **Microsoft Store:** [damt.xyz publisher page](https://apps.microsoft.com/search/publisher?name=damt.xyz&hl=en-US&gl=CZ)
- **Contact:** `support@damt.xyz` (app support) · `dev@damt.xyz` (development & security reports) · `contact@damt.xyz` (general & collaborations)

---

## Launch Catalog (Hub-and-Spoke)

`damt.xyz` routes visitors directly to each app's dedicated website, Microsoft Store listing, and source repository (no duplicate `/tools/[slug]` pages).

| App | Stage / Version | Platforms | Current Repository |
| :--- | :--- | :--- | :--- |
| **Unio** | Alpha · `v0.5.34` | CLI, Linux (Windows via WSL) | [`damt-xyz/unio`](https://github.com/damt-xyz/unio) |
| **Ocy** | `v0.2.2` | Windows (Microsoft Store) | [`damt-xyz/ocy`](https://github.com/damt-xyz/ocy) |
| **Eqho** | `v0.8.11` | Windows, Linux, macOS (Alpha) | [`damt-xyz/eqho`](https://github.com/damt-xyz/eqho) |
| **Vecto** | `v0.4.4` | Windows (Microsoft Store), Linux/macOS CLI | [`damt-xyz/vecto`](https://github.com/damt-xyz/vecto) |
| **Laydown** | `v0.4.7` | Windows (Microsoft Store), macOS, Linux | [`damt-xyz/laydown`](https://github.com/damt-xyz/laydown) |

---

## Brand Assets

Square logo marks for GitHub, social profiles, and press live in `public/brand/`:

- `public/brand/damt-logo-square.svg` & `damt-logo-square-1024.png` — transparent background (`512×512` SVG / `1024×1024` PNG)
- `public/brand/damt-logo-avatar-light.svg` & `damt-logo-avatar-light-1024.png` — warm light canvas (`#FAF9F6`), safe-padded for GitHub & social avatar crops
- `public/brand/damt-logo-avatar-dark.svg` & `damt-logo-avatar-dark-1024.png` — dark obsidian canvas (`#141416`)

---

## Stack & Cloudflare Setup

- **Astro 6 + Tailwind v4** — static-first (`output: 'static'`), self-hosted `@fontsource` fonts, dual light/dark theme tokens (`src/styles/tokens.css`).
- **Cloudflare Workers Static Assets** (`damt-xyz`) — every page is prerendered HTML served from the edge; only `POST /api/contact` runs on the Worker.
- **Native Cloudflare Contact Delivery** — `POST /api/contact` verifies **Cloudflare Turnstile** (`TURNSTILE_SECRET_KEY`) and sends mail via Cloudflare's native `send_email` binding (`CONTACT_EMAIL`) to `support@damt.xyz` (App Support) and `contact@damt.xyz` (all other topics). Zero third-party form or mail SaaS dependencies.

## Commands

```bash
npm install
npm run check      # Astro + TypeScript check (must be 0 errors / 0 warnings)
npm run build      # Builds dist/client + dist/server/entry.mjs
npm run dev        # Local Astro dev server (http://localhost:4321)
npx wrangler deploy --keep-vars   # manual fallback; pushes to dev deploy automatically
```

## Project Docs

- [`docs/damt_brand_and_design_system.md`](./docs/damt_brand_and_design_system.md) — design tokens, typography, motion, voice
- [`docs/damt_site_architecture_and_spec.md`](./docs/damt_site_architecture_and_spec.md) — hub-and-spoke catalog rules & route architecture

## Versions

This repository is **damt.xyz v1**. Releases are tagged on `dev`:

- `v1.0.0` is the first public release of the site.
- `v1.1.0`, `v1.2.0` and so on: a new tag each time something is added to the site.
- `v1.1.1`, `v1.1.2` and so on: fixes and small follow-ups that belong to the change of that tag.

Every release is listed in [`CHANGELOG.md`](./CHANGELOG.md).

## Contributing and security

Issues and pull requests are welcome. Workflow runs for pull requests from outside contributors start only after a maintainer approves them, and deployment secrets are never available to pull requests. Please report security problems privately to `dev@damt.xyz`.

## Licence

The source code is licensed under the Apache License 2.0 (see [`LICENSE`](./LICENSE)). The licence covers the code only. It does not cover the damt.xyz and product names and logos, the blog articles, or the photographs on the site (see [`NOTICE`](./NOTICE)).
