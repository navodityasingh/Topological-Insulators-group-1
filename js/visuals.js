/**
 * ============================================================================
 * HARDWARE-ACCELERATED PHYSICS VISUALIZATIONS (60 FPS CANVAS & INLINE SVG)
 * ============================================================================
 * Colors:
 *   #06B6D4 (Electric Cyan) -> Spin-Up / +k edge channel
 *   #F59E0B (Warm Amber)    -> Spin-Down / -k edge channel
 */

const CYAN = "#9EB086";
const AMBER = "#C7B48A";

/* ----------------------------------------------------------------------------
 * 1. HERO TOPOLOGICAL LATTICE SIMULATION (Cursor-Perturbed Boundary States)
 * ---------------------------------------------------------------------------- */
export function initHeroLattice(canvas) {
  if (!canvas) return { setSpinFilter: () => {}, destroy: () => {} };
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let spinFilter = "both";
  let rafId = 0;
  let lastTime = performance.now();

  // Cursor perturbation state (world pixels)
  const pointer = { x: -9999, y: -9999, active: false, smoothX: -9999, smoothY: -9999 };

  // Wave packets circulating along the perimeter parameter s in [0, 1)
  const packetCount = 18;
  const packets = Array.from({ length: packetCount }, (_, i) => ({
    s: i / packetCount,
    spin: i % 2 === 0 ? 1 : -1, // +1 = cyan clockwise, -1 = amber counter-clockwise
    speed: 0.045 + (i % 3) * 0.004,
    phase: i * 0.7,
  }));

  function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(rect.width, 320);
    height = Math.max(rect.height, 320);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function getLatticeBounds() {
    const isNarrow = width < 860;
    const left = isNarrow ? width * 0.08 : width * 0.36;
    const right = width * 0.94;
    const top = height * 0.14;
    const bottom = height * 0.86;
    return { left, right, top, bottom, w: right - left, h: bottom - top };
  }

  /**
   * Maps parameter s in [0, 1) around a rounded rectangular lattice perimeter,
   * and applies a smooth topological detour around the cursor's defect radius.
   */
  function sampleBoundaryPoint(s, bounds) {
    const { left, right, top, bottom, w, h } = bounds;
    const perimeter = 2 * (w + h);
    let dist = ((s % 1) + 1) % 1 * perimeter;

    let x = left;
    let y = top;
    let nx = 0;
    let ny = -1;

    if (dist < w) {
      x = left + dist;
      y = top;
      nx = 0;
      ny = 1; // inward normal
    } else if (dist < w + h) {
      dist -= w;
      x = right;
      y = top + dist;
      nx = -1;
      ny = 0;
    } else if (dist < 2 * w + h) {
      dist -= w + h;
      x = right - dist;
      y = bottom;
      nx = 0;
      ny = -1;
    } else {
      dist -= 2 * w + h;
      x = left;
      y = bottom - dist;
      nx = 1;
      ny = 0;
    }

    // Cursor non-magnetic impurity perturbation: bends path inward cleanly without breaking loop
    if (pointer.active) {
      const dx = x - pointer.smoothX;
      const dy = y - pointer.smoothY;
      const r = Math.hypot(dx, dy);
      const defectRadius = 115;
      if (r < defectRadius) {
        const push = Math.pow(1 - r / defectRadius, 1.8) * 62;
        const len = r || 1;
        // Bias detour inward toward bulk center so the wave packet routes around the impurity
        const cx = (left + right) * 0.5;
        const cy = (top + bottom) * 0.5;
        const toCenterX = (cx - x) / (Math.hypot(cx - x, cy - y) || 1);
        const toCenterY = (cy - y) / (Math.hypot(cx - x, cy - y) || 1);
        x += (dx / len) * push * 0.35 + toCenterX * push * 0.85 + nx * 4;
        y += (dy / len) * push * 0.35 + toCenterY * push * 0.85 + ny * 4;
      }
    }

    return { x, y };
  }

  function drawBulkLattice(bounds) {
    const spacingX = 40;
    const spacingY = 34;
    const { left, right, top, bottom } = bounds;

    ctx.lineWidth = 1;
    for (let row = 0, y = top + 20; y <= bottom - 18; row++, y += spacingY) {
      const offsetX = (row % 2) * (spacingX * 0.5);
      for (let x = left + 22 + offsetX; x <= right - 20; x += spacingX) {
        // Skip nodes too close to cursor impurity to emphasize geometric defect
        let dim = 1;
        if (pointer.active) {
          const d = Math.hypot(x - pointer.smoothX, y - pointer.smoothY);
          if (d < 46) dim = 0.25;
        }

        // Subtle bond lines
        ctx.strokeStyle = `rgba(148, 163, 184, ${0.1 * dim})`;
        if (x + spacingX <= right - 20) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + spacingX, y);
          ctx.stroke();
        }
        if (y + spacingY <= bottom - 18) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + (row % 2 === 0 ? spacingX * 0.5 : -spacingX * 0.5), y + spacingY);
          ctx.stroke();
        }

        // Static insulating bulk atom node
        ctx.fillStyle = `rgba(148, 163, 184, ${0.26 * dim})`;
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawEdgeTrack(bounds) {
    const samples = 180;
    ctx.beginPath();
    for (let i = 0; i <= samples; i++) {
      const pt = sampleBoundaryPoint(i / samples, bounds);
      if (i === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    ctx.closePath();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  function drawPackets(bounds, dt) {
    for (const pkt of packets) {
      pkt.s = (pkt.s + pkt.spin * pkt.speed * dt + 1) % 1;

      if (spinFilter === "up" && pkt.spin !== 1) continue;
      if (spinFilter === "down" && pkt.spin !== -1) continue;

      const color = pkt.spin === 1 ? CYAN : AMBER;
      const trailSteps = 10;

      // Trailing wave packet tail
      for (let t = trailSteps; t >= 0; t--) {
        const sTrail = pkt.s - pkt.spin * t * 0.0028;
        const pt = sampleBoundaryPoint(sTrail, bounds);
        const alpha = ((trailSteps - t + 1) / (trailSteps + 1)) * 0.65;
        const radius = 2 + (1 - t / trailSteps) * 3.4;

        ctx.fillStyle = pkt.spin === 1
          ? `rgba(158, 176, 134, ${alpha})`
          : `rgba(199, 180, 138, ${alpha})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Bright core + spin arrow glyph
      const head = sampleBoundaryPoint(pkt.s, bounds);
      ctx.save();
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(head.x, head.y, 4.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawDefectAura() {
    if (!pointer.active) return;
    const grad = ctx.createRadialGradient(
      pointer.smoothX,
      pointer.smoothY,
      4,
      pointer.smoothX,
      pointer.smoothY,
      85
    );
    grad.addColorStop(0, "rgba(255, 255, 255, 0.16)");
    grad.addColorStop(0.55, "rgba(255, 255, 255, 0.05)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(pointer.smoothX, pointer.smoothY, 85, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(pointer.smoothX, pointer.smoothY, 34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function tick(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    // Smooth cursor interpolation
    if (pointer.active) {
      pointer.smoothX += (pointer.x - pointer.smoothX) * 0.18;
      pointer.smoothY += (pointer.y - pointer.smoothY) * 0.18;
    }

    ctx.clearRect(0, 0, width, height);
    const bounds = getLatticeBounds();

    drawBulkLattice(bounds);
    drawEdgeTrack(bounds);
    drawDefectAura();
    drawPackets(bounds, dt);

    rafId = requestAnimationFrame(tick);
  }

  function onPointerMove(e) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    if (!pointer.active) {
      pointer.smoothX = pointer.x;
      pointer.smoothY = pointer.y;
    }
    pointer.active = true;
  }

  function onPointerLeave() {
    pointer.active = false;
  }

  resize();
  window.addEventListener("resize", resize);
  const heroSection = canvas.closest("section");
  if (heroSection) {
    heroSection.addEventListener("pointermove", onPointerMove);
    heroSection.addEventListener("pointerleave", onPointerLeave);
  }
  rafId = requestAnimationFrame(tick);

  return {
    setSpinFilter(filter) {
      spinFilter = filter;
    },
    destroy() {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    },
  };
}

/* ----------------------------------------------------------------------------
 * 2. SECTION 02: BAND INVERSION E(k) + REAL-SPACE EDGE VISUALIZER
 * ---------------------------------------------------------------------------- */
export function createBandInversionVisualizer(canvas) {
  if (!canvas) return { setMass: () => {} };
  const ctx = canvas.getContext("2d");
  let mass = -0.75;
  let animPhase = 0;
  let rafId = 0;

  function render() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Background split: Left = E(k) Dispersion, Right = Real-Space Slab
    const dividerX = w * 0.56;
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(dividerX, 20);
    ctx.lineTo(dividerX, h - 20);
    ctx.stroke();

    // --- LEFT PANEL: E(k) ---
    const cx = dividerX * 0.5;
    const cy = h * 0.52;
    const kSpan = dividerX * 0.38;

    // Axes
    ctx.strokeStyle = "rgba(244, 240, 229, 0.24)";
    ctx.beginPath();
    ctx.moveTo(cx - kSpan - 18, cy);
    ctx.lineTo(cx + kSpan + 18, cy);
    ctx.moveTo(cx, 38);
    ctx.lineTo(cx, h - 32);
    ctx.stroke();

    ctx.fillStyle = "#C7B48A";
    ctx.font = '12px "JetBrains Mono", monospace';
    ctx.fillText("E(k)", cx + 8, 44);
    ctx.fillText("k", cx + kSpan + 8, cy - 6);
    ctx.fillText("E_F", cx - kSpan - 18, cy - 6);

    // Bulk bands: E_±(k) = ± sqrt(m^2 + (v*k)^2), with band-inversion "dip" for m < 0
    const gapScale = 64;
    const kSamples = 80;

    for (const sign of [1, -1]) {
      ctx.beginPath();
      for (let i = 0; i <= kSamples; i++) {
        const u = (i / kSamples) * 2 - 1; // -1..1
        const px = cx + u * kSpan;
        // Toy BHZ-style dispersion showing camel-back inversion when mass < 0
        const k2 = u * u * 2.2;
        const mEff = mass + 0.55 * k2;
        const energy = sign * Math.sqrt(mEff * mEff * 0.85 + k2 * 0.45);
        const py = cy - energy * gapScale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = "#F4F0E5";
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    // Topological edge states crossing the bulk gap when m < -0.05
    if (mass < -0.05) {
      const strength = Math.min(1, Math.abs(mass) / 0.35);
      const edgeSpan = kSpan * 0.72;

      // Spin-up branch (+v_F k) in Cyan
      ctx.save();
      ctx.strokeStyle = CYAN;
      ctx.lineWidth = 3;
      ctx.globalAlpha = strength;
      ctx.beginPath();
      ctx.moveTo(cx - edgeSpan, cy + edgeSpan * 0.68);
      ctx.lineTo(cx + edgeSpan, cy - edgeSpan * 0.68);
      ctx.stroke();

      // Spin-down branch (-v_F k) in Amber
      ctx.strokeStyle = AMBER;
      ctx.beginPath();
      ctx.moveTo(cx - edgeSpan, cy - edgeSpan * 0.68);
      ctx.lineTo(cx + edgeSpan, cy + edgeSpan * 0.68);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = CYAN;
      ctx.fillText("↑ Edge", cx + edgeSpan * 0.45, cy - edgeSpan * 0.56);
      ctx.fillStyle = AMBER;
      ctx.fillText("↓ Edge", cx + edgeSpan * 0.45, cy + edgeSpan * 0.64);
    } else if (Math.abs(mass) <= 0.05) {
      ctx.fillStyle = "#F4F0E5";
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText("Dirac Critical Point", cx + 10, cy - 12);
    }

    // --- RIGHT PANEL: REAL-SPACE SLAB ---
    const slabX = dividerX + 36;
    const slabW = w - dividerX - 68;
    const slabY = 58;
    const slabH = h - 104;

    ctx.fillStyle = "#C7B48A";
    ctx.fillText("REAL-SPACE BOUNDARY", slabX, 36);

    // Slab rectangle (insulating bulk)
    ctx.fillStyle = Math.abs(mass) <= 0.05 ? "rgba(244,240,229,0.1)" : "rgba(126,140,105,0.12)";
    ctx.strokeStyle = "rgba(244,240,229,0.26)";
    ctx.lineWidth = 1.5;
    ctx.fillRect(slabX, slabY, slabW, slabH);
    ctx.strokeRect(slabX, slabY, slabW, slabH);

    ctx.fillStyle = "#C7B48A";
    ctx.textAlign = "center";
    ctx.fillText(
      Math.abs(mass) <= 0.05 ? "BULK GAP CLOSED" : "INSULATING BULK",
      slabX + slabW / 2,
      slabY + slabH / 2 + 4
    );
    ctx.textAlign = "left";

    // Flowing helical edge dots when m < -0.05
    if (mass < -0.05) {
      const count = 6;
      for (let i = 0; i < count; i++) {
        const t = ((i / count) + animPhase) % 1;
        // Top edge -> Cyan moving right
        ctx.fillStyle = CYAN;
        ctx.beginPath();
        ctx.arc(slabX + t * slabW, slabY, 4.5, 0, Math.PI * 2);
        ctx.fill();

        // Bottom edge -> Amber moving left
        ctx.fillStyle = AMBER;
        ctx.beginPath();
        ctx.arc(slabX + (1 - t) * slabW, slabY + slabH, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = CYAN;
      ctx.fillText("→ Spin ↑", slabX, slabY - 10);
      ctx.fillStyle = AMBER;
      ctx.fillText("← Spin ↓", slabX, slabY + slabH + 18);
    }

    animPhase = (animPhase + 0.005) % 1;
    rafId = requestAnimationFrame(render);
  }

  rafId = requestAnimationFrame(render);

  return {
    setMass(m) {
      mass = Number(m);
    },
    destroy() {
      cancelAnimationFrame(rafId);
    },
  };
}

/* ----------------------------------------------------------------------------
 * 3. SECTION 03: TOPOLOGICAL INVARIANTS MORPH CANVAS (Sphere -> Mug -> BZ Torus)
 * ---------------------------------------------------------------------------- */
export function createTopologyMorphVisualizer(canvas) {
  if (!canvas) return { setProgress: () => {} };
  const ctx = canvas.getContext("2d");
  let progress = 0; // 0..1

  function draw() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.52;

    // Subtle grid backdrop
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;
    for (let x = 40; x < w; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 20);
      ctx.lineTo(x, h - 20);
      ctx.stroke();
    }

    if (progress < 0.36) {
      // STAGE I: Sphere -> Bowl deformation (g = 0 preserved)
      const localT = progress / 0.36;
      const rx = 105 + localT * 20;
      const ry = 105 - localT * 32;

      ctx.strokeStyle = "rgba(244,240,229,0.88)";
      ctx.lineWidth = 2.2;
      for (let lat = -3; lat <= 3; lat++) {
        const yOff = (lat / 3.5) * ry;
        const rSlice = Math.sqrt(Math.max(0, 1 - (lat / 3.6) ** 2)) * rx;
        ctx.beginPath();
        ctx.ellipse(cx, cy + yOff + localT * 12, rSlice, rSlice * 0.28, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = "#F4F0E5";
      ctx.font = '13px "JetBrains Mono", monospace';
      ctx.fillText("g = 0  ·  No Holes  ·  χ = 2", 26, h - 24);
    } else if (progress < 0.72) {
      // STAGE II: Coffee Mug <-> Donut (g = 1 homeomorphism)
      const localT = (progress - 0.36) / 0.36;
      const outerR = 105;
      const tubeR = 38 + localT * 6;

      // Interpolate from mug silhouette + handle toward centered torus
      const cupWeight = 1 - localT;
      ctx.strokeStyle = "#F4F0E5";
      ctx.lineWidth = 2.4;

      if (cupWeight > 0.35) {
        // Mug body + handle morphing
        const bodyW = 92 + localT * 28;
        const bodyH = 115 - localT * 30;
        ctx.beginPath();
        ctx.roundRect(cx - bodyW * 0.6, cy - bodyH * 0.5, bodyW, bodyH, 16 + localT * 40);
        ctx.stroke();

        // Handle (the single topological hole, genus g = 1)
        ctx.strokeStyle = CYAN;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx + bodyW * 0.45, cy, 34, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.stroke();
      } else {
        // Torus wireframe rings
        for (let i = 0; i < 16; i++) {
          const theta = (i / 16) * Math.PI * 2;
          const x = cx + Math.cos(theta) * (outerR * 0.72);
          const y = cy + Math.sin(theta) * (outerR * 0.42);
          ctx.strokeStyle = i % 2 === 0 ? "rgba(244,240,229,0.65)" : "rgba(158,176,134,0.8)";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(x, y, tubeR * 0.65, tubeR * 0.9, theta, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      ctx.fillStyle = CYAN;
      ctx.font = '13px "JetBrains Mono", monospace';
      ctx.fillText("g = 1  ·  Single Hole Preserved  ·  χ = 0", 26, h - 24);
    } else {
      // STAGE III: 2D Brillouin Zone Torus + Berry Curvature Ω(k) & Edge Loop
      const localT = (progress - 0.72) / 0.28;
      const boxSize = 200;
      const x0 = cx - boxSize / 2;
      const y0 = cy - boxSize / 2;

      // Brillouin Zone [-π, π]^2
      ctx.strokeStyle = "rgba(255,255,255,0.5)";
      ctx.lineWidth = 1.8;
      ctx.strokeRect(x0, y0, boxSize, boxSize);

      // Berry curvature vector arrows circulating around Γ point
      for (let gx = -2; gx <= 2; gx++) {
        for (let gy = -2; gy <= 2; gy++) {
          if (gx === 0 && gy === 0) continue;
          const px = cx + gx * 36;
          const py = cy + gy * 36;
          const angle = Math.atan2(gy, gx) + Math.PI * 0.5;
          const len = 11 * Math.min(1, 0.4 + localT * 0.6);

          ctx.strokeStyle = (gx + gy) % 2 === 0 ? CYAN : AMBER;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(px - Math.cos(angle) * len * 0.5, py - Math.sin(angle) * len * 0.5);
          ctx.lineTo(px + Math.cos(angle) * len * 0.5, py + Math.sin(angle) * len * 0.5);
          ctx.stroke();
        }
      }

      ctx.fillStyle = "#F4F0E5";
      ctx.font = '13px "JetBrains Mono", monospace';
      ctx.fillText("BZ Torus [-π, π]²  ·  Chern / Z₂ Invariant Quantized", 26, h - 24);
    }
  }

  draw();

  return {
    setProgress(p) {
      progress = Math.max(0, Math.min(1, p));
      draw();
    },
  };
}

/* ----------------------------------------------------------------------------
 * 4. SECTION 04: BENTO INLINE PHYSICS DIAGRAMS (SVG)
 * ---------------------------------------------------------------------------- */
export function getPropertyDiagramSVG(id) {
  if (id === "trs") {
    return `
      <svg viewBox="0 0 300 140" role="img" aria-label="Time-reversal Kramers pair diagram">
        <line x1="30" y1="95" x2="270" y2="95" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>
        <line x1="150" y1="18" x2="150" y2="122" stroke="rgba(255,255,255,0.22)" stroke-width="1.5" stroke-dasharray="3 3"/>
        <path d="M55 110 L245 30" stroke="${CYAN}" stroke-width="3" fill="none"/>
        <path d="M55 30 L245 110" stroke="${AMBER}" stroke-width="3" fill="none"/>
        <circle cx="150" cy="70" r="5.5" fill="#F4F0E5"/>
        <circle cx="205" cy="47" r="4.5" fill="${CYAN}"/>
        <circle cx="95" cy="47" r="4.5" fill="${AMBER}"/>
        <text x="160" y="74" fill="#F4F0E5" font-family="JetBrains Mono" font-size="10">Kramers Point</text>
        <text x="198" y="34" fill="${CYAN}" font-family="JetBrains Mono" font-size="10">+k, ↑</text>
        <text x="66" y="34" fill="${AMBER}" font-family="JetBrains Mono" font-size="10">-k, ↓</text>
      </svg>`;
  }

  if (id === "backscattering") {
    return `
      <svg viewBox="0 0 300 140" role="img" aria-label="Edge state detour around non-magnetic impurity">
        <rect x="24" y="54" width="252" height="66" rx="8" fill="rgba(244,240,229,0.08)" stroke="rgba(244,240,229,0.24)"/>
        <circle cx="150" cy="54" r="16" fill="rgba(244,240,229,0.14)" stroke="rgba(244,240,229,0.55)" stroke-dasharray="3 3"/>
        <path d="M30 54 L120 54 Q150 22 180 54 L270 54" stroke="${CYAN}" stroke-width="3" fill="none"/>
        <path d="M270 120 L30 120" stroke="${AMBER}" stroke-width="3" fill="none"/>
        <text x="150" y="92" text-anchor="middle" fill="#C7B48A" font-family="JetBrains Mono" font-size="10">NON-MAGNETIC DEFECT</text>
        <text x="45" y="42" fill="${CYAN}" font-family="JetBrains Mono" font-size="10">→ No 180° Reflection</text>
      </svg>`;
  }

  // Dirac cone dispersion
  return `
    <svg viewBox="0 0 300 140" role="img" aria-label="Dirac cone with spin-momentum locking">
      <polygon points="150,70 95,22 205,22" fill="rgba(158,176,134,0.22)" stroke="${CYAN}" stroke-width="2"/>
      <polygon points="150,70 95,118 205,118" fill="rgba(199,180,138,0.22)" stroke="${AMBER}" stroke-width="2"/>
      <ellipse cx="150" cy="30" rx="46" ry="10" fill="none" stroke="${CYAN}" stroke-width="1.8"/>
      <ellipse cx="150" cy="110" rx="46" ry="10" fill="none" stroke="${AMBER}" stroke-width="1.8"/>
      <circle cx="150" cy="70" r="4.5" fill="#F4F0E5"/>
      <text x="210" y="34" fill="${CYAN}" font-family="JetBrains Mono" font-size="10">Spin ⟂ k</text>
      <text x="210" y="114" fill="${AMBER}" font-family="JetBrains Mono" font-size="10">Opposite Helicity</text>
    </svg>`;
}
