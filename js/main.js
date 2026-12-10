import {
  SITE_CONFIG,
  SLIDE_TINTS,
  QUIZ_QUESTIONS,
  REFERENCES_DATA,
} from "./content.config.js?v=20261210a";
import {
  createBandInversionVisualizer,
  createTopologyMorphVisualizer,
  getPropertyDiagramSVG,
} from "./visuals.js?v=20261208a";

/* ============================================================================
 * 1. HYDRATE MODULAR CONTENT FROM SITE_CONFIG
 * ============================================================================ */
function getByPath(obj, path) {
  return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), obj);
}

function hydrateContent() {
  document.title = SITE_CONFIG.meta.title;

  document.querySelectorAll("[data-bind]").forEach((el) => {
    const value = getByPath(SITE_CONFIG, el.dataset.bind);
    if (typeof value === "string") {
      el.innerHTML = value;
    }
  });

  // Top Bar: Two Primary Sections (Presentations & Concept Diagram)
  const navList = document.getElementById("nav-list");
  if (navList) {
    navList.innerHTML = SITE_CONFIG.meta.topNav
      .map(
        (item, i) => `
        <li>
          <a href="${item.href}" class="nav-link ${i === 0 ? "is-active" : ""}" ${
            item.scrollTo ? `data-scroll-to="${item.scrollTo}"` : ""
          }>
            <span>${item.label}</span>
          </a>
        </li>`
      )
      .join("");
  }

  // Hero Legend
  const legendEl = document.getElementById("hero-legend");
  if (legendEl) {
    legendEl.innerHTML = SITE_CONFIG.hero.legend
      .map(
        (item) => `
        <li class="hud-legend-item">
          <span class="dot dot--${item.color}" aria-hidden="true"></span>
          <span>${item.label}</span>
        </li>`
      )
      .join("");
  }

  // 2x3 Roadmap Overview Grid
  const roadmapGrid = document.getElementById("roadmap-grid");
  if (roadmapGrid) {
    roadmapGrid.innerHTML = SITE_CONFIG.roadmap
      .map(
        (item) => `
        <a href="${item.target}" class="roadmap-card" data-scroll-to="${item.target}">
          <div class="roadmap-card-top">
            <span class="roadmap-num">${item.index}</span>
            <span class="status-pill">${item.tag}</span>
          </div>
          <div>
            <h3 class="roadmap-title">${item.title}</h3>
            <p class="roadmap-sub">${item.subtitle}</p>
          </div>
          <p class="roadmap-summary">${item.summary}</p>
        </a>`
      )
      .join("");
  }

  // Section 01.3: Why They Matter Now
  const whyMatterGrid = document.getElementById("why-matter-grid");
  if (whyMatterGrid) {
    whyMatterGrid.innerHTML = SITE_CONFIG.intro.whyMatterCards
      .map(
        (card) => `
        <article class="concept-card">
          <div class="card-top">
            <span class="phase-badge">${card.metric}</span>
          </div>
          <h4 class="card-subtitle">${card.title}</h4>
          <p class="card-body">${card.body}</p>
        </article>`
      )
      .join("");
  }

  // Section 02.1: Conventional vs. Topological bullets
  const convList = document.getElementById("conventional-bullets");
  if (convList) {
    convList.innerHTML = SITE_CONFIG.coreConcept.cards.conventional.bulletPoints
      .map((pt) => `<li>${pt}</li>`)
      .join("");
  }
  const topoList = document.getElementById("topological-bullets");
  if (topoList) {
    topoList.innerHTML = SITE_CONFIG.coreConcept.cards.topological.bulletPoints
      .map((pt) => `<li>${pt}</li>`)
      .join("");
  }

  // Section 02.3: 3-Column Bento Grid
  const bentoGrid = document.getElementById("properties-bento-grid");
  if (bentoGrid) {
    bentoGrid.innerHTML = SITE_CONFIG.properties.cards
      .map(
        (card) => `
        <article class="bento-card">
          <div class="bento-diagram">${getPropertyDiagramSVG(card.id)}</div>
          <span class="mono-label">${card.tag}</span>
          <h4 class="card-subtitle">${card.title}</h4>
          <div class="formula-box">\\[${card.equation}\\]</div>
          <p class="card-body">${card.description}</p>
          <div class="bento-highlight">${card.highlight}</div>
        </article>`
      )
      .join("");
  }

  // Section 03.1: 5-Step Computational Pipeline
  const pipelineBar = document.getElementById("pipeline-bar");
  if (pipelineBar) {
    pipelineBar.innerHTML = SITE_CONFIG.pipeline
      .map(
        (p) => `
        <div class="pipeline-step">
          <span class="mono-index">STEP ${p.step}</span>
          <h4 class="pipeline-step-title">${p.title}</h4>
          <p class="pipeline-step-detail">${p.detail}</p>
        </div>`
      )
      .join("");
  }

  // Section 03.1: Materials Table
  const thead = document.getElementById("materials-thead");
  const tbody = document.getElementById("materials-tbody");
  if (thead && tbody) {
    thead.innerHTML = `<tr>${SITE_CONFIG.materials.tableHeaders
      .map((h) => `<th>${h}</th>`)
      .join("")}</tr>`;
    tbody.innerHTML = SITE_CONFIG.materials.rows
      .map(
        (row) => `
        <tr>
          <td>
            <span class="mat-formula">${row.formula}</span>
            <span class="mat-name">${row.name}</span>
          </td>
          <td class="mono-code">${row.dimension}</td>
          <td class="mono-code">${row.bandgap}</td>
          <td>${row.signature}</td>
          <td><span class="status-pill">${row.status}</span></td>
        </tr>`
      )
      .join("");
  }

  // Section 06.1: Key Takeaways
  const takeawaysList = document.getElementById("takeaways-list");
  if (takeawaysList) {
    takeawaysList.innerHTML = SITE_CONFIG.summary.takeaways
      .map((item) => `<li>${item}</li>`)
      .join("");
  }

  // Dedicated References Footer Section
  renderReferences();
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderReferenceCitation(ref) {
  if (ref.source) {
    const sourceHtml = `<span class="reference-source">${escapeHtml(ref.source)}</span>`;
    const titleHtml = ref.title ? ` — <em>${escapeHtml(ref.title)}</em>` : "";
    return `${sourceHtml}${titleHtml}`;
  }

  const parts = [];
  if (ref.authors) {
    parts.push(`<span class="reference-authors">${escapeHtml(ref.authors)}</span>`);
    if (ref.year) parts.push(`<span class="reference-year">(${escapeHtml(ref.year)}).</span>`);
    if (ref.title) parts.push(`<em class="reference-title">${escapeHtml(ref.title)}</em>`);
  } else {
    if (ref.title) parts.push(`<em class="reference-title">${escapeHtml(ref.title)}</em>`);
    if (ref.year) parts.push(`<span class="reference-year">(${escapeHtml(ref.year)}).</span>`);
  }
  if (ref.venue) parts.push(`<span class="reference-venue">${escapeHtml(ref.venue)}</span>`);
  return parts.join(" ");
}

function renderReferences() {
  const container = document.getElementById("references-groups");
  const countLabel = document.getElementById("references-count-label");
  if (!container || !Array.isArray(REFERENCES_DATA)) return;

  if (countLabel) {
    countLabel.textContent = `${REFERENCES_DATA.length} Sources`;
  }

  const groups = [];
  const seenKeys = new Set();

  REFERENCES_DATA.forEach((ref) => {
    const dedupKey = (ref.url || `${ref.source || ref.authors || ""}|${ref.title || ""}|${ref.year || ""}`).toLowerCase();
    if (seenKeys.has(dedupKey)) return;
    seenKeys.add(dedupKey);

    const cat = ref.category || "References";
    let group = groups.find((g) => g.category === cat);
    if (!group) {
      group = { category: cat, items: [] };
      groups.push(group);
    }
    group.items.push(ref);
  });

  let runningIndex = 0;
  container.innerHTML = groups
    .map((group) => {
      const rowsHtml = group.items
        .map((ref) => {
          runningIndex += 1;
          const numStr = String(runningIndex).padStart(2, "0");
          const citationHtml = renderReferenceCitation(ref);
          const linkHtml = ref.url
            ? `<a class="reference-link" href="${escapeHtml(
                ref.url
              )}" target="_blank" rel="noopener noreferrer">${escapeHtml(
                ref.url
              )} <span class="reference-ext" aria-hidden="true">↗</span></a>`
            : "";

          return `
            <li class="reference-row">
              <span class="reference-num">${numStr}</span>
              <div class="reference-content">
                <div class="reference-citation">${citationHtml}</div>
                ${linkHtml}
              </div>
            </li>`;
        })
        .join("");

      return `
        <div class="references-group" role="region" aria-label="${escapeHtml(group.category)}">
          <div class="references-group-head">
            <h3 class="references-group-title">${escapeHtml(group.category)}</h3>
            <span class="mono-code">${group.items.length}</span>
          </div>
          <ol class="references-ordered-list">
            ${rowsHtml}
          </ol>
        </div>`;
    })
    .join("");
}

/* ============================================================================
 * 2. KATEX MATH RENDERING
 * ============================================================================ */
function renderMath(retries = 12) {
  if (typeof window.renderMathInElement === "function") {
    window.renderMathInElement(document.body, {
      delimiters: [
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false },
      ],
      throwOnError: false,
    });
  } else if (retries > 0) {
    setTimeout(() => renderMath(retries - 1), 150);
  }
}

