/**
 * ============================================================================
 * DEDICATED CONCEPTS REFERENCE PAGE CONTROLLER (concepts.html)
 * ============================================================================
 */
import {
  CONCEPT_CATEGORIES,
  CONCEPTS_DATA,
  CONCEPT_FLOW_NODES,
} from "./concepts-glossary.js?v=20261207d";

function renderMathIn(rootEl, retries = 15) {
  if (typeof window.renderMathInElement === "function") {
    window.renderMathInElement(rootEl, {
      delimiters: [
        { left: "\\(", right: "\\)", display: false },
        { left: "\\[", right: "\\]", display: true },
      ],
      throwOnError: false,
    });
  } else if (retries > 0) {
    setTimeout(() => renderMathIn(rootEl, retries - 1), 150);
  }
}

export function initConceptsPage() {
  const backLinks = document.querySelectorAll("[data-back-to-presentation]");
  const flowMapEl = document.getElementById("concept-flow-map");
  const filterBarEl = document.getElementById("concepts-filter-bar");
  const searchInput = document.getElementById("concepts-search");
  const countEl = document.getElementById("concepts-count");
  const listEl = document.getElementById("concepts-glossary-list");

  const params = new URLSearchParams(window.location.search);
  const fromSlide = params.get("from");
  const safeFrom =
    fromSlide && /^[a-zA-Z0-9_-]+$/.test(fromSlide)
      ? `./index.html#${fromSlide}`
      : "./index.html#roadmap-overview";

  backLinks.forEach((a) => {
    a.setAttribute("href", safeFrom);
    if (fromSlide) {
      const labelEl = a.querySelector("[data-back-label]");
      if (labelEl) labelEl.textContent = "Back to Slide";
    }
  });

  const conceptMap = new Map(CONCEPTS_DATA.map((c) => [c.id, c]));
  let activeCategory = "all";
  let searchQuery = "";
  let highlightedId = window.location.hash ? window.location.hash.slice(1) : "";

  function focusConcept(id, updateHash = true) {
    if (!conceptMap.has(id)) return;
    highlightedId = id;

    // Ensure card is visible even if filtered out
    const targetConcept = conceptMap.get(id);
    if (
      activeCategory !== "all" &&
      targetConcept.categoryId !== activeCategory
    ) {
      activeCategory = "all";
      renderFilterPills();
    }
    if (searchQuery) {
      searchQuery = "";
      if (searchInput) searchInput.value = "";
    }

    renderCards();
    if (updateHash) {
      history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${id}`);
    }

    const card = document.getElementById(id);
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function renderFlowMap() {
    if (!flowMapEl) return;
    flowMapEl.innerHTML = CONCEPT_FLOW_NODES.map((node, idx) => {
      const primaryId = node.targets[0].id;
      const isActive = node.targets.some((t) => t.id === highlightedId);
      const subBtns =
        node.targets.length > 1
          ? `<div class="flow-subtargets">
              ${node.targets
                .map(
                  (t) =>
                    `<button type="button" class="flow-subchip ${
                      highlightedId === t.id ? "is-active" : ""
                    }" data-flow-target="${t.id}">${t.label}</button>`
                )
                .join("")}
            </div>`
          : "";

      const arrow =
        idx < CONCEPT_FLOW_NODES.length - 1
          ? `<div class="concept-flow-arrow" aria-hidden="true">
               <svg viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.8">
                 <path d="M4 12h19m-5-5l5 5-5 5" stroke-linecap="round" stroke-linejoin="round"/>
               </svg>
             </div>`
          : "";

      return `
        <div class="concept-flow-step">
          <div
            class="concept-flow-node ${isActive ? "is-active" : ""}"
            role="button"
            tabindex="0"
            data-flow-target="${primaryId}"
          >
            <div class="flow-node-top">
              <span class="mono-index">${node.step}</span>
              <span class="flow-node-sub">${node.sub}</span>
            </div>
            <div class="flow-node-title">${node.label}</div>
            ${subBtns}
          </div>
          ${arrow}
        </div>`;
    }).join("");

    flowMapEl.querySelectorAll("[data-flow-target]").forEach((el) => {
      const handleActivate = (e) => {
        e.stopPropagation();
        focusConcept(el.dataset.flowTarget);
      };
      el.addEventListener("click", handleActivate);
      if (el.getAttribute("role") === "button") {
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleActivate(e);
          }
        });
      }
    });
  }

  function renderFilterPills() {
    if (!filterBarEl) return;
    filterBarEl.innerHTML = CONCEPT_CATEGORIES.map(
      (cat) => `
      <button
        type="button"
        class="stage-pill ${activeCategory === cat.id ? "is-active" : ""}"
        data-category-filter="${cat.id}"
        aria-pressed="${activeCategory === cat.id}"
      >
        ${cat.label}
      </button>`
    ).join("");

    filterBarEl.querySelectorAll("[data-category-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.categoryFilter;
        renderFilterPills();
        renderCards();
      });
    });
  }

  function matchesFilters(concept) {
    if (activeCategory !== "all" && concept.categoryId !== activeCategory) {
      return false;
    }
    if (!searchQuery) return true;
    const hay = [
      concept.title,
      concept.category,
      concept.summary,
      ...concept.details.map((d) => `${d.label || ""} ${d.text}`),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(searchQuery.toLowerCase());
  }

  function renderCards() {
    if (!listEl) return;
    const filtered = CONCEPTS_DATA.filter(matchesFilters);

    if (countEl) {
      countEl.textContent = `${filtered.length} / ${CONCEPTS_DATA.length} concepts`;
    }

    if (!filtered.length) {
      listEl.innerHTML = `
        <div class="glossary-empty">
          <span class="mono-label">NO MATCHING CONCEPTS</span>
          <p class="card-body">Try clearing your search term or switching back to <strong>All</strong> categories.</p>
        </div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((c) => {
        const isTarget = c.id === highlightedId;
        const detailsHtml = c.details
          .map((d) =>
            d.label
              ? `<p class="glossary-detail-item"><strong>${d.label}:</strong> ${d.text}</p>`
              : `<p class="glossary-detail-item">${d.text}</p>`
          )
          .join("");

        const relatedHtml = (c.relatedIds || [])
          .map((rid) => conceptMap.get(rid))
          .filter(Boolean)
          .map(
            (rel) => `
            <button type="button" class="related-concept-chip" data-jump-concept="${rel.id}">
              <span>→ ${rel.title}</span>
            </button>`
          )
          .join("");

        return `
          <article id="${c.id}" class="glossary-card ${isTarget ? "is-target" : ""}">
            <div class="glossary-card-head">
              <div class="glossary-meta-left">
                <span class="sub-index">${c.number}</span>
                <span class="phase-badge">${c.category}</span>
              </div>
              <a href="#${c.id}" class="mono-code glossary-anchor-link" title="Direct link to ${c.title}">#${c.id}</a>
            </div>

            <h2 class="glossary-title">${c.title}</h2>
            <p class="glossary-summary">${c.summary}</p>

            ${c.equation ? `<div class="glossary-equation">${c.equation}</div>` : ""}

            <div class="glossary-details">
              ${detailsHtml}
            </div>

            ${
              relatedHtml
                ? `<div class="glossary-related">
                    <span class="mono-label">RELATED CONCEPTS</span>
                    <div class="related-chips-row">${relatedHtml}</div>
                  </div>`
                : ""
            }
          </article>`;
      })
      .join("");

    listEl.querySelectorAll("[data-jump-concept]").forEach((btn) => {
      btn.addEventListener("click", () => focusConcept(btn.dataset.jumpConcept));
    });

    renderMathIn(listEl);
    renderFlowMap();
  }

  searchInput?.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    renderCards();
  });

  window.addEventListener("hashchange", () => {
    const id = window.location.hash.slice(1);
    if (id && conceptMap.has(id)) {
      focusConcept(id, false);
    }
  });

  renderFilterPills();
  renderCards();

  if (highlightedId && conceptMap.has(highlightedId)) {
    requestAnimationFrame(() => {
      document
        .getElementById(highlightedId)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
}
