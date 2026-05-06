const portfolioData = {
  projects: [
    {
      title: "Spooky Scary Scram",
      summary: "An interactive suspense game where players guide a mouse to cheese before a cat reaches milk.",
      description:
        "This project is an interactive and thrilling adventure game that immerses players in a suspenseful chase between a mouse and cat. In this game, players step into the shoes of the clever mouse, as he embarks on a mission to reach his beloved cheese before the mischievous cat can get to his milk. Through utilizing JavaScript, HTML, and CSS, the game combines strategy, quick thinking, and an element of surprise to deliver an exciting and immersive experience.",
      tags: ["JavaScript", "HTML/CSS", "Game Logic", "UI/UX"],
      projectUrl: "#",
      sourceUrl: "#",
      theme: "planner"
    },
    {
      title: "Simple Airline Management System",
      summary: "Normalized relational database for boarding, scheduling, and flight operations workflows.",
      description:
        "Designed and optimized a 10+ table normalized relational schema containing 5,000+ records using ERD modeling, normalization, and integrity constraints. Authored 15+ MySQL procedures and queries with joins, subqueries, and DDL/DML to automate airline operations and reduce manual data processing.",
      tags: ["SQL", "MySQL", "ERD", "Database Design"],
      projectUrl: "#",
      sourceUrl: "#",
      theme: "ml"
    },
    {
      title: "Sustainable Food Management System",
      summary: "Android + Firebase app for pantry tracking, meal planning, and smart shopping list generation.",
      description:
        "Developed a full-stack Android application in Java with Firebase to manage 500+ food and meal records, including secure login, pantry tracking, and automated shopping list workflows. Added calorie-trend visualizations with MPAndroidChart and refactored core modules using Singleton, Observer, and Strategy patterns for cleaner long-term architecture.",
      tags: ["Java", "Android", "Firebase", "Design Patterns"],
      projectUrl: "#",
      sourceUrl: "#",
      theme: "systems"
    },
    {
      title: "Ideal Course Mapping",
      summary: "Degree-path planning tool that helps students identify optimal course sequences and graduate on time.",
      description:
        "This project assists students in identifying the optimal path to earning their degrees. By utilizing Microsoft Excel, data pertaining to majors and their corresponding courses was meticulously entered. Python was then employed to organize this data into a format suitable for Curricular Analytics, which facilitated the visualization and analysis of the information. Curricular Analytics enabled students to effectively plan their future college courses, empowering them to make informed decisions and graduate on schedule.",
      tags: ["Python", "Data Engineering", "Graph Modeling", "Leadership"],
      projectUrl: "#",
      sourceUrl: "#",
      theme: "ops"
    }
  ],
  experience: [
    {
      date: "Aug 2023 - May 2027",
      title: "Georgia Institute of Technology",
      meta: "B.S. Computer Science, Minor in Fintech & Mathematics, GPA 4.0",
      body:
        "Coursework and project work focused on software engineering, systems, and applied computing with a strong emphasis on technical rigor."
    },
    {
      date: "June 2025 - Aug 2025",
      title: "Software Engineering Intern",
      meta: "Travelers Insurance - Engineering Development Program, Atlanta, GA",
      body:
        "Built automated UI test coverage in Gauge, Taiko, and JavaScript; created CI-driven Playwright and TypeScript workflows in GitHub Actions; documented onboarding and debugging runbooks; and shipped an AI-powered Jira RovoChat agent to improve sprint planning efficiency."
    },
    {
      date: "Jan 2024 - May 2025",
      title: "Team Lead | Backend/Data Engineering",
      meta: "Ideal Course Mapping - Vertically Integrated Program, Atlanta, GA",
      body:
        "Led a 15-engineer team building academic planning dashboards, designed graph-based prerequisite planning in Python, and developed ingestion and normalization pipelines for 3,000+ course records."
    },
    {
      date: "Sep 2022 - June 2023",
      title: "Data Analyst / Receptionist / Medical Assistant",
      meta: "1st Choice Injury & Rehab Clinic, Norcross, GA",
      body:
        "Automated monthly performance and patient-flow dashboards in Looker Studio using multi-source Google Sheets data, enabling faster reporting and more data-driven operations."
    }
  ],
  skills: {
    Languages: ["Java", "Python", "JavaScript", "TypeScript", "SQL", "C", "HTML/CSS"],
    "Frameworks & Tools": [
      "Playwright",
      "Gauge",
      "Taiko",
      "Firebase",
      "GitHub Actions",
      "Jira",
      "Looker Studio",
      "Git",
      "MySQL"
    ],
    Concepts: ["Data Structures", "Algorithms", "OOP", "Databases", "CI/CD", "Testing Automation"],
    Leadership: ["Vietnamese Student Association (Vice President)"]
  }
};

