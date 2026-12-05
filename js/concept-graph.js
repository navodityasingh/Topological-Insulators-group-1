/**
 * ============================================================================
 * INTERACTIVE FORCE-DIRECTED CONCEPT PHYSICS SIMULATION
 * ============================================================================
 */
import { CONCEPT_DOMAINS, CONCEPT_NODES, CONCEPT_EDGES } from "./concepts-data.js?v=20261205";

export function initConceptGraph() {
  const stage = document.getElementById("graph-stage");
  const canvas = document.getElementById("concept-graph-canvas");
  const popup = document.getElementById("concept-popup");
  const popupDomain = document.getElementById("popup-domain");
  const popupIcon = document.getElementById("popup-icon");
  const popupTitle = document.getElementById("popup-title");
  const popupIntro = document.getElementById("popup-intro");
  const popupImageBox = document.getElementById("popup-image-box");
  const searchInput = document.getElementById("concept-search");
  const labelsToggle = document.getElementById("toggle-edge-labels");
  const reheatBtn = document.getElementById("reheat-graph-btn");
  const domainBtns = document.querySelectorAll("[data-domain-filter]");

  if (!stage || !canvas) return;
  const ctx = canvas.getContext("2d");

  let width = 1200;
  let height = 720;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  let showEdgeLabels = true;
  let activeDomain = "all";
  let searchQuery = "";
  let hoveredNode = null;
  let pinnedNode = null;
  let draggedNode = null;
  let dragOffset = { x: 0, y: 0 };
  let pointerDownPos = { x: 0, y: 0 };
  let isPausedSim = false;

  // Panning offset if user drags empty background
  let pan = { x: 0, y: 0 };
  let isPanning = false;
  let panStart = { x: 0, y: 0 };

  // Build mutable simulation nodes & edge lookup
  const nodes = CONCEPT_NODES.map((n, i) => {
    const angle = (i / CONCEPT_NODES.length) * Math.PI * 2;
    const r = 160 + (i % 3) * 85;
    return {
      ...n,
      x: Math.cos(angle) * r,
      y: Math.sin(angle) * r,
      vx: 0,
      vy: 0,
      w: 176,
      h: 58,
      iconR: 18,
    };
  });

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const edges = CONCEPT_EDGES.map((e) => ({
    ...e,
    sourceNode: nodeMap.get(e.source),
    targetNode: nodeMap.get(e.target),
  })).filter((e) => e.sourceNode && e.targetNode);

  // Neighbor lookup for hover focus
  const neighbors = new Map();
  nodes.forEach((n) => neighbors.set(n.id, new Set([n.id])));
  edges.forEach((e) => {
    neighbors.get(e.source)?.add(e.target);
    neighbors.get(e.target)?.add(e.source);
  });

  function resize() {
    const rect = stage.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(rect.width, 320);
    height = Math.max(rect.height, 420);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function isNodeVisible(n) {
    const domainOk = activeDomain === "all" || n.domain === activeDomain;
    const q = searchQuery.trim().toLowerCase();
    const searchOk =
      !q ||
      n.title.toLowerCase().includes(q) ||
      n.subtitle.toLowerCase().includes(q) ||
      n.intro.toLowerCase().includes(q);
    return domainOk && searchOk;
  }

  /* --------------------------------------------------------------------------
   * PHYSICS STEP: SPRING ATTRACTION + COULOMB REPULSION + CENTERING
   * -------------------------------------------------------------------------- */
  function stepPhysics() {
    if (isPausedSim) return;

    const repulsion = 52000;
    const springK = 0.012;
    const restLen = 220;
    const centerPull = 0.0085;
    const damping = 0.84;

    // Pairwise Coulomb repulsion
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let distSq = dx * dx + dy * dy;
        if (distSq < 120) {
          dx = (Math.random() - 0.5) * 12;
          dy = (Math.random() - 0.5) * 12;
          distSq = dx * dx + dy * dy + 1;
        }
        const dist = Math.sqrt(distSq);
        // Elliptical box spacing penalty to keep cards from overlapping
        const minBoxDist = 148;
        const extra = dist < minBoxDist ? (minBoxDist - dist) * 0.45 : 0;
        const force = repulsion / distSq + extra;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;

        if (a !== draggedNode) {
          a.vx -= fx;
          a.vy -= fy;
        }
        if (b !== draggedNode) {
          b.vx += fx;
          b.vy += fy;
        }
      }
    }

    // Hooke spring forces along edges
    for (const e of edges) {
      const a = e.sourceNode;
      const b = e.targetNode;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 1;
      const displacement = dist - restLen;
      const f = displacement * springK;
      const fx = (dx / dist) * f;
      const fy = (dy / dist) * f;

      if (a !== draggedNode) {
        a.vx += fx;
        a.vy += fy;
      }
      if (b !== draggedNode) {
        b.vx -= fx;
        b.vy -= fy;
      }
    }

    // Gentle centering gravity + domain soft clustering + integration
    const domainCenters = {
      math: { x: -160, y: -110 },
      physics: { x: -130, y: 110 },
      materials: { x: 150, y: -70 },
      applications: { x: 165, y: 120 },
    };

    const halfW = width * 0.47;
    const halfH = height * 0.45;

    for (const n of nodes) {
      if (n === draggedNode) {
        n.vx = 0;
        n.vy = 0;
        continue;
      }

      const dc = domainCenters[n.domain] || { x: 0, y: 0 };
      n.vx += (dc.x * 0.42 - n.x) * centerPull;
      n.vy += (dc.y * 0.42 - n.y) * centerPull;

      n.vx *= damping;
      n.vy *= damping;

      // Clamp max speed for smoothness
      const speed = Math.hypot(n.vx, n.vy);
      if (speed > 14) {
        n.vx = (n.vx / speed) * 14;
        n.vy = (n.vy / speed) * 14;
      }

      n.x += n.vx;
      n.y += n.vy;

      // Soft boundary walls
      if (n.x < -halfW + 90) n.vx += 0.6;
      if (n.x > halfW - 90) n.vx -= 0.6;
      if (n.y < -halfH + 45) n.vy += 0.6;
      if (n.y > halfH - 45) n.vy -= 0.6;
    }
  }

  /* --------------------------------------------------------------------------
   * RENDER LOOP
   * -------------------------------------------------------------------------- */
  function toScreen(wx, wy) {
    return {
      sx: width * 0.5 + pan.x + wx,
      sy: height * 0.5 + pan.y + wy,
    };
  }

  function toWorld(sx, sy) {
    return {
      wx: sx - width * 0.5 - pan.x,
      wy: sy - height * 0.5 - pan.y,
    };
  }

  function drawDotMatrixBackdrop() {
    const gap = 28;
    ctx.fillStyle = "rgba(17, 24, 39, 0.08)";
    const ox = ((pan.x % gap) + gap) % gap;
    const oy = ((pan.y % gap) + gap) % gap;
    for (let x = ox; x < width; x += gap) {
      for (let y = oy; y < height; y += gap) {
        ctx.fillRect(x, y, 1.5, 1.5);
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    drawDotMatrixBackdrop();

    const focusNode = hoveredNode || pinnedNode;
    const activeSet = focusNode ? neighbors.get(focusNode.id) : null;

    // 1. Draw Edges
    for (const e of edges) {
      const a = e.sourceNode;
      const b = e.targetNode;
      const visA = isNodeVisible(a);
      const visB = isNodeVisible(b);
      if (!visA || !visB) continue;

      const isFocusEdge =
        !focusNode || a === focusNode || b === focusNode;

      const p1 = toScreen(a.x, a.y);
      const p2 = toScreen(b.x, b.y);

      const mx = (p1.sx + p2.sx) * 0.5;
      const my = (p1.sy + p2.sy) * 0.5;
      const dx = p2.sx - p1.sx;
      const dy = p2.sy - p1.sy;
      const len = Math.hypot(dx, dy) || 1;
      // Subtle perpendicular curve offset so edges separate cleanly
      const cx = mx - (dy / len) * 22;
      const cy = my + (dx / len) * 22;

      const domainColor = CONCEPT_DOMAINS[a.domain]?.color || "#64748B";

      ctx.save();
      ctx.globalAlpha = isFocusEdge ? 0.72 : 0.14;
      ctx.strokeStyle = isFocusEdge ? domainColor : "#94A3B8";
      ctx.lineWidth = isFocusEdge && focusNode ? 2.2 : 1.35;
      ctx.beginPath();
      ctx.moveTo(p1.sx, p1.sy);
      ctx.quadraticCurveTo(cx, cy, p2.sx, p2.sy);
      ctx.stroke();

      // Relationship pill label at quadratic curve midpoint
      if (showEdgeLabels && (isFocusEdge || !focusNode)) {
        const lx = 0.25 * p1.sx + 0.5 * cx + 0.25 * p2.sx;
        const ly = 0.25 * p1.sy + 0.5 * cy + 0.25 * p2.sy;

        ctx.font = '500 10px "JetBrains Mono", monospace';
        const tw = ctx.measureText(e.label).width;
        const pw = tw + 12;
        const ph = 18;

        ctx.fillStyle = isFocusEdge && focusNode ? domainColor : "rgba(255, 255, 255, 0.92)";
        ctx.strokeStyle = isFocusEdge && focusNode ? domainColor : "rgba(17, 24, 39, 0.14)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(lx - pw / 2, ly - ph / 2, pw, ph, 9);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isFocusEdge && focusNode ? "#FFFFFF" : "#4B5563";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(e.label, lx, ly + 0.5);
      }
      ctx.restore();
    }

    // 2. Draw Concept Nodes (Icon + Title + Subtitle)
    for (const n of nodes) {
      if (!isNodeVisible(n)) continue;

      const { sx, sy } = toScreen(n.x, n.y);
      const domainMeta = CONCEPT_DOMAINS[n.domain];
      const isHighlighted = !activeSet || activeSet.has(n.id);
      const isActive = n === focusNode;

      ctx.save();
      ctx.globalAlpha = isHighlighted ? 1 : 0.22;

      const x0 = sx - n.w / 2;
      const y0 = sy - n.h / 2;

      // Drop shadow
      ctx.shadowColor = isActive ? "rgba(17, 24, 39, 0.22)" : "rgba(17, 24, 39, 0.08)";
      ctx.shadowBlur = isActive ? 22 : 12;
      ctx.shadowOffsetY = isActive ? 8 : 4;

      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.roundRect(x0, y0, n.w, n.h, 14);
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.lineWidth = isActive ? 2.2 : 1.2;
      ctx.strokeStyle = isActive ? domainMeta.color : "#E5E7EB";
      ctx.stroke();

      // Left Icon Badge Circle (hover target icon)
      const iconX = x0 + 24;
      const iconY = sy;
      ctx.fillStyle = domainMeta.badgeBg;
      ctx.beginPath();
      ctx.arc(iconX, iconY, n.iconR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = domainMeta.color;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.fillStyle = domainMeta.badgeInk;
      ctx.font = '600 12px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(n.icon, iconX, iconY + 0.5);

      // Node Title & Subtitle
      ctx.textAlign = "left";
      ctx.fillStyle = "#111827";
      ctx.font = '600 12.5px "Plus Jakarta Sans", sans-serif';
      const maxTextW = n.w - 56;
      const titleText =
        ctx.measureText(n.title).width > maxTextW
          ? n.title.slice(0, 18) + "…"
          : n.title;
      ctx.fillText(titleText, x0 + 48, sy - 7);

      ctx.fillStyle = "#6B7280";
      ctx.font = '400 10px "JetBrains Mono", monospace';
      const subText =
        ctx.measureText(n.subtitle).width > maxTextW
          ? n.subtitle.slice(0, 19) + "…"
          : n.subtitle;
      ctx.fillText(subText, x0 + 48, sy + 10);

      ctx.restore();
    }
  }

  /* --------------------------------------------------------------------------
   * SQUARE HOVER POPUP LOGIC (Short Intro + Empty Image Box)
   * -------------------------------------------------------------------------- */
  function updatePopup(node) {
    if (!popup) return;
    if (!node) {
      popup.hidden = true;
      return;
    }

    const domainMeta = CONCEPT_DOMAINS[node.domain];
    popupDomain.textContent = domainMeta.label;
    popupDomain.style.background = domainMeta.badgeBg;
    popupDomain.style.color = domainMeta.badgeInk;
    popupIcon.textContent = node.icon;
    popupIcon.style.borderColor = domainMeta.color;
    popupIcon.style.color = domainMeta.badgeInk;
    popupTitle.textContent = node.title;
    popupIntro.textContent = node.intro;

    if (node.image) {
      popupImageBox.innerHTML = `<img src="${node.image}" alt="${node.title}" class="popup-img" />`;
      popupImageBox.classList.add("has-image");
    } else {
      popupImageBox.innerHTML = `
        <div class="popup-empty-slot" data-image-slot="${node.id}">
          <span class="mono-label">IMAGE SLOT · ${node.id.toUpperCase()}</span>
          <span class="slot-sub">Empty box ready for figure</span>
        </div>`;
      popupImageBox.classList.remove("has-image");
    }

    popup.hidden = false;

    // Position square popup cleanly next to hovered node without clipping viewport
    const { sx, sy } = toScreen(node.x, node.y);
    const popupW = 310;
    const popupH = popup.offsetHeight || 310;
    const margin = 16;

    let left = sx + node.w * 0.5 + 16;
    if (left + popupW > width - margin) {
      left = sx - node.w * 0.5 - popupW - 16;
    }
    left = Math.max(margin, Math.min(width - popupW - margin, left));

    let top = sy - popupH * 0.5;
    top = Math.max(margin, Math.min(height - popupH - margin, top));

    popup.style.left = `${left}px`;
    popup.style.top = `${top}px`;
  }

  function findNodeAt(sx, sy) {
    const { wx, wy } = toWorld(sx, sy);
    for (let i = nodes.length - 1; i >= 0; i--) {
      const n = nodes[i];
      if (!isNodeVisible(n)) continue;
      if (
        wx >= n.x - n.w / 2 &&
        wx <= n.x + n.w / 2 &&
        wy >= n.y - n.h / 2 &&
        wy <= n.y + n.h / 2
      ) {
        return n;
      }
    }
    return null;
  }

  /* --------------------------------------------------------------------------
   * POINTER INTERACTIONS (HOVER POPUP, DRAG NODE, PAN CANVAS)
   * -------------------------------------------------------------------------- */
  canvas.addEventListener("pointerdown", (e) => {
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    pointerDownPos = { x: e.clientX, y: e.clientY };

    const hit = findNodeAt(sx, sy);
    if (hit) {
      draggedNode = hit;
      const { wx, wy } = toWorld(sx, sy);
      dragOffset = { x: hit.x - wx, y: hit.y - wy };
      canvas.style.cursor = "grabbing";
      canvas.setPointerCapture?.(e.pointerId);
    } else {
      isPanning = true;
      panStart = { x: e.clientX - pan.x, y: e.clientY - pan.y };
      canvas.style.cursor = "grabbing";
    }
  });

  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    if (draggedNode) {
      const { wx, wy } = toWorld(sx, sy);
      draggedNode.x = wx + dragOffset.x;
      draggedNode.y = wy + dragOffset.y;
      updatePopup(draggedNode);
      return;
    }

    if (isPanning) {
      pan.x = e.clientX - panStart.x;
      pan.y = e.clientY - panStart.y;
      if (pinnedNode) updatePopup(pinnedNode);
      return;
    }

    const hit = findNodeAt(sx, sy);
    if (hit !== hoveredNode) {
      hoveredNode = hit;
      canvas.style.cursor = hit ? "pointer" : "grab";
      updatePopup(hoveredNode || pinnedNode);
    } else if (hoveredNode) {
      updatePopup(hoveredNode);
    }
  });

  window.addEventListener("pointerup", (e) => {
    const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    if (draggedNode && moved < 6) {
      // Click toggles pin on that concept card
      pinnedNode = pinnedNode === draggedNode ? null : draggedNode;
      updatePopup(pinnedNode);
    } else if (isPanning && moved < 6) {
      pinnedNode = null;
      updatePopup(null);
    }
    draggedNode = null;
    isPanning = false;
    canvas.style.cursor = hoveredNode ? "pointer" : "grab";
  });

  canvas.addEventListener("pointerleave", () => {
    hoveredNode = null;
    if (!draggedNode) {
      updatePopup(pinnedNode);
    }
  });

  /* --------------------------------------------------------------------------
   * TOOLBAR FILTERS & REHEAT
   * -------------------------------------------------------------------------- */
  domainBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDomain = btn.dataset.domainFilter;
      domainBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      pinnedNode = null;
      updatePopup(null);
    });
  });

  searchInput?.addEventListener("input", (e) => {
    searchQuery = e.target.value;
  });

  labelsToggle?.addEventListener("click", () => {
    showEdgeLabels = !showEdgeLabels;
    labelsToggle.classList.toggle("is-active", showEdgeLabels);
    labelsToggle.setAttribute("aria-pressed", String(showEdgeLabels));
  });

  reheatBtn?.addEventListener("click", () => {
    pan = { x: 0, y: 0 };
    nodes.forEach((n) => {
      n.vx += (Math.random() - 0.5) * 18;
      n.vy += (Math.random() - 0.5) * 18;
    });
  });

  resize();
  window.addEventListener("resize", resize);

  function loop() {
    stepPhysics();
    draw();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}
