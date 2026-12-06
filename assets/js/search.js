(() => {
  "use strict";

  const dataEl = document.getElementById("search-data");
  const controls = document.querySelector(".listing-controls[data-listing]");
  if (!dataEl || !controls) return;

  let items;
  try {
    items = JSON.parse(dataEl.textContent);
  } catch {
    return;
  }

  const type = controls.dataset.listing;
  const arrowSrc = `${(document.querySelector("script[data-base]")?.dataset.base || "/").replace(/\/?$/, "/")}assets/arrow-right.svg`;

  const esc = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ext = (on) => (on ? ' target="_blank" rel="noopener"' : "");
  const norm = (v) =>
    String(v ?? "")
      .toLowerCase()
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/\s+/g, " ")
      .trim();

  const renderActions = (actions) =>
    actions?.length
      ? `<div class="actions">${actions
          .map(
            (a) =>
              `<a class="pill pill--${esc(a.variant)}" href="${esc(a.url)}"${ext(a.ext)}>${esc(a.label)}${
                a.variant === "primary" ? ` <img src="${esc(arrowSrc)}" alt="" />` : ""
              }</a>`
          )
          .join("")}</div>`
      : "";

  const TYPES = {
    events: {
      featured: "[aria-labelledby='featured-event-heading'], [aria-labelledby='upcoming-events-heading']",
      heading: "#previous-events-heading",
      list: "main.listing-main .events-section:last-of-type .event-list",
      empty: "No matching events found.",
      render: (e) => `<article class="event-row" id="${esc(e.id)}">
        <div class="event-date" aria-hidden="true">
          <span class="event-date__month">${esc(e.month)}</span>
          <span class="event-date__day">${esc(e.day)}</span>
          <span class="event-date__year">${esc(e.year)}</span>
        </div>
        <a class="media ${e.poster ? "media--poster" : "media--square"}" href="${esc(e.url)}"${ext(e.ext)} aria-label="${esc(e.title)}">
          <img src="${esc(e.img)}" alt="${esc(e.imgAlt)}" loading="lazy" />
        </a>
        <div class="event-details">
          <h3><a href="${esc(e.url)}"${ext(e.ext)}>${esc(e.title)}</a></h3>
          <div class="event-meta">
            <span><i class="ph ph-calendar-blank" aria-hidden="true"></i> ${esc(e.dateText)}</span>
            <span><i class="ph ph-map-pin" aria-hidden="true"></i> ${esc(e.location)}</span>
          </div>
          <p>${esc(e.description)}</p>
          ${renderActions(e.actions)}
        </div>
      </article>`
    },
    projects: {
      featured: "[aria-labelledby='latest-project-heading']",
      heading: "#archive-projects-heading",
      list: ".projects-grid",
      empty: "No matching projects found.",
      render: (p) => `<article class="project-card" id="${esc(p.id)}">
        <a class="media" href="${esc(p.url)}"${ext(p.ext)} aria-label="${esc(p.title)}">
          <img src="${esc(p.img)}" alt="${esc(p.imgAlt)}" loading="lazy" />
        </a>
        <div class="project-details">
          <h3><a href="${esc(p.url)}"${ext(p.ext)}>${esc(p.title)}</a></h3>
          <p>${esc(p.description)}</p>
          <div class="tags" aria-label="Project tags">${(p.tags || [])
            .map((t) => `<a href="${esc(t.url)}"${t.active ? ' class="is-active"' : ""}>${esc(t.label)}</a>`)
            .join("")}</div>
          ${renderActions(p.actions)}
        </div>
      </article>`
    },
    blogs: {
      featured: ".section--blog .featured",
      list: ".section--blog .post-list",
      empty: "No matching blog posts found.",
      render: (b) => `<article class="post-row">
        <div class="post-meta">
          <time>${esc(b.date)}</time>
          <span class="author">
            <img src="${esc(b.authorImg)}" alt="${esc(b.author)}" width="25" height="25" loading="lazy" />
            <span>${esc(b.author)}</span>
          </span>
        </div>
        <div class="post-content">
          ${b.img ? `<a class="media" href="${esc(b.url)}" aria-label="Read ${esc(b.title)}"><img src="${esc(b.img)}" alt="${esc(b.imgAlt)}" loading="lazy" /></a>` : ""}
          <a class="post-title" href="${esc(b.url)}">${esc(b.title)}</a>
          <p>${esc(b.description)}</p>
          <a class="read-link" href="${esc(b.url)}">Read more &rarr;</a>
        </div>
      </article>`
    }
  };

  const cfg = TYPES[type];
  const listEl = cfg && document.querySelector(cfg.list);
  if (!listEl) return;

  const input = controls.querySelector(".listing-search__input");
  const clearBtn = controls.querySelector(".listing-search__clear");
  const filterToggle = controls.querySelector(".filter-toggle");
  const featuredEls = cfg.featured ? document.querySelectorAll(cfg.featured) : [];
  const headingEl = cfg.heading ? document.querySelector(cfg.heading) : null;
  const paginationEl = document.querySelector(".pagination");

  const initialHTML = listEl.innerHTML;
  let rendered = false;

  const haystack = items.map((i) => norm(i.q));

  const syncURL = (q) => {
    try {
      const p = new URLSearchParams(location.search);
      if (q) p.set("q", q);
      else p.delete("q");
      const qs = p.toString();
      history.replaceState(null, "", location.pathname + (qs ? `?${qs}` : "") + location.hash);
    } catch {}
  };

  const apply = () => {
    const q = norm(input.value);
    const active = Boolean(q);
    clearBtn.hidden = !input.value;
    syncURL(input.value.trim());

    featuredEls.forEach((el) => { el.hidden = active; });
    if (headingEl) headingEl.hidden = active;
    if (paginationEl) paginationEl.hidden = active;

    if (!active) {
      if (rendered) {
        listEl.innerHTML = initialHTML;
        rendered = false;
      }
      return;
    }

    rendered = true;
    const tokens = q.split(" ");
    const matches = items.filter((_, idx) => tokens.every((t) => haystack[idx].includes(t)));
    listEl.innerHTML = matches.length
      ? matches.map(cfg.render).join("")
      : `<div class="listing-empty"><p>${esc(cfg.empty)}</p><button type="button" class="listing-empty__reset">Clear search</button></div>`;
  };

  const clear = () => {
    input.value = "";
    apply();
    input.focus();
  };

  const initialQ = new URLSearchParams(location.search).get("q");
  if (initialQ) input.value = initialQ;

  input.addEventListener("input", apply);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") e.preventDefault();
  });
  clearBtn.addEventListener("click", clear);
  listEl.addEventListener("click", (e) => {
    if (e.target.closest(".listing-empty__reset")) clear();
  });
  controls.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (document.activeElement === input && input.value) clear();
    else if (filterToggle?.checked) {
      filterToggle.checked = false;
      filterToggle.focus();
    }
  });

  if (initialQ) apply();
})();