/* ============================================================================
 * 3. INTERACTIVE PHYSICS WIDGETS (HERO 3D, TOPOLOGY ANALOGY, BAND INVERSION, BANDS)
 * ============================================================================ */
function setupInteractiveWidgets() {
  // Cover / Hero 3D Topological Insulator Slab
  let hero3D = { setSpinFilter: () => {} };
  const hero3DContainer = document.getElementById("hero-3d-container");
  if (hero3DContainer) {
    import("./hero-3d.js?v=20261207e")
      .then((mod) => {
        hero3D = mod.initHero3DSlab(hero3DContainer);
      })
      .catch((err) => console.warn("Hero 3D slab failed to initialize:", err));
  }

  document.querySelectorAll("[data-spin-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-spin-filter]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      hero3D.setSpinFilter(btn.dataset.spinFilter);
    });
  });

  // Section 01.2: Topology Analogy (Sphere -> Mug/Donut -> BZ Torus)
  const topologyMorph = createTopologyMorphVisualizer(
    document.getElementById("topology-morph-canvas")
  );
  const morphFill = document.getElementById("morph-progress-fill");
  const morphReadout = document.getElementById("morph-stage-readout");
  const stagePills = document.querySelectorAll(".stage-pill");
  const stageCards = document.querySelectorAll("[data-stage-card]");

  function setAnalogyStage(idx) {
    const progressTargets = [0.16, 0.52, 0.88];
    const labels = [
      "g = 0 · Continuous Deformation",
      "g = 1 · Mug ↔ Donut Homeomorphism",
      "BZ Torus · Quantized Chern / Z₂",
    ];
    const p = progressTargets[idx] ?? 0.16;
    topologyMorph.setProgress(p);
    if (morphFill) morphFill.style.width = `${Math.round(p * 100)}%`;
    if (morphReadout) morphReadout.textContent = labels[idx] || labels[0];
    stagePills.forEach((pill, i) => pill.classList.toggle("is-active", i === idx));
    stageCards.forEach((card, i) => card.classList.toggle("is-current", i === idx));
  }

  stagePills.forEach((pill) => {
    pill.addEventListener("click", () => setAnalogyStage(Number(pill.dataset.stage)));
  });
  stageCards.forEach((card) => {
    card.addEventListener("click", () => setAnalogyStage(Number(card.dataset.stageCard)));
  });
  setAnalogyStage(0);

  // Section 02.1: Band Inversion Slider & Cards
  const slider = document.getElementById("band-inversion-slider");
  const readout = document.getElementById("inversion-readout");
  const convCard = document.getElementById("card-conventional");
  const topoCard = document.getElementById("card-topological");
  const presets = document.querySelectorAll(".scale-preset");
  const bandVisualizer = createBandInversionVisualizer(
    document.getElementById("band-inversion-canvas")
  );

  function updateMassState(m) {
    const val = Number(m);
    bandVisualizer.setMass(val);

    let phaseText = "Critical Dirac Point · Gap Closed";
    if (val > 0.05) phaseText = "Trivial Insulator · ν = 0";
    else if (val < -0.05) phaseText = "Inverted · Topological ν = 1";

    if (readout) readout.textContent = `m = ${val.toFixed(2)} (${phaseText})`;

    if (convCard && topoCard) {
      convCard.classList.toggle("is-emphasized", val > 0.05);
      convCard.classList.toggle("is-dimmed", val < -0.05);
      topoCard.classList.toggle("is-emphasized", val < -0.05);
      topoCard.classList.toggle("is-dimmed", val > 0.05);
    }

    presets.forEach((p) => {
      const pm = Number(p.dataset.mass);
      const isActive =
        (pm > 0 && val > 0.3) ||
        (pm === 0 && Math.abs(val) <= 0.1) ||
        (pm < 0 && val < -0.3);
      p.classList.toggle("is-active", isActive);
    });
  }

  if (slider) {
    slider.addEventListener("input", (e) => updateMassState(e.target.value));
    presets.forEach((btn) => {
      btn.addEventListener("click", () => {
        slider.value = btn.dataset.mass;
        updateMassState(btn.dataset.mass);
      });
    });
    updateMassState(slider.value);
  }
}

