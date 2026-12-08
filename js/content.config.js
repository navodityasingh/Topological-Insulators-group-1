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
  cover: "rgba(29, 59, 47, 0.22)",     // Cover / Hero: Deep forest
  roadmap: "rgba(199, 180, 138, 0.22)", // Roadmap Grid: Warm sand
  1: "rgba(126, 140, 105, 0.20)",       // Section 01 · Introduction: Sage moss
  2: "rgba(199, 180, 138, 0.24)",       // Section 02 · Physics: Warm sand
  3: "rgba(126, 140, 105, 0.24)",       // Section 03 · Types & Materials: Sage moss
  4: "rgba(29, 59, 47, 0.14)",          // Section 04 · Applications: Forest tint
  5: "rgba(199, 180, 138, 0.22)",       // Section 05 · Challenges & Future: Warm sand
  6: "rgba(126, 140, 105, 0.22)",       // Section 06 · Summary & Quiz: Sage moss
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
    title: "Topological Materials and Their Applications in Electronics",
    brandLabel: "Topological Insulators",
    topNav: [
      { href: "#roadmap-overview", scrollTo: "#roadmap-overview", label: "Presentations" },
      { href: "./concepts.html", label: "Concepts" },
      { href: "./concept-diagram.html", label: "Concept Diagram" },
    ],
  },

  /* --------------------------------------------------------------------------
   * COVER / HERO (DARK SHOWCASE)
   * -------------------------------------------------------------------------- */
  hero: {
    index: "COVER",
    eyebrow: "Quantum Matter & Band Topology",
    title: "Topological Materials",
    titleAccent: "and Their Applications in Electronics",
    subtitle:
      "Topological materials are a special class of quantum materials whose electronic properties are determined by the topology of their electronic band structures. They exhibit unique electrical, magnetic and quantum properties, making them promising candidates for next-generation electronics, spintronics, photonics and quantum computing.",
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
      summary:
        "Continuous deformation, five key electronic characteristics, and Bi₂Se₃, Bi₂Te₃, HgTe, Sb₂Te₃.",
      tag: "1.1 – 1.3",
    },
    {
      index: "02",
      target: "#section-02",
      title: "Physics",
      subtitle: "Why topological materials behave differently",
      summary:
        "SOC, spin-momentum locking, band inversion, Z₂ / WCC horizontal-line test, and Hall effects.",
      tag: "2.1 – 2.4",
    },
    {
      index: "03",
      target: "#section-03",
      title: "Types and Materials",
      subtitle: "Different classes and examples",
      summary:
        "Topological insulators (Bi₂Se₃ DFT study), Weyl & Dirac semimetals, superconductors, and higher-order phases.",
      tag: "3.1 – 3.5",
    },
    {
      index: "04",
      target: "#section-04",
      title: "Applications",
      subtitle: "Electronics and beyond silicon",
      summary: "Low-power electronics, spintronics, quantum computing, photonics, and sensing/catalysis.",
      tag: "4.1 – 4.5",
    },
    {
      index: "05",
      target: "#section-05",
      title: "Challenges and Future",
      subtitle: "Drawbacks and Limitations",
      summary: "Defects, fabrication, stability, phase control, commercialisation, and DFT scope limits.",
      tag: "5.1 – 5.2",
    },
    {
      index: "06",
      target: "#section-06",
      title: "Summary and Quiz",
      subtitle: "Conclusion & Interaction",
      summary: "Core synthesis of topological electronics and interactive audience quiz.",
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
          'Strong <a class="concept-term-link" href="./concepts.html?from=sub-2-1#soc-dirac">spin-orbit coupling</a> inverts conduction and valence band parities (<a class="concept-term-link" href="./concepts.html?from=sub-2-1#band-inversion">band inversion</a>). To reconnect to the trivial vacuum, the gap must close right at the surface.',
        bulletPoints: [
          "Gapless Dirac surface/edge states span the bulk gap",
          'Protected by bulk <a class="concept-term-link" href="./concepts.html?from=sub-2-1#berry-z2">Z₂ invariant</a> and <a class="concept-term-link" href="./concepts.html?from=sub-2-1#backscattering-trs">time-reversal symmetry</a>',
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
        title: '<a class="concept-term-link" href="./concepts.html?from=sub-2-3#backscattering-trs">Time-Reversal Symmetry</a>',
        equation: "\\mathcal{T}^2 = -1 \\implies E(\\mathbf{k},\\uparrow) = E(-\\mathbf{k},\\downarrow)",
        description:
          "For spin-1/2 electrons, Kramers' theorem guarantees degenerate time-reversed pairs at invariant momenta, preventing a gap from opening without breaking \\(\\mathcal{T}\\).",
        highlight: "Broken only by magnetic impurities or external B-fields.",
      },
      {
        id: "backscattering",
        tag: "Transport Robustness",
        title: '<a class="concept-term-link" href="./concepts.html?from=sub-2-3#backscattering-trs">Backscattering Immunity</a>',
        equation: "\\langle -\\mathbf{k}, \\downarrow | V_{\\text{non-mag}} | \\mathbf{k}, \\uparrow \\rangle = 0",
        description:
          "Reversing momentum \\(\\mathbf{k} \\to -\\mathbf{k}\\) requires flipping spin. Non-magnetic scalar disorder cannot flip spin, so 180° reflection is forbidden.",
        highlight: "Wave packets route cleanly around vacancies and corners.",
      },
      {
        id: "dirac",
        tag: "Surface Dispersion",
        title: '<a class="concept-term-link" href="./concepts.html?from=sub-2-3#spin-momentum-locking">Spin-Momentum Locking</a>',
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
