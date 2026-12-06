/**
 * ============================================================================
 * VISUALIZING THE Z2 INVARIANT IN Bi2Se3 (THREE.JS + INTERACTIVE WCC CANVAS)
 * ============================================================================
 */
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

const CYAN = "#B8BD84";
const AMBER = "#E8E3C8";
const SLATE = "#9E9783";

/* ----------------------------------------------------------------------------
 * SHARED HELPER: POINTER-DRAG ROTATION + INERTIA FOR THREE.JS GROUPS
 * ---------------------------------------------------------------------------- */
function attachDragRotation(domElement, targetGroup, options = {}) {
  const autoSpeed = options.autoSpeed ?? 0.0045;
  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let velX = 0;
  let velY = 0;

  domElement.style.cursor = "grab";

  function onPointerDown(e) {
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
    domElement.style.cursor = "grabbing";
    domElement.setPointerCapture?.(e.pointerId);
  }

  function onPointerMove(e) {
    if (!isDragging) return;
    const dx = e.clientX - prevX;
    const dy = e.clientY - prevY;
    prevX = e.clientX;
    prevY = e.clientY;
    velY = dx * 0.008;
    velX = dy * 0.008;
    targetGroup.rotation.y += velY;
    targetGroup.rotation.x = Math.max(-0.95, Math.min(0.95, targetGroup.rotation.x + velX));
  }

  function onPointerUp(e) {
    if (!isDragging) return;
    isDragging = false;
    domElement.style.cursor = "grab";
    domElement.releasePointerCapture?.(e.pointerId);
  }

  domElement.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);

  return {
    tick() {
      if (!isDragging) {
        targetGroup.rotation.y += autoSpeed + velY * 0.92;
        targetGroup.rotation.x = Math.max(
          -0.95,
          Math.min(0.95, targetGroup.rotation.x + velX * 0.92)
        );
        velX *= 0.92;
        velY *= 0.92;
      }
    },
    destroy() {
      domElement.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    },
  };
}

/* ============================================================================
 * 1. TAB 1 LEFT: 3D Bi2Se3 QUINTUPLE LAYER (Se–Bi–Se–Bi–Se) IN THREE.JS
 * ============================================================================ */
