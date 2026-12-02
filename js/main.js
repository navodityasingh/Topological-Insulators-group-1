import { SITE_CONFIG } from "./content.config.js";
import {
  initHeroLattice,
  createBandInversionVisualizer,
  createTopologyMorphVisualizer,
  getPropertyDiagramSVG,
} from "./visuals.js";

/* ============================================================================
 * 1. HYDRATE MODULAR CONTENT FROM SITE_CONFIG
 * ============================================================================ */
function getByPath(obj, path) {
  return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), obj);
}

function hydrateContent() {
  document.title = SITE_CONFIG.meta.title;

  // Bind [data-bind="dot.path"] elements
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const value = getByPath(SITE_CONFIG, el.dataset.bind);
    if (typeof value === "string") {
      el.innerHTML = value;
    }
  });

  // Top Navigation Links
  const navList = document.getElementById("nav-list");
  if (navList) {
    navList.innerHTML = SITE_CONFIG.meta.navLinks
      .map(
        (link, i) => `
        <li>
          <a href="#${link.id}" class="nav-link ${i === 0 ? "is-active" : ""}" data-scroll-to="#${link.id}">
            <span class="nav-index">${link.index}</span>
            <span>${link.label}</span>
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

  // Section 02: Bullet lists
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

  // Section 03: Horizontal Invariants Stage Cards
  const stagesStrip = document.getElementById("invariants-cards-strip");
  if (stagesStrip) {
    stagesStrip.innerHTML = SITE_CONFIG.invariants.stages
      .map(
        (stage, idx) => `
        <article class="invariant-stage-card ${idx === 0 ? "is-current" : ""}" data-stage-card="${idx}">
          <div>
            <span class="mono-label">${stage.step}</span>
            <h3 class="card-title">${stage.title}</h3>
            <p class="card-body">${stage.body}</p>
          </div>
          <div class="formula-box">\\[${stage.formula}\\]</div>
          <p class="stage-note">${stage.note}</p>
        </article>`
      )
      .join("");
  }

  // Section 04: 3-Column Bento Grid
  const bentoGrid = document.getElementById("properties-bento-grid");
  if (bentoGrid) {
    bentoGrid.innerHTML = SITE_CONFIG.properties.cards
      .map(
        (card) => `
        <article class="bento-card">
          <div class="bento-diagram">${getPropertyDiagramSVG(card.id)}</div>
          <span class="mono-label">${card.tag}</span>
          <h3 class="card-title">${card.title}</h3>
          <div class="formula-box">\\[${card.equation}\\]</div>
          <p class="card-body">${card.description}</p>
          <div class="bento-highlight">${card.highlight}</div>
        </article>`
      )
      .join("");
  }

  // Section 05: Materials Table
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

  // Section 06: Outlook Pillars & Q&A Prompts
  const outlookGrid = document.getElementById("outlook-grid");
  if (outlookGrid) {
    outlookGrid.innerHTML = SITE_CONFIG.outlook.pillars
      .map(
        (item) => `
        <article class="outlook-card">
          <div class="outlook-card-top">
            <span class="mono-index">${item.index}</span>
            <span class="status-pill">${item.tag}</span>
          </div>
          <h3 class="card-title">${item.title}</h3>
          <p class="card-body">${item.description}</p>
        </article>`
      )
      .join("");
  }

  const qaList = document.getElementById("qa-list");
  if (qaList) {
    qaList.innerHTML = SITE_CONFIG.outlook.qaPrompt.questions
      .map((q) => `<li>${q}</li>`)
      .join("");
  }
}

/* ============================================================================
 * 2. KATEX MATH RENDERING (WITH DEFERRED RETRY)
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
 * 3. INTERACTIVE PHYSICS WIDGETS
 * ============================================================================ */
function setupInteractiveWidgets() {
  // Hero Lattice Controls
  const heroLattice = initHeroLattice(document.getElementById("hero-lattice-canvas"));
  document.querySelectorAll("[data-spin-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-spin-filter]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      heroLattice.setSpinFilter(btn.dataset.spinFilter);
    });
  });

  // Section 02: Band Inversion Slider & Split Card Emphasis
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

    if (readout) {
      readout.textContent = `m = ${val.toFixed(2)} (${phaseText})`;
    }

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
 * 4. LENIS + GSAP SCROLL CHOREOGRAPHY (TOP PINCH WARP & HORIZONTAL TRACK)
 * ============================================================================ */
function setupScrollChoreography() {
  const progressBar = document.getElementById("scroll-progress-bar");
  const heroWarpFrame = document.getElementById("hero-warp-frame");
  const heroStage = document.getElementById("hero-pin-stage");
  const section02 = document.getElementById("section-02");

  const topologyMorph = createTopologyMorphVisualizer(
    document.getElementById("topology-morph-canvas")
  );
  const morphFill = document.getElementById("morph-progress-fill");
  const morphReadout = document.getElementById("morph-stage-readout");
  const stagePills = document.querySelectorAll(".stage-pill");
  const stageCards = document.querySelectorAll("[data-stage-card]");

  function updateStageUI(p) {
    if (morphFill) morphFill.style.width = `${Math.round(p * 100)}%`;
    const activeStage = p < 0.36 ? 0 : p < 0.72 ? 1 : 2;
    const labels = [
      "g = 0 · Continuous Deformation",
      "g = 1 · Mug ↔ Donut Homeomorphism",
      "BZ Torus · Quantized Chern / Z₂",
    ];
    if (morphReadout) morphReadout.textContent = labels[activeStage];

    stagePills.forEach((pill, i) => pill.classList.toggle("is-active", i === activeStage));
    stageCards.forEach((card, i) => card.classList.toggle("is-current", i === activeStage));
  }

  // Smooth scrolling via Lenis (if loaded)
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

  let invariantsST = null;

  if (hasGSAP) {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }

    // 4A. Top Pinch / Perspective Warp on Outgoing Hero Section
    if (heroWarpFrame && heroStage && section02) {
      gsap.to(heroWarpFrame, {
        scaleX: 0.9,
        scaleY: 0.93,
        rotateX: 4.5,
        transformPerspective: 1400,
        borderRadius: "28px",
        filter: "brightness(0.72)",
        ease: "none",
        scrollTrigger: {
          trigger: section02,
          start: "top bottom",
          end: "top top",
          scrub: true,
        },
      });
    }

    // 4B. Section 03: Horizontal Scroll-Triggered Sequence (Desktop)
    const pinEl = document.getElementById("invariants-pin");
    const trackEl = document.getElementById("invariants-track");
    if (pinEl && trackEl) {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 821px)", () => {
        const getScrollDistance = () =>
          Math.max(0, trackEl.scrollWidth - window.innerWidth + 48);

        const tween = gsap.to(trackEl, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinEl,
            start: "top top",
            end: () => `+=${Math.max(900, getScrollDistance() * 1.15)}`,
            pin: true,
            scrub: 0.85,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              topologyMorph.setProgress(self.progress);
              updateStageUI(self.progress);
            },
          },
        });
        invariantsST = tween.scrollTrigger;
        return () => {
          invariantsST = null;
        };
      });
    }
  } else {
    // Graceful fallback if GSAP/Lenis CDN unavailable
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
        if (!heroWarpFrame || !section02) return;
        const rect = section02.getBoundingClientRect();
        const t = Math.max(0, Math.min(1, 1 - rect.top / window.innerHeight));
        const sx = 1 - t * 0.1;
        const sy = 1 - t * 0.07;
        heroWarpFrame.style.transform = `perspective(1400px) rotateX(${t * 4.5}deg) scale(${sx}, ${sy})`;
        heroWarpFrame.style.borderRadius = `${t * 28}px`;
      },
      { passive: true }
    );
  }

  // Clickable stage pills in Section 03 (works both as manual scrubber & scroll jump)
  stagePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const idx = Number(pill.dataset.stage);
      const targetProgress = idx === 0 ? 0.12 : idx === 1 ? 0.52 : 0.88;
      if (invariantsST) {
        const targetY =
          invariantsST.start + (invariantsST.end - invariantsST.start) * targetProgress;
        scrollToTarget(targetY);
      } else {
        topologyMorph.setProgress(targetProgress);
        updateStageUI(targetProgress);
      }
    });
  });

  // Scroll Progress Bar + Header Dark/Light Detection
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

  // Unified smooth scroll helper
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

  // Anchor clicks
  document.querySelectorAll("[data-scroll-to]").forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToTarget(anchor.getAttribute("data-scroll-to"));
    });
  });

  return { scrollToTarget };
}

/* ============================================================================
 * 5. PRESENTATION FOCUS MODE & SECTION SLIDE SNAP NAVIGATION
 * ============================================================================ */
function setupPresentationMode(scrollToTarget) {
  const sections = Array.from(document.querySelectorAll("section[data-section]"));
  const toggleBtn = document.getElementById("presentation-toggle");
  const slideControls = document.getElementById("slide-controls");
  const slideCounter = document.getElementById("slide-counter");
  const prevBtn = document.getElementById("prev-slide-btn");
  const nextBtn = document.getElementById("next-slide-btn");
  const navLinks = document.querySelectorAll(".nav-link");

  let isPresentationMode = false;
  let currentIndex = 0;

  function setActiveSection(idx) {
    currentIndex = Math.max(0, Math.min(sections.length - 1, idx));
    const displayNum = String(currentIndex + 1).padStart(2, "0");
    const totalNum = String(sections.length).padStart(2, "0");
    if (slideCounter) slideCounter.textContent = `${displayNum} / ${totalNum}`;

    navLinks.forEach((link, i) => link.classList.toggle("is-active", i === currentIndex));
  }

  // Track visible section via IntersectionObserver
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = sections.indexOf(entry.target);
          if (idx !== -1) setActiveSection(idx);
        }
      });
    },
    { threshold: 0.35 }
  );
  sections.forEach((sec) => observer.observe(sec));
  setActiveSection(0);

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
    if (slideControls) {
      slideControls.hidden = !isPresentationMode;
    }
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
 * 6. BI2SE3 Z2 INVARIANT MODULE (3D CRYSTAL + k-SPACE PLANES + WCC FLOW)
 * ============================================================================ */
async function setupBi2Se3Z2Module() {
  const tabBtns = document.querySelectorAll("[data-z2-tab]");
  const panels = document.querySelectorAll("[data-z2-panel]");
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

  // Graceful image fallback if z2_wcc.png is not yet placed in the workspace
  if (wccActualImg && wccActualFallback) {
    wccActualImg.addEventListener("error", () => {
      wccActualImg.hidden = true;
      wccActualFallback.hidden = false;
    });
    wccActualImg.addEventListener("load", () => {
      wccActualImg.hidden = false;
      wccActualFallback.hidden = true;
    });
  }

  let crystalViewer = { setMode: () => {} };
  let profileCanvas = { setMode: () => {} };
  let bzViewer = { setPlane: () => {} };
  let wccTester = { setPlane: () => {}, setRefY: () => {} };

  try {
    const mod = await import("./bi2se3-z2.js");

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

  // Tab switching
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.z2Tab;
      tabBtns.forEach((b) => {
        const active = b.dataset.z2Tab === target;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      panels.forEach((p) => {
        p.hidden = p.dataset.z2Panel !== target;
      });
      window.dispatchEvent(new Event("resize"));
    });
  });

  // Tab 1: Bulk Insulator vs Surface Conduction toggle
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

  // Tab 2: WCC Reference Line slider
  refSlider?.addEventListener("input", (e) => {
    wccTester.setRefY(e.target.value);
  });

  // Tab 2: Swap between Interactive Schematic and Actual z2_wcc.png Output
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
 * BOOTSTRAP
 * ============================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  hydrateContent();
  renderMath();
  setupInteractiveWidgets();
  const { scrollToTarget } = setupScrollChoreography();
  setupPresentationMode(scrollToTarget);
  setupBi2Se3Z2Module();
});