/* ============================================================================
 * 4. LENIS + GSAP SCROLL CHOREOGRAPHY (TOP PINCH WARP OVER HERO)
 * ============================================================================ */
function setupScrollChoreography() {
  const progressBar = document.getElementById("scroll-progress-bar");
  const heroWarpFrame = document.getElementById("hero-warp-frame");
  const heroStage = document.getElementById("hero-pin-stage");
  const overlapSection = document.getElementById("roadmap-overview");

  let lenis = null;
  if (typeof window.Lenis === "function") {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
  }

  const hasGSAP =
    typeof window.gsap === "object" && typeof window.ScrollTrigger === "function";

  if (hasGSAP) {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    // Top Pinch / Perspective Warp on Outgoing Cover Hero
    if (heroWarpFrame && overlapSection) {
      gsap.to(heroWarpFrame, {
        scaleX: 0.9,
        scaleY: 0.93,
        rotateX: 4.5,
        transformPerspective: 1400,
        borderRadius: "28px",
        filter: "brightness(0.72)",
        ease: "none",
        scrollTrigger: {
          trigger: overlapSection,
          start: "top bottom",
          end: "top top",
          scrub: true,
        },
      });
    }
  } else {
    if (lenis) {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
    window.addEventListener(
      "scroll",
      () => {
        if (!heroWarpFrame || !overlapSection) return;
        const rect = overlapSection.getBoundingClientRect();
        const t = Math.max(0, Math.min(1, 1 - rect.top / window.innerHeight));
        const sx = 1 - t * 0.1;
        const sy = 1 - t * 0.07;
        heroWarpFrame.style.transform = `perspective(1400px) rotateX(${t * 4.5}deg) scale(${sx}, ${sy})`;
        heroWarpFrame.style.borderRadius = `${t * 28}px`;
      },
      { passive: true }
    );
  }

  function updateScrollChrome() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
    if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;

    const heroHeight = heroStage ? heroStage.offsetHeight * 0.82 : window.innerHeight * 0.8;
    document.body.classList.toggle("is-at-hero", scrollTop < heroHeight);
  }

  window.addEventListener("scroll", updateScrollChrome, { passive: true });
  updateScrollChrome();

  function scrollToTarget(target) {
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.0 });
    } else if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else {
      const el = typeof target === "string" ? document.querySelector(target) : target;
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  document.querySelectorAll("[data-scroll-to]").forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToTarget(anchor.getAttribute("data-scroll-to"));
    });
  });

  return { scrollToTarget };
}

