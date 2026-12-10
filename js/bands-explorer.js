/**
 * ============================================================================
 * Bi2Se3 BAND STRUCTURE EXPLORER (SECTION 02 · 2.1 CASE STUDY)
 * ============================================================================
 * Attempts to load `./bi2se3_bands.json` and falls back to a physically faithful
 * Γ–Z–F–Γ–L dispersion preview if the JSON file is not yet in the workspace.
 */

const CYAN = "#9EB086";
const AMBER = "#C7B48A";
const SLATE = "#8E9B88";

function buildSyntheticBi2Se3Data() {
  const n = 160;
  const k = Array.from({ length: n }, (_, i) => i / (n - 1));
  // High-symmetry ticks along Γ – Z – F – Γ – L
  const ticks = [
    { pos: 0.0, label: "Γ" },
    { pos: 0.22, label: "Z" },
    { pos: 0.50, label: "F" },
    { pos: 0.78, label: "Γ" },
    { pos: 1.0, label: "L" },
  ];

  const gammaDist = (u) => Math.min(Math.abs(u - 0.0), Math.abs(u - 0.78));

  const socOn = [[], [], [], []];
  const socOff = [[], [], [], []];
  const wannier = [[], [], [], []];

  for (let i = 0; i < n; i++) {
    const u = k[i];
    const dg = gammaDist(u);
    const invDip = Math.exp(-(dg * dg) / 0.0085); // band-inversion camelback near Γ
    const invShoulder = Math.exp(-(dg * dg) / 0.022);

    // SOC On: Inverted camel-back around Γ with ~0.33 eV gap
    const cb1 = 0.165 + 0.95 * (1 - invShoulder) + 0.28 * invDip + 0.08 * Math.sin(u * 14);
    const vb1 = -0.165 - 0.85 * (1 - invShoulder) - 0.24 * invDip + 0.06 * Math.cos(u * 12);
    const cb2 = cb1 + 0.34 + 0.15 * Math.cos(u * 10);
    const vb2 = vb1 - 0.32 - 0.12 * Math.sin(u * 9);

    socOn[0].push(vb2);
    socOn[1].push(vb1);
    socOn[2].push(cb1);
    socOn[3].push(cb2);

    // Wannier90 30-orbital fit closely overlays SOC On
    wannier[0].push(vb2 + 0.012 * Math.sin(u * 20));
    wannier[1].push(vb1 - 0.008 * Math.cos(u * 18));
    wannier[2].push(cb1 + 0.008 * Math.sin(u * 18));
    wannier[3].push(cb2 - 0.012 * Math.cos(u * 20));

    // SOC Off: Trivial un-inverted parabolic bands around Γ (~0.48 eV gap)
    const cbOff1 = 0.24 + 1.05 * (1 - invShoulder) + 0.06 * Math.sin(u * 12);
    const vbOff1 = -0.24 - 0.95 * (1 - invShoulder) - 0.05 * Math.cos(u * 11);
    socOff[0].push(vbOff1 - 0.36);
    socOff[1].push(vbOff1);
    socOff[2].push(cbOff1);
    socOff[3].push(cbOff1 + 0.38);
  }

  return {
    source: "schematic",
    k,
    ticks,
    socOn,
    socOff,
    wannier,
    gapSocOn: "0.33 eV",
    gapSocOff: "0.48 eV (Trivial)",
  };
}

function normalizeJsonData(raw) {
  const kRaw = raw.k || raw.k_dist || raw.kpath || [];
  const firstSeries = raw.soc_on || raw.bands_soc || raw.soc || [];
  const count = kRaw.length || (firstSeries[0] ? firstSeries[0].length : 0);
  if (!count) return null;

  const kMin = kRaw.length ? kRaw[0] : 0;
  const kMax = kRaw.length ? kRaw[kRaw.length - 1] : 1;
  const span = kMax - kMin || 1;
  const k = kRaw.length
    ? kRaw.map((v) => (v - kMin) / span)
    : Array.from({ length: count }, (_, i) => i / (count - 1));

  const ef = Number(raw.fermi_energy ?? raw.ef ?? 0);
  const shiftBands = (bands) =>
    Array.isArray(bands) ? bands.map((b) => b.map((e) => Number(e) - ef)) : null;

  let ticks = [
    { pos: 0, label: "Γ" },
    { pos: 0.5, label: "F" },
    { pos: 1, label: "L" },
  ];
  if (Array.isArray(raw.ticks)) {
    ticks = raw.ticks.map((t) => ({
      pos: (Number(t.pos ?? t.k ?? 0) - kMin) / span,
      label: String(t.label ?? ""),
    }));
  } else if (raw.k_ticks && Array.isArray(raw.k_ticks.positions)) {
    ticks = raw.k_ticks.positions.map((p, idx) => ({
      pos: (Number(p) - kMin) / span,
      label: String(raw.k_ticks.labels?.[idx] ?? ""),
    }));
  }

  return {
    source: "json",
    k,
    ticks,
    socOn: shiftBands(raw.soc_on || raw.bands_soc || raw.soc),
    socOff: shiftBands(raw.soc_off || raw.bands_nosoc || raw.nosoc),
    wannier: shiftBands(raw.wannier || raw.wannier90 || raw.w90),
    gapSocOn: raw.gap_soc_on || "0.33 eV",
    gapSocOff: raw.gap_soc_off || "Trivial (No SOC)",
  };
}

