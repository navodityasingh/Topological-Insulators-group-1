/**
 * ============================================================================
 * CONTENT CONFIGURATION — TOPOLOGICAL INSULATORS PRESENTATION WEBSITE
 * ============================================================================
 * Edit this file to update copy, equations, material parameters, slide tints,
 * and audience quiz questions without touching layout or animation logic.
 *
 * Inline math uses KaTeX delimiters: \( ... \) for inline, \[ ... \] for display.
 */

/**
 * Slide-reactive translucent side gutter tint map.
 * Keyed by `data-slide-tint` / `data-section` identifier.
 */
export const SLIDE_TINTS = {
  cover: "rgba(6, 182, 212, 0.14)",   // Cover / Hero: Deep midnight cyan
  roadmap: "rgba(100, 116, 139, 0.10)", // Roadmap Grid: Neutral slate
  1: "rgba(6, 182, 212, 0.14)",       // Section 01 · Introduction: Midnight cyan
  2: "rgba(59, 130, 246, 0.12)",      // Section 02 · Physics: Cool slate-blue
  3: "rgba(6, 182, 212, 0.18)",       // Section 03 · Types & Materials: Electric cyan/teal
  4: "rgba(245, 158, 11, 0.14)",      // Section 04 · Applications: Warm amber
  5: "rgba(99, 102, 241, 0.13)",      // Section 05 · Challenges & Future: Indigo-violet
  6: "rgba(16, 185, 129, 0.12)",      // Section 06 · Summary & Quiz: Emerald-slate
};

/**
 * Editable Audience Quiz Questions (Section 06 · 6.2 Interactive Audience Quiz)
 */
export const QUIZ_QUESTIONS = [
  {
    id: "q1",
    question:
      "What prevents a 2D or 3D topological insulator surface electron from undergoing 180° backscattering off a non-magnetic impurity?",
    options: [
      "The bulk bandgap completely reflects impurities away from the crystal",
      "Spin-momentum locking requires a spin flip that scalar disorder cannot supply",
      "Electrons travel faster than the Fermi velocity of the lattice",
      "Superconducting Cooper pairs screen all lattice defects",
    ],
    answerIndex: 1,
    explanation:
      "Under time-reversal symmetry, reversing momentum (k → -k) requires flipping spin (↑ → ↓). Non-magnetic disorder preserves time-reversal symmetry, so the backscattering matrix element vanishes.",
  },
  {
    id: "q2",
    question:
      "In our Z2Pack calculation on Bi₂Se₃, how is the 3D strong topological invariant ν₀ = 1 obtained from the two k₃ planes?",
    options: [
      "ν₀ = (Z₂(k₃=0) + Z₂(k₃=1/2)) mod 2 = (1 + 0) mod 2 = 1",
      "ν₀ = Z₂(k₃=0) × Z₂(k₃=1/2) = 1 × 0 = 1",
      "By integrating the density of states across the Se vacancies",
      "From the genus of the Bi₂Se₃ atomic unit cell alone",
    ],
    answerIndex: 0,
    explanation:
      "The strong invariant is the mod-2 parity sum of the 2D Z₂ invariants on the time-reversal invariant planes k₃ = 0 (Z₂ = 1, odd WCC crossings) and k₃ = 1/2 (Z₂ = 0, even WCC crossings).",
  },
  {
    id: "q3",
    question:
      "Why is Spin-Orbit Coupling (SOC) essential to turn Bi₂Se₃ into a topological insulator in DFT?",
    options: [
      "SOC shrinks the lattice constant by 20%",
      "SOC removes all Se atoms from the surface layer",
      "SOC inverts the conduction and valence band parities near the Γ point",
      "SOC converts Bi₂Se₃ into a ferromagnetic metal",
    ],
    answerIndex: 2,
    explanation:
      "Without SOC, Bi₂Se₃ has trivial orbital ordering. Strong SOC in heavy Bi 6p and Se 4p states flips their band parities at Γ, creating a non-trivial Z₂ = 1 bulk phase.",
  },
  {
    id: "q4",
    question:
      "Which material challenge currently limits pure edge/surface-dominated transport in bulk-grown Bi₂Se₃?",
    options: [
      "Its bulk bandgap (~0.33 eV) is smaller than room-temperature thermal energy",
      "Intrinsic Selenium (Se) vacancies act as n-type donors that populate bulk states",
      "Its quintuple layers dissolve immediately in vacuum",
      "Time-reversal symmetry is spontaneously broken at 300 K",
    ],
    answerIndex: 1,
    explanation:
      "While Bi₂Se₃'s ~0.33 eV gap is >10× k_B T at 300 K, naturally occurring Se vacancies push the Fermi level into the bulk conduction band unless compensated or gated.",
  },
];