/* ============================================================================
 * 5. PRESENTATION MODE, SLIDE TINTS & SUBSECTION BREADCRUMB TRACKER
 * ============================================================================ */
function setupPresentationAndTints(scrollToTarget) {
  const sections = Array.from(document.querySelectorAll("section[data-section]"));
  const toggleBtn = document.getElementById("presentation-toggle");
  const slideControls = document.getElementById("slide-controls");
  const slideCounter = document.getElementById("slide-counter");
  const prevBtn = document.getElementById("prev-slide-btn");
  const nextBtn = document.getElementById("next-slide-btn");
  const navLinks = document.querySelectorAll(".nav-link");
  const breadcrumbText = document.getElementById("talk-breadcrumb-text");

  let isPresentationMode = false;
  let currentIndex = 0;

  function setActiveSection(idx) {
    currentIndex = Math.max(0, Math.min(sections.length - 1, idx));
    const displayNum = String(currentIndex + 1).padStart(2, "0");
    const totalNum = String(sections.length).padStart(2, "0");
    if (slideCounter) slideCounter.textContent = `${displayNum} / ${totalNum}`;

    const secEl = sections[currentIndex];
    const secKey = secEl?.dataset.section || "cover";
    const edgeTint = SLIDE_TINTS[secKey] || SLIDE_TINTS.cover;
    document.documentElement.style.setProperty("--edge-tint", edgeTint);

    if (breadcrumbText && secEl?.dataset.talkLabel) {
      breadcrumbText.textContent = secEl.dataset.talkLabel;
    }

    // Highlight top nav ("Presentations" active on presentation page)
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("is-active", href === "#roadmap-overview");
    });
  }

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = sections.indexOf(entry.target);
          if (idx !== -1) setActiveSection(idx);
        }
      });
    },
    { threshold: 0.2, rootMargin: "-15% 0px -35% 0px" }
  );
  sections.forEach((sec) => sectionObserver.observe(sec));
  setActiveSection(0);

  // Fine-grained subsection tracker for the bottom-left mini-indicator
  const subsections = Array.from(document.querySelectorAll("[data-subsection]"));
  const subnavPills = Array.from(document.querySelectorAll(".subnav-pill"));
  const subObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (breadcrumbText) {
            breadcrumbText.textContent = entry.target.dataset.subsection;
          }
          const id = `#${entry.target.id}`;
          subnavPills.forEach((pill) =>
            pill.classList.toggle("is-active", pill.getAttribute("href") === id)
          );
        }
      });
    },
    { threshold: 0.25, rootMargin: "-20% 0px -45% 0px" }
  );
  subsections.forEach((sub) => subObserver.observe(sub));

  function goToSlide(idx) {
    const clamped = Math.max(0, Math.min(sections.length - 1, idx));
    setActiveSection(clamped);
    scrollToTarget(sections[clamped]);
  }

  function togglePresentationMode(force) {
    isPresentationMode = typeof force === "boolean" ? force : !isPresentationMode;
    document.body.classList.toggle("is-presentation-mode", isPresentationMode);
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(isPresentationMode));
      const label = toggleBtn.querySelector(".toggle-label");
      if (label) label.textContent = isPresentationMode ? "Focus Mode On" : "Presentation Mode";
    }
    if (slideControls) slideControls.hidden = !isPresentationMode;
  }

  toggleBtn?.addEventListener("click", () => togglePresentationMode());
  prevBtn?.addEventListener("click", () => goToSlide(currentIndex - 1));
  nextBtn?.addEventListener("click", () => goToSlide(currentIndex + 1));

  window.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    if (e.key === "p" || e.key === "P") {
      e.preventDefault();
      togglePresentationMode();
      return;
    }

    if (!isPresentationMode) return;

    if (e.key === "ArrowDown" || e.key === "PageDown") {
      e.preventDefault();
      goToSlide(currentIndex + 1);
    } else if (e.key === "ArrowUp" || e.key === "PageUp") {
      e.preventDefault();
      goToSlide(currentIndex - 1);
    } else if (e.key === "Escape") {
      togglePresentationMode(false);
    }
  });
}

