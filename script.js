const portfolioData = {
  projects: [
    {
      title: "SmartPathAI",
      summary: "An AI study assistant that turns uploaded PDFs into interactive knowledge graphs, then quizzes students and tracks which topics need review.",
      description:
        "SmartPathAI helps students study from their own material. Upload a PDF and the app builds a knowledge graph of its topics, which students can search, ask a chatbot about, and be quizzed on. As a team lead and backend developer, I led the effort to restructure the 100+ node graph, engineering LLM prompts that organize each topic into prerequisite subtopics. I also designed adaptive node sizing and a deduplication system that cut the total node count by 50%.",
      tags: ["Neo4j", "Cypher", "React", "TypeScript", "Prompt Engineering", "Leadership"],
      details: {
        overview:
          "SmartPathAI connects studying and self-testing: the team's app maps out what a document covers, quizzes students on it, and shows them what to review next.",
        features: [
          "Turns uploaded PDFs into knowledge graphs tailored to each subject.",
          "Keyword and semantic search that finds related concepts, even without an exact match.",
          "A chatbot that uses the graph to answer questions and explain concepts.",
          "Custom quizzes with hints, plus a profile that tracks confidence and topics to review."
        ],
        challenges: [
          "Restructuring a graph of 100+ nodes so it could support a guided study path.",
          "Getting LLM prompts to produce a clear hierarchy of prerequisites instead of a loose web of topics.",
          "Finding and merging identical nodes, which cut the total node count by 50%.",
          "Replacing hardcoded node sizes with sizes that adapt to how connected each topic is."
        ],
        learnings: [
          "Learned how much prompt structure affects LLM output, and to refine prompts through repeated testing.",
          "Gained hands-on experience modeling prerequisites and relationships in Neo4j and Cypher.",
          "Saw how removing duplicate nodes can make a large graph clearer and more useful.",
          "Strengthened how I lead a team, from splitting up work to keeping everyone moving toward one goal."
        ]
      },
      projectUrl: "#",
      sourceUrl: "#",
      theme: "smartpath",
      scene: "smartpath"
    },
    {
      title: "echoAI",
      summary: "An offline Android accessibility assistant for deaf and hard-of-hearing users that classifies urgent sounds and localizes their direction in real time.",
      description:
        "echoAI is a mobile accessibility app that helps deaf and hard-of-hearing users understand urgent environmental sounds and where they are coming from. It listens offline, identifies important sounds, estimates direction, and provides clear visual and haptic alerts. The app is designed to be privacy-friendly, practical for daily use, and fast enough to run smoothly on-device.",
      tags: ["Android", "Python", "Machine Learning", "Audio Processing", "Accessibility"],
      details: {
        overview:
          "echoAI helps deaf and hard-of-hearing users detect, localize, and prioritize urgent environmental sounds in real time, fully on-device.",
        features: [
          "Real-time sound identification and directional localization.",
          "Urgency-ranked alerts with visual and haptic feedback.",
          "Offline-first operation with privacy-preserving on-device inference.",
          "Configurable profiles and alert sensitivity for different contexts."
        ],
        challenges: [
          "Reliable localization with constrained phone microphone geometry.",
          "Balancing latency, battery usage, and always-on responsiveness.",
          "Handling overlapping and noisy sound environments consistently.",
          "Designing intuitive directional feedback that is quick to interpret."
        ],
        learnings: [
          "Improved practical Android ML integration and optimization.",
          "Strengthened system design for real-time audio pipelines.",
          "Deepened understanding of accessibility-first product decisions.",
          "Learned to tune signal processing tradeoffs for mobile hardware."
        ]
      },
      projectUrl: "https://devpost.com/software/echoai-t7ol0v?_gl=1*11gkmj5*_gcl_au*MTgzMjcxODY3NC4xNzc2ODkwMjAx*_ga*NDE4MTU1ODMwLjE3NzY4OTAyMDE.*_ga_0YHJK3Y10M*czE3Nzc5NDI1NTMkbzEyJGcxJHQxNzc3OTQyNjE0JGo2MCRsMCRoMA..",
      sourceUrl: "https://github.com/johndoan09/EchoAI",
      theme: "echoai"
    },
    {
      title: "Spooky Scary Scram",
      summary: "An interactive suspense game where players guide a mouse to cheese before a cat reaches milk.",
      description:
        "This project is an interactive and thrilling adventure game that immerses players in a suspenseful chase between a mouse and cat. In this game, players step into the shoes of the clever mouse, as he embarks on a mission to reach his beloved cheese before the mischievous cat can get to his milk. Through utilizing JavaScript, HTML, and CSS, the game combines strategy, quick thinking, and an element of surprise to deliver an exciting and immersive experience.",
      tags: ["JavaScript", "HTML/CSS", "Game Logic", "UI/UX"],
      details: {
        overview:
          "Spooky Scary Scram is a browser-based mouse-versus-cat adventure focused on fast decisions, stage progression, and replayable suspense.",
        features: [
          "Interactive multi-stage gameplay with win/lose progression states.",
          "Door-picking and hide-and-seek mechanics that drive suspense.",
          "Responsive game interface with lightweight controls and transitions.",
          "Rules and stage prompts to keep gameplay clear and accessible."
        ],
        challenges: [
          "Balancing randomness and fairness so rounds feel exciting but not frustrating.",
          "Managing game state transitions cleanly across many stage outcomes.",
          "Keeping interactions smooth while frequently updating DOM elements.",
          "Designing visuals and feedback that communicate urgency quickly."
        ],
        learnings: [
          "Improved event-driven JavaScript architecture for interactive games.",
          "Stronger UI/UX instincts for pacing, feedback, and player clarity.",
          "Learned to modularize game logic for easier debugging and iteration.",
          "Gained experience optimizing browser performance in real-time gameplay."
        ]
      },
      projectUrl: "https://scaryscram.netlify.app/",
      sourceUrl: "#",
      theme: "scram"
    },
    {
      title: "Ideal Course Mapping",
      summary: "Degree-path planning tool that helps students identify optimal course sequences and graduate on time.",
      description:
        "This project assists students in identifying the optimal path to earning their degrees. By utilizing Microsoft Excel, data pertaining to majors and their corresponding courses was meticulously entered. Python was then employed to organize this data into a format suitable for Curricular Analytics, which facilitated the visualization and analysis of the information. Curricular Analytics enabled students to effectively plan their future college courses, empowering them to make informed decisions and graduate on schedule.",
      tags: ["Python", "Data Engineering", "Graph Modeling", "Leadership"],
      details: {
        overview:
          "Ideal Course Mapping helps students plan efficient degree pathways by organizing curriculum data and visualizing prerequisite structure.",
        features: [
          "Structured major/course dataset built from curriculum requirements.",
          "Python pipeline that transforms raw curriculum data for analysis.",
          "Curricular Analytics visualizations for course dependency planning.",
          "Student-facing planning support to improve long-term scheduling."
        ],
        challenges: [
          "Collecting and normalizing many curriculum records accurately.",
          "Mapping prerequisite relationships in a usable graph structure.",
          "Keeping transformed data consistent across majors and updates.",
          "Presenting complex pathways in a way students can act on quickly."
        ],
        learnings: [
          "Improved practical data-pipeline design with Python.",
          "Strengthened graph-thinking for curriculum dependency analysis.",
          "Learned to connect technical outputs to real student outcomes.",
          "Gained experience balancing data quality with project velocity."
        ]
      },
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
      date: "May 2026 - Aug 2026",
      title: "Software Engineering Intern",
      meta: "IBM - Guardium, Lowell, MA",
      body:
        "Built an end-to-end test automation framework integrated into CI/CD, cutting daily backup/restore validation from 45 minutes to under 1 minute and becoming the team's standard testing method for 10+ engineers; designed a JSON-config-driven test architecture covering 6 backup protocols; and orchestrated a Node.js, Cypress, and Python pipeline that reduced failure diagnosis from 30 to 5 minutes."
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
      "Cypress",
      "Gauge",
      "Taiko",
      "React",
      "Node.js",
      "Firebase",
      "GitHub Actions",
      "Jira",
      "Looker Studio",
      "Git",
      "MySQL",
      "Neo4j",
      "AWS CloudWatch",
      "TensorFlow"
    ],
    Concepts: [
      "Data Structures",
      "Algorithms",
      "OOP",
      "Databases",
      "CI/CD",
      "Testing Automation",
      "Prompt Engineering"
    ],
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
let refreshAboutProseSteps = () => { };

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
    // Also forget any custom size, so the window reopens at its default size.
    el.style.removeProperty("width");
    el.style.removeProperty("height");
    el.classList.remove("is-resized");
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
    const isSpooky = project.title.toLowerCase() === "spooky scary scram";
    const primaryCtaLabel = isSpooky ? "play game" : "view project";
    const primaryCta =
      project.projectUrl && project.projectUrl !== "#"
        ? `<a class="button button-primary" href="${project.projectUrl}" target="_blank" rel="noopener noreferrer">${primaryCtaLabel}</a>`
        : "";
    const sourceCta =
      project.sourceUrl && project.sourceUrl !== "#"
        ? `<a class="button button-secondary" href="${project.sourceUrl}" target="_blank" rel="noopener noreferrer">source</a>`
        : "";

    const detailsSection =
      project.details
        ? `
      <section class="project-case-study">
        <p class="project-case-study__overview">${project.details.overview}</p>
        <div class="project-case-study__grid">
          ${["features", "challenges", "learnings"]
            .filter((section) => project.details[section]?.length)
            .map(
              (section) => `
          <article class="project-case-study__card">
            <h3>${section[0].toUpperCase() + section.slice(1)}</h3>
            <ul>${project.details[section].map((item) => `<li>${item}</li>`).join("")}</ul>
          </article>`
            )
            .join("")}
        </div>
      </section>`
        : "";

    const panel = document.createElement("section");
    panel.className = "projects-tab-panel";
    panel.setAttribute("role", "tabpanel");
    panel.id = `projects-tabpanel-project-${i}`;
    panel.dataset.projectPanelId = `project-${i}`;
    panel.hidden = true;
    const intro = `
      <p class="eyebrow">Project</p>
      <h2>${project.title}</h2>
      <p class="large-copy">${project.description}</p>
      <div class="tag-row">${createTags(project.tags)}</div>`;
    // Projects with an animated scene show it to the right of the description.
    const hero = project.scene
      ? `
      <div class="project-hero">
        <div class="project-hero__text">${intro}</div>
        <div class="about-constellation project-hero__scene" data-project-scene="${project.scene}">
          <div class="about-constellation__head">
            <p class="eyebrow">dsa study path</p>
            <p class="about-constellation__hint">hover a star or drag to rotate</p>
          </div>
          <div class="about-constellation__sky" data-about-constellation-sky>
            <canvas class="about-constellation__canvas" aria-hidden="true" data-about-constellation-canvas></canvas>
            <div class="about-constellation__nodes" data-about-constellation-nodes></div>
          </div>
        </div>
      </div>`
      : intro;
    panel.innerHTML = `
      <div class="panel-preview ${project.theme}" aria-hidden="true"></div>
      ${hero}
      ${detailsSection}
      <div class="action-row">
        ${primaryCta}
        ${sourceCta}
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
    // Clicking a tab switches sections; the empty space beside the tabs drags the window.
    if (e.target.closest(".about-tabs__tab")) return;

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

/** Lets every window be resized from its edges and corners; the opposite side stays put. */
function initWindowResizing() {
  if (!windowLayer) return;

  const MIN_WIDTH = 360;
  const MIN_HEIGHT = 360; // matches min-height on .desktop-window
  const directions = ["n", "s", "e", "w", "ne", "nw", "se", "sw"];

  // Keeps a value between min and max.
  const clamp = (value, min, max) => Math.max(min, Math.min(value, max));

  function startResize(e, win, handle, dir) {
    if (e.button !== 0 || !isDesktopWindowChrome()) return;
    if (win.classList.contains("is-maximized")) return;
    e.preventDefault();

    // Where everything was when the mouse was pressed.
    const start = win.getBoundingClientRect();
    const layerRect = windowLayer.getBoundingClientRect();
    const menuBottom = document.querySelector(".top-bar")?.getBoundingClientRect().bottom ?? 0;

    function onMove(ev) {
      const dx = ev.clientX - e.clientX;
      const dy = ev.clientY - e.clientY;
      let { left, right, top, bottom } = start;

      // Move only the side(s) being dragged.
      if (dir.includes("e")) {
        right = clamp(right + dx, left + MIN_WIDTH, Math.max(window.innerWidth, start.right));
      }
      if (dir.includes("w")) {
        left = clamp(left + dx, Math.min(0, start.left), right - MIN_WIDTH);
      }
      if (dir.includes("s")) {
        bottom = clamp(bottom + dy, top + MIN_HEIGHT, Math.max(window.innerHeight, start.bottom));
      }
      if (dir.includes("n")) {
        top = clamp(top + dy, Math.min(menuBottom, start.top), bottom - MIN_HEIGHT);
      }

      // Windows are positioned by their center, so left/top are midpoints.
      win.classList.add("is-resized");
      win.style.width = `${right - left}px`;
      win.style.height = `${bottom - top}px`;
      win.style.left = `${(left + right) / 2 - layerRect.left}px`;
      win.style.top = `${(top + bottom) / 2 - layerRect.top}px`;
    }

    // Keep following the mouse even if it gets ahead of the edge.
    handle.setPointerCapture(e.pointerId);
    handle.addEventListener("pointermove", onMove);
    handle.addEventListener(
      "lostpointercapture",
      () => handle.removeEventListener("pointermove", onMove),
      { once: true }
    );
  }

  windows.forEach((win) => {
    directions.forEach((dir) => {
      const handle = document.createElement("div");
      handle.className = `window-resize window-resize--${dir}`;
      handle.setAttribute("aria-hidden", "true");
      handle.addEventListener("pointerdown", (e) => startResize(e, win, handle, dir));
      win.appendChild(handle);
    });
  });
}

initWindowResizing();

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
    const count = Math.min(980, Math.max(130, Math.floor((cssWidth * cssHeight) / 3800)));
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

/** Builds constellation stars from groups of names that share a category and color. */
function makeConstellationStars(groups) {
  return groups.flatMap(({ label, rgb, names }) =>
    (names ?? []).map((name) => ({ name, category: label, rgb, lit: 0 }))
  );
}

/** The skills map in the About window. Add a skill to portfolioData.skills and it gets a star. */
function initAboutConstellation() {
  const { skills } = portfolioData;
  const stars = makeConstellationStars([
    { label: "language", rgb: "124, 180, 255", names: skills.Languages },
    { label: "tool", rgb: "232, 204, 122", names: skills["Frameworks & Tools"] },
    { label: "concept", rgb: "190, 160, 255", names: skills.Concepts }
  ]);
  initConstellation(document.querySelector("[data-about-constellation]"), stars);
}

/**
 * Draws a rotating 3D constellation. Used by the skills map and the SmartPathAI tab.
 * routes (optional) are lists of star names; a gold path travels along each one in turn.
 */
function initConstellation(root, stars, routes = []) {
  const sky = root?.querySelector("[data-about-constellation-sky]");
  const nodesHost = root?.querySelector("[data-about-constellation-nodes]");
  const canvas = root?.querySelector("[data-about-constellation-canvas]");
  const ctx = canvas?.getContext("2d");
  if (!sky || !nodesHost || !ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SPIN = reducedMotion ? 0 : 0.0002; // rotation speed (higher = faster)
  const SLOW_SPIN = 0.12; // share of that speed kept while the mouse is near a star
  const TILT = reducedMotion ? 0 : 0.12; // how far the cluster leans toward the mouse
  const DRAG_TURN = 0.005; // how far the cluster turns per pixel dragged
  const MAX_PITCH = 1.2; // how far it can be tipped up or down (1.57 = straight up)
  const LINKS_PER_STAR = 3; // each star joins this many of its nearest neighbors
  const DUST_COUNT = 140; // tiny unlabeled stars
  const SHOWCASE_TIME = 4000; // how long each skill is highlighted when the mouse is away, in ms
  const SHOWCASE_DELAY = 1500; // wait after the mouse leaves before highlighting starts, in ms
  const SHOWCASE_SPIN = 0.6; // share of the normal rotation speed while highlighting
  const SHOWCASE_GLIDE = 0.045; // how quickly the light drifts to the next skill (lower = slower)
  const SHOWCASE_FADE = 0.035; // how quickly skills brighten and dim (lower = softer)

  const TRAVEL_TIME = 1600; // how long the gold path takes to reach the next star, in ms
  const PATH_FADE_TIME = 1200; // how long a finished path takes to fade out, in ms
  const PATH_RGB = "232, 204, 122";

  // 1. Turn route names into stars, and list each pair of stars a path travels between.
  const paths = routes.map((names) =>
    names.map((name) => stars.find((star) => star.name === name)).filter(Boolean)
  );
  const pathSteps = paths.flatMap((path) => path.slice(1).map((star, i) => [path[i], star]));
  const followsPath = paths.length > 0 && !reducedMotion;

  const randomBetween = (min, max) => min + Math.random() * (max - min);
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);

  // A random 3D point between two distances from the center of the cluster.
  function randomPoint(minRadius, maxRadius) {
    const angle = randomBetween(0, Math.PI * 2);
    const up = randomBetween(-1, 1);
    const ring = Math.sqrt(1 - up * up);
    const radius = randomBetween(minRadius, maxRadius);
    return { x: Math.cos(angle) * ring * radius, y: up * radius, z: Math.sin(angle) * ring * radius };
  }

  // 2. Place stars in a loose ball. Each one tries several random spots and keeps the one
  //    farthest from the stars already placed.
  const SPOTS_TO_TRY = 20;
  stars.forEach((star, i) => {
    const placed = stars.slice(0, i);
    let bestGap = -1;
    for (let attempt = 0; attempt < SPOTS_TO_TRY; attempt++) {
      const spot = randomPoint(0.55, 1);
      const gap = Math.min(...placed.map((other) => distance(spot, other)));
      if (gap > bestGap) {
        bestGap = gap;
        Object.assign(star, spot);
      }
    }
  });

  // Swap stars around so each path makes short hops instead of crossing the whole cluster.
  if (pathSteps.length) {
    const swap = (a, b) => {
      const { x, y, z } = a;
      Object.assign(a, { x: b.x, y: b.y, z: b.z });
      Object.assign(b, { x, y, z });
    };
    const totalLength = () => pathSteps.reduce((sum, [a, b]) => sum + distance(a, b), 0);
    let shortest = totalLength();
    for (let attempt = 0; attempt < 3000; attempt++) {
      const a = stars[Math.floor(Math.random() * stars.length)];
      const b = stars[Math.floor(Math.random() * stars.length)];
      swap(a, b);
      const length = totalLength();
      if (length < shortest) shortest = length;
      else swap(a, b);
    }
  }

  const dust = Array.from({ length: DUST_COUNT }, () => ({
    ...randomPoint(0.3, 1.4),
    size: randomBetween(0.4, 1.1)
  }));

  // 3. Connect stars: every possible pair, shortest first.
  const pairs = stars
    .flatMap((a, i) => stars.slice(i + 1).map((b) => ({ a, b, length: distance(a, b) })))
    .sort((p, q) => p.length - q.length);

  // Join the nearest unconnected star until all of them are linked.
  const links = new Set();
  const connected = new Set(stars.slice(0, 1));
  while (connected.size < stars.length) {
    const next = pairs.find(({ a, b }) => connected.has(a) !== connected.has(b));
    links.add(next);
    connected.add(next.a).add(next.b);
  }

  // Then link every star to its nearest neighbors (the Set ignores repeats).
  stars.forEach((star) => {
    pairs
      .filter(({ a, b }) => a === star || b === star)
      .slice(0, LINKS_PER_STAR)
      .forEach((pair) => links.add(pair));
  });

  // Every hop on a path gets a line too.
  pathSteps.forEach((step) => {
    links.add(pairs.find(({ a, b }) => step.includes(a) && step.includes(b)));
  });

  // Draw the stars.
  nodesHost.replaceChildren();
  stars.forEach((star) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "about-constellation__node";
    button.setAttribute("aria-label", `${star.name}, ${star.category}`);
    button.style.setProperty("--star-rgb", star.rgb);
    button.style.setProperty("--star-size", `${randomBetween(3.5, 7).toFixed(1)}px`);
    button.style.setProperty("--twinkle", `${randomBetween(3, 6).toFixed(1)}s`);
    button.style.setProperty("--delay", `${randomBetween(-6, 0).toFixed(1)}s`);

    const dot = document.createElement("span");
    dot.className = "about-constellation__star";

    const label = document.createElement("span");
    label.className = "about-constellation__label";
    label.textContent = star.name;

    const category = document.createElement("span");
    category.className = "about-constellation__category";
    category.textContent = star.category;

    label.appendChild(category);
    button.append(dot, label);
    nodesHost.appendChild(button);
    star.el = button;
  });

  // 4. A soft light follows the mouse, and stars brighten as it gets close.
  const REACH = 170; // how far the light spreads, in px
  const GLIDE = 0.1; // how closely the light follows the mouse (lower = more trailing)
  const FADE = 0.07; // how quickly brightness changes (lower = softer)
  const LABEL_RANGE = 44; // how near the mouse must be for a star to show its name, in px
  const CAMERA = 3; // viewing distance (lower = stronger 3D effect)

  const mouse = { x: 0, y: 0 };
  const light = { x: 0, y: 0, strength: 0 };
  const tilt = { x: 0, y: 0 };
  let lightOn = false;
  let frameId = null;
  let lastTime = 0;
  const drag = { on: false, x: 0, y: 0 }; // x/y = pixels dragged since the last frame
  let angle = 0; // left/right rotation
  let pitch = 0; // up/down rotation, changed only by dragging
  let speed = SPIN;
  let active = null; // star showing its label
  let focused = null; // star selected with the keyboard
  let showcased = null; // star highlighted automatically while the mouse is away
  let nextShowcaseAt = 0;

  // Turns a 3D point with the cluster, then flattens it to a spot on screen.
  function project(point, width, height) {
    const radiusX = width * 0.43;
    const radiusY = Math.min(height * 0.43, radiusX * 1.25);
    const turn = angle + tilt.x;
    const x = point.x * Math.cos(turn) + point.z * Math.sin(turn);
    const turnedZ = point.z * Math.cos(turn) - point.x * Math.sin(turn);
    const lean = pitch + tilt.y;
    const y = point.y * Math.cos(lean) - turnedZ * Math.sin(lean);
    const z = point.y * Math.sin(lean) + turnedZ * Math.cos(lean);
    point.scale = CAMERA / (CAMERA - z); // nearer = larger
    point.depth = Math.min(1, Math.max(0, (z + 1) / 2)); // 0 = back, 1 = front
    point.px = width / 2 + x * radiusX * point.scale;
    point.py = height / 2 + y * radiusY * point.scale;
  }

  // Brightness from the light: 1 at its center, fading to 0 at REACH.
  function lightAt(point) {
    const closeness = Math.max(0, 1 - Math.hypot(point.px - light.x, point.py - light.y) / REACH);
    return closeness * closeness * (3 - 2 * closeness) * light.strength;
  }

  // The gold path: reached counts stars visited (1.5 = halfway from the second to the third).
  const journey = {
    path: paths[0] ?? [],
    time: 0,
    reached: reducedMotion ? Infinity : 0, // with reduced motion, show the whole path
    visible: 1,
    traveling: false,
    head: { px: 0, py: 0 }
  };

  // Moves the gold path along, stopping at each star, then starts the next route.
  function updateJourney(elapsed) {
    journey.time += elapsed;
    const step = Math.floor(journey.time / SHOWCASE_TIME);
    const timeInStep = journey.time % SHOWCASE_TIME;

    if (step >= journey.path.length) {
      showcased = null;
      journey.traveling = false;
      journey.visible = Math.max(0, 1 - timeInStep / PATH_FADE_TIME);
      if (journey.visible === 0) {
        journey.path = paths[(paths.indexOf(journey.path) + 1) % paths.length];
        journey.time = 0;
        journey.reached = 0;
        journey.visible = 1;
      }
      return;
    }

    const progress = step === 0 ? 1 : Math.min(1, timeInStep / TRAVEL_TIME);
    const share = progress * progress * (3 - 2 * progress);
    const to = journey.path[step];
    const from = journey.path[Math.max(0, step - 1)];
    showcased = to;
    journey.traveling = progress < 1;
    journey.reached = step === 0 ? 0 : step - 1 + share;
    journey.head.px = from.px + (to.px - from.px) * share;
    journey.head.py = from.py + (to.py - from.py) * share;
    if (light.strength < 0.05) {
      light.x = journey.head.px;
      light.y = journey.head.py;
    }
  }

  // How fast to turn so the path's next star comes to the front, just left of center.
  function speedTowardPath() {
    const gap = Math.atan2(-showcased.x, showcased.z) - 0.15 - (angle + tilt.x);
    const shortestGap = Math.atan2(Math.sin(gap), Math.cos(gap));
    return Math.max(-0.0008, Math.min(0.0008, shortestGap * 0.0015));
  }

  // While nobody is using the map, follow the path or highlight one star at a time.
  function updateShowcase(now, elapsed) {
    if (lightOn || focused || drag.on) {
      showcased = null;
      journey.traveling = false;
      nextShowcaseAt = now + SHOWCASE_DELAY;
      return;
    }
    if (now < nextShowcaseAt) return;
    if (followsPath) {
      updateJourney(elapsed);
      return;
    }

    // Look ahead to halfway through the highlight, aiming slightly left of center so the
    // star drifts toward the middle and its label has room on the right.
    const turn = angle + tilt.x + (SPIN * SHOWCASE_SPIN * SHOWCASE_TIME) / 2 + 0.25;
    const lean = pitch + tilt.y;
    const futureDepth = (star) =>
      star.y * Math.sin(lean) + (star.z * Math.cos(turn) - star.x * Math.sin(turn)) * Math.cos(lean);

    // Nearest to the front wins, with a penalty for each time a skill has been shown.
    const score = (star) => futureDepth(star) - 0.25 * (star.timesShown ?? 0);
    const others = stars.filter((star) => star !== showcased);
    const inFront = others.filter((star) => futureDepth(star) > 0.1);
    const choices = inFront.length ? inFront : others;
    if (!choices.length) return;

    showcased = choices.reduce((best, star) => (score(star) > score(best) ? star : best));
    showcased.timesShown = (showcased.timesShown ?? 0) + 1;
    nextShowcaseAt = now + SHOWCASE_TIME;

    // If the light had faded out, start it at the star instead of sliding across the map.
    if (light.strength < 0.05) {
      light.x = showcased.px;
      light.y = showcased.py;
    }
  }

  function findActiveStar() {
    if (focused) return focused;
    if (!lightOn || drag.on) return journey.traveling ? null : showcased;
    let best = null;
    let bestScore = Infinity;
    stars.forEach((star) => {
      const gap = Math.hypot(star.px - mouse.x, star.py - mouse.y);
      if (gap > LABEL_RANGE) return;
      // Prefer stars in front, and stick with the current one so labels don't flicker.
      const score = gap - star.depth * 10 - (star === active ? 10 : 0);
      if (score < bestScore) {
        best = star;
        bestScore = score;
      }
    });
    return best;
  }

  function drawCanvas(width, height) {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(width * ratio);
    const pixelHeight = Math.round(height * ratio);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);

    dust.forEach((speck) => {
      const alpha = 0.12 + 0.3 * speck.depth + 0.45 * lightAt(speck);
      ctx.fillStyle = `rgba(214, 228, 255, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(speck.px, speck.py, speck.size * speck.scale, 0, Math.PI * 2);
      ctx.fill();
    });

    // Lines blend between their stars' colors; nearer and better-lit ends are brighter.
    const lineColor = (star) => `rgba(${star.rgb}, ${(0.07 + 0.25 * star.depth + 0.5 * star.lit).toFixed(3)})`;
    links.forEach(({ a, b }) => {
      const gradient = ctx.createLinearGradient(a.px, a.py, b.px, b.py);
      gradient.addColorStop(0, lineColor(a));
      gradient.addColorStop(1, lineColor(b));
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 0.5 + 0.35 * (a.depth + b.depth);
      ctx.beginPath();
      ctx.moveTo(a.px, a.py);
      ctx.lineTo(b.px, b.py);
      ctx.stroke();
    });

    drawPath();
  }

  function drawPathGlow(x, y, size, alpha) {
    const glow = ctx.createRadialGradient(x, y, 0, x, y, size);
    glow.addColorStop(0, `rgba(${PATH_RGB}, ${alpha.toFixed(3)})`);
    glow.addColorStop(1, `rgba(${PATH_RGB}, 0)`);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }

  // The gold line as far as it has traveled, with a glow on each star it has reached.
  function drawPath() {
    const { path, reached, visible, traveling, head } = journey;
    const strength = (star) => (0.35 + 0.55 * star.depth) * visible;
    path.forEach((star, i) => {
      if (reached < i || (i === 0 && journey.time === 0 && !reducedMotion)) return;
      drawPathGlow(star.px, star.py, 18 * star.scale, 0.55 * strength(star));
      const next = path[i + 1];
      const share = Math.min(1, reached - i);
      if (!next || share <= 0) return;
      ctx.strokeStyle = `rgba(${PATH_RGB}, ${((strength(star) + strength(next)) / 2).toFixed(3)})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(star.px, star.py);
      ctx.lineTo(star.px + (next.px - star.px) * share, star.py + (next.py - star.py) * share);
      ctx.stroke();
    });
    if (traveling) drawPathGlow(head.px, head.py, 11, 0.95 * visible);
  }

  function animate(now) {
    frameId = requestAnimationFrame(animate);
    const width = sky.clientWidth;
    const height = sky.clientHeight;
    if (!width || !height) return;
    const elapsed = Math.min(now - lastTime, 50); // avoids a jump after a pause
    lastTime = now;

    // Ease the spin, tilt and light part of the way to their targets, so everything glides.
    if (drag.on) {
      // Turn with the mouse, and remember the speed so letting go carries on smoothly.
      const turned = drag.x * DRAG_TURN;
      angle += turned;
      pitch = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, pitch - drag.y * DRAG_TURN));
      speed += (turned / Math.max(elapsed, 1) - speed) * 0.3;
      drag.x = 0;
      drag.y = 0;
    } else {
      const spinShare = showcased ? SHOWCASE_SPIN : active ? SLOW_SPIN : 1;
      const goalSpeed = followsPath && showcased ? speedTowardPath() : SPIN * spinShare;
      speed += (goalSpeed - speed) * FADE;
      angle += speed * elapsed;
    }
    tilt.x += ((lightOn ? (mouse.x / width - 0.5) * 2 * TILT : 0) - tilt.x) * 0.04;
    tilt.y += ((lightOn ? (0.5 - mouse.y / height) * 2 * TILT : 0) - tilt.y) * 0.04;

    stars.forEach((star) => project(star, width, height));
    dust.forEach((speck) => project(speck, width, height));

    updateShowcase(now, elapsed);
    const followed = focused ?? (followsPath && showcased ? journey.head : showcased);
    if (followed) {
      mouse.x = followed.px;
      mouse.y = followed.py;
    }
    // Softer transitions for the automatic showcase, quicker ones for the mouse.
    const glide = showcased ? SHOWCASE_GLIDE : GLIDE;
    const fade = showcased ? SHOWCASE_FADE : FADE;
    sky.classList.toggle("is-showcasing", Boolean(showcased));
    light.x += (mouse.x - light.x) * glide;
    light.y += (mouse.y - light.y) * glide;
    light.strength += ((lightOn || showcased ? 1 : 0) - light.strength) * fade;
    sky.style.setProperty("--glow-x", `${light.x.toFixed(1)}px`);
    sky.style.setProperty("--glow-y", `${light.y.toFixed(1)}px`);
    sky.style.setProperty("--glow-strength", light.strength.toFixed(3));

    const next = findActiveStar();
    if (next && next !== active) {
      // Open the label toward the middle so it isn't cut off.
      next.el.classList.toggle("about-constellation__node--flip", next.px > width * 0.55);
    }
    active = next;

    stars.forEach((star) => {
      const goal = star === active ? 1 : lightAt(star);
      star.lit += (goal - star.lit) * fade;
      const { style, classList } = star.el;
      style.transform = `translate(${star.px.toFixed(2)}px, ${star.py.toFixed(2)}px) translate(-50%, -50%)`;
      style.opacity = Math.max(0.3 + 0.5 * star.depth, star.lit).toFixed(3);
      style.zIndex = star === active ? 200 : Math.round(star.depth * 100);
      style.setProperty("--depth-scale", star.scale.toFixed(3));
      style.setProperty("--lit", star.lit.toFixed(3));
      classList.toggle("is-active", star === active);
    });

    drawCanvas(width, height);
  }

  function pointLightAt(x, y) {
    mouse.x = x;
    mouse.y = y;
    // If the light was off, start it here instead of sliding in from its old spot.
    if (!lightOn && light.strength < 0.05) {
      light.x = x;
      light.y = y;
    }
    lightOn = true;
  }

  function followPointer(e) {
    focused = null;
    const rect = sky.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (drag.on) {
      drag.x += x - mouse.x;
      drag.y += y - mouse.y;
    }
    pointLightAt(x, y);
  }

  sky.addEventListener("pointermove", followPointer);

  // Press and drag to rotate the cluster.
  sky.addEventListener("pointerdown", (e) => {
    followPointer(e);
    if (e.button !== 0) return;
    drag.on = true;
    drag.x = 0;
    drag.y = 0;
    sky.classList.add("is-dragging");
    sky.setPointerCapture(e.pointerId); // keep rotating even if the mouse leaves the map
  });
  sky.addEventListener("lostpointercapture", () => {
    drag.on = false;
    sky.classList.remove("is-dragging");
  });
  sky.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "mouse") lightOn = false; // on touch, keep the tapped star lit
  });

  // Keyboard: tabbing to a star moves the light to it and follows it as it turns.
  stars.forEach((star) => {
    star.el.addEventListener("focus", () => {
      if (!star.el.matches(":focus-visible")) return;
      focused = star;
      pointLightAt(star.px ?? 0, star.py ?? 0);
    });
    star.el.addEventListener("blur", () => {
      focused = null;
      if (!sky.matches(":hover")) lightOn = false;
    });
  });

  // Only animate while the map is on screen.
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && frameId === null) {
      frameId = requestAnimationFrame(animate);
    } else if (!entry.isIntersecting && frameId !== null) {
      cancelAnimationFrame(frameId);
      frameId = null;
    }
  }).observe(sky);
}

/** SmartPathAI scene: a data structures and algorithms constellation with study paths. */
function initSmartPathScene(root) {
  const stars = makeConstellationStars([
    {
      label: "data structure",
      rgb: "124, 180, 255",
      names: [
        "Arrays",
        "Strings",
        "Linked Lists",
        "Stacks",
        "Queues",
        "Hash Tables",
        "Binary Trees",
        "Binary Search Trees",
        "Heaps",
        "Tries",
        "Graphs",
        "Union Find"
      ]
    },
    {
      label: "algorithm",
      rgb: "110, 226, 208",
      names: [
        "Binary Search",
        "Merge Sort",
        "Quick Sort",
        "Heap Sort",
        "Breadth-First Search",
        "Depth-First Search",
        "Dijkstra's Algorithm",
        "Topological Sort"
      ]
    },
    {
      label: "technique",
      rgb: "190, 160, 255",
      names: [
        "Big-O Notation",
        "Recursion",
        "Two Pointers",
        "Sliding Window",
        "Divide and Conquer",
        "Backtracking",
        "Greedy Algorithms",
        "Dynamic Programming"
      ]
    }
  ]);

  // Study paths, in learning order. Names must match the topics above.
  const routes = [
    ["Arrays", "Linked Lists", "Queues", "Graphs", "Breadth-First Search", "Dijkstra's Algorithm"],
    ["Big-O Notation", "Recursion", "Divide and Conquer", "Merge Sort", "Quick Sort"],
    ["Recursion", "Binary Trees", "Depth-First Search", "Backtracking", "Dynamic Programming"]
  ];

  initConstellation(root, stars, routes);
}

function initProjectScenes() {
  const scenes = { smartpath: initSmartPathScene };
  document.querySelectorAll("[data-project-scene]").forEach((root) => {
    scenes[root.dataset.projectScene]?.(root);
  });
}

/**
 * Maximised windows sit at `top: var(--menu-bar-height)`. Matching that variable to the
 * rendered `.top-bar` removes the hairline strip when the CSS fallback does not equal the menu height.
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
initAboutConstellation();
initProjectScenes();
initWindowDragging();
initStarfield();
