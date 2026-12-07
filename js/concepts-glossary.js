/**
 * ============================================================================
 * CONCEPTS GLOSSARY & THEORY REFERENCE DATASET (concepts.html)
 * ============================================================================
 * Extensible array of core topological physics concepts rendered on concepts.html.
 * To add or edit an entry, update `CONCEPTS_DATA` using the schema:
 *   { id, title, category, summary, equation, details, relatedIds }
 * Inline math uses \( ... \) and display equations use \[ ... \] for KaTeX.
 */

export const CONCEPT_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "relativistic-band", label: "Relativistic & Band Theory" },
  { id: "topology-invariants", label: "Topology & Invariants" },
  { id: "transport-edge", label: "Transport & Edge States" },
  { id: "material-classes", label: "Material Classes" },
];

export const CONCEPTS_DATA = [
  {
    id: "soc-dirac",
    number: "01",
    title: "Spin-Orbit Coupling (SOC) & The Dirac Equation",
    category: "Relativistic & Band Theory",
    categoryId: "relativistic-band",
    summary:
      "Relativistic coupling between an electron's spin and its orbital motion around a heavy atomic nucleus (such as Bismuth or Tellurium).",
    equation:
      "\\[ H_{\\text{SOC}} = \\frac{\\hbar}{4m^2c^2}\\vec{\\sigma} \\cdot (\\nabla V(\\vec{r}) \\times \\vec{p}) \\propto \\vec{\\sigma} \\cdot (\\vec{p} \\times \\vec{E}) \\]",
    details: [
      {
        text: "Derived from the Dirac Equation, \\((c\\alpha \\cdot \\vec{p} + \\beta mc^2 + V(\\vec{r}))\\psi = E\\psi\\), the low-energy relativistic correction yields the Spin-Orbit Coupling Hamiltonian \\(H_{\\text{SOC}}\\) shown above, where \\(\\vec{\\sigma}\\) is the spin operator (Pauli matrices), \\(\\vec{p}\\) is momentum, and \\(\\nabla V(\\vec{r}) = -\\vec{E}\\) is the internal electric field of the nucleus.",
      },
      {
        text: "By Lorentz transformation, an electron moving with momentum \\(\\vec{p}\\) through \\(\\vec{E}\\) experiences an effective magnetic field \\(\\vec{B}_{\\text{eff}} \\propto \\vec{p} \\times \\vec{E}\\), locking its spin directly to its momentum vector.",
      },
    ],
    relatedIds: ["band-inversion", "spin-momentum-locking"],
  },
  {
    id: "band-inversion",
    number: "02",
    title: "Band Inversion",
    category: "Relativistic & Band Theory",
    categoryId: "relativistic-band",
    summary:
      "Reversal of the conventional energy ordering of electronic bands due to strong Spin-Orbit Coupling.",
    equation:
      "\\[ \\text{Energy}(p\\text{-orbital}) > \\text{Energy}(s\\text{-orbital}) \\quad \\text{(Parity Inverted)} \\]",
    details: [
      {
        text: "In a normal insulator or semiconductor, the valence band (HOMO) is formed by odd-parity \\(p\\)-orbitals and sits below the even-parity \\(s\\)-orbital conduction band (LUMO), separated by a gap \\(E_g\\). In heavy-element crystals (like Bi or Te), strong \\(H_{\\text{SOC}}\\) splits the \\(p\\)-orbitals upward and pulls \\(s\\)-orbitals downward.",
      },
      {
        text: "When the SOC strength exceeds the original gap, the bands cross and swap positions (\\(\\text{Energy}(p\\text{-orbital}) > \\text{Energy}(s\\text{-orbital})\\)), flipping the parity of the occupied wavefunctions. Note: band inversion is a key mechanism, though global Bloch wavefunction topology (invariants) is what strictly defines a topological insulator.",
      },
    ],
    relatedIds: ["soc-dirac", "berry-z2", "bulk-boundary"],
  },
  {
    id: "berry-z2",
    number: "03",
    title: "Berry Curvature, Chern Number & The Z₂ Invariant (ν)",
    category: "Topology & Invariants",
    categoryId: "topology-invariants",
    summary:
      "Mathematical indices that classify the global geometric twist of electron wavefunctions across the Brillouin zone.",
    equation:
      "\\[ \\vec{A}_n(\\vec{k}) = \\langle u_n(\\vec{k}) | \\nabla_{\\vec{k}} | u_n(\\vec{k}) \\rangle, \\qquad \\vec{\\Omega}_n(\\vec{k}) = \\nabla_{\\vec{k}} \\times \\vec{A}_n(\\vec{k}) \\]",
    details: [
      {
        label: "Berry Connection & Curvature",
        text: "As crystal momentum \\(\\vec{k}\\) varies across the Brillouin zone, the Bloch wavefunction \\(u_n(\\vec{k})\\) accumulates phase described by the Berry connection \\(\\vec{A}_n(\\vec{k}) = \\langle u_n(\\vec{k}) | \\nabla_{\\vec{k}} | u_n(\\vec{k}) \\rangle\\) and Berry curvature \\(\\vec{\\Omega}_n(\\vec{k}) = \\nabla_{\\vec{k}} \\times \\vec{A}_n(\\vec{k})\\).",
      },
      {
        label: "Chern Number",
        text: "An integer topological invariant obtained by integrating Berry curvature over the Brillouin zone.",
      },
      {
        label: "Z₂ Invariant (ν)",
        text: "In time-reversal-symmetric systems, this binary index (\\(\\mathbb{Z}_2\\)) distinguishes a trivial insulator (\\(\\nu = 0\\), deformable to isolated atoms without closing the gap) from a topological insulator (\\(\\nu = 1\\), possessing an unremovable global geometric twist).",
      },
    ],
    relatedIds: ["band-inversion", "bulk-boundary", "weyl-semimetals"],
  },
  {
    id: "bulk-boundary",
    number: "04",
    title: "Bulk–Boundary Correspondence",
    category: "Topology & Invariants",
    categoryId: "topology-invariants",
    summary:
      "Mathematical necessity that gapless conducting states must exist at the boundary between two materials with different topological invariants.",
    equation:
      "\\[ \\nu_{\\text{bulk}} = 1 \\;\\longleftrightarrow\\; \\nu_{\\text{outside}} = 0 \\;\\implies\\; E_g(\\text{interface}) = 0 \\]",
    details: [
      {
        text: "At the interface between a topological bulk crystal (\\(\\nu_{\\text{bulk}} = 1\\)) and the outside vacuum or air (\\(\\nu_{\\text{outside}} = 0\\)), the discrete integer invariant cannot change continuously.",
      },
      {
        text: "Consequently, the energy gap \\(E_g\\) must close to exactly zero right at the interface, guaranteeing robust conducting surface or edge states.",
      },
    ],
    relatedIds: ["berry-z2", "spin-momentum-locking", "hall-effects"],
  },
  {
    id: "spin-momentum-locking",
    number: "05",
    title: "Spin-Momentum Locking",
    category: "Transport & Edge States",
    categoryId: "transport-edge",
    summary:
      "Rigid locking between an electron's spin orientation and its direction of motion (S ⊥ p) on the surface of a 3D topological insulator.",
    equation:
      "\\[ \\vec{S} \\perp \\vec{p} \\quad \\text{(Helical Surface Spin Texture)} \\]",
    details: [
      {
        text: "Driven by spin-orbit coupling in Dirac-like surface states, electrons moving in opposite momentum directions carry opposite spin orientations, generally perpendicular to their momentum (\\(\\vec{S} \\perp \\vec{p}\\)).",
      },
      {
        text: "This helical spin texture allows electrical currents to generate spin polarization, making these materials promising for spintronics and SOT-MRAM.",
      },
    ],
    relatedIds: ["soc-dirac", "backscattering-trs", "bulk-boundary"],
  },
  {
    id: "backscattering-trs",
    number: "06",
    title: "Suppression of Backscattering & Time-Reversal Symmetry",
    category: "Transport & Edge States",
    categoryId: "transport-edge",
    summary:
      "Why non-magnetic impurities cannot easily scatter topological surface/edge electrons backward.",
    equation:
      "\\[ (\\vec{k}, \\uparrow) \\;\\xrightarrow{\\;\\mathcal{T}\\;}\\; (-\\vec{k}, \\downarrow), \\qquad \\langle -\\vec{k}, \\downarrow | V_{\\text{non-mag}} | \\vec{k}, \\uparrow \\rangle = 0 \\]",
    details: [
      {
        text: "In time-reversal-symmetric topological insulators, electronic states occur in Kramers pairs with opposite momentum and opposite spin. Direct elastic 180° backscattering between these time-reversed states is suppressed because a non-magnetic impurity cannot flip the electron's spin (experimentally observed in \\(\\text{Bi}_{0.92}\\text{Sb}_{0.08}\\) by Roushan et al., 2009).",
      },
      {
        text: "However, protection is not absolute: magnetic impurities (which break time-reversal symmetry) and inelastic processes can still cause scattering.",
      },
    ],
    relatedIds: ["spin-momentum-locking", "hall-effects"],
  },
  {
    id: "hall-effects",
    number: "07",
    title: "Quantum Hall (QHE), Quantum Spin Hall (QSHE) & Quantum Anomalous Hall (QAHE) Effects",
    category: "Material Classes",
    categoryId: "material-classes",
    summary:
      "Quantized edge-conduction phenomena distinguished by whether an external magnetic field or internal magnetism is required.",
    equation:
      "\\[ \\sigma_{xy}^{\\text{QHE}} = \\nu \\frac{e^2}{h}, \\qquad R_H^{\\text{QAHE}} = \\frac{h}{n e^2} \\]",
    details: [
      {
        label: "Quantum Hall Effect (QHE)",
        text: "Under a strong perpendicular magnetic field, bulk electrons are trapped in closed circular cyclotron orbits while boundary electrons skip along one-way chiral edge paths, giving quantized Hall conductivity \\(\\sigma_{xy} = \\nu \\frac{e^2}{h}\\).",
      },
      {
        label: "Quantum Spin Hall Effect (QSHE)",
        text: "Occurs without an external magnetic field; time-reversal symmetry is preserved, and each edge hosts two helical channels with opposite spins moving in opposite directions (classified by \\(\\mathbb{Z}_2\\)).",
      },
      {
        label: "Quantum Anomalous Hall Effect (QAHE)",
        text: "Occurs in certain magnetic insulators with zero external magnetic field, producing a precisely quantized Hall resistance \\(R_H = \\frac{h}{ne^2}\\) governed by the Chern number.",
      },
    ],
    relatedIds: ["bulk-boundary", "backscattering-trs", "weyl-semimetals"],
  },
  {
    id: "weyl-semimetals",
    number: "08",
    title: "Semimetals vs. Semiconductors & Weyl Semimetals",
    category: "Material Classes",
    categoryId: "material-classes",
    summary:
      "Zero-gap topological conductors with linear band crossings and open surface Fermi arcs.",
    equation:
      "\\[ E(\\vec{k}) \\propto \\pm \\hbar v_F |\\vec{k} - \\vec{k}_W| \\quad \\text{(Chiral Weyl Nodes + Fermi Arcs)} \\]",
    details: [
      {
        label: "Semimetals vs. Semiconductors",
        text: "Unlike semiconductors (which have a finite band gap and zero conductivity at \\(T = 0\\)), semimetals have a zero band gap and always-nonzero conductivity, enabling potentially faster, lower-power switching.",
      },
      {
        label: "Weyl Semimetals",
        text: "Two non-degenerate bands cross at isolated 3D momentum-space points (Weyl points) with linear, cone-like dispersion, making low-energy electrons behave like massless Weyl fermions. Weyl points come in pairs of opposite chirality (acting as sources and sinks of Berry curvature), produce open surface states called Fermi arcs, and exhibit the chiral anomaly under aligned electric and magnetic fields.",
      },
    ],
    relatedIds: ["berry-z2", "hall-effects"],
  },
];

