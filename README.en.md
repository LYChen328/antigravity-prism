<div align="center">

<img src="assets/logo.svg" width="96" height="96" alt="Antigravity Prism Logo" />

# Antigravity Prism

**A customized personal fork of [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) (`v1.0.8-beta.4`) for Google Antigravity (Source-Clone Local Deployment)**

Four dark & daylight themes · Ambient horizon glow & hover/prism border rim · Studio Home dashboard · Custom chat/code fonts · Omni viewer & `/btw` enhancements (preserving stock host UI icons, sidebar, corner radii & composer)

[**简体中文**](./README.md) · [**English**](./README.en.md) · [**Source Repo (GitHub)**](https://github.com/LYChen328/antigravity-prism) · [**Upstream (Obsidian Prism)**](https://github.com/RMvdesi/obsidian-prism) · [**Changelog**](./CHANGELOG.md) · [**Issues**](https://github.com/LYChen328/antigravity-prism/issues)

<p>
  <a href="https://github.com/RMvdesi/obsidian-prism"><img src="https://img.shields.io/badge/Upstream-Obsidian%20Prism%20v1.0.8--beta.4-3186ff?style=flat-square" alt="Upstream Base: Obsidian Prism v1.0.8-beta.4" /></a>
  <img src="https://img.shields.io/badge/Deploy-git%20clone%20%2B%20Node.js%2022%2B-0f172a?style=flat-square" alt="Deploy: git clone + Node.js 22+" />
  <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-1e293b?style=flat-square" alt="Platform: Windows | macOS | Linux" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-GPL--3.0-2563eb?style=flat-square" alt="License: GPL-3.0" /></a>
  <a href="./NOTICE"><img src="https://img.shields.io/badge/Attribution-Required%20(NOTICE)-8b5cf6?style=flat-square" alt="Attribution Required" /></a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/hero-dark.webp" />
  <source media="(prefers-color-scheme: light)" srcset="assets/screenshots/hero-light.webp" />
  <img src="assets/screenshots/hero-dark.webp" width="100%" alt="Obsidian Prism v1.0.8-beta.4 showcase" />
</picture>

<sub>Showcase footage is from upstream Obsidian Prism v1.0.8-beta.4 (rendered frame by frame by an offline stage; all workspaces and conversations shown are fictional). Out-of-the-box defaults in this fork are trimmed slightly — see "Fork Customizations & Default Setup" below.</sub>

</div>

> **Fork Notice & Attribution**
>
> This repository (`LYChen328/antigravity-prism`) is a personal customized fork built upon **[Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)** (`v1.0.8-beta.4`) by **[@RMvdesi](https://github.com/RMvdesi)**, and is **not** an official Obsidian Prism release. Both the upstream project and this fork are open-source under **[GNU General Public License v3.0 (`GPL-3.0-only`)](./LICENSE)** with **[`NOTICE`](./NOTICE)** and **[`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md)** preserved intact.
>
> Built upon [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) by [@RMvdesi](https://github.com/RMvdesi), licensed under [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html). Upstream component notices are preserved in `NOTICE` and `THIRD_PARTY_NOTICES.md`.

> **Non-Affiliation & Trademark Disclaimer**
>
> **Obsidian Prism is an independent open-source project and is not affiliated with or endorsed by Google LLC.**
> References to “Antigravity” and “Google” are strictly for compatibility and descriptive purposes.

---

## Quick Start: Clone & Deploy Locally

This repository is intended to be **cloned from source and deployed locally** (rather than downloading upstream release installers, which do not contain this fork's customizations).

### 1. Prerequisites

- **Git**
- **Node.js `>= 22.0.0`** (pure Node.js standard library with zero third-party npm dependencies — **no `npm install` needed**)
- **Google Antigravity** desktop client (natively compatible with `Antigravity v2.33.0+`)

### 2. Clone & Deploy

Clone the repository into a directory you intend to keep (plugin metadata links back to your local clone path):

```bash
# 1. Clone this repository locally
git clone https://github.com/LYChen328/antigravity-prism.git
cd antigravity-prism

# 2. Deploy as a local Antigravity plugin (syncs files, starts the persistent daemon, and attaches to open windows)
npm run install:plugin

# 3. Verify installation and daemon status
node tools/install-plugin.cjs --status
```

**What `npm run install:plugin` handles automatically**:
- Copies plugin assets and runtime modules to `~/.gemini/config/plugins/obsidian-prism` (keeping the internal `obsidian-prism` plugin ID for Antigravity registry compatibility, seeding `config.example.json` on first install while preserving existing user configs);
- Registers and enables the plugin in `~/.gemini/config/config.json`;
- Maintains `--remote-debugging-port=0` on Antigravity launch entries (Windows Desktop/Start Menu/Taskbar shortcuts, macOS lossless launcher, or Linux XDG `.desktop` shadow overrides);
- Starts the persistent background daemon and injects into running Antigravity windows immediately.

Once deployed, open **Settings → Appearance** in Antigravity and expand the **Antigravity Prism** panel to customize themes, ambient glow, Studio home view, border highlight, custom fonts, and utility modules.

> **Status check tip**: Confirm `node tools/install-plugin.cjs --status` outputs `installed: true` and `daemonAlive: true`. If `bareAntigravityRunning: true` appears (meaning Antigravity was launched without the debug-port flag), fully close Antigravity and reopen it once via your patched shortcut or application launcher.

### 3. Updating, Status Checks & Clean Uninstall

- **Pull latest source updates and redeploy** (because this is a source-deployed fork, **do not use the in-panel GitHub Release updater**, which points to upstream releases; update from your local clone instead):
  ```bash
  git pull
  npm run install:plugin
  ```
- **Check installation & daemon health**:
  ```bash
  node tools/install-plugin.cjs --status
  ```
- **Uninstall and restore stock Antigravity UI** (preserves user settings and thought-translator config in `~/.gemini/config/` by default):
  ```bash
  node tools/install-plugin.cjs --uninstall
  ```
  To also purge all plugin user configs and local caches, add `--purge-data`:
  ```bash
  node tools/install-plugin.cjs --uninstall --purge-data
  ```

### 4. Standard AI-Assisted Install Workflow & Thought Translator Checklist

If you ask an AI coding assistant (Claude Code, Cursor, Antigravity Agent, etc.) to install this repository from source, **always run these two commands in order**:

```bash
git clone https://github.com/LYChen328/antigravity-prism.git
cd antigravity-prism

# 1. Full local plugin deployment (syncs all modules and starts the persistent background daemon)
npm run install:plugin

# 2. Verify installation health, background daemon, and on-demand modules
node tools/install-plugin.cjs --status
```

- **Do NOT use `npm run inject` as an installer**: `npm run inject` only performs a one-shot temporary front-end injection. It does **not** install into `~/.gemini/config/plugins/obsidian-prism` and does **not** start the persistent background daemon — leaving persistent settings sync, Omni streaming gateway, and daemon services offline and causing styles to disappear on reload, restart, or client update.
- **Verify `--status` output**: confirm `installed: true` and `daemonAlive: true`. If `bareAntigravityRunning: true` appears (typical right after an in-app update relaunches without flags), close Antigravity and reopen it once via your configured Desktop, Start Menu, or launcher shortcut (which automatically carries `--remote-debugging-port=0`).
- **UI reverted right after an Antigravity update**: accept the daemon/watcher's single non-repeating relaunch prompt, or simply restart Antigravity once via its configured shortcut.

### 5. FAQ & `Antigravity v2.33.0+` Compatibility

- **Why did the UI temporarily revert to stock right after an in-app update to `Antigravity v2.33.0+`?**
  Starting in `Antigravity v2.33.0`, the host switched its local DevTools bridge to explicit opt-in (`--remote-debugging-port=0`, binding an ephemeral `127.0.0.1` port with a local token file), and Electron's built-in `quitAndInstall` updater relaunches the app once without command-line arguments. The plugin handles this automatically in two layers:
  1. **Zero-Friction Daily Launch**: The plugin install script and background daemon automatically maintain `--remote-debugging-port=0` on user Desktop, Start Menu, Taskbar, or application launcher entries for `Antigravity` (silently restoring the flag if an app update overwrites shortcuts, and cleanly stripping it upon uninstall).
  2. **One-Click Relaunch Recovery**: Whenever the daemon detects a running Antigravity instance launched without a local bridge port, it shows a **single non-repeating confirmation prompt** (at most once per host process lifetime) to gracefully close the current instance and relaunch with `--remote-debugging-port=0`; on macOS you can also launch via `open -a "/Applications/Antigravity.app" --args --remote-debugging-port=0`.

---

## Fork Customizations & Default Setup

Compared to upstream `RMvdesi/obsidian-prism` (`v1.0.8-beta.4`), this fork is streamlined around **non-intrusive visual & workflow enhancement**: it preserves Antigravity's stock UI icons, sidebar layout, corner radii, composer styling, built-in context ring, and English host copy, while keeping ambient lighting, palettes, fonts, Studio view, and workbench utilities:

### 1. Streamlined Scope & Default Configuration Adjustments

- **Kept Enhancements**: Four dark/daylight themes and 5 accent tones (`host` passthrough supported), unified Home & conversation bottom ambient aurora (`darkAura` / `darkAuraStyle` / `ambientIntensity`), hover/prism border rim highlight (`prismRim` / `prismRimStyle`), Home Studio view (preserving Antigravity's colorful `.home-greeting-mark` icon) and glyph wavefield, custom chat/code fonts & ligatures (`chatFont` / `codeFont` / `codeLigatures`), long code-block folding & rail outlines, Omni streaming viewer, Inline Diff preview, and `/btw` right-click menu.
- **Intrusive Overrides Removed or Disabled**:
  - **100% Native Chrome & Layout Preserved**: Automatic host localization (`hostLocalization: "off"`), sidebar restyling/compact/nav folding (`sidebarRestyle: false` / `sidebarNavFold: "off"`), composer restyling (`composerRestyle: false` / `placeholderStyle: "host"` / `smoothCaret: false`), pixel mascots (`mascot: "off"`), corner-radius overrides (`cornerStyle` removed from Settings UI; Antigravity's native `[data-main-content-body]` `0.75rem` inset rounded card and `0.5rem` right/bottom margins remain intact), and effort slider / 3D periodic picker (`effortSliderModule: "off"` / `periodicModelPicker: "off"`) are disabled by default and hidden from Settings;
  - **Native Host Context UI Respected**: Since recent Antigravity versions display context usage natively in the composer, plugin telemetry (`telemetryModule: "off"` — context ring, throughput speed, cache rate, and hover cards) is turned off and hidden;
  - **Clean Minimal Settings Panel**: Collapsible header renders simply as **`Antigravity Prism`** (no version pill or status summary); removes Scene Presets, the **Beta** subtab, Custom Static/Live Wallpaper (Beta), the Thought Translator settings group, Corner Radius Style, and Telemetry toggles, leaving **Appearance / Workspace / Modules / Config & About / All** tabs (`22` visible UI setting controls).

| Setting | Upstream Default | Fork Default | Notes |
| :--- | :--- | :--- | :--- |
| Panel Language / Host i18n | `auto` / `auto` | **`zh-CN`** / **`off`** | Uses `zh-CN` in the Prism panel (`zh-CN`/`zh-TW`/`en` + `auto` supported) while **preserving Antigravity's stock English UI** |
| Ignore Reduced Motion (`ignoreReducedMotion`) | `false` | **`true`** | Keeps plugin optical glow active even when OS Reduced Motion is enabled |
| Target Refresh Rate (`targetFps`) | `180` | **`native`** | Tracks the display's native refresh rate |
| Telemetry & Context Vial (`telemetryModule`) | `auto` | **`off`** | Disables context ring, speed, cache rate, and hover telemetry cards in favor of native Antigravity context display |
| Dark Aura Intensity (`darkAura`) | `balanced` | **`subtle`** | Softer dark-mode horizon glow intensity (paired with default `prism` Polar Silk across Home and Conversations) |
| Code Ligatures (`codeLigatures`) | `false` | **`true`** | Enables coding font ligatures by default |
| Composer Glow (`prismRim` / `prismRimStyle`) | `prism` | **`true`** / **`simple`** | Border highlight ON with lightweight **Hover Edge (`simple`)** by default, switchable back to cursor `prism` flow |
| Brand Icon (`logoInk`) | `accent` | **`antigravity`** | Keeps the colorful Antigravity greeting mark and brand logo styling |
| Composer & Placeholder (`composerRestyle` / `placeholderStyle`) | `true` / `studio` | **`false`** / **`host`** | Preserves Antigravity's native composer styling and placeholder text |
| Pixel Mascots (`mascot`) | `crab` | **`off`** | Off and hidden by default for a clean composer bar |
| Sidebar Restyle (`sidebarRestyle`) | `true` | **`false`** | Keeps the host's native sidebar layout and icons untouched |
| Effort Slider & Thought Translator (`effortSliderModule` / `thoughtTranslate`) | `auto` / `off` | **`off`** / **`off`** | Zero compilation and zero injection by default |

> Note: Other core visual and typography defaults — including Home Glyph Ripple (`homeRipple: true`), Dark Aura Style (`darkAuraStyle: "prism"` Polar Silk), and chat/code fonts (`chatFont: "default"` / `codeFont: "default"`) — remain ready out of the box.

### 2. Visual, Motion & Performance Customizations

- **Native Rounded Inset Main Card & Bottom Aura Fix**: Removes `margin: 0` and `border-radius: 0` overrides on `.agy-sheet[data-sheet-inset]` so Antigravity 2.38+'s `[data-main-content-body]` preserves its native `0.75rem` (`12px`) rounded card corners and `0.5rem` (`8px`) right/bottom gaps; fixes bottom ambient glow clipping/blending above the composer and ensures `.home-greeting-mark` stays full color.
- **Unified Home & Session Ambient Glow**: Home's `BrandHorizonGlow` in dark themes obeys `darkAura` (`subtle` / `balanced` / `vivid`) and `darkAuraStyle` (`prism` Polar Silk vs. `neon` Abyssal Glow) identically to conversation aura, with `halftone: 0.24` dot-matrix texture and focus-wake support.
- **Smooth Bottom Excitation Fade-Out & Handoff**: Adds smooth cosine fade-out tails to conversation launch excitation (`start`, `1150ms`) and Home Hero A handoff (`liftoffEbb`, `780ms`), converging seamlessly into steady `running` breathing optics or `idle` (`0fps`) sleep while suppressing duplicate delayed start flashes during liftoff.
- **Border Glow & UI Polish**: Keeps granular `prismRim` and `prismRimStyle` tuning, syncs window title-bar overlay colors (`syncTitleBarOverlay`), and raises `.agy-scroll-bottom` to `z-index: 24` so bottom popovers stay unobstructed.
- **3-Locale UI Scope ([ADR-007](./docs/adr/ADR-007-three-locale-ui-scope.md))**: Scopes Settings localization to **Simplified Chinese (`zh-CN`) / Traditional Chinese (`zh-TW`) / English (`en`)** (keeping `auto` plus graceful fallback from removed `ja`/`ko`/`es`/`fr`/`de`/`tr` → `en` and `yue` → `zh-CN`), keeping Channel 1 at `~357 KB`.
- **Canvas & DOM Hot-Path Optimizations**:
  - `prism-rim-canvas.js`: Caches outer radial gradients and pointer reflection sprites per resize/theme, and short-circuits unrelated scroll targets before bounding-rect measurement;
  - `host-workbench-enhancer.js`: Skips `<pre>` scans inside sealed historical responses during incremental sync and caches negative scroll-target lookups;
  - `ui-runtime.js`: Splits hidden wakeups into structural vs. non-structural tiers (`pendingHiddenSync`) and short-circuits observers when disabled modules (sidebar, composer, mascots, telemetry) are off.

---

## Streamlined Highlights (From Obsidian Prism `v1.0.8-beta.4`)

- **Four themes & 5 accent tones**: Obsidian Dark and Warm Charcoal, plus Daylight Crystal and Warm Alabaster — alongside `host` passthrough and 5 accent tone options.
- **Ambient glow & hover/prism border rim**: Unified 300Hz split-rate WebGL2 horizon optics (Polar Silk / Abyssal Glow, intensity `0%`–`100%`) plus lightweight hover or cursor-following prism border highlights.
- **Studio Home dashboard & glyph wavefield**: Toggleable Studio / Classic / Host Home view with interactive dot-matrix ripples and preserved full-color Antigravity greeting emblem.
- **Custom chat & code fonts**: Independent preset or custom local font selectors (with live preview) for prose and code blocks, plus code ligatures enabled by default.
- **Friendlier workbench**: Built-in Omni side-pane browser and large-file streaming viewer, Inline Diff preview, long code-block folding, conversation outline jumps, and `/btw` right-click shortcuts.
- **Light, fast and non-intrusive**: Animations idle down to `0fps`, loopback servers listen only on `127.0.0.1`, settings apply in `< 10 ms`, native icons/sidebar/radii/composer remain intact, and uninstall restores cleanly.

---

## Visual Overview

### 1. Four Themes

<p align="center">
  <img src="assets/screenshots/palettes.webp" width="100%" alt="Four dark and daylight themes" />
</p>

| Theme Preset | Config Key | Sidebar | Canvas | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Obsidian Dark** | `palette: "obsidian"` | `#09090B` | `#0E0E11` | Cool dark slate palette tuned for high-contrast code reading |
| **Warm Charcoal** | `palette: "warm"` | `#10100F` | `#141413` | Warm charcoal dark palette with reduced blue-light glare |
| **Daylight Crystal** | `lightPreset: "crystal"` | `#E8EEF6` | `#F4F7FB` | Cool slate-blue sidebar paired with a bright workspace canvas |
| **Warm Alabaster** | `lightPreset: "alabaster"` | `#EBE6DC` | `#F6F4EE` | Warm paper-tinted daylight palette with softer contrast |

### 2. Upstream Visual Reference: Optical Details & Optional Modules (Streamlined Off in This Fork)

> The screenshots below illustrate upstream `Obsidian Prism v1.0.8-beta.4` components. To avoid overlapping Antigravity's stock context ring, composer bar, and sidebar layout, this fork keeps the context vial/telemetry, effort slider, pixel companions, and Chat Mode Beta **turned off and hidden from Settings**.

<p align="center">
  <img src="assets/screenshots/optics.webp" width="100%" alt="Upstream reference: context vial, reasoning effort slider and Orchestrator cut crystal" />
</p>

<p align="center">
  <img src="assets/screenshots/companions.webp" width="100%" alt="Upstream reference: pixel companions tower (hidden in this fork)" />
</p>

<p align="center">
  <img src="assets/screenshots/chat-mode.webp" width="100%" alt="Upstream reference: Chat Mode Beta (Beta tab removed in this fork)" />
</p>

### 3. More Capabilities

- **Streamlined Settings Center**: Lives in **Settings → Appearance** with a clean **`Antigravity Prism`** title bar, 5 sub-tabs (**Appearance / Workspace / Modules / Config & About / All**), **3 UI languages** (`zh-CN` / `zh-TW` / `en`, plus `auto` and graceful legacy fallback), **22** active panel controls (backed by the 56-key `src/config/schema.cjs` contract for full compatibility), and sanitized JSON export/import — without Scene Presets, Beta tab, Wallpaper, Corner Style, or Telemetry clutter.
- **Omni Browser, File Viewer & Workbench Enhancements**: Open bare links and local paths in the side pane, preview Inline Diffs, stream huge videos/audio/PDFs/tables/fonts, and right-click to copy paths, reveal files, or insert `@mentions`; preserves sticky code-block headers, manual folding for long code blocks, conversation rail outlines, `Alt+↑` / `Alt+↓` turn navigation, and conversation right-click `/btw` + native `/compact`, `/plan`, `/learn`, `/grill-me` commands.

<details>
<summary><strong>Technical details: performance, security & configuration architecture (click to expand)</strong></summary>

Built on **Obsidian Prism (`v1.0.8-beta.4`)**, this fork delivers dark/daylight themes, unified WebGL2 ambient aurora & border glow, custom fonts, workbench & Inline Diff enhancements, and the built-in Omni side-pane viewer without overriding host UI icons, sidebar layout, corner radii, or composer styling (`telemetryModule`, `effortSliderModule`, `thoughtTranslate`, `sidebarRestyle`, `composerRestyle`, `mascot`, `hostLocalization`, and the wallpaper channel are disabled or omitted from Settings UI with zero runtime overhead):

- **Four Themes & Native Rounded Card Compatibility**: Includes **Obsidian Dark** & **Warm Charcoal** dark themes and **Daylight Crystal** & **Warm Alabaster** light presets with automatic host tracking or `host` passthrough, 5 accent tones, custom chat/code fonts + ligatures, unified Home & session ambient controls (`darkAura` / `darkAuraStyle`), and dual-mode (`prism` / `simple`) border glow; drops `.agy-sheet[data-sheet-inset]` radius/margin overrides so Antigravity's native rounded `[data-main-content-body]` card stays intact.
- **300Hz Split-Rate OffscreenCanvas Pipeline**: Removes persistent heavy `backdrop-filter` passes and reclaims Canvas VRAM (`0x0`) on sleep; runs ambient WebGL2 aurora inside `OffscreenCanvas` Worker (`src/runtime/ripple-worker.js`, transparent main-thread fallback) under `native`/`180`/`120`/`60` Hz pacing and `balanced` / `performance` / `quality` modes, converging excitation via smooth cosine fade-outs into steady `running` glow or `0fps` sleep.
- **Host Workbench & Extension Panel Integration**: Synchronizes theme variables to `plugin://*` extension `iframe` panels; adds sticky code-block headers with manual fold/unfold for completed blocks (`>= 48` lines, scroll-anchor compensated); enhances the conversation rail with hover outlines and `Alt+↑` / `Alt+↓` turn navigation.
- **Omni Native Browser Integration & Streaming File Viewer**: Configurable via `omniModule` (`"on" | "off"`) and `linkTarget` (`"builtin" | "external"`). Defers 100% of stock `<a href="http...">` clicks and `<= 200MB` native previews to Antigravity; activates bare URLs, `localhost` ports, and local paths via `CSS.highlights` and upgrades oversize (`> 20MB` / `> 200MB`) or unsupported previews via a loopback-only (`127.0.0.1`) HTTP `206 Range` gateway.
- **Defense-in-Depth Security & Local Isolation**: Enforces top-level main-frame verification on `__agPrism*` CDP bindings; hardens loopback servers with fail-closed `Host` / cross-site checks, UNC/NT device-path blocking, and `realpath` credential protection; binds all local HTTP servers strictly to `127.0.0.1`.
- **Modular On-Demand Microkernel & Sub-10ms Config Sync**: Splits the runtime into a lean `ui-runtime.js` microkernel and focused controller modules compiled with zero-`eval` UTF-16 LZSS compression and 3-locale pruning (Channel 1 `~357 KB < 390 KB`) plus `.bundle-cache.json` cold-start caching, `< 10 ms` single-flight `refreshConfig` hot updates, and API-key-sanitized JSON backup/restore.

</details>

<details>
<summary><strong>CLI Utilities & Repository Structure (Click to expand)</strong></summary>

#### Common CLI Commands
```bash
npm run install:plugin                     # Deploy as local Antigravity plugin and start persistent daemon
node tools/install-plugin.cjs --status     # Check installation, daemon & module health
node tools/install-plugin.cjs --uninstall  # Cleanly uninstall plugin (add --purge-data to wipe configs)
npm run inject                             # One-shot temporary front-end injection (dev only; not an installer)
npm run remove                             # Cleanly remove all styles/widgets and restore stock UI
npm run clean:legacy                       # Strip legacy blocks from historical app.asar archives
npm run archive:conversations              # Inspect conversation DB bloat & safely archive old subagent sessions offline (reversible)
npm run test:gates                         # Run architecture, bundle budget, security & repo hygiene gates
npm test                                   # Run cross-module security, bundle & regression tests
npm run build:installer                    # Optional: build standalone Windows installer (.exe) locally
npm run build:macos                        # Optional: build standalone macOS Universal bundle (.dmg) locally
node scripts/build-linux.mjs               # Optional: build portable Linux bundle (.tar.gz) locally
```

#### Core Repository Layout
```text
antigravity-prism/
├── plugin.json                         # Antigravity native plugin manifest (internal ID kept as obsidian-prism@1.0.8-beta.4)
├── config.example.json                 # Default config template for this fork (seeded on first install)
├── LICENSE / NOTICE / CITATION.cff     # GPL-3.0 license, attribution terms & upstream citation metadata
├── THIRD_PARTY_NOTICES.md              # Preserved copyright & license notices for MIT upstreams
├── assets/                             # Vector plugin icon & documentation screenshots
├── cdp.js / inject.js / remove.js      # Zero-eval LZSS compiler, on-demand disk cache & attach/removal
├── style.css                           # Four themes, Smoked Obsidian surfaces & workbench styles
├── i18n-locales.js / i18n-core.js      # 3-locale UI localization tables (zh-CN/zh-TW/en + legacy fallback)
├── motion-engine.js / animated-icons.js# 4-tier damped spring physics & animated UI icons
├── ripple-core.js / conv-aura.js       # 300Hz split-rate WebGL2 horizon glow, smooth excitation fade & 0fps semantic cues
├── smooth-caret.js / dual-mascot-rig.js# Read/write-separated caret tracking & pixel mascot rig
├── usage-core.js / vial-core.js        # Quota forecast functions & 512K shallow-water vial renderer
├── pulse-vial-bridge.js                # Context slice breakdown & 5h/weekly quota popover bridge
├── settings-panel.js                   # Streamlined Settings UI (Antigravity Prism title, 5 sub-tabs, 22 controls, sanitized backup)
├── src/runtime/                        # beta.4 settings & 3-locale extensions + OffscreenCanvas worker
├── home-studio-panel.js                # Controller 1: Studio home dashboard (Overview/Trends/Quotas)
├── home-ripple-host.js                 # Controller 2: Home glyph ripple matrix & unified dark aura host controller
├── model-glyph-crystal.js              # Controller 3: Model glyph & WebGL2 prism bar controller
├── stream-choreography.js              # Controller 4: CSS.highlights 5-step ink fade & table row throttle
├── prism-rim-canvas.js                 # Controller 5: Cursor-reactive border highlight controller
├── host-workbench-enhancer.js          # Controller 6: Extension panel theme bridge, code fold & rail outline
├── ui-runtime.js                       # Frontend microkernel: fast config sync & lifecycle orchestration
├── sidecars/daemon/                    # Persistent local daemon (settings/metrics/usage/repo/archiver/thought/omni/inline-diff/wallpaper-beta)
├── vendor/                             # Telemetry (v0.9.1), effort-slider, thought-translator, inline-diff, wallpaper-beta, omni-viewer, sidebar-studio & host-i18n
└── installer/ & tools/                 # Native plugin deployment scripts & multi-OS installer builders
```
</details>

---

## License, Upstream Attribution & Citation

### 1. Open-Source License & Attribution (`GPL-3.0-only` + `NOTICE`)
This fork builds upon **[Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)** (`Copyright (C) 2026 RMvdesi`) and remains open-source under **[GNU General Public License v3.0 (`GPL-3.0-only`)](./LICENSE)** with mandatory Section 7 attribution terms in **[`NOTICE`](./NOTICE)**:

1. **Same-License Copyleft**: Any derivative work, bundle, or installer incorporating code from this project must be distributed under **`GPL-3.0`** with complete corresponding source code available.
2. **Preserve Attribution Chain**: Retain [`LICENSE`](./LICENSE), [`NOTICE`](./NOTICE), and [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md) intact, along with credit linking back to `@RMvdesi` and [`RMvdesi/obsidian-prism`](https://github.com/RMvdesi/obsidian-prism).
3. **Non-Endorsement**: This is a customized personal fork and must not be represented as an official `Obsidian Prism` release.

#### Upstream Citation (`CITATION.cff` / BibTeX)
```bibtex
@software{rmvdesi_obsidian_prism_2026,
  author       = {RMvdesi},
  title        = {{Obsidian Prism: Modular Optical UI, Workbench Enhancements, Omni File Viewer, Quota Telemetry & Thought Translator for Antigravity}},
  year         = {2026},
  version      = {1.0.8-beta.4},
  license      = {GPL-3.0-only},
  url          = {https://github.com/RMvdesi/obsidian-prism}
}
```

---

### 2. Upstream Open-Source Credits

Absorbed and adapted third-party components were originally released under the **MIT License** (compatible with `GPL-3.0-only`), with full copyright and permission notices preserved in [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md):

1. **[0DNANCY/agy-claude-style](https://github.com/0DNANCY/agy-claude-style)** — `MIT License`, `Copyright (c) 2026 0DNANCY` (Base palette tokens, spring physics foundation, WebGL2 horizon/glyph wavefield, pixel mascot foundation, and initial bundler).
2. **[ATtacK030130/antigrative-dashboard](https://github.com/ATtacK030130/antigrative-dashboard)** (`v0.9.1`) — `MIT License`, `Copyright (c) 2026 AG Pulse contributors` (Absorbed and adapted in `vendor/pulse-dashboard/` for live token throughput, cache hit rate, 5h/weekly quota forecasting, main/subagent token attribution, and CDP process-lineage discovery).
3. **[LLYSH-HANNARI/antigravity-Codex-Claude-effort-slider](https://github.com/LLYSH-HANNARI/antigravity-Codex-Claude-effort-slider)** — `MIT License`, `Copyright (c) 2026 LLYSH-HANNARI` (Absorbed and adapted in `vendor/effort-slider/` for model-menu reasoning effort slider and smart coexistence yielding).
4. **[yiheng8023/antigravity-chinese](https://github.com/yiheng8023/antigravity-chinese)** (`v3.3.63`) — `MIT License`, `Copyright (c) 2026 Antigravity Chinese Localization Contributors` (Upstream `zh-CN` dictionary source & UI localization pattern reference; re-architected in `vendor/host-i18n/` as an on-demand runtime localization module without modifying host packages, featuring universal 4-layer auto-yield, ping-pong circuit breaker, and `WeakMap` lossless `destroy()`).
5. **[Nwflower/dsh-claude-style](https://github.com/Nwflower/dsh-claude-style)** — Minimalist Studio layout, composer framing, and warm alabaster daylight palette reference.
6. **[Microqian2th/dsh-codex-effort-slider](https://github.com/Microqian2th/dsh-codex-effort-slider)** — Detent track snapping, hysteresis thresholds, and damped motion curve reference.
7. **[mobius/dsh-performance-slider](https://github.com/mobius/dsh-performance-slider)** — Performance tier slider interaction and live visual feedback reference.
8. **[claudenoshujin/claude-web](https://github.com/claudenoshujin/claude-web)** (by `lulu`) — Mascot stacking interaction reference (clean-room independent physics implementation).
9. **[wp3171216237/dsh-TUI](https://github.com/wp3171216237/dsh-TUI)** — `MIT License`, `Copyright (c) 2026 chimney (@wp3171216237)` (Visual silhouette, cobalt-blue + white-belly palette, and water-spout animation concept reference for the **Deepy** DeepSeek pixel whale mascot, cleanly adapted in `dual-mascot-rig.js`).

---

### 3. Community Contributors

Thanks to **[@RMvdesi](https://github.com/RMvdesi)** and all community contributors whose work shaped the upstream Obsidian Prism project!

- **Upstream Hall of Contributors & Detailed Credits**: See [**`docs/CONTRIBUTORS.md`**](./docs/CONTRIBUTORS.md) and [`CHANGELOG.md`](./CHANGELOG.md).
- Feel free to report fork-specific issues via [Issues](https://github.com/LYChen328/antigravity-prism/issues) or check out upstream [obsidian-prism](https://github.com/RMvdesi/obsidian-prism).