/* ============================================================================
 * 6. BI2SE3 Z2 & CRYSTAL INTERACTIVE VISUALIZERS (SECTIONS 02.2 & 03.1)
 * ============================================================================ */
async function setupBi2Se3Visualizers() {
  const modeBtns = document.querySelectorAll("[data-crystal-mode]");
  const copyBulk = document.getElementById("z2-copy-bulk");
  const copySurface = document.getElementById("z2-copy-surface");
  const planeBtns = document.querySelectorAll("[data-bz-plane]");
  const crossingsBadge = document.getElementById("wcc-crossings-badge");
  const refSlider = document.getElementById("wcc-ref-slider");
  const outputToggle = document.getElementById("wcc-output-toggle");
  const wccInteractiveWrap = document.getElementById("wcc-interactive-wrap");
  const wccActualWrap = document.getElementById("wcc-actual-wrap");
  const wccActualImg = document.getElementById("wcc-actual-img");
  const wccActualFallback = document.getElementById("wcc-actual-fallback");

  if (wccActualImg && wccActualFallback) {
    const showFallback = () => {
      wccActualImg.hidden = true;
      wccActualFallback.hidden = false;
    };
    const showImage = () => {
      wccActualImg.hidden = false;
      wccActualFallback.hidden = true;
    };
    wccActualImg.addEventListener("error", showFallback);
    wccActualImg.addEventListener("load", showImage);
    if (wccActualImg.complete && wccActualImg.naturalWidth === 0) {
      showFallback();
    }
  }

  let crystalViewer = { setMode: () => {} };
  let profileCanvas = { setMode: () => {} };
  let bzViewer = { setPlane: () => {} };
  let wccTester = { setPlane: () => {}, setRefY: () => {} };

  try {
    const mod = await import("./bi2se3-z2.js?v=20261207e");;

    crystalViewer = mod.initBi2Se3CrystalViewer(
      document.getElementById("bi2se3-three-container")
    );
    profileCanvas = mod.initBi2Se3ProfileCanvas(
      document.getElementById("bi2se3-profile-canvas")
    );

    const selectPlane = (planeId) => {
      bzViewer.setPlane(planeId);
      wccTester.setPlane(planeId);
      planeBtns.forEach((btn) =>
        btn.classList.toggle("is-active", btn.dataset.bzPlane === planeId)
      );
    };

    bzViewer = mod.initBrillouinPlaneViewer(
      document.getElementById("bz-three-container"),
      selectPlane
    );

    wccTester = mod.initWccFlowTester(
      document.getElementById("wcc-flow-canvas"),
      ({ count, isOdd, refY }) => {
        if (refSlider && document.activeElement !== refSlider) {
          refSlider.value = refY.toFixed(2);
        }
        if (crossingsBadge) {
          const parityText = isOdd ? "Odd → Z₂ = 1" : "Even → Z₂ = 0";
          crossingsBadge.textContent = `Crossings: ${count} (${parityText})`;
          crossingsBadge.classList.toggle("is-even", !isOdd);
        }
      }
    );

    planeBtns.forEach((btn) => {
      btn.addEventListener("click", () => selectPlane(btn.dataset.bzPlane));
    });
  } catch (err) {
    console.warn("Bi2Se3 Three.js module failed to initialize:", err);
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.crystalMode;
      modeBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.crystalMode === mode));
      if (copyBulk) copyBulk.hidden = mode !== "bulk";
      if (copySurface) copySurface.hidden = mode !== "surface";
      crystalViewer.setMode(mode);
      profileCanvas.setMode(mode);
    });
  });

  refSlider?.addEventListener("input", (e) => {
    wccTester.setRefY(e.target.value);
  });

  outputToggle?.addEventListener("click", () => {
    const showingActual = outputToggle.getAttribute("aria-pressed") === "true";
    const nextState = !showingActual;
    outputToggle.setAttribute("aria-pressed", String(nextState));
    outputToggle.textContent = nextState
      ? "Back to Interactive WCC"
      : "View Actual Z2Pack Output";
    if (wccInteractiveWrap) wccInteractiveWrap.hidden = nextState;
    if (wccActualWrap) wccActualWrap.hidden = !nextState;
  });
}

