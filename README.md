# Topological Insulators — Interactive Presentation Website

A modern, single-page scrolling physics website designed to double as a live, interactive visual aid for scientific talks at `1280×720` and `1920×1080` projector resolutions.

## Structure & Modular Content Slots

- **`js/content.config.js`** — Isolated configuration object holding all section titles, copy, KaTeX equations (`\( ... \)` and `\[ ... \]`), material parameters, and Q&A discussion prompts.
- **`index.html`** — Clean semantic sections (`#section-01` through `#section-06`) wrapped in explicit HTML slot comments (`<!-- CONTENT SLOT: SECTION_0X_... -->`), plus a marked `<div class="lab-data-slot">` containing `<!-- TODO: Add lab data/charts here -->` in Section 05.
- **`css/styles.css`** — Editorial light ground (`#FAFAFA`), deep charcoal ink (`#111827`), `#0B0F19` dark hero showcase, `18px` minimum body typography (*Instrument Serif*, *Plus Jakarta Sans*, *JetBrains Mono*), and `#06B6D4` / `#F59E0B` reserved exclusively for edge states and spin-momentum locking.
- **`js/visuals.js`** — Hardware-accelerated 60fps HTML5 Canvas & inline SVG physics visualizations:
  - **Hero Topological Lattice:** Spin-polarized edge wave packets routing smoothly around cursor-induced non-magnetic defects.
  - **Band Inversion Workbench:** Real-time $E(k)$ dispersion and slab boundary simulation controlled by mass parameter $m \in [-1, 1]$.
  - **Manifold Deformation Canvas:** Sphere ($g=0$) $\to$ Coffee Mug/Torus ($g=1$) $\to$ Brillouin-Zone Chern/$\mathbb{Z}_2$ flux.
- **`js/main.js`** — Content hydration, KaTeX rendering, Lenis smooth scroll, GSAP `ScrollTrigger` top-pinch perspective warp & horizontal invariants track, and Presentation Focus Mode.

## Presentation Focus Mode Controls

- Click **Presentation Mode** in the bottom-right dock or press **`P`** to hide top navigation chrome and activate slide-snap navigation.
- Use **`↑` / `↓`** (or `PageUp` / `PageDown`) to jump smoothly from section to section (`01 / 06` to `06 / 06`).
- Press **`Esc`** or **`P`** again to exit Focus Mode.

## Local Preview

Since this project uses ES modules (`<script type="module">`), serve the directory over HTTP rather than `file://`:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.
