(() => {
  "use strict";

  const controls = document.querySelector(".listing-controls[data-listing]");
  const pool = document.getElementById("search-pool");
  const dataEl = document.getElementById("search-data");
  if (!controls || !pool || !dataEl) return;

  let queries;
  try {
    queries = JSON.parse(dataEl.textContent);
  } catch {
    return;
  }

  const TYPES = {
    events: {
      featured: "[aria-labelledby='featured-event-heading'], [aria-labelledby='upcoming-events-heading']",
      heading: "#previous-events-heading",
      list: "main.listing-main .events-section:last-of-type .event-list",
      empty: "No matching events found.",
    },
    projects: {
      featured: "[aria-labelledby='latest-project-heading']",
      heading: "#archive-projects-heading",
      list: ".projects-grid",
      empty: "No matching projects found.",
    },
    blogs: {
      featured: ".section--blog .featured",
      list: ".section--blog .post-list",
      empty: "No matching blog posts found.",
    },
  };

  const cfg = TYPES[controls.dataset.listing];
  const listEl = cfg && document.querySelector(cfg.list);
  if (!listEl) return;

  const input = controls.querySelector(".listing-search__input");
  const clearBtn = controls.querySelector(".listing-search__clear");
  const filterToggle = controls.querySelector(".filter-toggle");
  const featuredEls = cfg.featured ? document.querySelectorAll(cfg.featured) : [];
  const headingEl = cfg.heading ? document.querySelector(cfg.heading) : null;
  const paginationEl = document.querySelector(".pagination");

  const initialNodes = Array.from(listEl.children);
  const poolNodes = Array.from(pool.content.children);
  const emptyEl = document.createElement("div");
  emptyEl.className = "listing-empty";
  emptyEl.innerHTML = `<p>${cfg.empty}</p><button type="button" class="listing-empty__reset">Clear search</button>`;

  const norm = (v) =>
    String(v ?? "")
      .toLowerCase()
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/\s+/g, " ")
      .trim();

  const haystack = queries.map(norm);

  // Keep matched cards mounted in place so Safari does not flash or re-load images per keystroke.
  const syncNodes = (nextNodes) => {
    const cur = listEl.children;
    if (cur.length === nextNodes.length && nextNodes.every((n, i) => cur[i] === n)) return;
    const keep = new Set(nextNodes);
    Array.from(cur).forEach((child) => {
      if (!keep.has(child)) child.remove();
    });
    nextNodes.forEach((node, i) => {
      if (cur[i] !== node) listEl.insertBefore(node, cur[i] || null);
    });
  };

  let urlTimer = 0;

  const commitURL = () => {
    clearTimeout(urlTimer);
    urlTimer = 0;
    if (location.protocol === "file:") return;
    try {
      const q = input.value.trim();
      const p = new URLSearchParams(location.search);
      if (q) p.set("q", q);
      else p.delete("q");
      const qs = p.toString();
      const next = location.pathname + (qs ? `?${qs}` : "") + location.hash;
      if (next !== location.pathname + location.search + location.hash) {
        history.replaceState(null, "", next);
      }
    } catch {}
  };

  const flushURL = () => {
    if (urlTimer) commitURL();
  };

  const apply = (immediate = false) => {
    const q = norm(input.value);
    const active = Boolean(q);
    clearBtn.hidden = !input.value;

    clearTimeout(urlTimer);
    if (immediate) commitURL();
    else urlTimer = setTimeout(commitURL, 300);

    featuredEls.forEach((el) => { el.hidden = active; });
    if (headingEl) headingEl.hidden = active;
    if (paginationEl) paginationEl.hidden = active;

    if (!active) {
      syncNodes(initialNodes);
      return;
    }

    const tokens = q.split(" ");
    const matches = poolNodes.filter((_, i) => tokens.every((t) => haystack[i].includes(t)));
    syncNodes(matches.length ? matches : [emptyEl]);
  };

  const clear = () => {
    input.value = "";
    apply(true);
    input.focus();
  };

  const initialQ = new URLSearchParams(location.search).get("q");
  if (initialQ) input.value = initialQ;

  input.addEventListener("input", () => apply(false));
  clearBtn.addEventListener("click", clear);
  listEl.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a")) flushURL();
  });
  listEl.addEventListener("click", (e) => {
    if (e.target.closest(".listing-empty__reset")) clear();
  });
  controls.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target === input) {
      e.preventDefault();
      flushURL();
    } else if (e.key === "Escape") {
      if (e.target === input && input.value) {
        e.preventDefault();
        clear();
      } else if (filterToggle?.checked) {
        filterToggle.checked = false;
        filterToggle.focus();
      }
    }
  });
  window.addEventListener("pagehide", flushURL);

  if (initialQ) apply(true);
})();
