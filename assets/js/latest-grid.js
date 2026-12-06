(() => {
  const grid = document.querySelector(".latest-grid");
  const card = grid?.querySelector(".event-card");
  const ann = grid?.querySelector(".announcements");
  const list = ann?.querySelector(".announcements-list");
  if (!grid || !card || !ann || !list) return;

  const items = Array.from(list.querySelectorAll(".update"));
  if (!items.length) return;

  let lastWidth = -1;
  let rafId = 0;

  const sync = () => {
    grid.classList.add("latest-grid--synced");
    ann.style.removeProperty("--ann-space");

    if (!getComputedStyle(grid).gridTemplateColumns.trim().includes(" ")) {
      items.forEach((item, i) => { item.hidden = i >= 6; });
      lastWidth = grid.getBoundingClientRect().width;
      return;
    }

    card.style.alignSelf = "start";
    ann.style.alignSelf = "start";
    items.forEach((item) => { item.hidden = false; });

    const featH = card.getBoundingClientRect().height;
    const annStyle = getComputedStyle(ann);
    const annTop =
      ann.getBoundingClientRect().top -
      parseFloat(annStyle.paddingBottom) -
      parseFloat(annStyle.borderBottomWidth);
    const baseSpace = parseFloat(getComputedStyle(list).rowGap) || 25;
    const heights = items.map((item) => item.getBoundingClientRect().bottom - annTop);

    const minK = Math.min(items.length, featH < 520 ? 2 : 3);
    let count = minK;
    while (count < items.length && heights[count] <= featH) count++;
    if (count < items.length && heights[count - 1] <= featH) {
      const deficit = featH - heights[count - 1];
      const overshoot = heights[count] - featH;
      if (overshoot <= 32 || (deficit / (2 * Math.max(1, count - 1)) > 16 && overshoot <= 56)) {
        count++;
      }
    }

    items.forEach((item, i) => { item.hidden = i >= count; });

    const deficit = featH - (heights[count - 1] ?? 0);
    if (deficit > 1 && count > 1) {
      const extra = Math.min(deficit / (2 * (count - 1)), 22);
      ann.style.setProperty("--ann-space", `${(baseSpace + extra).toFixed(2)}px`);
    }

    card.style.removeProperty("align-self");
    ann.style.removeProperty("align-self");
    lastWidth = grid.getBoundingClientRect().width;
  };

  const schedule = () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      sync();
    });
  };

  sync();
  document.fonts?.ready.then(sync);

  if (window.ResizeObserver) {
    new ResizeObserver(() => {
      const width = grid.getBoundingClientRect().width;
      if (Math.abs(width - lastWidth) > 0.5) schedule();
    }).observe(grid);
  }

  window.matchMedia("(max-width: 52.5rem)").addEventListener?.("change", schedule);
})();