export function initBi2Se3CrystalViewer(container) {
  if (!container) return { setMode: () => {}, destroy: () => {} };

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    38,
    Math.max(container.clientWidth, 300) / Math.max(container.clientHeight, 300),
    0.1,
    100
  );
  camera.position.set(0, 0.5, 9.8);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.innerHTML = "";
  container.appendChild(renderer.domElement);

  // Lighting
  scene.add(new THREE.AmbientLight(0xe8e3c8, 0.72));
  const keyLight = new THREE.DirectionalLight(0xf4f0dc, 1.15);
  keyLight.position.set(5, 8, 7);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x8c9061, 0.5);
  rimLight.position.set(-6, -4, -5);
  scene.add(rimLight);

  const rootGroup = new THREE.Group();
  rootGroup.rotation.x = 0.24;
  rootGroup.rotation.y = 0.45;
  scene.add(rootGroup);

  // Quintuple layer vertical c-axis coordinates: Se1 - Bi1 - Se2 - Bi2 - Se1'
  const layers = [
    { el: "Se", y: 2.1, isSurface: true },
    { el: "Bi", y: 1.05, isSurface: false },
    { el: "Se", y: 0.0, isSurface: false },
    { el: "Bi", y: -1.05, isSurface: false },
    { el: "Se", y: -2.1, isSurface: true },
  ];

  // Hexagonal / trigonal 2D lattice sites in x-z plane so the layered slab reads clearly
  const a = 1.45;
  const latticeOffsets = [
    [0, 0],
    [a, 0],
    [-a, 0],
    [a * 0.5, a * 0.866],
    [-a * 0.5, a * 0.866],
    [a * 0.5, -a * 0.866],
    [-a * 0.5, -a * 0.866],
  ];

  const biGeom = new THREE.SphereGeometry(0.31, 24, 24);
  const seGeom = new THREE.SphereGeometry(0.21, 20, 20);
  const bondMat = new THREE.MeshStandardMaterial({
    color: 0x9e9783,
    roughness: 0.5,
    transparent: true,
    opacity: 0.55,
  });

  const atomMeshes = [];
  const bondMeshes = [];
  const layerSites = [];

  layers.forEach((layer, lIdx) => {
    const shiftX = (lIdx % 2) * 0.36 - 0.18;
    const shiftZ = (lIdx % 3 === 1 ? 0.22 : -0.14);
    const sites = [];

    latticeOffsets.forEach(([ox, oz]) => {
      const pos = new THREE.Vector3(ox + shiftX, layer.y, oz + shiftZ);
      const isBi = layer.el === "Bi";
      const mat = new THREE.MeshStandardMaterial({
        color: isBi ? 0xe8e3c8 : layer.isSurface ? 0xaab079 : 0x9e9783,
        emissive: isBi ? 0x5e4e3f : 0x3b3d24,
        emissiveIntensity: 0.25,
        roughness: 0.3,
        metalness: 0.2,
        transparent: true,
        opacity: 1,
      });

      const mesh = new THREE.Mesh(isBi ? biGeom : seGeom, mat);
      mesh.position.copy(pos);
      mesh.userData = { isSurface: layer.isSurface, el: layer.el };
      rootGroup.add(mesh);
      atomMeshes.push(mesh);
      sites.push(pos);
    });
    layerSites.push(sites);
  });

  // Connect adjacent layers along nearest neighbors
  for (let l = 0; l < layerSites.length - 1; l++) {
    for (const p1 of layerSites[l]) {
      for (const p2 of layerSites[l + 1]) {
        const dist = p1.distanceTo(p2);
        if (dist < 1.95) {
          const dir = new THREE.Vector3().subVectors(p2, p1);
          const cylGeom = new THREE.CylinderGeometry(0.042, 0.042, dist, 8);
          const cyl = new THREE.Mesh(cylGeom, bondMat);
          cyl.position.copy(p1).addScaledVector(dir, 0.5);
          cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
          rootGroup.add(cyl);
          bondMeshes.push(cyl);
        }
      }
    }
  }

  // Subtle c-axis indicator bar
  const cAxisMat = new THREE.LineBasicMaterial({ color: 0xc2c39b, transparent: true, opacity: 0.5 });
  const cAxisGeom = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-2.35, -2.2, 0),
    new THREE.Vector3(-2.35, 2.2, 0),
  ]);
  rootGroup.add(new THREE.Line(cAxisGeom, cAxisMat));

  // Surface Conduction Overlay Group (Top & Bottom counter-propagating spin channels)
  const surfaceGroup = new THREE.Group();
  surfaceGroup.visible = false;
  rootGroup.add(surfaceGroup);

  const surfacePackets = [];
  function createSurfaceChannel(yLevel, zOffset, direction, colorHex) {
    const curvePoints = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const x = -2.2 + t * 4.4;
      const waveZ = zOffset + Math.sin(t * Math.PI * 3) * 0.22;
      curvePoints.push(new THREE.Vector3(x, yLevel, waveZ));
    }
    const curve = new THREE.CatmullRomCurve3(curvePoints);
    const tubeGeom = new THREE.TubeGeometry(curve, 48, 0.035, 8, false);
    const tubeMat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.55,
    });
    surfaceGroup.add(new THREE.Mesh(tubeGeom, tubeMat));

    // Directional cone arrows along the curve
    const coneGeom = new THREE.ConeGeometry(0.11, 0.28, 12);
    const packetMat = new THREE.MeshBasicMaterial({ color: colorHex });
    for (let k = 0; k < 3; k++) {
      const arrow = new THREE.Mesh(coneGeom, packetMat);
      surfaceGroup.add(arrow);
      surfacePackets.push({
        mesh: arrow,
        curve,
        t: k / 3,
        dir: direction,
      });
    }
  }

  // Top surface (+y): Olive-Sage forward (+x), Warm Cream backward (-x) for spin-momentum locking
  createSurfaceChannel(2.42, -0.45, 1, 0xb8bd84);
  createSurfaceChannel(2.42, 0.45, -1, 0xe8e3c8);
  // Bottom surface (-y): opposite helicity
  createSurfaceChannel(-2.42, -0.45, -1, 0xe8e3c8);
  createSurfaceChannel(-2.42, 0.45, 1, 0xb8bd84);

  const dragCtrl = attachDragRotation(renderer.domElement, rootGroup, { autoSpeed: 0.004 });
  let mode = "bulk";
  let rafId = 0;
  let lastT = performance.now();

  function setMode(nextMode) {
    mode = nextMode;
    const isSurface = mode === "surface";
    surfaceGroup.visible = isSurface;

    atomMeshes.forEach((m) => {
      if (isSurface) {
        m.material.opacity = m.userData.isSurface ? 0.92 : 0.26;
      } else {
        m.material.opacity = 1.0;
      }
    });
    bondMat.opacity = isSurface ? 0.18 : 0.55;
  }

  function handleResize() {
    const w = Math.max(container.clientWidth, 280);
    const h = Math.max(container.clientHeight, 280);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  const ro = new ResizeObserver(handleResize);
  ro.observe(container);

  function animate(now) {
    const dt = Math.min((now - lastT) / 1000, 0.05);
    lastT = now;

    dragCtrl.tick();

    if (surfaceGroup.visible) {
      surfacePackets.forEach((pkt) => {
        pkt.t = (pkt.t + pkt.dir * 0.28 * dt + 1) % 1;
        const pos = pkt.curve.getPointAt(pkt.t);
        const tangent = pkt.curve.getTangentAt(pkt.t).multiplyScalar(pkt.dir).normalize();
        pkt.mesh.position.copy(pos);
        pkt.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
      });
    }

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
  }

  rafId = requestAnimationFrame(animate);

  return {
    setMode,
    destroy() {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      dragCtrl.destroy();
      renderer.dispose();
    },
  };
}

