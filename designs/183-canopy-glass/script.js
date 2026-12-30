const scene = document.querySelector(".scene");
const glass = document.querySelector(".glass");
const collapse = document.querySelector(".collapse");
const search = document.querySelector(".search input");
const nav = document.querySelector("nav");
const groups = [...nav.querySelectorAll(".group")];
const items = [...nav.querySelectorAll("[data-view]")];
const noResults = nav.querySelector(".no-results");
const night = document.querySelector(".night");
const current = document.querySelector(".current strong");
const groupWasOpen = new Map();
let searching = false;
const menuScreen = document.querySelector(".menu-screen");
const panels = [...document.querySelectorAll(".detail-panel")];
let activePanel = null;
let panelOpener = null;
let panelTransition = null;
const screenStage = document.querySelector(".screen-stage");

function finishPanelTransition() {
  if (!panelTransition) return;

  const { from, to, animations, onFinish } = panelTransition;
  panelTransition = null;
  from.hidden = true;
  from.inert = false;
  to.inert = false;
  animations.forEach(animation => animation.cancel());
  screenStage.classList.remove("is-sliding");
  onFinish?.();
}

function slidePanel(from, to, direction, focusTarget, onFinish) {
  to.hidden = false;
  from.inert = true;
  to.inert = false;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !from.animate) {
    from.hidden = true;
    from.inert = false;
    onFinish?.();
    focusTarget?.focus({ preventScroll: true });
    return;
  }

  screenStage.classList.add("is-sliding");
  const distance = 28 * direction;
  const timing = { duration: 240, easing: "cubic-bezier(.22, .65, .3, 1)", fill: "both" };

  const animations = [
    from.animate([
      { transform: "translateX(0)", opacity: 1 },
      { transform: "translateX(" + -distance + "px)", opacity: 0 }
    ], timing),
    to.animate([
      { transform: "translateX(" + distance + "px)", opacity: 0 },
      { transform: "translateX(0)", opacity: 1 }
    ], timing)
  ];

  const transition = { from, to, animations, onFinish };
  panelTransition = transition;
  focusTarget?.focus({ preventScroll: true });

  Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
    if (panelTransition === transition) finishPanelTransition();
  });
}

function openPanel(item) {
  finishPanelTransition();
  const panel = panels.find(candidate => candidate.id === item.dataset.panel);
  if (!panel) return;

  if (glass.dataset.collapsed === "true") setCollapsed(false);
  glass.style.setProperty("--panel-height", glass.offsetHeight + "px");
  panelOpener = item;
  activePanel = panel;
  glass.dataset.screen = "detail";
  slidePanel(menuScreen, panel, 1, panel.querySelector(".back-to-menu"));
}

function closePanel(restoreFocus = true) {
  finishPanelTransition();
  if (!activePanel) return;

  const panel = activePanel;
  const opener = panelOpener;
  activePanel = null;
  panelOpener = null;

  if (restoreFocus) {
    slidePanel(panel, menuScreen, -1, opener, () => glass.removeAttribute("data-screen"));
  } else {
    panel.hidden = true;
    menuScreen.hidden = false;
    glass.removeAttribute("data-screen");
  }
}

function filterMenu() {
  const query = search.value.trim().toLowerCase();

  if (query && !searching) groups.forEach(group => groupWasOpen.set(group, group.open));
  if (!query && searching) groups.forEach(group => { group.open = groupWasOpen.get(group); });
  searching = Boolean(query);

  items.forEach(item => {
    item.hidden = !item.dataset.view.toLowerCase().includes(query);
  });

  groups.forEach(group => {
    const children = [...group.querySelectorAll("[data-view]")];
    const groupMatches = Boolean(query) && group.dataset.group.toLowerCase().includes(query);

    if (groupMatches) children.forEach(item => { item.hidden = false; });
    group.hidden = Boolean(query) && !groupMatches && children.every(item => item.hidden);
    if (query && !group.hidden) group.open = true;
  });

  nav.querySelectorAll(".section-title").forEach(label => {
    label.hidden = Boolean(query);
  });
  noResults.hidden = items.some(item => !item.hidden);
}

