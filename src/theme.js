// The Desk shares this preference. An absent key follows the device.
(() => {
  const root = document.documentElement;
  const media = matchMedia("(prefers-color-scheme: dark)");
  const saved = () => {
    try {
      const value = localStorage.getItem("tb-theme");
      if (["light", "dark", "black"].includes(value)) return value;
    } catch {}
    return "auto";
  };
  let choice = saved();

  function apply() {
    if (choice === "auto") delete root.dataset.theme;
    else root.dataset.theme = choice;
    const dark = choice === "auto" ? media.matches : choice !== "light";
    document.querySelectorAll("meta[data-tc]").forEach((m) => {
      if (m.dataset.tc === "dark") m.content = choice === "black" ? "#050505" : "#0d1114";
      m.media = m.dataset.tc === (dark ? "dark" : "light") ? "all" : "not all";
    });
    document.querySelectorAll("[data-theme-pick] button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.set === choice)));
  }

  const menus = document.querySelectorAll(".vh-pop");
  function close(menu, restore) {
    menu.open = false;
    if (restore) menu.querySelector("summary").focus();
  }
  for (const menu of menus) {
    menu.addEventListener("toggle", () => {
      if (menu.open) menus.forEach(other => { if (other !== menu) close(other); });
    });
  }
  function dismiss(e) {
    menus.forEach(menu => { if (menu.open && !menu.contains(e.target)) close(menu); });
  }
  document.addEventListener("click", dismiss);
  document.addEventListener("focusin", dismiss);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") menus.forEach(menu => { if (menu.open) close(menu, true); });
  });
  document.querySelectorAll("[data-theme-pick] button").forEach(b => b.addEventListener("click", () => {
    choice = b.dataset.set;
    try {
      if (choice === "auto") {
        localStorage.removeItem("tb-theme");
        localStorage.removeItem("ccc-theme");
      } else localStorage.setItem("tb-theme", choice);
    } catch {}
    apply();
    const menu = b.closest(".vh-pop");
    if (menu) close(menu, true);
  }));
  media.addEventListener("change", () => { if (choice === "auto") apply(); });
  window.addEventListener("storage", e => { if (e.key === "tb-theme") { choice = saved(); apply(); } });
  apply();
})();