/* ============================================================================
 * 7. INTERACTIVE AUDIENCE QUIZ (SECTION 06 · 6.2)
 * ============================================================================ */
function setupQuiz() {
  const progressLabel = document.getElementById("quiz-progress-label");
  const scorePill = document.getElementById("quiz-score-pill");
  const questionEl = document.getElementById("quiz-question");
  const optionsEl = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("quiz-feedback");
  const feedbackStatus = document.getElementById("quiz-feedback-status");
  const feedbackText = document.getElementById("quiz-feedback-text");
  const prevBtn = document.getElementById("quiz-prev-btn");
  const nextBtn = document.getElementById("quiz-next-btn");
  const resetBtn = document.getElementById("quiz-reset-btn");

  if (!questionEl || !optionsEl || !QUIZ_QUESTIONS.length) return;

  let qIndex = 0;
  const selections = new Array(QUIZ_QUESTIONS.length).fill(null);

  function getScore() {
    return selections.reduce(
      (sum, sel, idx) => sum + (sel === QUIZ_QUESTIONS[idx].answerIndex ? 1 : 0),
      0
    );
  }

  function renderQuiz() {
    const q = QUIZ_QUESTIONS[qIndex];
    const selected = selections[qIndex];
    const answered = selected !== null;

    if (progressLabel) {
      progressLabel.textContent = `QUESTION ${qIndex + 1} OF ${QUIZ_QUESTIONS.length}`;
    }
    if (scorePill) {
      scorePill.textContent = `Score: ${getScore()} / ${QUIZ_QUESTIONS.length}`;
    }
    questionEl.textContent = q.question;

    optionsEl.innerHTML = q.options
      .map((opt, idx) => {
        let cls = "quiz-option";
        if (answered) {
          if (idx === q.answerIndex) cls += " is-correct";
          else if (idx === selected) cls += " is-wrong";
        }
        return `
          <button
            type="button"
            class="${cls}"
            data-quiz-option="${idx}"
            ${answered ? "disabled" : ""}
          >
            <strong>${String.fromCharCode(65 + idx)}.</strong> ${opt}
          </button>`;
      })
      .join("");

    optionsEl.querySelectorAll("[data-quiz-option]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (selections[qIndex] !== null) return;
        selections[qIndex] = Number(btn.dataset.quizOption);
        renderQuiz();
      });
    });

    if (feedbackEl && feedbackStatus && feedbackText) {
      feedbackEl.hidden = !answered;
      if (answered) {
        const correct = selected === q.answerIndex;
        feedbackStatus.textContent = correct ? "✓ CORRECT" : "✕ NOT QUITE";
        feedbackStatus.classList.toggle("is-wrong", !correct);
        feedbackText.textContent = q.explanation;
      }
    }

    if (prevBtn) prevBtn.disabled = qIndex === 0;
    if (nextBtn) {
      nextBtn.textContent =
        qIndex === QUIZ_QUESTIONS.length - 1 ? "Review First →" : "Next Question →";
    }
  }

  prevBtn?.addEventListener("click", () => {
    if (qIndex > 0) {
      qIndex -= 1;
      renderQuiz();
    }
  });

  nextBtn?.addEventListener("click", () => {
    qIndex = (qIndex + 1) % QUIZ_QUESTIONS.length;
    renderQuiz();
  });

  resetBtn?.addEventListener("click", () => {
    selections.fill(null);
    qIndex = 0;
    renderQuiz();
  });

  renderQuiz();
}

