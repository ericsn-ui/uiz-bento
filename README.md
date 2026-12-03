<div align="center">

# Infinite Bento (`UIzBENTO`)

**203 interactive, responsive Bento UI cards with live theme customization, shareable theme URLs, `⌘K` command palette, one-click card/CSS export, and GSAP choreography.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-uizbento.vercel.app-65a30d?style=for-the-badge&logo=vercel&logoColor=white)](https://uizbento.vercel.app/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-3.12.5-88CE02?style=for-the-badge&logo=greensock&logoColor=white)](https://gsap.com/)
[![License](https://img.shields.io/github/license/ericsn-ui/uiz-bento?style=for-the-badge)](./LICENSE)
[![GitHub Stars](https://img.shields.io/github/stars/ericsn-ui/uiz-bento?style=for-the-badge)](https://github.com/ericsn-ui/uiz-bento/stargazers)

**[Explore the Live Showcase →](https://uizbento.vercel.app/)**

![Infinite Bento Preview](./og-image.png)

</div>

---

## Why `UIzBENTO`?

Most UI showcases are static screenshots. `UIzBENTO` is a **zero-runtime, copy-ready** interactive bento library built in pure HTML, pre-compiled Tailwind CSS, and vanilla JavaScript:

| Capability | What It Does |
| :--- | :--- |
| **203 Interactive Cards** | Every card is responsive, keyboard-accessible, and interactive out of the box, including hover-loop animations. |
| **One-Click Self-Contained Copy** | Switch between **HTML**, **React (TSX)**, **Vue**, **Svelte**, and **AI Prompt** in the dock or studio — hover any card and click **Copy** to grab Tailwind-styled component code with inline SVGs, hover animation CSS, and required token rules. |
| **Appearance Studio (`Theme & Fonts`)** | Switch between 6 color presets (`Olive`, `Cobalt`, `Indigo`, `Ember`, `Rose`, `Mono`), `Light / Dark / Auto`, **Classic / Liquid Glass** surface materials, 5 font pairings, and `Comfortable / Compact` density — persisted in `localStorage`. |
| **Liquid Glass & Concentric Corners (`Glass ▾`)** | Live frosted optics (`Angle`, `Light`, `Refraction`, `Depth`, `Dispersion`, `Frost`, `Splay`), 6 full-bleed backdrops (`Vista I–V` + `Mt. Rainier`), **Apple Squircle** (`corner-shape: squircle` ↔ `Round`) toggle, size presets (`Small`, `Med`, `Large`, `Sheet`), and dynamic concentric corner math (`R_in = max(Floor, R_out − Pad)`) that auto-adjusts inner radii, card padding, and internal spacing across all 203 cards. |
| **Top Category Filter & Case Study Modal** | Filter all 203 cards in-page by domain (`Dashboard`, `Widgets`, `SEO`, `AI & Dev`, `OS & System`, `Gaming`, `Finance`, `Media`, `Utilities`) and inspect architecture, accessibility, and engineering specs in the **Case Study** modal. |
| **Shareable Theme URLs** | Syncs active theme & backdrop state to URL query params (e.g. `?theme=cobalt&scheme=dark&font=syne&glassBg=p3`) with a one-click **Share URL** button. |
| **Multi-Format Exports (CSS / Tailwind / W3C JSON / AI)** | Copy active `:root` CSS variables, a ready-to-paste `tailwind.config.js` token extension, **W3C Design Tokens JSON**, or a structured **AI Coding Agent Prompt** directly to clipboard. |
| **AI-Agent Registry (`/registry.json` & `/llms.txt`)** | Machine-readable component manifest and `llms.txt` spec generated on build so AI coding agents can search, inspect, and scaffold matching cards directly. |
| **Live GitHub Star Dock** | Floating dock pill with a direct GitHub link and live repository star count. |
| **Command Palette (`Cmd/Ctrl + K`)** | Instant keyboard search, category filtering, jump-to-card highlighting, and quick studio actions. |
| **GSAP + ScrollTrigger Motion** | Batched stagger entrances, scrubbed media parallax, pointer-tracked radial hover glow + 3D tilt, and `prefers-reduced-motion` support. |
| **Infinite Vertical Loop** | Seamless endless scrolling with a toggle to pause into single-pass bounded scrolling. |

---

## Card Categories

Organized across four modular sections (`Dashboard`, `Widgets`, `SEO Analytics`, and `Showcase`):

| Category | Examples Included |
| :--- | :--- |
| **Dashboard & Finance** | Revenue highlights, MRR growth, net revenue charts, crypto/BTC market & swap widgets, savings, investment mix |
| **Productivity & Widgets** | Calendars, focus/work timer, AI file organizer simulator, notification inbox, quick links, weather & media players |
| **SEO & Growth Analytics** | Traffic overview, keyword rankings, conversion funnels, audience retention, shareable report cards |
| **Showcase & Commerce** | Pricing toggles, live CSS token exporter, community invites, interactive forms, login & onboarding states |
| **Designers, DevTools & AI** | WCAG contrast checker, typography scale, radius/elevation previewer, CLI snippet, API key manager, 2FA OTP, 30-day uptime, PR/CI checks, feature flags, AI token/cost estimator, and 26 hover-loop cards |
| **Smart Home, Spatial, Commerce, Collab, Travel & DB** | Climate dial, 3D spatial layer inspector, live order delivery tracker, multiplayer canvas cursors, digital boarding pass, and SQL query & index profiler |
| **macOS, Windows & Linux OS Utilities** | Activity Monitor CPU cores, Spotlight quick launcher, display True Tone hub, tiling window manager, AirDrop/local share radar, `htop` shell monitor, Wi-Fi 7 throughput, cross-OS clipboard history, sound output, firewall/privacy, power/fan curve, and keyboard/trackpad settings |
| **Gaming UI & GTA V Game Store SEO** | Live FPS & GPU telemetry HUD (`sc-12`), DualSense battery & haptics, ranked match queue lobby, XP progression, and a compact 7-card 3-column **GTA V & Game Store SEO Bento** (2× Spotlight, SEO Revenue, Maze Bank Quick Pay, Concurrent Player Area Curve, Heist Stealth, Key Activation, and Keyword Ranking Panel) |

---

## Local Development

Preview locally over any static HTTP server (zero build step required):

```bash
python3 -m http.server 8090
```

Rebuild production CSS after modifying `src/tailwind.css` or `index.html`:

```bash
npm install
npm run build:css
```

Or run Tailwind CLI without installing `node_modules`:

```bash
npx -y tailwindcss@3.4.16 -c tailwind.config.js -i src/tailwind.css -o styles.css --minify
```

---

## Deploying to Vercel

- **Framework Preset**: `Other`
- **Root Directory**: `./`
- **Build Command**: `npm run build` (compiles `styles.css`, generates `registry.json` & `llms.txt`, and stages `public/`)
- **Output Directory**: `public`
- **Verification**: Run `npm test` (`scripts/verify-layout.mjs`) to validate all 203 card IDs, ARIA labels, registry sync, and CSS/build invariants.
- **Live URL**: [uizbento.vercel.app](https://uizbento.vercel.app/)

---

## License

Released under the [MIT License](./LICENSE). If `UIzBENTO` sparks an idea or saves you time, consider giving it a ⭐!
