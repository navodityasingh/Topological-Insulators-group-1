/**
 * ============================================================================
 * CONCEPT KNOWLEDGE GRAPH DATASET — TOPOLOGICAL MATERIALS
 * ============================================================================
 * Populated from the group's presentation & research compilation.
 * To add an image to any node's hover popup, set its `image` property
 * (e.g. "./assets/band_inversion.png"). Leaving `image: ""` renders the
 * empty placeholder image box ready for your figures.
 */

export const CONCEPT_DOMAINS = {
  math: {
    label: "Math & Topology",
    color: "#7E8C69",
    badgeBg: "rgba(126, 140, 105, 0.2)",
    badgeInk: "#1d3b2f",
  },
  physics: {
    label: "Quantum Physics",
    color: "#1D3B2F",
    badgeBg: "rgba(29, 59, 47, 0.14)",
    badgeInk: "#1d3b2f",
  },
  materials: {
    label: "Phases & Materials",
    color: "#A89365",
    badgeBg: "rgba(199, 180, 138, 0.34)",
    badgeInk: "#4f4226",
  },
  applications: {
    label: "Apps & Challenges",
    color: "#526658",
    badgeBg: "rgba(126, 140, 105, 0.16)",
    badgeInk: "#1d3b2f",
  },
};

export const CONCEPT_NODES = [
  {
    id: "topology",
    domain: "math",
    icon: "∮",
    title: "Mathematical Topology",
    subtitle: "Invariance under deformation",
    intro:
      "Branch of mathematics studying geometric properties—like the genus (hole count) of a sphere vs. a coffee mug—that stay strictly constant under smooth stretching without tearing.",
    image: "",
  },
  {
    id: "berry",
    domain: "math",
    icon: "Ω",
    title: "Berry Connection & Curvature",
    subtitle: "Geometric phase in k-space",
    intro:
      "As Bloch wavefunctions u_n(k) evolve across the Brillouin zone, Berry connection A_n(k) and its curl (Berry curvature Ω) measure the local geometric twist of the quantum bands.",
    image: "",
  },
  {
    id: "chern",
    domain: "math",
    icon: "C",
    title: "Chern Number",
    subtitle: "Integer TKNN invariant",
    intro:
      "An integer topological invariant obtained by integrating Berry curvature over the Brillouin zone; governs quantized Hall conductance when time-reversal symmetry is broken.",
    image: "",
  },
  {
    id: "z2",
    domain: "math",
    icon: "ℤ₂",
    title: "Z₂ Topological Invariant",
    subtitle: "Binary index ν₀ ∈ {0, 1}",
    intro:
      "For time-reversal symmetric systems, Wannier Charge Centre flow yields a mod-2 index: ν₀ = 0 marks a trivial insulator, while ν₀ = 1 signals a non-trivial topological phase.",
    image: "",
  },
  {
    id: "bulk-boundary",
    domain: "math",
    icon: "∂",
    title: "Bulk–Boundary Correspondence",
    subtitle: "Gap closing at interfaces",
    intro:
      "Because an integer topological invariant cannot jump smoothly from ν₀ = 1 inside the crystal to ν₀ = 0 in vacuum, the bulk energy gap must close right at the surface.",
    image: "",
  },
  {
    id: "dirac-eq",
    domain: "physics",
    icon: "ψ",
    title: "Relativistic Dirac Equation",
    subtitle: "Quantum mechanics + Relativity",
    intro:
      "Merges special relativity with quantum mechanics for spin-1/2 fermions. In the low-energy limit inside crystal potentials, it naturally produces relativistic spin–orbit coupling.",
    image: "",
  },
  {
    id: "soc",
    domain: "physics",
    icon: "σ·p",
    title: "Spin–Orbit Coupling (SOC)",
    subtitle: "Heavy-element relativistic shift",
    intro:
      "An electron moving through an atomic electric field experiences an effective magnetic field in its rest frame, locking spin to orbital momentum—amplified strongly in heavy Bi and Te atoms.",
    image: "",
  },
  {
    id: "band-inversion",
    domain: "physics",
    icon: "⇅",
    title: "Band Inversion",
    subtitle: "Parity swap (p ↔ s orbitals)",
    intro:
      "When SOC exceeds the normal energy gap, higher-energy conduction states are pulled below valence states, flipping wavefunction parity and creating a twisted quantum ground state.",
    image: "",
  },
  {
    id: "trs",
    domain: "physics",
    icon: "𝒯",
    title: "Time-Reversal Symmetry",
    subtitle: "Kramers pairs (𝒯² = −1)",
    intro:
      "Guarantees degenerate Kramers-pair states at invariant momenta (k and −k with opposite spins), protecting metallic surface crossings from gapping out unless magnetism is introduced.",
    image: "",
  },
  {
    id: "spin-momentum",
    domain: "physics",
    icon: "⇄",
    title: "Spin–Momentum Locking",
    subtitle: "Helical surface spin texture",
    intro:
      "On topological insulator surfaces, an electron's spin orientation is locked perpendicular to its momentum vector, pairing +k with spin-up and −k with spin-down.",
    image: "",
  },
  {
    id: "backscattering",
    domain: "physics",
    icon: "↷",
    title: "Backscattering Immunity",
    subtitle: "Elastic reflection suppressed",
    intro:
      "Reversing momentum (k → −k) requires flipping spin. Scalar non-magnetic impurities preserve time-reversal symmetry and cannot flip spin, forcing electrons to route around defects.",
    image: "",
  },
  {
    id: "ti",
    domain: "materials",
    icon: "TI",
    title: "Topological Insulators",
    subtitle: "Bi₂Se₃, Bi₂Te₃, HgTe, Bismuthene",
    intro:
      "Materials with an insulating bulk gap (e.g., ~0.33 eV in Bi₂Se₃) and mandatory Dirac surface or edge conduction. First experimentally realized in 2007 and recognized by the 2016 Nobel Prize.",
    image: "",
  },
  {
    id: "qsh",
    domain: "materials",
    icon: "QSH",
    title: "Quantum Spin Hall Effect",
    subtitle: "2D helical edge channels",
    intro:
      "A zero-magnetic-field 2D topological phase (e.g., HgTe/CdTe quantum wells) carrying counter-propagating opposite-spin channels along sample edges with quantized 2e²/h conductance.",
    image: "",
  },
  {
    id: "qahe",
    domain: "materials",
    icon: "QAH",
    title: "Quantum Anomalous Hall",
    subtitle: "Zero-field chiral edge state",
    intro:
      "Magnetic doping breaks time-reversal symmetry to isolate a single chiral edge mode, yielding precisely quantized Hall resistance R_H = h/(ne²) without any external magnetic field.",
    image: "",
  },
  {
    id: "semimetals",
    domain: "materials",
    icon: "W±",
    title: "Dirac & Weyl Semimetals",
    subtitle: "TaAs, Cd₃As₂, NbP · Fermi arcs",
    intro:
      "Gapless 3D phases where bands touch at linear Weyl or Dirac nodes acting as Berry-curvature monopoles, producing open surface Fermi arcs and the chiral anomaly.",
    image: "",
  },
  {
    id: "superconductors",
    domain: "materials",
    icon: "γ",
    title: "Topological Superconductors",
    subtitle: "FeTe₁₋ₓSeₓ, InAs/Al · Majoranas",
    intro:
      "Superconducting topological phases that host zero-energy Majorana bound states inside magnetic vortex cores or proximitized nanowires—particles that act as their own antiparticles.",
    image: "",
  },
  {
    id: "low-power",
    domain: "applications",
    icon: "⚡",
    title: "Low-Power Electronics",
    subtitle: "TI FETs & NbP interconnects",
    intro:
      "Electric-field switching of edge conduction and suppressed backscattering in nanoscale interconnects (such as NbP and Bi₂Se₃) target lower switching energy than scaled copper and silicon.",
    image: "",
  },
  {
    id: "spintronics",
    domain: "applications",
    icon: "⟳",
    title: "Spintronics & SOT-MRAM",
    subtitle: "Charge-to-spin conversion",
    intro:
      "Spin–momentum locking converts unpolarized charge current into strong spin–orbit torque (SOT), enabling ultra-low-current magnetic memory switching and sensitive magnetic tunnel sensors.",
    image: "",
  },
  {
    id: "photonics-qc",
    domain: "applications",
    icon: "⚛",
    title: "Photonics & Majorana Qubits",
    subtitle: "THz, Lidar & Fault-Tolerant QC",
    intro:
      "Topological photonic crystals guide scatter-free lasers and THz/beyond-5G signals, while Majorana zero modes offer non-local topological protection against qubit decoherence.",
    image: "",
  },
  {
    id: "challenges",
    domain: "applications",
    icon: "⚠",
    title: "Real-World Challenges",
    subtitle: "Se vacancies, phonons & MBE cost",
    intro:
      "Native Se vacancies create a 'leaky bulk', films under ~5 nm suffer intersurface tunneling, phonons still scatter carriers at 300 K, and single-crystal MBE growth remains slow and costly.",
    image: "",
  },
];