export const SITE_CONFIG = {
  meta: {
    title: "Topological Insulators — Insulating Bulk, Conducting Edge",
    brandLabel: "Topological Insulators",
    topNav: [
      { href: "#roadmap-overview", scrollTo: "#roadmap-overview", label: "Presentations" },
      { href: "./concept-diagram.html", label: "Concept Diagram" },
    ],
  },

  /* --------------------------------------------------------------------------
   * COVER / HERO (DARK SHOWCASE)
   * -------------------------------------------------------------------------- */
  hero: {
    index: "COVER",
    eyebrow: "Quantum Matter & Band Topology",
    title: "Topological Insulators:",
    titleAccent: "Insulating Bulk, Conducting Edge",
    subtitle:
      "A phase of quantum matter where spin-orbit coupling twists electronic band topology—locking the interior into an insulator while enforcing dissipationless, spin-polarized currents along the boundary.",
    ctaLabel: "Explore Presentation Roadmap",
    canvasHint: "Drag to rotate 3D Bi₂Se₃ slab · Hover surface streams to deflect around defect",
    legend: [
      { color: "cyan", label: "Spin-Up Surface Stream (k > 0)" },
      { color: "amber", label: "Spin-Down Surface Stream (k < 0)" },
      { color: "muted", label: "Insulating Se–Bi–Se–Bi–Se Core" },
    ],
  },

  /* --------------------------------------------------------------------------
   * 2x3 NAVIGATION OVERVIEW ROADMAP GRID
   * -------------------------------------------------------------------------- */
  roadmap: [
    {
      index: "01",
      target: "#section-01",
      title: "Introduction",
      subtitle: "Understanding the basics",
      summary: "Bulk vs. boundary states, the coffee-mug analogy, and silicon scaling limits.",
      tag: "1.1 – 1.3",
    },
    {
      index: "02",
      target: "#section-02",
      title: "Physics",
      subtitle: "Why topological materials behave differently",
      summary: "Band inversion via SOC, Z₂ / WCC horizontal-line test, and spin-momentum locking.",
      tag: "2.1 – 2.3",
    },
    {
      index: "03",
      target: "#section-03",
      title: "Types and Materials",
      subtitle: "Different classes and examples",
      summary: "Bi₂Se₃ DFT + Wannier90 + Z2Pack case study, Weyl semimetals, and superconductors.",
      tag: "3.1 – 3.3",
    },
    {
      index: "04",
      target: "#section-04",
      title: "Applications",
      subtitle: "Electronics and beyond silicon",
      summary: "Low-power logic (~0.33 eV gap), spintronics (SOT), sensors, and topological qubits.",
      tag: "4.1 – 4.3",
    },
    {
      index: "05",
      target: "#section-05",
      title: "Challenges and Future",
      subtitle: "Limitations and possibilities",
      summary: "Se-vacancy doping, CMOS integration, honest DFT scope boundaries, and outlook.",
      tag: "5.1 – 5.3",
    },
    {
      index: "06",
      target: "#section-06",
      title: "Summary and Quiz",
      subtitle: "Key takeaways and interaction",
      summary: "Core synthesis of physics & simulations plus live interactive audience quiz.",
      tag: "6.1 – 6.2",
    },
  ],

  /* --------------------------------------------------------------------------
   * SECTION 01 · INTRODUCTION
   * -------------------------------------------------------------------------- */
  intro: {
    whyMatterCards: [
      {
        metric: "10¹–10² W/cm²",
        title: "The Silicon Thermal Wall",
        body: "As CMOS transistor gates shrink below a few nanometers, electron scattering and leakage current convert switching energy directly into waste heat.",
      },
      {
        metric: "R_scatter → 0",
        title: "Protected Edge Transport",
        body: "Topological boundary channels suppress 180° backscattering from non-magnetic defects, offering a fundamentally different path to low-dissipation interconnects.",
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * SECTION 02 · PHYSICS
   * -------------------------------------------------------------------------- */
  coreConcept: {
    slider: {
      label: "Spin-Orbit Coupling / Mass Parameter (m)",
    },
    cards: {
      conventional: {
        badge: "Trivial Phase · ν = 0",
        title: "Conventional Insulator",
        description:
          "Valence and conduction bands retain their atomic orbital ordering across the Brillouin zone. No gapless states exist at the vacuum interface.",
        bulletPoints: [
          "Uniform insulating gap in bulk and boundary",
          "Accidental surface modes localize easily under disorder",
          "Standard 180° backscattering from crystal defects",
        ],
      },
      topological: {
        badge: "Topological Phase · ν = 1",
        title: "Topological Insulator",
        description:
          "Strong spin-orbit coupling inverts conduction and valence band parities. To reconnect to the trivial vacuum, the gap must close right at the surface.",
        bulletPoints: [
          "Gapless Dirac surface/edge states span the bulk gap",
          "Protected by bulk Z₂ invariant and time-reversal symmetry",
          "Spin-up and spin-down carriers counter-propagate",
        ],
      },
    },
  },

  properties: {
    cards: [
      {
        id: "trs",
        tag: "Symmetry Protection",
        title: "Time-Reversal Symmetry",
        equation: "\\mathcal{T}^2 = -1 \\implies E(\\mathbf{k},\\uparrow) = E(-\\mathbf{k},\\downarrow)",
        description:
          "For spin-1/2 electrons, Kramers' theorem guarantees degenerate time-reversed pairs at invariant momenta, preventing a gap from opening without breaking \\(\\mathcal{T}\\).",
        highlight: "Broken only by magnetic impurities or external B-fields.",
      },
      {
        id: "backscattering",
        tag: "Transport Robustness",
        title: "Backscattering Immunity",
        equation: "\\langle -\\mathbf{k}, \\downarrow | V_{\\text{non-mag}} | \\mathbf{k}, \\uparrow \\rangle = 0",
        description:
          "Reversing momentum \\(\\mathbf{k} \\to -\\mathbf{k}\\) requires flipping spin. Non-magnetic scalar disorder cannot flip spin, so 180° reflection is forbidden.",
        highlight: "Wave packets route cleanly around vacancies and corners.",
      },
      {
        id: "dirac",
        tag: "Surface Dispersion",
        title: "Dirac Cone Dispersion",
        equation: "H_{\\text{surf}}(\\mathbf{k}) = \\hbar v_F (\\sigma_x k_y - \\sigma_y k_x)",
        description:
          "Boundary states form a relativistic Dirac cone inside the bulk gap where electron spin is locked perpendicular to momentum.",
        highlight: "Linear dispersion E ∝ |k| verified via ARPES.",
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * SECTION 03 · TYPES & MATERIALS (PIPELINE + TABLE + OTHER CLASSES)
   * -------------------------------------------------------------------------- */
  pipeline: [
    { step: "01", title: "QE SCF", detail: "Relativistic PBE + SOC self-consistent ground state" },
    { step: "02", title: "QE NSCF", detail: "Dense k-grid along Γ–Z–F–Γ–L path" },
    { step: "03", title: "Wannier90", detail: "30-orbital Bi-p / Se-p tight-binding projection" },
    { step: "04", title: "Band Match", detail: "Verify DFT vs. Wannier90 interpolation (~0.33 eV)" },
    { step: "05", title: "Z2Pack", detail: "WCC flow on k₃=0 & k₃=1/2 → ν₀ = 1" },
  ],

  materials: {
    tableHeaders: ["Material", "Class", "Bulk Gap", "Key Signature", "Reference"],
    rows: [
      {
        formula: "Bi₂Se₃",
        name: "Bismuth Selenide",
        dimension: "3D Strong TI",
        bandgap: "~0.33 eV (QE+SOC)",
        signature: "Single isolated Dirac cone at Γ; quintuple-layer van der Waals crystal",
        status: "This Study (Z2Pack)",
      },
      {
        formula: "Bi₂Te₃",
        name: "Bismuth Telluride",
        dimension: "3D Strong TI",
        bandgap: "~0.15 eV",
        signature: "Hexagonal warping of surface Dirac cone; strong spin-orbit coupling",
        status: "ARPES Benchmark",
      },
      {
        formula: "HgTe / CdTe",
        name: "Quantum Well",
        dimension: "2D QSH TI",
        bandgap: "~10–30 meV",
        signature: "Quantized 2e²/h edge conductance above critical thickness d_c ≈ 6.3 nm",
        status: "First 2D TI (2007)",
      },
      {
        formula: "1T'-WTe₂",
        name: "Monolayer Tungstate",
        dimension: "2D Monolayer",
        bandgap: "~45–55 meV",
        signature: "Quantum spin Hall edge transport surviving up to ~100 K",
        status: "High-T 2D TI",
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * SECTION 06 · SUMMARY TAKEAWAYS & FOOTER
   * -------------------------------------------------------------------------- */
  summary: {
    takeaways: [
      "Topological insulators pair an insulating bulk gap with spin-momentum-locked surface or edge states protected by time-reversal symmetry.",
      "Our Quantum ESPRESSO + SOC calculation on bulk Bi₂Se₃ yields an inverted ~0.33 eV bandgap (>10× room-temperature thermal energy).",
      "Wannier90 (30-orbital model) + Z2Pack confirm odd WCC crossings on k₃ = 0 (Z₂ = 1) and even crossings on k₃ = 1/2 (Z₂ = 0), proving ν₀ = 1.",
      "Suppressed backscattering and high charge-to-spin conversion open pathways for ultra-low-power interconnects and SOT spintronics, pending defect control.",
    ],
    footerNote:
      "Topological Insulators Presentation · Press P for Presentation Focus Mode (↑ / ↓ to step slides).",
  },
};
