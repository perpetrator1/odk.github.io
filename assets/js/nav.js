(() => {
  const header = document.querySelector(".site-header");
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("main-nav");
  if (!header || !toggle || !nav) return;

  const close = () => {
    toggle.checked = false;
    nav.querySelectorAll("details.soon[open]").forEach((el) => {
      el.open = false;
    });
  };

  nav.addEventListener("click", (e) => {
    const link = e.target.closest("a[href]");
    if (!link) return;

    const sameHash =
      link.origin === location.origin &&
      link.pathname === location.pathname &&
      link.hash.length > 1 &&
      link.hash === location.hash;

    setTimeout(() => {
      close();
      if (sameHash) document.getElementById(decodeURIComponent(link.hash.slice(1)))?.scrollIntoView();
    }, 0);
  });

  document.addEventListener("click", (e) => {
    if (toggle.checked && !header.contains(e.target)) close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.checked) {
      const returnFocus = nav.contains(document.activeElement) || document.activeElement === toggle;
      close();
      if (returnFocus) toggle.focus();
    }
  });

  window.addEventListener("pageshow", close);
})();