/* ============================================================================
 * 8. INTERACTIVE EXPANDERS & SECTION 03 / 04 TAB CONTROLLERS
 * ============================================================================ */
function setupCharacteristicExpandAll() {
  const toggleBtn = document.getElementById("toggle-all-characteristics");
  const detailsList = document.querySelectorAll("#characteristics-bento .characteristic-more");
  if (!toggleBtn || !detailsList.length) return;

  toggleBtn.addEventListener("click", () => {
    const nextOpen = toggleBtn.getAttribute("aria-pressed") !== "true";
    detailsList.forEach((d) => {
      d.open = nextOpen;
    });
    toggleBtn.setAttribute("aria-pressed", String(nextOpen));
    toggleBtn.textContent = nextOpen ? "Collapse Full Text" : "Expand Full Text";
  });
}

function setupTypeTabs() {
  const tabBtns = document.querySelectorAll("[data-type-tab]");
  const panels = document.querySelectorAll("[data-type-panel]");
  if (!tabBtns.length || !panels.length) return;

  function applyTypeTab(tabKey) {
    tabBtns.forEach((btn) => {
      const active = btn.dataset.typeTab === tabKey;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    panels.forEach((panel) => {
      panel.hidden = tabKey !== "all" && panel.dataset.typePanel !== tabKey;
    });
    window.ScrollTrigger?.refresh?.();
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyTypeTab(btn.dataset.typeTab));
  });

  // Ensure clicking "Bi2Se3 DFT Explorer" subnav pill activates Topological Insulators tab if hidden
  document.querySelector('[data-scroll-to="#bi2se3-explorer"]')?.addEventListener("click", () => {
    const tiPanel = document.querySelector('[data-type-panel="ti"]');
    if (tiPanel?.hidden) applyTypeTab("ti");
  });
}