/* ============================================================================
 * 2. TAB 1 RIGHT: 2D COMPANION SLAB PROFILE (BULK INSULATOR VS SURFACE DIRAC)
 * ============================================================================ */
export function initBi2Se3ProfileCanvas(canvas) {
  if (!canvas) return { setMode: () => {} };
  const ctx = canvas.getContext("2d");
  let mode = "bulk";
  let phase = 0;
  let rafId = 0;

  function render() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Subtle quintuple-layer cross-section bands
    const slabX = 34;
    const slabW = w - 68;
    const slabY = 36;
    const slabH = h - 72;

    ctx.fillStyle = mode === "surface" ? "rgba(148,163,184,0.08)" : "rgba(148,163,184,0.14)";
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.lineWidth = 1.5;
    ctx.fillRect(slabX, slabY, slabW, slabH);
    ctx.strokeRect(slabX, slabY, slabW, slabH);

    // Layer labels along left
    const layerNames = ["Se₁", "Bi", "Se₂", "Bi", "Se₁"];
    ctx.font = '11px "JetBrains Mono", monospace';
    layerNames.forEach((lbl, idx) => {
      const ly = slabY + 18 + idx * ((slabH - 36) / 4);
      ctx.fillStyle = lbl === "Bi" ? AMBER : "#94A3B8";
      ctx.fillText(lbl, 8, ly + 4);
      ctx.strokeStyle = "rgba(255,255,255,0.07)";
      ctx.beginPath();
      ctx.moveTo(slabX, ly);
      ctx.lineTo(slabX + slabW, ly);
      ctx.stroke();
    });

    ctx.textAlign = "center";
    if (mode === "bulk") {
      ctx.fillStyle = "#E5E7EB";
      ctx.font = '13px "JetBrains Mono", monospace';
      ctx.fillText("INSULATING BULK · E_gap ≈ 0.33 eV (QE + SOC)", w / 2, h / 2 + 4);
    } else {
      ctx.fillStyle = "rgba(229, 231, 235, 0.45)";
      ctx.font = '12px "JetBrains Mono", monospace';
      ctx.fillText("INSULATING INTERIOR (ν₀ = 1)", w / 2, h / 2 + 4);

      // Animated top & bottom spin-momentum locked edge packets
      const count = 5;
      for (let i = 0; i < count; i++) {
        const t = ((i / count) + phase) % 1;
        // Top surface: Cyan right
        ctx.fillStyle = CYAN;
        ctx.beginPath();
        ctx.arc(slabX + t * slabW, slabY, 5, 0, Math.PI * 2);
        ctx.fill();

        // Bottom surface: Amber left
        ctx.fillStyle = AMBER;
        ctx.beginPath();
        ctx.arc(slabX + (1 - t) * slabW, slabY + slabH, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = CYAN;
      ctx.fillText("→ Top Surface Spin-Locked Current (k, ↑)", w / 2, slabY - 12);
      ctx.fillStyle = AMBER;
      ctx.fillText("← Bottom Surface Spin-Locked Current (-k, ↓)", w / 2, slabY + slabH + 22);
    }
    ctx.textAlign = "left";

    phase = (phase + 0.0045) % 1;
    rafId = requestAnimationFrame(render);
  }

  rafId = requestAnimationFrame(render);

  return {
    setMode(m) {
      mode = m;
    },
    destroy() {
      cancelAnimationFrame(rafId);
    },
  };
}

/* ============================================================================
 * 3. TAB 2 LEFT: 3D BRILLOUIN ZONE UNIT CELL & CLICKABLE PLANES (k3=0, k3=1/2)
 * ============================================================================ */
export function initBrillouinPlaneViewer(container, onSelectPlane) {
  if (!container) return { setPlane: () => {}, destroy: () => {} };

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    36,
    Math.max(container.clientWidth, 300) / Math.max(container.clientHeight, 300),
    0.1,
    100
  );
  camera.position.set(0, 0.3, 6.4);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.innerHTML = "";
  container.appendChild(renderer.domElement);

  const bzGroup = new THREE.Group();
  bzGroup.rotation.x = 0.42;
  bzGroup.rotation.y = -0.58;
  scene.add(bzGroup);

  // Reciprocal unit cell wireframe box (2.4 x 2.4 x 2.4)
  const boxGeom = new THREE.BoxGeometry(2.4, 2.4, 2.4);
  const edgesGeom = new THREE.EdgesGeometry(boxGeom);
  const wireMat = new THREE.LineBasicMaterial({
    color: 0xc2c39b,
    transparent: true,
    opacity: 0.55,
  });
  bzGroup.add(new THREE.LineSegments(edgesGeom, wireMat));

  // Plane A: k3 = 0 (at y = 0, olive-sage)
  const planeGeom = new THREE.PlaneGeometry(2.36, 2.36);
  const plane0Mat = new THREE.MeshBasicMaterial({
    color: 0x8c9061,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.48,
  });
  const plane0 = new THREE.Mesh(planeGeom, plane0Mat);
  plane0.rotation.x = Math.PI * 0.5;
  plane0.position.y = 0;
  plane0.userData = { planeId: "k0" };
  bzGroup.add(plane0);

  const plane0Border = new THREE.LineSegments(
    new THREE.EdgesGeometry(planeGeom),
    new THREE.LineBasicMaterial({ color: 0xb8bd84, linewidth: 2 })
  );
  plane0.add(plane0Border);

  // Plane B: k3 = 1/2 (at y = 1.2 top face, muted taupe/cream)
  const planeHalfMat = new THREE.MeshBasicMaterial({
    color: 0x9e9783,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.18,
  });
  const planeHalf = new THREE.Mesh(planeGeom, planeHalfMat);
  planeHalf.rotation.x = Math.PI * 0.5;
  planeHalf.position.y = 1.2;
  planeHalf.userData = { planeId: "khalf" };
  bzGroup.add(planeHalf);

  const planeHalfBorder = new THREE.LineSegments(
    new THREE.EdgesGeometry(planeGeom),
    new THREE.LineBasicMaterial({ color: 0xc2c39b })
  );
  planeHalf.add(planeHalfBorder);

  // Center Γ point dot
  const gammaDot = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xf4f0dc })
  );
  bzGroup.add(gammaDot);

  // Click raycasting on the two planes
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downPos = { x: 0, y: 0 };

  renderer.domElement.addEventListener("pointerdown", (e) => {
    downPos = { x: e.clientX, y: e.clientY };
  });

  renderer.domElement.addEventListener("pointerup", (e) => {
    const moved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
    if (moved > 6) return; // Was a drag, not a click
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects([plane0, planeHalf], false);
    if (hits.length > 0 && onSelectPlane) {
      onSelectPlane(hits[0].object.userData.planeId);
    }
  });

  const dragCtrl = attachDragRotation(renderer.domElement, bzGroup, { autoSpeed: 0.0025 });
  let rafId = 0;

  function setPlane(planeId) {
    const isK0 = planeId === "k0";
    plane0Mat.opacity = isK0 ? 0.52 : 0.14;
    planeHalfMat.opacity = isK0 ? 0.14 : 0.48;
    planeHalfMat.color.setHex(isK0 ? 0x9e9783 : 0xe8e3c8);
  }

  function handleResize() {
    const w = Math.max(container.clientWidth, 260);
    const h = Math.max(container.clientHeight, 260);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  const ro = new ResizeObserver(handleResize);
  ro.observe(container);

  function animate() {
    dragCtrl.tick();
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
  }
  rafId = requestAnimationFrame(animate);

  return {
    setPlane,
    destroy() {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      dragCtrl.destroy();
      renderer.dispose();
    },
  };
}

