/**
 * ============================================================================
 * HERO 3D TOPOLOGICAL INSULATOR (Bi2Se3 QUINTUPLE-LAYER SLAB IN THREE.JS)
 * ============================================================================
 * Features:
 *   - Semi-translucent insulating Se-Bi-Se-Bi-Se interior lattice core
 *   - Counter-propagating cyan (#06B6D4) & amber (#F59E0B) surface wave packets
 *   - Subtle cursor parallax tilt + drag-to-rotate with inertia
 *   - Real-time 3D cursor defect deflection without backscattering
 */
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

const CYAN = 0xb8bd84;  // Luminous Olive-Sage (Spin-Up)
const AMBER = 0xe8e3c8; // Warm Cream (Spin-Down)

export function initHero3DSlab(container) {
  if (!container) return { setSpinFilter: () => {}, destroy: () => {} };

  const scene = new THREE.Scene();
  const getAspect = () =>
    Math.max(container.clientWidth, 320) / Math.max(container.clientHeight, 320);

  const camera = new THREE.PerspectiveCamera(40, getAspect(), 0.1, 100);
  camera.position.set(0, 1.35, 9.4);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.innerHTML = "";
  container.appendChild(renderer.domElement);

  // Subtle editorial studio lighting
  scene.add(new THREE.AmbientLight(0xe8e3c8, 0.62));
  const keyLight = new THREE.DirectionalLight(0xf4f0dc, 1.0);
  keyLight.position.set(5, 8, 6);
  scene.add(keyLight);
  const cyanRim = new THREE.DirectionalLight(CYAN, 0.55);
  cyanRim.position.set(-6, 3, -5);
  scene.add(cyanRim);
  const amberRim = new THREE.DirectionalLight(AMBER, 0.4);
  amberRim.position.set(4, -5, -4);
  scene.add(amberRim);

  // Outer tilt pivot (for cursor parallax) -> inner slabGroup (for drag + auto-rotate)
  const parallaxPivot = new THREE.Group();
  scene.add(parallaxPivot);

  const slabGroup = new THREE.Group();
  slabGroup.rotation.x = 0.34;
  slabGroup.rotation.y = -0.46;
  parallaxPivot.add(slabGroup);

  function updateSlabPlacement() {
    const w = container.clientWidth || window.innerWidth;
    parallaxPivot.position.x = w >= 980 ? 1.85 : 0;
    parallaxPivot.position.y = w >= 980 ? 0.05 : -0.15;
    const scale = w >= 980 ? 1.0 : 0.82;
    parallaxPivot.scale.setScalar(scale);
  }
  updateSlabPlacement();

  // --------------------------------------------------------------------------
  // 1. DIMMED SEMI-TRANSLUCENT INSULATING BULK CORE (Se-Bi-Se-Bi-Se)
  // --------------------------------------------------------------------------
  const slabW = 4.4;
  const slabD = 3.0;
  const slabH = 2.15;

  // Translucent insulating core envelope
  const coreBoxGeom = new THREE.BoxGeometry(slabW, slabH, slabD);
  const coreBoxMat = new THREE.MeshPhysicalMaterial({
    color: 0x3b3026,
    transparent: true,
    opacity: 0.28,
    roughness: 0.65,
    depthWrite: false,
  });
  slabGroup.add(new THREE.Mesh(coreBoxGeom, coreBoxMat));

  const coreWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(coreBoxGeom),
    new THREE.LineBasicMaterial({ color: 0xc2c39b, transparent: true, opacity: 0.28 })
  );
  slabGroup.add(coreWire);

  // 5 Quintuple Layers stacked vertically along c-axis (y)
  const layers = [
    { el: "Se", y: 0.96, isOuter: true },
    { el: "Bi", y: 0.48, isOuter: false },
    { el: "Se", y: 0.0, isOuter: false },
    { el: "Bi", y: -0.48, isOuter: false },
    { el: "Se", y: -0.96, isOuter: true },
  ];

  const cols = [-1.65, -0.55, 0.55, 1.65];
  const rows = [-1.0, 0.0, 1.0];

  const biGeom = new THREE.SphereGeometry(0.14, 14, 14);
  const seGeom = new THREE.SphereGeometry(0.095, 12, 12);

  const biBulkMat = new THREE.MeshStandardMaterial({
    color: AMBER,
    transparent: true,
    opacity: 0.28,
    roughness: 0.5,
  });
  const seBulkMat = new THREE.MeshStandardMaterial({
    color: 0xc2c39b,
    transparent: true,
    opacity: 0.22,
    roughness: 0.5,
  });
  const seSurfaceMat = new THREE.MeshStandardMaterial({
    color: 0xaab079,
    transparent: true,
    opacity: 0.36,
    roughness: 0.4,
  });
  const bondMat = new THREE.LineBasicMaterial({
    color: 0xc2c39b,
    transparent: true,
    opacity: 0.16,
  });

  const layerPoints = [];
  layers.forEach((layer, lIdx) => {
    const xShift = (lIdx % 2) * 0.24 - 0.12;
    const zShift = lIdx % 3 === 1 ? 0.16 : -0.08;
    const pts = [];

    for (const cx of cols) {
      for (const rz of rows) {
        const p = new THREE.Vector3(
          cx + xShift + (Math.abs(rz) > 0.5 ? 0.14 : 0),
          layer.y,
          rz + zShift
        );
        const mat =
          layer.el === "Bi" ? biBulkMat : layer.isOuter ? seSurfaceMat : seBulkMat;
        const mesh = new THREE.Mesh(layer.el === "Bi" ? biGeom : seGeom, mat);
        mesh.position.copy(p);
        slabGroup.add(mesh);
        pts.push(p);
      }
    }
    layerPoints.push(pts);
  });

  // Batch all bulk crystal bonds into one LineSegments draw call for crisp 60fps
  const bondVertices = [];
  for (let l = 0; l < layerPoints.length - 1; l++) {
    for (const p1 of layerPoints[l]) {
      for (const p2 of layerPoints[l + 1]) {
        if (p1.distanceTo(p2) < 1.38) {
          bondVertices.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
        }
      }
    }
  }
  const bondGeom = new THREE.BufferGeometry();
  bondGeom.setAttribute("position", new THREE.Float32BufferAttribute(bondVertices, 3));
  slabGroup.add(new THREE.LineSegments(bondGeom, bondMat));

  // --------------------------------------------------------------------------
  // 2. COUNTER-PROPAGATING SURFACE STREAMS + CURSOR DEFLECTION
  // --------------------------------------------------------------------------
  const localDefect = new THREE.Vector3(999, 999, 999);
  let defectActive = false;

  /**
   * Samples a closed rounded rectangular perimeter on top (y > 0) or bottom (y < 0)
   * surface, applying smooth topological deflection around `localDefect`.
   */
  function sampleSurfaceLoop(s, yLevel, inset, outVec) {
    const hw = slabW * 0.5 - inset;
    const hd = slabD * 0.5 - inset;
    const w = hw * 2;
    const d = hd * 2;
    const perim = 2 * (w + d);
    let dist = (((s % 1) + 1) % 1) * perim;

    let x = 0;
    let z = 0;
    let inX = 0;
    let inZ = 0;

    if (dist < w) {
      x = -hw + dist;
      z = -hd;
      inZ = 1;
    } else if (dist < w + d) {
      dist -= w;
      x = hw;
      z = -hd + dist;
      inX = -1;
    } else if (dist < 2 * w + d) {
      dist -= w + d;
      x = hw - dist;
      z = hd;
      inZ = -1;
    } else {
      dist -= 2 * w + d;
      x = -hw;
      z = hd - dist;
      inX = 1;
    }

    let y = yLevel;

    // Smooth non-magnetic cursor defect deflection (no breaking, no backscattering)
    if (defectActive) {
      const dx = x - localDefect.x;
      const dy = y - localDefect.y;
      const dz = z - localDefect.z;
      const r = Math.hypot(dx, dy * 0.7, dz);
      const radius = 1.45;
      if (r < radius) {
        const weight = Math.pow(1 - r / radius, 1.85);
        const push = weight * 0.72;
        const lenXZ = Math.hypot(dx, dz) || 1;
        // Deflect smoothly inward across the surface & slightly lift along normal
        x += (dx / lenXZ) * push * 0.45 + inX * push * 0.75;
        z += (dz / lenXZ) * push * 0.45 + inZ * push * 0.75;
        y += Math.sign(yLevel) * weight * 0.16;
      }
    }

    outVec.set(x, y, z);
    return outVec;
  }

  const streamConfigs = [
    // Top surface: Cyan clockwise (+1), Amber counter-clockwise (-1)
    { id: "up", y: 1.16, inset: 0.02, dir: 1, color: CYAN },
    { id: "down", y: 1.24, inset: 0.24, dir: -1, color: AMBER },
    // Bottom surface: opposite chirality
    { id: "up", y: -1.16, inset: 0.02, dir: -1, color: CYAN },
    { id: "down", y: -1.24, inset: 0.24, dir: 1, color: AMBER },
  ];

  const loopSamples = 140;
  const tmpPt = new THREE.Vector3();
  const tmpNext = new THREE.Vector3();
  const upAxis = new THREE.Vector3(0, 1, 0);

  const packetGeom = new THREE.SphereGeometry(0.075, 12, 12);
  const trailGeom = new THREE.SphereGeometry(0.045, 8, 8);
  const coneGeom = new THREE.ConeGeometry(0.085, 0.22, 10);

  const streamGroups = streamConfigs.map((cfg) => {
    const group = new THREE.Group();
    slabGroup.add(group);

    // Dynamic streamline loop
    const positions = new Float32Array((loopSamples + 1) * 3);
    const lineGeom = new THREE.BufferGeometry();
    lineGeom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: cfg.color,
      transparent: true,
      opacity: 0.65,
    });
    const lineMesh = new THREE.Line(lineGeom, lineMat);
    group.add(lineMesh);

    // Moving electron wave packets + directional arrows
    const packets = [];
    const packetMat = new THREE.MeshBasicMaterial({ color: cfg.color });
    const trailMat = new THREE.MeshBasicMaterial({
      color: cfg.color,
      transparent: true,
      opacity: 0.45,
    });

    const count = 4;
    for (let i = 0; i < count; i++) {
      const head = new THREE.Mesh(packetGeom, packetMat);
      const arrow = new THREE.Mesh(coneGeom, packetMat);
      const trail1 = new THREE.Mesh(trailGeom, trailMat);
      const trail2 = new THREE.Mesh(trailGeom, trailMat);
      group.add(head, arrow, trail1, trail2);
      packets.push({ s: i / count, head, arrow, trail1, trail2 });
    }

    return { cfg, group, positions, lineGeom, packets };
  });

  // --------------------------------------------------------------------------
  // 3. POINTER PARALLAX, DRAG-TO-ROTATE & RAYCAST DEFLECTION
  // --------------------------------------------------------------------------
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();
  const hitPlane = new THREE.Mesh(
    new THREE.BoxGeometry(slabW * 1.15, slabH * 1.3, slabD * 1.15),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  slabGroup.add(hitPlane);

  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let velX = 0;
  let velY = 0;
  let targetParallaxX = 0;
  let targetParallaxY = 0;

  const heroSection = container.closest("section") || container;

  function onPointerDown(e) {
    // Do not hijack clicks on buttons/links inside Hero
    if (e.target.closest("a, button")) return;
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
    container.style.cursor = "grabbing";
  }

  function onPointerMove(e) {
    const rect = container.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    targetParallaxY = nx * 0.12;
    targetParallaxX = -ny * 0.08;

    if (isDragging) {
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      velY = dx * 0.007;
      velX = dy * 0.007;
      slabGroup.rotation.y += velY;
      slabGroup.rotation.x = Math.max(-0.85, Math.min(0.95, slabGroup.rotation.x + velX));
    }

    // Raycast onto invisible crystal slab box to place 3D cursor defect
    pointerNDC.set(nx, ny);
    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObject(hitPlane, false);
    if (hits.length > 0) {
      const worldPt = hits[0].point.clone();
      slabGroup.worldToLocal(worldPt);
      localDefect.lerp(worldPt, 0.55);
      defectActive = true;
    } else {
      defectActive = false;
    }
  }

  function onPointerUp() {
    isDragging = false;
    container.style.cursor = "grab";
  }

  function onPointerLeave() {
    isDragging = false;
    defectActive = false;
    targetParallaxX = 0;
    targetParallaxY = 0;
  }

  container.style.cursor = "grab";
  heroSection.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  heroSection.addEventListener("pointerleave", onPointerLeave);

  // Resize handling
  function handleResize() {
    const w = Math.max(container.clientWidth, 320);
    const h = Math.max(container.clientHeight, 320);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    updateSlabPlacement();
  }
  const ro = new ResizeObserver(handleResize);
  ro.observe(container);

  // --------------------------------------------------------------------------
  // 4. 60 FPS RENDER LOOP
  // --------------------------------------------------------------------------
  let spinFilter = "both";
  let rafId = 0;
  let lastT = performance.now();

  function animate(now) {
    const dt = Math.min((now - lastT) / 1000, 0.05);
    lastT = now;

    // Gentle auto-rotation & drag inertia
    if (!isDragging) {
      slabGroup.rotation.y += 0.0022 + velY * 0.92;
      slabGroup.rotation.x = Math.max(
        -0.85,
        Math.min(0.95, slabGroup.rotation.x + velX * 0.92)
      );
      velX *= 0.92;
      velY *= 0.92;
    }

    // Subtle cursor parallax tilt
    parallaxPivot.rotation.x += (targetParallaxX - parallaxPivot.rotation.x) * 0.08;
    parallaxPivot.rotation.y += (targetParallaxY - parallaxPivot.rotation.y) * 0.08;

    // Update deformed surface streamlines + animated packets
    streamGroups.forEach((stream) => {
      const { cfg, group, positions, lineGeom, packets } = stream;
      const visible = spinFilter === "both" || spinFilter === cfg.id;
      group.visible = visible;
      if (!visible) return;

      for (let i = 0; i <= loopSamples; i++) {
        sampleSurfaceLoop(i / loopSamples, cfg.y, cfg.inset, tmpPt);
        const idx = i * 3;
        positions[idx] = tmpPt.x;
        positions[idx + 1] = tmpPt.y;
        positions[idx + 2] = tmpPt.z;
      }
      lineGeom.attributes.position.needsUpdate = true;

      packets.forEach((pkt) => {
        pkt.s = (pkt.s + cfg.dir * 0.14 * dt + 1) % 1;
        sampleSurfaceLoop(pkt.s, cfg.y, cfg.inset, tmpPt);
        sampleSurfaceLoop(pkt.s + cfg.dir * 0.012, cfg.y, cfg.inset, tmpNext);

        pkt.head.position.copy(tmpPt);
        pkt.arrow.position.copy(tmpPt);
        const tangent = tmpNext.sub(tmpPt).normalize();
        if (tangent.lengthSq() > 0.0001) {
          pkt.arrow.quaternion.setFromUnitVectors(upAxis, tangent);
        }

        sampleSurfaceLoop(pkt.s - cfg.dir * 0.018, cfg.y, cfg.inset, tmpPt);
        pkt.trail1.position.copy(tmpPt);
        sampleSurfaceLoop(pkt.s - cfg.dir * 0.036, cfg.y, cfg.inset, tmpPt);
        pkt.trail2.position.copy(tmpPt);
      });
    });

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
  }

  rafId = requestAnimationFrame(animate);

  return {
    setSpinFilter(filter) {
      spinFilter = filter;
    },
    destroy() {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      heroSection.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      heroSection.removeEventListener("pointerleave", onPointerLeave);
      renderer.dispose();
    },
  };
}