function setupApplicationTabs() {
  const tabBtns = document.querySelectorAll("[data-app-tab]");
  const panels = document.querySelectorAll("[data-app-panel]");
  if (!tabBtns.length || !panels.length) return;

  function applyAppTab(tabKey) {
    tabBtns.forEach((btn) => {
      const active = btn.dataset.appTab === tabKey;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    panels.forEach((panel) => {
      panel.hidden = tabKey !== "all" && panel.dataset.appPanel !== tabKey;
    });
    window.ScrollTrigger?.refresh?.();
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyAppTab(btn.dataset.appTab));
  });

  // If user clicks a Section 04 subnav pill while filtered, switch to All so target is visible
  document.querySelectorAll('#section-04 .subnav-pill').forEach((pill) => {
    pill.addEventListener("click", () => {
      const targetId = pill.getAttribute("href")?.slice(1);
      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (targetEl?.hidden) applyAppTab("all");
    });
  });
}

/* ============================================================================
 * BOOTSTRAP
 * ============================================================================ */
function boot() {
  hydrateContent();
  renderMath();
  setupInteractiveWidgets();
  const { scrollToTarget } = setupScrollChoreography();
  setupPresentationAndTints(scrollToTarget);
  setupBi2Se3Visualizers();
  setupQuiz();
  setupCharacteristicExpandAll();
  setupTypeTabs();
  setupApplicationTabs();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