/* ============================================================================
 * 4. TAB 2 RIGHT: INTERACTIVE WCC HORIZONTAL-LINE TEST (2D CANVAS)
 * ============================================================================ */
export function initWccFlowTester(canvas, onUpdateReadout) {
  if (!canvas) return { setPlane: () => {}, setRefY: () => {} };
  const ctx = canvas.getContext("2d");

  let activePlane = "k0"; // "k0" (Z2=1) or "khalf" (Z2=0)
  let refY = 0.52; // 0.05..0.95
  let isDragging = false;

  const pad = { left: 56, right: 26, top: 28, bottom: 44 };

  // Evaluate WCC branches for u = k / pi in [0, 1]
  function getBranches(plane) {
    const steps = 160;
    if (plane === "k0") {
      // Twisted partner-switching pair: meets at (0, 0.25) and switches at (1, 0.75)
      const branchA = [];
      const branchB1 = []; // 0.25 -> 0.00
      const branchB2 = []; // 1.00 -> 0.75 (wrapped)
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const yA = 0.25 + 0.5 * u + 0.045 * Math.sin(u * Math.PI * 2);
        branchA.push({ u, y: yA });

        const yRaw = 0.25 - 0.5 * u - 0.045 * Math.sin(u * Math.PI * 2);
        if (yRaw >= 0) {
          branchB1.push({ u, y: yRaw });
        } else {
          branchB2.push({ u, y: yRaw + 1 });
        }
      }
      return [
        { points: branchA, color: CYAN, label: "WCC Branch α" },
        { points: branchB1, color: AMBER, label: "WCC Branch β" },
        { points: branchB2, color: AMBER, label: "WCC Branch β (wrapped)" },
      ];
    }

    // k3 = 1/2: Untwisted Kramers pair returning to same partner (Z2 = 0)
    const upper = [];
    const lower = [];
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      upper.push({ u, y: 0.32 + 0.22 * Math.sin(u * Math.PI) });
      lower.push({ u, y: 0.32 - 0.14 * Math.sin(u * Math.PI) });
    }
    return [
      { points: upper, color: SLATE, label: "WCC Upper" },
      { points: lower, color: "#C2C39B", label: "WCC Lower" },
    ];
  }

  function findIntersections(branches, yTarget) {
    const hits = [];
    for (const branch of branches) {
      const pts = branch.points;
      for (let i = 0; i < pts.length - 1; i++) {
        const y1 = pts[i].y;
        const y2 = pts[i + 1].y;
        if ((y1 <= yTarget && y2 >= yTarget) || (y1 >= yTarget && y2 <= yTarget)) {
          const denom = y2 - y1;
          const frac = Math.abs(denom) < 1e-6 ? 0.5 : (yTarget - y1) / denom;
          const uHit = pts[i].u + frac * (pts[i + 1].u - pts[i].u);
          hits.push({ u: uHit, y: yTarget, color: branch.color });
        }
      }
    }
    return hits;
  }

  function draw() {
    const w = canvas.width;
    const h = canvas.height;
    const plotW = w - pad.left - pad.right;
    const plotH = h - pad.top - pad.bottom;

    ctx.clearRect(0, 0, w, h);

    const toPxX = (u) => pad.left + u * plotW;
    const toPxY = (y) => pad.top + (1 - y) * plotH;

    // Grid & axes
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 1;
    for (let t = 0; t <= 4; t++) {
      const gy = toPxY(t * 0.25);
      ctx.beginPath();
      ctx.moveTo(pad.left, gy);
      ctx.lineTo(w - pad.right, gy);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(pad.left, pad.top, plotW, plotH);

    // Axis ticks & labels
    ctx.fillStyle = "#C2C39B";
    ctx.font = '12px "JetBrains Mono", monospace';
    ctx.fillText("1.0", 16, toPxY(1) + 4);
    ctx.fillText("0.5", 16, toPxY(0.5) + 4);
    ctx.fillText("0.0", 16, toPxY(0) + 4);
    ctx.fillText("x̄", 22, pad.top + plotH * 0.25);

    ctx.textAlign = "center";
    ctx.fillText("k = 0", toPxX(0), h - 14);
    ctx.fillText("π / 2", toPxX(0.5), h - 14);
    ctx.fillText("k = π", toPxX(1), h - 14);
    ctx.textAlign = "left";

    // Draw WCC curves
    const branches = getBranches(activePlane);
    for (const branch of branches) {
      if (branch.points.length < 2) continue;
      ctx.beginPath();
      branch.points.forEach((pt, idx) => {
        const px = toPxX(pt.u);
        const py = toPxY(pt.y);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = branch.color;
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    // Draw Kramers degeneracy dots at k = 0 and k = pi
    const trimY = activePlane === "k0" ? [0.25, 0.75] : [0.32, 0.32];
    [0, 1].forEach((uEdge, idx) => {
      ctx.fillStyle = "#F4F0DC";
      ctx.beginPath();
      ctx.arc(toPxX(uEdge), toPxY(trimY[idx]), 4.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draggable horizontal dashed reference line
    const refPxY = toPxY(refY);
    ctx.save();
    ctx.setLineDash([7, 5]);
    ctx.strokeStyle = "#F4F0DC";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pad.left, refPxY);
    ctx.lineTo(w - pad.right, refPxY);
    ctx.stroke();
    ctx.restore();

    // Drag handle pill on right edge
    ctx.fillStyle = "#F4F0DC";
    ctx.beginPath();
    ctx.roundRect(w - pad.right - 56, refPxY - 11, 52, 22, 11);
    ctx.fill();
    ctx.fillStyle = "#342A21";
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.fillText(`x̄=${refY.toFixed(2)}`, w - pad.right - 30, refPxY + 3.5);
    ctx.textAlign = "left";

    // Intersection highlights
    const hits = findIntersections(branches, refY);
    hits.forEach((hit) => {
      const hx = toPxX(hit.u);
      const hy = toPxY(hit.y);
      ctx.save();
      ctx.fillStyle = activePlane === "k0" ? CYAN : AMBER;
      ctx.shadowColor = activePlane === "k0" ? CYAN : AMBER;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(hx, hy, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#F4F0DC";
      ctx.stroke();
      ctx.restore();
    });

    if (onUpdateReadout) {
      const count = hits.length;
      const isOdd = count % 2 === 1;
      onUpdateReadout({
        count,
        isOdd,
        z2: isOdd ? 1 : 0,
        refY,
        plane: activePlane,
      });
    }
  }

  function updateRefFromPointer(clientY) {
    const rect = canvas.getBoundingClientRect();
    const scaleY = canvas.height / rect.height;
    const localY = (clientY - rect.top) * scaleY;
    const plotH = canvas.height - pad.top - pad.bottom;
    const norm = 1 - (localY - pad.top) / plotH;
    refY = Math.max(0.05, Math.min(0.95, norm));
    draw();
  }

  canvas.style.cursor = "ns-resize";
  canvas.addEventListener("pointerdown", (e) => {
    isDragging = true;
    canvas.setPointerCapture?.(e.pointerId);
    updateRefFromPointer(e.clientY);
  });
  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    updateRefFromPointer(e.clientY);
  });
  window.addEventListener("pointerup", () => {
    isDragging = false;
  });

  draw();

  return {
    setPlane(p) {
      activePlane = p;
      draw();
    },
    setRefY(y) {
      refY = Math.max(0.05, Math.min(0.95, Number(y)));
      draw();
    },
  };
}
