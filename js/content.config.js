/**
 * ============================================================================
 * CONTENT CONFIGURATION — TOPOLOGICAL INSULATORS PRESENTATION WEBSITE
 * ============================================================================
 * Edit this file to update copy, equations, material parameters, and
 * discussion prompts without touching layout or scroll animation logic.
 *
 * Inline math uses KaTeX delimiters: \( ... \) for inline, \[ ... \] for display.
 * HTML formatting (e.g., <strong>, <em>, <code>) is supported in text fields.
 */

export const SITE_CONFIG = {
  meta: {
    title: "Topological Insulators — Insulating Bulk, Conducting Edge",
    speakerLabel: "SCIENTIFIC PRESENTATION // CONDENSED MATTER PHYSICS",
    navLinks: [
      { id: "section-01", index: "01", label: "Overview" },
      { id: "section-02", index: "02", label: "Bulk vs. Edge" },
      { id: "section-03", index: "03", label: "Invariants" },
      { id: "section-04", index: "04", label: "Spin-Momentum" },
      { id: "section-05", index: "05", label: "Materials" },
      { id: "section-06", index: "06", label: "Outlook" },
      { id: "section-bi2se3-z2", index: "07", label: "Bi₂Se₃ Z₂" },
    ],
  },

  /* --------------------------------------------------------------------------
   * SECTION 01: HERO (DARK SHOWCASE)
   * -------------------------------------------------------------------------- */
  hero: {
    index: "01 / 06",
    eyebrow: "Quantum Matter & Band Topology",
    title: "Topological Insulators:",
    titleAccent: "Insulating Bulk, Conducting Edge",
    subtitle:
      "A phase of quantum matter where spin-orbit coupling twists the electronic band structure—locking the interior into an insulator while forcing dissipationless, spin-polarized currents along the boundary.",
    ctaLabel: "Explore the Physics",
    canvasHint: "Move cursor across lattice boundary to introduce a non-magnetic defect",
    legend: [
      { color: "cyan", label: "Spin-Up Edge Channel (k > 0)" },
      { color: "amber", label: "Spin-Down Edge Channel (k < 0)" },
      { color: "muted", label: "Insulating Bulk Lattice" },
    ],
  },

  /* --------------------------------------------------------------------------
   * SECTION 02: THE CORE CONCEPT (BULK VS. BOUNDARY + BAND INVERSION)
   * -------------------------------------------------------------------------- */
  coreConcept: {
    index: "02 / 06",
    heading: "Bulk vs. Boundary",
    subheading:
      "Why two materials with identical crystal symmetry and insulating bulk gaps behave completely differently at their surfaces.",
    slider: {
      label: "Spin-Orbit Coupling / Mass Parameter (m)",
      minLabel: "Conventional (m > 0)",
      midLabel: "Gap Closing (m = 0)",
      maxLabel: "Topological (m < 0)",
    },
    cards: {
      conventional: {
        badge: "Trivial Phase · ν = 0",
        title: "Conventional Insulator",
        description:
          "Valence and conduction bands retain their atomic orbital ordering across the entire Brillouin zone. No states exist inside the bulk gap at the vacuum interface.",
        bulletPoints: [
          "Uniform band gap everywhere, including boundaries",
          "Surface states, if present, are fragile and localize under disorder",
          "Electrons obey standard backscattering from defects",
        ],
      },
      topological: {
        badge: "Topological Phase · ν = 1",
        title: "Topological Insulator",
        description:
          "Strong spin-orbit interaction inverts the parity of conduction and valence bands. To reconnect to the trivial vacuum, the bulk gap must close at the boundary.",
        bulletPoints: [
          "Gapless metallic edge or surface states bridge the bulk gap",
          "Protected by bulk topological invariant and time-reversal symmetry",
          "Spin-up and spin-down carriers counter-propagate along opposite edges",
        ],
      },
    },
  },

  /* --------------------------------------------------------------------------
   * SECTION 03: TOPOLOGICAL INVARIANTS (COFFEE MUG TO DONUT)
   * -------------------------------------------------------------------------- */
  invariants: {
    index: "03 / 06",
    heading: "Topological Invariants",
    subheading:
      "Smooth deformations never change an integer invariant—until the gap closes.",
    stages: [
      {
        step: "Stage I · Geometry",
        title: "Continuous Deformation",
        formula: "\\chi = 2(1 - g) \\quad\\longrightarrow\\quad g = \\text{genus}",
        body: "In geometry, you can stretch clay from a sphere into a bowl without tearing it. The number of holes—the genus g—remains strictly quantized as an integer.",
        note: "Placeholder: Insert speaker analogy notes on adiabatic continuity.",
      },
      {
        step: "Stage II · Homeomorphism",
        title: "Coffee Mug to Donut",
        formula: "g_{\\text{sphere}} = 0 \\quad\\neq\\quad g_{\\text{torus}} = 1",
        body: "A coffee mug and a donut share genus g = 1. Transforming a sphere (g = 0) into a torus (g = 1) is impossible smoothly—you must puncture the surface.",
        note: "In band theory, puncturing the surface corresponds to closing the bulk band gap.",
      },
      {
        step: "Stage III · Band Topology",
        title: "From Genus to Chern & Z₂",
        formula: "C = \\frac{1}{2\\pi} \\int_{\\text{BZ}} \\Omega(\\mathbf{k})\\, d^2k \\in \\mathbb{Z}",
        body: "Replacing real-space curvature with Berry curvature \\(\\Omega(\\mathbf{k})\\) over the Brillouin zone yields the Chern number C (or Kane-Mele \\(\\mathbb{Z}_2\\) index \\(\\nu\\)).",
        note: "Placeholder: Add specific Hamiltonian H(k) parameters for your target system.",
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * SECTION 04: SPIN-MOMENTUM LOCKING & KEY PROPERTIES
   * -------------------------------------------------------------------------- */
  properties: {
    index: "04 / 06",
    heading: "Spin-Momentum Locking & Symmetry",
    subheading:
      "Three foundational mechanisms that protect edge transport against everyday disorder.",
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
          "Reversing momentum \\(\\mathbf{k} \\to -\\mathbf{k}\\) requires flipping electron spin. Scalar (non-magnetic) disorder cannot flip spin, so 180° backscattering is forbidden.",
        highlight: "Wave packets route cleanly around lattice vacancies and corners.",
      },
      {
        id: "dirac",
        tag: "Surface Dispersion",
        title: "Dirac Cone Dispersion",
        equation: "H_{\\text{surf}}(\\mathbf{k}) = \\hbar v_F (\\sigma_x k_y - \\sigma_y k_x)",
        description:
          "Boundary states form a single relativistic Dirac cone inside the bulk gap where electron spin is locked perpendicular to crystal momentum.",
        highlight: "Linear dispersion E ∝ |k| observed directly via ARPES.",
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * SECTION 05: EXPERIMENTAL REALIZATIONS & MATERIALS
   * -------------------------------------------------------------------------- */
  materials: {
    index: "05 / 06",
    heading: "Experimental Realizations",
    subheading:
      "Benchmark 2D and 3D topological insulator platforms verified by transport and spectroscopy.",
    tableHeaders: [
      "Material",
      "Dimension",
      "Bulk Gap",
      "Key Signature / Platform",
      "Status",
    ],
    rows: [
      {
        formula: "HgTe / CdTe",
        name: "Quantum Well",
        dimension: "2D (QSH)",
        bandgap: "~10–30 meV",
        signature: "Quantized 2e²/h conductance plateau above critical thickness d_c ≈ 6.3 nm",
        status: "First 2D TI (2007)",
      },
      {
        formula: "Bi₂Se₃",
        name: "Bismuth Selenide",
        dimension: "3D TI",
        bandgap: "~0.30 eV",
        signature: "Single isolated Dirac cone at Γ point; room-temperature gap scale",
        status: "Canonical 3D TI",
      },
      {
        formula: "Bi₂Te₃",
        name: "Bismuth Telluride",
        dimension: "3D TI",
        bandgap: "~0.15 eV",
        signature: "Hexagonal warping of Dirac Fermi surface; strong spin-orbit coupling",
        status: "ARPES Benchmark",
      },
      {
        formula: "1T'-WTe₂",
        name: "Monolayer Tungstate",
        dimension: "2D (Monolayer)",
        bandgap: "~45–55 meV",
        signature: "Quantum spin Hall edge conduction persisting up to ~100 K",
        status: "High-T 2D TI",
      },
    ],
    todoBanner: {
      label: "Lab Data & Spectroscopy Placeholder",
      note: "TODO: Add lab data/charts here — e.g., ARPES band dispersion maps, four-terminal resistance vs. gate voltage, or STM dI/dV spectra.",
    },
  },

  /* --------------------------------------------------------------------------
   * SECTION 06: APPLICATIONS & FUTURE OUTLOOK
   * -------------------------------------------------------------------------- */
  outlook: {
    index: "06 / 06",
    heading: "Applications & Future Outlook",
    subheading:
      "Translating protected boundary physics into low-dissipation electronics and fault-tolerant quantum architectures.",
    pillars: [
      {
        index: "01",
        title: "Topological Spintronics",
        description:
          "Spin-momentum locking yields ultra-high charge-to-spin conversion efficiency, enabling low-power spin-orbit torque (SOT) magnetic memory switching.",
        tag: "Energy-Efficient Logic",
      },
      {
        index: "02",
        title: "Majorana Zero Modes",
        description:
          "Proximitizing a topological insulator surface with an s-wave superconductor engineers chiral p-wave pairing—hosting non-Abelian Majorana modes for topological qubits.",
        tag: "Quantum Computing",
      },
      {
        index: "03",
        title: "Quantum Anomalous Hall Effect",
        description:
          "Breaking time-reversal symmetry via magnetic doping gaps out one spin species, isolating chiral dissipationless edge currents at zero external magnetic field.",
        tag: "Metrology & Interconnects",
      },
    ],
    qaPrompt: {
      label: "Q&A Discussion Prompts",
      questions: [
        "How do residual bulk carriers from intrinsic vacancies affect edge-transport measurements in Bi₂Se₃?",
        "What distinguishes topological protection from ballistic transport in clean graphene or carbon nanotubes?",
        "Where do higher-order topological insulators (hinge & corner states) expand this framework?",
      ],
    },
    footerNote:
      "Built for live scientific presentation · Press P or use the bottom-right control for Presentation Focus Mode.",
  },
};