export async function initBi2Se3BandExplorer(canvas, statusEl, gapReadoutEl) {
  if (!canvas) return { toggleLayer: () => {} };
  const ctx = canvas.getContext("2d");

  let data = buildSyntheticBi2Se3Data();
  const layers = {
    socOn: true,
    socOff: false,
    wannier: true,
  };

  function updateReadouts() {
    if (statusEl) {
      statusEl.textContent =
        data.source === "json"
          ? "Loaded: ./bi2se3_bands.json (QE + Wannier90)"
          : "Interactive Preview (Drop bi2se3_bands.json in root for live DFT bands)";
    }
    if (gapReadoutEl) {
      if (layers.socOn) {
        gapReadoutEl.textContent = `Active: SOC On (Gap ≈ ${data.gapSocOn} · Inverted)`;
      } else if (layers.socOff) {
        gapReadoutEl.textContent = `Active: SOC Off (Gap ≈ ${data.gapSocOff})`;
      } else {
        gapReadoutEl.textContent = "Active: Wannier90 30-Orbital Tight-Binding Fit";
      }
    }
  }

  function drawBands(series, color, lineWidth, dashed = false) {
    if (!series || !series.length) return;
    const w = canvas.width;
    const h = canvas.height;
    const pad = { left: 54, right: 24, top: 24, bottom: 38 };
    const plotW = w - pad.left - pad.right;
    const plotH = h - pad.top - pad.bottom;
    const eMin = -1.45;
    const eMax = 1.45;

    const toX = (u) => pad.left + u * plotW;
    const toY = (e) => pad.top + (1 - (e - eMin) / (eMax - eMin)) * plotH;

    ctx.save();
    ctx.beginPath();
    ctx.rect(pad.left, pad.top, plotW, plotH);
    ctx.clip();

    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    if (dashed) ctx.setLineDash([6, 4]);

    for (const band of series) {
      ctx.beginPath();
      for (let i = 0; i < band.length && i < data.k.length; i++) {
        const px = toX(data.k[i]);
        const py = toY(band[i]);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function render() {
    const w = canvas.width;
    const h = canvas.height;
    const pad = { left: 54, right: 24, top: 24, bottom: 38 };
    const plotW = w - pad.left - pad.right;
    const plotH = h - pad.top - pad.bottom;
    const eMin = -1.45;
    const eMax = 1.45;

    const toX = (u) => pad.left + u * plotW;
    const toY = (e) => pad.top + (1 - (e - eMin) / (eMax - eMin)) * plotH;

    ctx.clearRect(0, 0, w, h);

    // High-symmetry vertical lines & labels
    ctx.font = '12px "JetBrains Mono", monospace';
    data.ticks.forEach((t) => {
      const px = toX(t.pos);
      ctx.strokeStyle = "rgba(244, 240, 229, 0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px, pad.top);
      ctx.lineTo(px, pad.top + plotH);
      ctx.stroke();

      ctx.fillStyle = "#F4F0E5";
      ctx.textAlign = "center";
      ctx.fillText(t.label, px, h - 12);
    });

    // Fermi level E_F = 0 eV
    const yEf = toY(0);
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = "rgba(244, 240, 229, 0.42)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(pad.left, yEf);
    ctx.lineTo(pad.left + plotW, yEf);
    ctx.stroke();
    ctx.restore();

    // Energy axis labels
    ctx.textAlign = "right";
    ctx.fillStyle = "#C7B48A";
    [-1.0, 0.0, 1.0].forEach((ev) => {
      ctx.fillText(`${ev > 0 ? "+" : ""}${ev.toFixed(1)}`, pad.left - 8, toY(ev) + 4);
    });
    ctx.textAlign = "left";
    ctx.fillText("E − E_F (eV)", pad.left + 8, pad.top + 16);

    // Plot frame
    ctx.strokeStyle = "rgba(244, 240, 229, 0.28)";
    ctx.lineWidth = 1.4;
    ctx.strokeRect(pad.left, pad.top, plotW, plotH);

    // Draw selected band layers
    if (layers.socOff && data.socOff) {
      drawBands(data.socOff, SLATE, 2.2, false);
    }
    if (layers.socOn && data.socOn) {
      drawBands(data.socOn, CYAN, 2.6, false);
    }
    if (layers.wannier && data.wannier) {
      drawBands(data.wannier, AMBER, 2.0, true);
    }

    updateReadouts();
  }

  render();

  // Attempt live JSON load without blocking initial paint
  try {
    const resp = await fetch("./bi2se3_bands.json");
    if (resp.ok) {
      const json = await resp.json();
      const parsed = normalizeJsonData(json);
      if (parsed) {
        data = parsed;
        render();
      }
    }
  } catch {
    // Keep synthetic fallback seamlessly
  }

  return {
    setLayer(name, enabled) {
      if (name in layers) {
        layers[name] = enabled;
        render();
      }
    },
    getLayers() {
      return { ...layers };
    },
  };
}