const windows = Array.from(document.querySelectorAll("[data-window]"));
const windowTriggers = Array.from(document.querySelectorAll("[data-window-trigger]"));
const windowLayer = document.querySelector(".window-layer");

const maximizedRestore = new WeakMap();

/** Stacks below dock (45) / menu (50): covers canvas + workspace only */
const MAXIMIZED_VIEWPORT_Z = "44";

function finalizeMaximizeExit(el) {
  if (!el.classList.contains("is-maximized")) {
    maximizedRestore.delete(el);
    return;
  }

  el.classList.remove("is-maximized");
  el.style.removeProperty("z-index");
  const saved = maximizedRestore.get(el);
  maximizedRestore.delete(el);
  if (!saved) {
    el.style.removeProperty("left");
    el.style.removeProperty("top");
    el.style.removeProperty("transform");
  } else {
    saved.left ? (el.style.left = saved.left) : el.style.removeProperty("left");
    saved.top ? (el.style.top = saved.top) : el.style.removeProperty("top");
    saved.transform ? (el.style.transform = saved.transform) : el.style.removeProperty("transform");
  }
  updateZoomAria(el);
}

const projectGrid = document.querySelector("[data-project-grid]");
const experienceList = document.querySelector("[data-experience-list]");
const skillsGrid = document.querySelector("[data-skills-grid]");
const panel = document.querySelector("[data-project-panel]");
const panelPreview = document.querySelector("[data-panel-preview]");
const panelTitle = document.querySelector("[data-panel-title]");
const panelDescription = document.querySelector("[data-panel-description]");
const panelTags = document.querySelector("[data-panel-tags]");
const panelProject = document.querySelector("[data-panel-project]");
const panelSource = document.querySelector("[data-panel-source]");
const menuClock = document.querySelector("[data-menu-clock]");

let topZIndex = 10;

/** Rebound in initAboutProseSteps; used when About window maximize state changes */
let refreshAboutProseSteps = () => {};

function isDesktopWindowChrome() {
  return window.matchMedia("(min-width: 981px)").matches;
}

function updateZoomAria(winEl) {
  const zoomBtn = winEl.querySelector("[data-window-zoom]");
  const titleEl = winEl.querySelector(".window-title");
  if (zoomBtn) {
    const name = titleEl?.textContent?.trim() || "window";
    const expanded = winEl.classList.contains("is-maximized");
    zoomBtn.setAttribute(
      "aria-label",
      expanded ? `Shrink ${name} window` : `Expand ${name} window to cover workspace`
    );
  }

  if (winEl.dataset.window === "about") {
    refreshAboutProseSteps();
  }
}

function exitMaximize(el) {
  if (!el.classList.contains("is-maximized")) return;
  finalizeMaximizeExit(el);
}

function enterMaximize(el) {
  maximizedRestore.set(el, {
    left: el.style.left,
    top: el.style.top,
    transform: el.style.transform
  });
  el.style.removeProperty("left");
  el.style.removeProperty("top");
  el.style.removeProperty("transform");
  el.style.zIndex = MAXIMIZED_VIEWPORT_Z;
  el.classList.add("is-maximized");
  el.classList.remove("minimized");
  updateZoomAria(el);
}

function toggleMinimize(id) {
  const target = windows.find((windowElement) => windowElement.dataset.window === id);
  if (!target || target.classList.contains("closed") || target.classList.contains("minimized")) return;

  setActiveWindow(id, false);

  if (target.classList.contains("is-maximized")) {
    finalizeMaximizeExit(target);
  }

  target.classList.add("minimized");
}

function teardownWindowLayout(el) {
  if (el.classList.contains("is-maximized")) {
    finalizeMaximizeExit(el);
  } else {
    maximizedRestore.delete(el);
    el.style.removeProperty("left");
    el.style.removeProperty("top");
    el.style.removeProperty("transform");
  }
}