export const CONCEPT_EDGES = [
  { source: "topology", target: "berry", label: "Generalizes to" },
  { source: "topology", target: "bulk-boundary", label: "Underpins" },
  { source: "berry", target: "chern", label: "Integrates to" },
  { source: "berry", target: "z2", label: "Classifies" },
  { source: "z2", target: "bulk-boundary", label: "Triggers" },
  { source: "bulk-boundary", target: "ti", label: "Mandates surface" },

  { source: "dirac-eq", target: "soc", label: "Derives" },
  { source: "soc", target: "band-inversion", label: "Drives" },
  { source: "band-inversion", target: "z2", label: "Flips to ν₀ = 1" },
  { source: "band-inversion", target: "ti", label: "Forms" },

  { source: "soc", target: "spin-momentum", label: "Locks" },
  { source: "trs", target: "z2", label: "Defines" },
  { source: "trs", target: "backscattering", label: "Protects" },
  { source: "spin-momentum", target: "backscattering", label: "Suppresses" },

  { source: "ti", target: "qsh", label: "2D class" },
  { source: "chern", target: "qahe", label: "Quantizes" },
  { source: "ti", target: "qahe", label: "Magnetic doping" },
  { source: "berry", target: "semimetals", label: "Monopoles in" },
  { source: "ti", target: "superconductors", label: "Proximitized to" },

  { source: "backscattering", target: "low-power", label: "Enables" },
  { source: "semimetals", target: "low-power", label: "NbP interconnects" },
  { source: "spin-momentum", target: "spintronics", label: "Generates SOT" },
  { source: "superconductors", target: "photonics-qc", label: "Majorana qubits" },
  { source: "ti", target: "photonics-qc", label: "Photonic analogues" },
  { source: "challenges", target: "ti", label: "Limits bulk gap" },
  { source: "challenges", target: "low-power", label: "Phonon / MBE limits" },
];