export const CONCEPT_FLOW_NODES = [
  {
    step: "01",
    label: "Dirac Equation & Spin-Orbit Coupling",
    sub: "Relativistic H_SOC",
    targets: [{ id: "soc-dirac", label: "SOC & Dirac" }],
  },
  {
    step: "02",
    label: "Band Inversion",
    sub: "p / s Parity Swap",
    targets: [{ id: "band-inversion", label: "Band Inversion" }],
  },
  {
    step: "03",
    label: "Berry Curvature & Z₂ Invariant (ν)",
    sub: "Global Twist Index",
    targets: [{ id: "berry-z2", label: "Berry & Z₂ (ν)" }],
  },
  {
    step: "04",
    label: "Bulk–Boundary Correspondence",
    sub: "Mandatory Surface Modes",
    targets: [{ id: "bulk-boundary", label: "Interface Gap = 0" }],
  },
  {
    step: "05",
    label: "Spin-Momentum Locking & Backscattering Suppression",
    sub: "Helical TRS Protection",
    targets: [
      { id: "spin-momentum-locking", label: "Spin-Momentum" },
      { id: "backscattering-trs", label: "Backscattering" },
    ],
  },
  {
    step: "06",
    label: "QSH / QAH Effects & Weyl Semimetals",
    sub: "Quantized & Gapless Phases",
    targets: [
      { id: "hall-effects", label: "QHE / QSHE / QAHE" },
      { id: "weyl-semimetals", label: "Weyl Semimetals" },
    ],
  },
];