function applyCloseAfterLayout(target, id) {
  target.classList.remove("minimized");
  updateZoomAria(target);

  target.classList.add("closed");
  target.classList.remove("active");

  windowTriggers.forEach((trigger) => {
    if (trigger.dataset.windowTrigger === id) {
      trigger.classList.remove("active");
      trigger.classList.remove("running");
    }
  });

  const openWindows = windows.filter((windowElement) => !windowElement.classList.contains("closed"));
  if (!openWindows.length) return;

  const preferred = openWindows.filter((windowElement) => !windowElement.classList.contains("minimized"));
  const pool = preferred.length ? preferred : openWindows;
  const restoreMinimized = preferred.length === 0 && pool.length > 0;

  const front = pool.reduce((best, current) =>
    parseZIndex(current) >= parseZIndex(best) ? current : best
  );
  setActiveWindow(front.dataset.window, false, { restoreMinimized });
}

function toggleMaximize(id) {
  const target = windows.find((windowElement) => windowElement.dataset.window === id);
  if (!target || target.classList.contains("closed")) return;
  setActiveWindow(id, false);

  if (target.classList.contains("is-maximized")) {
    exitMaximize(target);
    topZIndex += 1;
    target.style.zIndex = String(topZIndex);
    return;
  }

  enterMaximize(target);
}

function createTags(tags) {
  return tags.map((tag) => `<span class="tag">${tag}</span>`).join("");
}

function updateMenuClock() {
  if (!menuClock) return;
  const now = new Date();
  menuClock.textContent = now.toLocaleString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}

function parseZIndex(element) {
  const value = Number.parseInt(element.style.zIndex, 10);
  return Number.isFinite(value) ? value : 0;
}

function syncDockRunningState() {
  windowTriggers.forEach((trigger) => {
    const id = trigger.dataset.windowTrigger;
    if (!id) return;
    const win = windows.find((windowElement) => windowElement.dataset.window === id);
    const isOpen = Boolean(win && !win.classList.contains("closed"));
    trigger.classList.toggle("running", isOpen);
  });
}

/**
 * macOS-style dock magnification: pointer X drives a wide Gaussian so neighbors
 * and next-neighbors scale up, with a softer falloff beyond.
 */
function initDockMagnification() {
  const shell = document.querySelector(".dock-shell");
  const tray = document.querySelector(".dock-icons");
  if (!shell || !tray) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const SIGMA_PX = 76;
  const MAX_BOOST = 0.2;
  const MAX_LIFT_PX = 6;

  function dockItems() {
    return Array.from(tray.querySelectorAll(".dock-item"));
  }

  function apply(clientX) {
    for (const el of dockItems()) {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const d = clientX - cx;
      const g = Math.exp(-(d * d) / (2 * SIGMA_PX * SIGMA_PX));
      const scale = 1 + MAX_BOOST * g;
      const ty = -MAX_LIFT_PX * g;
      el.style.transform = `translateY(${ty.toFixed(2)}px) scale(${scale.toFixed(4)})`;
    }
  }

  function clear() {
    for (const el of dockItems()) {
      el.style.removeProperty("transform");
    }
  }

  shell.addEventListener("pointermove", (e) => apply(e.clientX), { passive: true });
  shell.addEventListener("pointerdown", (e) => apply(e.clientX), { passive: true });
  shell.addEventListener("pointerleave", clear);
}

function setActiveWindow(id, shouldFocus = true, { restoreMinimized = false } = {}) {
  const target = windows.find((windowElement) => windowElement.dataset.window === id);
  if (!target) return;

  target.classList.remove("closed");
  if (restoreMinimized) target.classList.remove("minimized");
  target.classList.add("active");

  if (target.classList.contains("is-maximized")) {
    target.style.zIndex = MAXIMIZED_VIEWPORT_Z;
  } else {
    topZIndex += 1;
    target.style.zIndex = String(topZIndex);
  }

  windows.forEach((windowElement) => {
    if (windowElement !== target) windowElement.classList.remove("active");
  });

  windowTriggers.forEach((trigger) => {
    trigger.classList.toggle("active", trigger.dataset.windowTrigger === id);
  });

  syncDockRunningState();

  if (shouldFocus) target.focus({ preventScroll: true });
}

function closeWindow(id) {
  const target = windows.find((windowElement) => windowElement.dataset.window === id);
  if (!target) return;

  teardownWindowLayout(target);
  applyCloseAfterLayout(target, id);
}

function renderProjects() {
  projectGrid.innerHTML = portfolioData.projects
    .map(
      (project, index) => `
        <button class="project-card" type="button" data-project-index="${index}">
          <div class="project-preview ${project.theme}" aria-hidden="true"></div>
          <div class="project-body">
            <h3>${project.title}</h3>
            <p>${project.summary}</p>
            <div class="tag-row">${createTags(project.tags)}</div>
          </div>
        </button>
      `
    )
    .join("");
}

