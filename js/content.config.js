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
      summary: "Defects, fabrication, stability, phase control, and commercialisation.",
      tag: "5.1",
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

/**
 * Curated References & External Reading (Rendered in the bottom References section)
 * Add, remove, or edit entries here; numbering updates automatically.
 */
export const REFERENCES_DATA = [
  /* --------------------------------------------------------------------------
   * Peer-Reviewed Papers & Reviews
   * -------------------------------------------------------------------------- */
  {
    id: 1,
    category: "Peer-Reviewed Papers & Reviews",
    authors:
      "C. Grazianetti, R. Mantovan, E. Longo, H. J. W. Zandvliet, P. Bampoulis, Y. Pan, F. Li, X. Wang, P. Downey, & A. Molle",
    year: "2026",
    title: "Topological Materials and Related Applications.",
    venue: "Advanced Electronic Materials, Wiley-VCH GmbH.",
    url: "https://advanced.onlinelibrary.wiley.com/doi/10.1002/aelm.202500832",
  },
  {
    id: 2,
    category: "Peer-Reviewed Papers & Reviews",
    authors:
      "Y. Guo, X. Zhang, Z. Huang, J. Chen, Z. Luo, J. Zhang, J. Li, Z. Zhang, J. Zhao, X. Han, & H. Wu",
    year: "2024",
    title: "Quantum materials for spintronic applications.",
    venue: "npj Spintronics, 2, Article 36, Springer Nature.",
    url: "https://www.nature.com/articles/s44306-024-00038-z",
  },
  {
    id: 3,
    category: "Peer-Reviewed Papers & Reviews",
    authors: "X.-L. Qi & S.-C. Zhang",
    year: "2011",
    title: "Topological insulators and superconductors.",
    venue: "Reviews of Modern Physics, 83, 1057–1110.",
    url: "https://arxiv.org/abs/1008.2026",
  },
  {
    id: 4,
    category: "Peer-Reviewed Papers & Reviews",
    authors: "P. Roushan et al.",
    year: "2009",
    title: "Topological surface states protected from backscattering by chiral spin texture.",
    venue: "Nature, 460, 1106–1109.",
    url: "https://arxiv.org/abs/0908.1247",
  },
  {
    id: 5,
    category: "Peer-Reviewed Papers & Reviews",
    authors: "S. Kar & A. M. Jayannavar",
    year: "2021",
    title: "A Primer on Weyl Semimetals: Down the Discovery of Topological Phases.",
    venue: "Asian Journal of Research and Reviews in Physics, 4(1), 34–45.",
    url: "https://doi.org/10.9734/AJR2P/2021/v4i130136",
  },
  {
    id: 6,
    category: "Peer-Reviewed Papers & Reviews",
    authors: "M. Z. Hasan, S.-Y. Xu, I. Belopolski, & S.-M. Huang",
    year: "2017",
    title: "Discovery of Weyl Fermion Semimetals and Topological Fermi Arc States.",
    venue: "Annual Review of Condensed Matter Physics, 8, 289–309.",
    url: "https://doi.org/10.1146/annurev-conmatphys-031016-025225",
  },
  {
    id: 7,
    category: "Peer-Reviewed Papers & Reviews",
    authors: "",
    year: "2021",
    title: "Small Science",
    venue: "",
    url: "https://onlinelibrary.wiley.com/doi/full/10.1002/smsc.202100106",
  },
  {
    id: 8,
    category: "Peer-Reviewed Papers & Reviews",
    authors: "",
    year: "2022",
    title: "Progress, Advantages, and Challenges of Topological Material Catalysts",
    venue: "Nanomaterials, 12.",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9565853/#B3-nanomaterials-12-03522",
  },
  {
    id: 9,
    category: "Peer-Reviewed Papers & Reviews",
    authors: "",
    year: "2020",
    title:
      "Challenges of Topological Insulator Research: Bi₂Te₃ Thin Films and Magnetic Heterostructures",
    venue: "",
    url: "",
  },
  {
    id: 10,
    category: "Peer-Reviewed Papers & Reviews",
    authors: "",
    year: "2024",
    title: "A Programmable Topological Photonic Chip",
    venue: "",
    url: "",
  },
  {
    id: 11,
    category: "Peer-Reviewed Papers & Reviews",
    authors: "",
    year: "2020",
    title: "Terahertz Topological Photonics for On-Chip Communication",
    venue: "",
    url: "",
  },
  {
    id: 12,
    category: "Peer-Reviewed Papers & Reviews",
    authors: "",
    year: "2023",
    title:
      "Experimental Demonstration of Position-Controllable Topological Interface States in High-Frequency Kitaev Topological Integrated Circuits",
    venue: "",
    url: "",
  },

  /* --------------------------------------------------------------------------
   * Research Institutions & Educational Resources
   * -------------------------------------------------------------------------- */
  {
    id: 13,
    category: "Research Institutions & Educational Resources",
    source: "Stanford ARPES",
    title: "Topological Materials",
    url: "https://arpes.stanford.edu/research/quantum-materials/topological-materials",
  },
  {
    id: 14,
    category: "Research Institutions & Educational Resources",
    source: "University of Leeds Condensed Matter",
    title: "Topological Materials",
    url: "https://condensed-matter.leeds.ac.uk/research/topological-materials/",
  },
  {
    id: 15,
    category: "Research Institutions & Educational Resources",
    source: "Max Planck Institute (CPfS)",
    title: "Topological Materials (Shekhar Group)",
    url: "https://www.cpfs.mpg.de/shekhar",
  },
  {
    id: 16,
    category: "Research Institutions & Educational Resources",
    source: "Max Planck Society",
    title: "Everything is Topological",
    url: "https://www.mpg.de/18670318/everything-is-topological",
  },
  {
    id: 17,
    category: "Research Institutions & Educational Resources",
    source: "NIST",
    title: "Quantum Anomalous Hall Effect Theory",
    url: "https://www.nist.gov/programs-projects/quantum-anomalous-hall-effect-theory",
  },
  {
    id: 18,
    category: "Research Institutions & Educational Resources",
    source: "CECAM Workshop",
    title: "Topological Materials",
    url: "https://www.cecam.org/workshop-details/topological-materials-676",
  },
  {
    id: 19,
    category: "Research Institutions & Educational Resources",
    source: "TeachUA",
    title: "Topological Quantum Matter Explained",
    url: "https://teachua.com/education/topological-quantum-matter-explained-what-makes-some-materials-untearab",
  },
];