function setCollapsed(collapsed) {
  if (collapsed) {
    closePanel(false);
    search.value = "";
    filterMenu();
    groups.forEach(group => { group.open = false; });
  }
  glass.dataset.collapsed = String(collapsed);
  collapse.setAttribute("aria-expanded", String(!collapsed));
  collapse.setAttribute("aria-label", collapsed ? "Expand sidebar" : "Collapse sidebar");
  collapse.title = collapsed ? "Expand sidebar" : "Collapse sidebar";
}

collapse.addEventListener("click", () => {
  setCollapsed(glass.dataset.collapsed !== "true");
});

groups.forEach(group => {
  group.querySelector("summary").addEventListener("click", () => {
    if (glass.dataset.collapsed === "true") setCollapsed(false);
  });
});

search.addEventListener("input", filterMenu);

items.forEach(item => {
  item.addEventListener("click", () => {
    items.forEach(other => other.setAttribute("aria-pressed", String(other === item)));
    current.textContent = item.dataset.view;
    if (item.dataset.panel) openPanel(item);
  });
});

panels.forEach(panel => {
  const content = panel.querySelector(".panel-content");
  const entries = panel.querySelector(".entries");
  const detail = panel.querySelector(".entry-detail");
  const create = panel.querySelector(".new-entry");
  const compose = panel.querySelector(".compose");
  const draft = compose.querySelector("textarea");

  panel.querySelector(".back-to-menu").addEventListener("click", () => closePanel());

  entries.addEventListener("click", event => {
    const entry = event.target.closest(".entry");
    if (!entry || !entries.contains(entry)) return;
    entries.querySelectorAll(".entry").forEach(row => row.setAttribute("aria-pressed", String(row === entry)));
    detail.textContent = entry.dataset.body;
    detail.hidden = false;
  });

  create.addEventListener("click", () => {
    content.hidden = true;
    compose.hidden = false;
    draft.focus();
  });

  function closeCompose() {
    compose.hidden = true;
    content.hidden = false;
    draft.value = "";
    create.focus();
  }

  compose.querySelector(".cancel-compose").addEventListener("click", closeCompose);
  compose.addEventListener("submit", event => {
    event.preventDefault();
    const value = draft.value.trim();
    if (!value) return;
    const row = document.createElement("button");
    row.type = "button";
    row.className = "entry";
    row.dataset.body = value;
    row.setAttribute("aria-pressed", "false");

    const icon = document.createElement("span");
    icon.className = "entry-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "+";
    const copy = document.createElement("span");
    copy.className = "entry-copy";
    const title = document.createElement("strong");
    title.textContent = panel.dataset.kind === "note" ? "New note" : "Draft message";
    const preview = document.createElement("small");
    preview.textContent = value;
    copy.append(title, preview);
    const time = document.createElement("span");
    time.className = "entry-time";
    time.textContent = "now";
    row.append(icon, copy, time);
    entries.prepend(row);
    if (panel.dataset.kind === "note") {
      const count = entries.querySelectorAll(".entry").length;
      panel.querySelector(".detail-header p").textContent = count + " journal entries";
      const opener = items.find(item => item.dataset.panel === panel.id);
      opener.querySelector(".badge").textContent = count;
      opener.setAttribute("aria-label", "Field notes, " + count + " entries");
    }
    closeCompose();
  });
});

glass.addEventListener("keydown", event => {
  if (event.key === "Escape" && activePanel) {
    event.preventDefault();
    closePanel();
  }
});

night.addEventListener("click", () => {
  const enabled = night.getAttribute("aria-pressed") !== "true";
  night.setAttribute("aria-pressed", String(enabled));
  scene.dataset.night = String(enabled);
});

glass.addEventListener("pointermove", event => {
  const bounds = glass.getBoundingClientRect();
  glass.style.setProperty("--mx", (event.clientX - bounds.left) + "px");
  glass.style.setProperty("--my", (event.clientY - bounds.top) + "px");
});