function renderExperience() {
  experienceList.innerHTML = portfolioData.experience
    .map(
      (item) => `
        <article class="timeline-item">
          <time>${item.date}</time>
          <h3>${item.title}</h3>
          <p class="timeline-meta">${item.meta}</p>
          <p>${item.body}</p>
        </article>
      `
    )
    .join("");
}

function renderSkills() {
  skillsGrid.innerHTML = Object.entries(portfolioData.skills)
    .map(
      ([group, skills]) => `
        <article class="skill-cluster">
          <h3>${group}</h3>
          <div class="tag-row">${createTags(skills)}</div>
        </article>
      `
    )
    .join("");
}

function initProjectsTabs() {
  const projectsWin = document.querySelector('[data-window="projects"]');
  const tabsHost = projectsWin?.querySelector("[data-project-tabs]");
  const panelsHost = projectsWin?.querySelector("[data-project-panels]");
  const overviewPanel = projectsWin?.querySelector('[data-project-panel-id="overview"]');
  if (!tabsHost || !panelsHost || !overviewPanel) return;

  tabsHost.replaceChildren();
  panelsHost.querySelectorAll('[data-project-panel-id^="project-"]').forEach((panelNode) => panelNode.remove());

  const panels = [overviewPanel];
  const tabs = [];

  const overviewTab = document.createElement("button");
  overviewTab.type = "button";
  overviewTab.className = "about-tabs__tab is-active";
  overviewTab.setAttribute("role", "tab");
  overviewTab.setAttribute("aria-selected", "true");
  overviewTab.setAttribute("aria-controls", "projects-tabpanel-overview");
  overviewTab.tabIndex = 0;
  overviewTab.dataset.projectTabIndex = "0";
  overviewTab.textContent = "overview";
  tabsHost.appendChild(overviewTab);
  tabs.push(overviewTab);

  portfolioData.projects.forEach((project, i) => {
    const panel = document.createElement("section");
    panel.className = "projects-tab-panel";
    panel.setAttribute("role", "tabpanel");
    panel.id = `projects-tabpanel-project-${i}`;
    panel.dataset.projectPanelId = `project-${i}`;
    panel.hidden = true;
    panel.innerHTML = `
      <div class="panel-preview ${project.theme}" aria-hidden="true"></div>
      <p class="eyebrow">Project</p>
      <h2>${project.title}</h2>
      <p class="large-copy">${project.description}</p>
      <div class="tag-row">${createTags(project.tags)}</div>
      <div class="action-row">
        <a class="button button-primary" href="${project.projectUrl}">view project</a>
        <a class="button button-secondary" href="${project.sourceUrl}">source</a>
      </div>
    `;
    panelsHost.appendChild(panel);
    panels.push(panel);

    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "about-tabs__tab";
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-selected", "false");
    tab.setAttribute("aria-controls", panel.id);
    tab.tabIndex = -1;
    tab.dataset.projectTabIndex = String(i + 1);
    tab.textContent = project.title.toLowerCase();
    tabsHost.appendChild(tab);
    tabs.push(tab);
  });

  let index = 0;

  function setTab(nextIndex, focus = false) {
    index = Math.min(Math.max(nextIndex, 0), tabs.length - 1);
    render();
    if (focus) tabs[index]?.focus({ preventScroll: true });
  }

  function render() {
    panels.forEach((panel, i) => {
      panel.hidden = i !== index;
    });
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
    });
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => {
      setTab(i, true);
    });
  });

  tabsHost.addEventListener("keydown", (e) => {
    if (!tabsHost.contains(document.activeElement)) return;
    let next = index;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      next = Math.min(index + 1, tabs.length - 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      next = Math.max(index - 1, 0);
    } else if (e.key === "Home") {
      e.preventDefault();
      next = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      next = tabs.length - 1;
    } else {
      return;
    }
    setTab(next, true);
  });

  // In overview, clicking a project card jumps to that project's dedicated tab.
  projectGrid?.addEventListener("click", (event) => {
    const card = event.target.closest("[data-project-index]");
    if (!card) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const projectIndex = Number(card.dataset.projectIndex);
    if (Number.isNaN(projectIndex)) return;
    setTab(projectIndex + 1, true);
  });

  render();
}

function openProject(index) {
  const project = portfolioData.projects[index];
  if (!project) return;

  panelPreview.className = `panel-preview ${project.theme}`;
  panelTitle.textContent = project.title;
  panelDescription.textContent = project.description;
  panelTags.innerHTML = createTags(project.tags);
  panelProject.href = project.projectUrl;
  panelSource.href = project.sourceUrl;
  panel.classList.add("open");
  panel.setAttribute("aria-hidden", "false");
  document.body.classList.add("panel-open");
  panel.querySelector("[data-panel-close]").focus();
}

function closeProject() {
  panel.classList.remove("open");
  panel.setAttribute("aria-hidden", "true");
  document.body.classList.remove("panel-open");
}

renderProjects();
initProjectsTabs();
renderExperience();
renderSkills();
syncDockRunningState();
updateMenuClock();
setInterval(updateMenuClock, 30_000);

windowTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    setActiveWindow(trigger.dataset.windowTrigger, true, { restoreMinimized: true });
  });
});

windowLayer?.addEventListener("click", (event) => {
  const zoom = event.target.closest("[data-window-zoom]");
  if (zoom?.dataset.windowZoom) {
    event.stopPropagation();
    toggleMaximize(zoom.dataset.windowZoom);
    return;
  }

  const minBtn = event.target.closest("[data-window-minimize]");
  if (minBtn?.dataset.windowMinimize) {
    event.stopPropagation();
    toggleMinimize(minBtn.dataset.windowMinimize);
    return;
  }

  const closeBtn = event.target.closest("[data-window-close]");
  if (closeBtn?.dataset.windowClose) {
    event.stopPropagation();
    closeWindow(closeBtn.dataset.windowClose);
  }
});

/**
 * Keeps the title bar below the menu bar and within the viewport while dragging.
 * Uses the full viewport for bounds (not .window-layer), so height/width aren't cut off by
 * workspace padding or min-height quirks on the scroll container parent.
 */
function clampWindowLayerPosition(win, chromeEl, layerX, layerY) {
  if (!windowLayer) {
    return { left: `${layerX}px`, top: `${layerY}px` };
  }

  const layerRect = windowLayer.getBoundingClientRect();
  const winRect = win.getBoundingClientRect();
  const chromeRect = chromeEl.getBoundingClientRect();
  const W = winRect.width;
  const H = winRect.height;
  const chromeH = chromeRect.height || 42;

  let cx = layerRect.left + layerX;
  let cy = layerRect.top + layerY;

  const topBar = document.querySelector(".top-bar");
  const menuBottom = topBar ? topBar.getBoundingClientRect().bottom : 0;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const minCy = menuBottom + H / 2;
  const maxCy = vh + H / 2 - chromeH;
  if (maxCy >= minCy) {
    cy = Math.min(Math.max(cy, minCy), maxCy);
  } else {
    cy = (minCy + maxCy) / 2;
  }

  const minCx = W / 2;
  const maxCx = vw - W / 2;
  if (maxCx >= minCx) {
    cx = Math.min(Math.max(cx, minCx), maxCx);
  } else {
    cx = vw / 2;
  }

  return {
    left: `${cx - layerRect.left}px`,
    top: `${cy - layerRect.top}px`
  };
}

function initWindowDragging() {
  if (!windowLayer) return;

  windowLayer.addEventListener("pointerdown", (e) => {
    if (!isDesktopWindowChrome()) return;
    if (e.button !== 0) return;

    const chrome = e.target.closest("[data-window-chrome]");
    if (!chrome) return;
    if (e.target.closest(".traffic-light")) return;
    if (e.target.closest("[data-window-tabs]")) return;

    const win = chrome.closest(".desktop-window");
    if (!win || win.classList.contains("closed") || win.classList.contains("minimized")) return;
    if (win.classList.contains("is-maximized")) return;

    e.preventDefault();

    const id = win.dataset.window;
    if (!id) return;

    setActiveWindow(id, false);

    const layerRect = windowLayer.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;

    const rect = win.getBoundingClientRect();
    const originCx = rect.left + rect.width / 2 - layerRect.left;
    const originCy = rect.top + rect.height / 2 - layerRect.top;

    win.style.left = `${originCx}px`;
    win.style.top = `${originCy}px`;
    win.style.transform = "translate(-50%, -50%)";

    win.classList.add("window-dragging");
    document.body.classList.add("window-drag-active");

    function onMove(ev) {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      const next = clampWindowLayerPosition(win, chrome, originCx + dx, originCy + dy);
      win.style.left = next.left;
      win.style.top = next.top;
    }

    function onUp() {
      win.classList.remove("window-dragging");
      document.body.classList.remove("window-drag-active");
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
    }

    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", onUp);
  });
}

windows.forEach((windowElement) => {
  windowElement.addEventListener("pointerdown", () => {
    const restore = windowElement.classList.contains("minimized");
    setActiveWindow(windowElement.dataset.window, false, { restoreMinimized: restore });
  });
  windowElement.addEventListener("focusin", () => {
    const restore = windowElement.classList.contains("minimized");
    setActiveWindow(windowElement.dataset.window, false, { restoreMinimized: restore });
  });
});

projectGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-project-index]");
  if (!card) return;
  openProject(Number(card.dataset.projectIndex));
});

document.querySelectorAll("[data-panel-close]").forEach((button) => {
  button.addEventListener("click", closeProject);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeProject();
});

function initStarfield() {
  const canvas = document.querySelector("[data-stars-canvas]");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const root = document.documentElement;
  let stars = [];

  let targetX = -120;
  let targetY = -120;
  let smoothX = -120;
  let smoothY = -120;
  let fadeTarget = 0;
  let fadeOpacity = 0;
  let rafId = null;
  /** After a full fade-out (or fresh load), next interaction jumps partway visible so stars don’t take forever. */
  let needsQuickReveal = true;

  /** How fast the lit circle follows the cursor (lower = more lag / softer exit from radius). */
  const POS_LERP = 0.042;
  /** Fade-in when the pointer returns (faster than before so refresh / first move isn’t a long wait). */
  const FADE_IN_LERP = 0.005;
  /** Pointer leaves: linear dim over this duration (ms). */
  const FADE_OUT_DURATION_MS = 1000;
  /** >1 widens the lit disk vs `--star-radius` (softer edge; distance is divided by this). */
  const BEAM_RADIUS_SCALE = 0.75;
  /** Max drift offset in CSS px — two layered sines per axis for non-repeating motion. */
  const DRIFT_AMPLITUDE_MAX = 6;

  /**
   * Radial beam 0 = cursor, 1 = outer edge of falloff (after BEAM_RADIUS_SCALE).
   * Double smoothstep = softer shoulder than a single step (no extra state / rings).
   */
  function beamAlphaAtUnit(u) {
    if (u <= 0) return 1;
    if (u >= 1) return 0;
    const s = 1 - u;
    const w = s * s * (3 - 2 * s);
    return w * w * (3 - 2 * w);
  }

  let revealRadiusPx = 360;
  /** Linear fade-out after pointer leave (see FADE_OUT_DURATION_MS). */
  let fadeOutStart = null;
  let fadeOutInitial = 1;

  function syncRevealRadius() {
    const probe = document.createElement("span");
    probe.setAttribute("aria-hidden", "true");
    probe.style.cssText =
      "position:absolute;left:0;top:0;width:var(--star-radius);height:0;visibility:hidden;pointer-events:none";
    document.body.appendChild(probe);
    const w = probe.getBoundingClientRect().width;
    revealRadiusPx = w > 1 ? w : 360;
    document.body.removeChild(probe);
  }

  function layoutStars(cssWidth, cssHeight) {
    const count = Math.min(680, Math.max(90, Math.floor((cssWidth * cssHeight) / 5500)));
    stars = Array.from({ length: count }, () => {
      const big = Math.random() < 0.09;
      const r = big ? Math.random() * 1.5 + 2.65 : Math.random() * 1.22 + 1.22;
      const a = Math.random() * 0.1 + 0.88;
      return {
        x: Math.random() * cssWidth,
        y: Math.random() * cssHeight,
        r,
        a,
        big,
        rot: Math.random() * Math.PI * 2,
        spikes8: big && Math.random() < 0.45,
        beam: 0,
        driftX: 0,
        driftY: 0,
        da:
          1.2 +
          (Math.random() * Math.random()) * (DRIFT_AMPLITUDE_MAX - 1.2),
        dwx: 0.001 + Math.random() * 0.002,
        dwy: 0.0009 + Math.random() * 0.0022,
        dwx2: 0.0022 + Math.random() * 0.004,
        dwy2: 0.002 + Math.random() * 0.004,
        dpx: Math.random() * Math.PI * 2,
        dpy: Math.random() * Math.PI * 2,
        dpx2: Math.random() * Math.PI * 2,
        dpy2: Math.random() * Math.PI * 2,
        rwobble: 0.00035 + Math.random() * 0.00045,
        rwobbleP: Math.random() * Math.PI * 2
      };
    });
  }

  function paint(now = performance.now()) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.width;
    const h = canvas.height;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.globalCompositeOperation = "lighter";

    const motionT = now;
    for (const s of stars) {
      const mult = s.beam;
      if (mult <= 0) continue;

      const a = s.a * mult;
      const spikeLen = s.r * (s.big ? 3.45 : 2.58);
      const rayW = Math.max(0.52, s.r * 0.118);
      const corePin = Math.max(0.52, s.r * 0.145);
      const coreHalo = s.r * 0.64;
      const px = s.x + s.driftX;
      const py = s.y + s.driftY;

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(s.rot + Math.sin(motionT * s.rwobble + s.rwobbleP) * 0.09);

      const rays = s.spikes8 ? 8 : 4;
      for (let i = 0; i < rays; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI * 2) / rays);
        const g = ctx.createLinearGradient(0, -spikeLen, 0, 0);
        g.addColorStop(0, "rgba(200, 235, 255, 0)");
        g.addColorStop(0.45, `rgba(220, 238, 255, ${a * 0.26})`);
        g.addColorStop(0.82, `rgba(255, 255, 255, ${Math.min(1, a * 0.88)})`);
        g.addColorStop(1, `rgba(255, 255, 255, ${Math.min(1, a)})`);
        ctx.fillStyle = g;
        ctx.fillRect(-rayW / 2, -spikeLen, rayW, spikeLen);
        ctx.restore();
      }

      ctx.restore();

      const corona = ctx.createRadialGradient(px, py, 0, px, py, coreHalo);
      corona.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, a)})`);
      corona.addColorStop(0.25, `rgba(238, 246, 255, ${a * 0.52})`);
      corona.addColorStop(0.58, `rgba(195, 218, 255, ${a * 0.18})`);
      corona.addColorStop(1, "rgba(255, 255, 255, 0)");

      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(px, py, coreHalo, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, a)})`;
      ctx.beginPath();
      ctx.arc(px, py, corePin * 0.55, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(245, 252, 255, ${Math.min(1, a * 0.98)})`;
      ctx.beginPath();
      ctx.arc(px, py, corePin * 0.28, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalCompositeOperation = "source-over";
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const cssW = rect.width;
    const cssH = rect.height;
    if (cssW < 2 || cssH < 2) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(cssW * dpr);
    canvas.height = Math.floor(cssH * dpr);
    syncRevealRadius();
    layoutStars(cssW, cssH);
    paint();
    if (fadeOpacity > 0.02) {
      requestTick();
    }
  }

  function tick() {
    smoothX += (targetX - smoothX) * POS_LERP;
    smoothY += (targetY - smoothY) * POS_LERP;

    if (fadeTarget === 0 && fadeOutStart != null) {
      const t = (performance.now() - fadeOutStart) / FADE_OUT_DURATION_MS;
      if (t >= 1) {
        fadeOpacity = 0;
        fadeOutStart = null;
        needsQuickReveal = true;
      } else {
        fadeOpacity = fadeOutInitial * (1 - t);
      }
    } else {
      const fadeDelta = fadeTarget - fadeOpacity;
      const fadeK = fadeDelta > 0 ? FADE_IN_LERP : 0.02;
      fadeOpacity += fadeDelta * fadeK;
      if (fadeTarget === 0 && fadeOpacity < 0.012) {
        needsQuickReveal = true;
      }
    }

    root.style.setProperty("--star-x", `${smoothX}px`);
    root.style.setProperty("--star-y", `${smoothY}px`);
    canvas.style.opacity = String(Math.max(0, Math.min(1, fadeOpacity)));

    const invR = 1 / revealRadiusPx;
    const bx = targetX;
    const by = targetY;
    const now = performance.now();
    for (const s of stars) {
      const dx =
        Math.sin(now * s.dwx + s.dpx) * s.da +
        Math.sin(now * s.dwx2 + s.dpx2) * s.da * 0.5;
      const dy =
        Math.cos(now * s.dwy + s.dpy) * s.da * 0.9 +
        Math.cos(now * s.dwy2 + s.dpy2) * s.da * 0.42;
      s.driftX = dx;
      s.driftY = dy;
      const px = s.x + dx;
      const py = s.y + dy;
      const d = Math.hypot(px - bx, py - by);
      const u = (d * invR) / BEAM_RADIUS_SCALE;
      s.beam = beamAlphaAtUnit(u);
    }

    paint(now);

    const distErr = Math.hypot(targetX - smoothX, targetY - smoothY);
    const fadeErr = Math.abs(fadeTarget - fadeOpacity);
    if (
      distErr > 0.35 ||
      fadeErr > 0.00006 ||
      fadeOutStart != null ||
      fadeOpacity > 0.015
    ) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  function requestTick() {
    if (rafId === null) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function onPointerActivity(event) {
    fadeOutStart = null;
    fadeTarget = 1;
    targetX = event.clientX;
    targetY = event.clientY;
    if (needsQuickReveal) {
      needsQuickReveal = false;
      fadeOpacity = Math.max(fadeOpacity, 0.58);
    }
    if (fadeOpacity < 0.04) {
      smoothX = targetX;
      smoothY = targetY;
    }
    requestTick();
  }

  function onLeave() {
    fadeTarget = 0;
    fadeOutInitial = Math.max(0.012, fadeOpacity);
    fadeOutStart = performance.now();
    requestTick();
  }

  window.addEventListener("resize", resize);
  document.addEventListener("pointermove", onPointerActivity, { passive: true });
  document.addEventListener("pointerdown", onPointerActivity, { passive: true });
  document.addEventListener("mouseleave", onLeave);

  resize();
}

function initAboutProseSteps() {
  const aboutWin = document.querySelector('[data-window="about"]');
  const tabsHost = aboutWin?.querySelector("[data-about-tabs]");
  const root = aboutWin?.querySelector("[data-about-prose]");
  const aboutDescriptor = aboutWin?.querySelector("[data-about-descriptor]");
  if (!tabsHost || !root) return;

  const panels = [...root.querySelectorAll("[data-about-panel]")];

  if (panels.length === 0) return;

  tabsHost.replaceChildren();

  const lastIndex = panels.length - 1;
  let index = 0;

  const tabs = panels.map((panel, i) => {
    const step = panel.querySelector(".about-prose__step");
    const raw = step?.dataset?.aboutTabLabel?.trim() || `section ${i + 1}`;
    const label = raw.toLowerCase();

    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "about-tabs__tab";
    tab.id = `about-tab-${i}`;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-selected", i === 0 ? "true" : "false");
    tab.setAttribute("aria-controls", panel.id);
    tab.tabIndex = i === 0 ? 0 : -1;
    tab.dataset.aboutTabIndex = String(i);
    tab.textContent = label;
    tab.addEventListener("click", () => {
      index = i;
      render();
      tab.focus({ preventScroll: true });
    });
    tabsHost.appendChild(tab);
    return tab;
  });

  function clampIndex() {
    if (index < 0) index = 0;
    if (index > lastIndex) index = lastIndex;
  }

  function render() {
    clampIndex();

    panels.forEach((panel, i) => {
      const on = i === index;
      panel.classList.toggle("is-active", on);
      panel.hidden = !on;
    });

    tabs.forEach((btn, i) => {
      const on = i === index;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
      btn.tabIndex = on ? 0 : -1;
    });

    if (aboutDescriptor) {
      const active = tabs[index]?.textContent?.trim() || `section ${index + 1}`;
      aboutDescriptor.textContent = `about - ${active}`;
    }

  }

  refreshAboutProseSteps = render;

  tabsHost.setAttribute("aria-orientation", "horizontal");

  tabsHost.addEventListener("keydown", e => {
    if (!tabsHost.contains(document.activeElement)) return;
    const key = e.key;
    let next = index;

    if (key === "ArrowRight" || key === "ArrowDown") {
      e.preventDefault();
      next = Math.min(index + 1, lastIndex);
    } else if (key === "ArrowLeft" || key === "ArrowUp") {
      e.preventDefault();
      next = Math.max(index - 1, 0);
    } else if (key === "Home") {
      e.preventDefault();
      next = 0;
    } else if (key === "End") {
      e.preventDefault();
      next = lastIndex;
    } else {
      return;
    }

    if (next !== index) index = next;
    render();
    tabs[index]?.focus({ preventScroll: true });
  });

  render();
}

/**
 * Maximised windows sit at `top: var(--menu-bar-height)`. Matching that variable to the
 * rendered `.top-bar` removes the hairline strip when `(2.5rem)` does not equal the menu height.
 */
function initMenuBarHeightSync() {
  const bar = document.querySelector(".top-bar");
  if (!bar) return;

  let rafId = null;
  function apply() {
    if (rafId != null) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = null;
      document.documentElement.style.setProperty("--menu-bar-height", `${bar.getBoundingClientRect().height}px`);
    });
  }

  apply();
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(apply).observe(bar);
  }
  window.addEventListener("resize", apply);

  document.fonts?.ready?.then(apply);
}

initMenuBarHeightSync();
initDockMagnification();
initAboutProseSteps();
initWindowDragging();
initStarfield();
