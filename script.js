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
        learnings:
          "I learned how much a prompt's structure shapes what an LLM gives back, and how to refine prompts through repeated testing. Modeling prerequisites in Neo4j and Cypher also showed me that removing duplicate nodes can make a large graph clearer and more useful. Along the way, I grew as a team lead, from splitting up work to keeping everyone moving toward one goal."
      },
      projectUrl: "#",
      sourceUrl: "#",
      theme: "smartpath",
      scene: "smartpath",
      sceneTitle: "dsa study path"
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
        learnings:
          "I got hands-on practice integrating and optimizing machine learning on Android, and designing a pipeline that handles audio in real time. Working within the limits of mobile hardware taught me to weigh signal processing tradeoffs carefully. I also came away with a deeper understanding of what it means to put accessibility first in product decisions."
      },
      projectUrl: "https://devpost.com/software/echoai-t7ol0v?_gl=1*11gkmj5*_gcl_au*MTgzMjcxODY3NC4xNzc2ODkwMjAx*_ga*NDE4MTU1ODMwLjE3NzY4OTAyMDE.*_ga_0YHJK3Y10M*czE3Nzc5NDI1NTMkbzEyJGcxJHQxNzc3OTQyNjE0JGo2MCRsMCRoMA..",
      sourceUrl: "https://github.com/johndoan09/EchoAI",
      theme: "echoai",
      scene: "echoai",
      sceneTitle: "sound radar"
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
        learnings:
          "I got better at structuring event-driven JavaScript, and learned that splitting game logic into modules makes it much easier to debug and improve. Building the game also sharpened my UI/UX instincts for pacing, feedback, and keeping things clear for players. I gained experience optimizing browser performance during real-time gameplay, too."
      },
      projectUrl: "https://scaryscram.netlify.app/",
      sourceUrl: "#",
      theme: "scram",
      scene: "scram",
      sceneTitle: "pick a door",
      sceneHint: "press a door to play"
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
        learnings:
          "I improved at designing data pipelines in Python, and learned to think of a curriculum as a graph of courses that depend on each other. The project taught me to balance data quality with keeping the work moving. Most of all, I learned to connect technical results to real outcomes for students."
      },
      projectUrl: "#",
      sourceUrl: "#",
      theme: "ops",
      scene: "courses",
      sceneTitle: "sample degree path",
      sceneHint: "press a course to delay it"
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

// For windows with tabs: a function that goes back to the first tab, stored by window name.
const goToFirstTab = {};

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
  finalizeMaximizeExit(el); // leaves full screen, if it was in it
  // Forget any custom position and size, so the window reopens at its defaults.
  el.style.removeProperty("left");
  el.style.removeProperty("top");
  el.style.removeProperty("transform");
  el.style.removeProperty("width");
  el.style.removeProperty("height");
  el.classList.remove("is-resized");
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

/** Hides the dock while it would cover any part of an open window. */
function initDockHiding() {
  const bar = document.querySelector(".dock-bar");
  const shell = document.querySelector(".dock-shell");
  if (!bar || !shell) return;
  let frame = null;

  function update() {
    frame = null;
    // Where the dock sits when it's showing, even if it's hidden right now.
    const { top, left: barLeft } = bar.getBoundingClientRect();
    const left = barLeft + shell.offsetLeft;
    const right = left + shell.offsetWidth;
    const inTheWay = windows.some((win) => {
      if (win.classList.contains("closed") || win.classList.contains("minimized")) return false;
      const rect = win.getBoundingClientRect();
      return rect.bottom > top && rect.left < right && rect.right > left;
    });
    document.body.classList.toggle("dock-hides", inTheWay);
  }

  // Checks at most once per frame, however many changes happen.
  function requestUpdate() {
    frame ??= requestAnimationFrame(update);
  }

  // Moving, opening and closing a window change its style or class; the other two cover its size.
  const changes = new MutationObserver(requestUpdate);
  const sizes = new ResizeObserver(requestUpdate);
  windows.forEach((win) => {
    changes.observe(win, { attributes: true, attributeFilter: ["class", "style"] });
    sizes.observe(win);
  });
  window.addEventListener("resize", requestUpdate);
  requestUpdate();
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

  // A closed window starts fresh when it's opened again. A minimized one keeps its place.
  if (target.classList.contains("closed")) {
    goToFirstTab[id]?.();
    target.querySelector(".window-content")?.scrollTo(0, 0);
  }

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

/**
 * The star drawing for each project, used by the overview's cards and galaxy. Each has:
 * - rgb: its color
 * - stars: [x, y, size, color], in a 240 x 110 space (size and color are optional)
 * - lines: pairs of star numbers to join, counting from 0, in the order they light up
 * - rings: [width, height] of ovals around the middle (optional)
 */
function getProjectDrawing(scene) {
  const drawings = {
    // A branching tree
    smartpath: {
      rgb: "110, 226, 208",
      stars: [
        [120, 100, 3], [117, 76, 3], [122, 52, 3], [119, 28, 3],
        [76, 66], [166, 62], [84, 40], [158, 36], [100, 12], [138, 10]
      ],
      lines: [[0, 1], [1, 4], [1, 5], [1, 2], [2, 6], [2, 7], [2, 3], [3, 8], [3, 9]]
    },
    // Sounds around a listener
    echoai: {
      rgb: "124, 180, 255",
      stars: [[120, 55, 4], [62, 42], [102, 18], [152, 30], [196, 64], [148, 90], [82, 82]],
      lines: [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0]],
      rings: [[30, 15], [60, 30], [90, 45]]
    },
    // The cat's face, with green eyes and a red nose
    scram: {
      rgb: "190, 160, 255",
      stars: [
        [82, 12], [105, 35], [135, 35], [158, 12], [164, 53], [156, 82], [135, 99], [105, 99], [84, 82], [76, 53],
        [101, 59, 4, "196, 240, 130"], [139, 59, 4, "196, 240, 130"], [120, 77, 2.5, "255, 120, 110"]
      ],
      lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 0]]
    },
    // Courses leading to graduation
    courses: {
      rgb: "232, 204, 122",
      stars: [
        [28, 28], [28, 55], [28, 84], [74, 22], [74, 58], [74, 88],
        [120, 34], [120, 66], [166, 24], [166, 54], [166, 86], [212, 55, 5]
      ],
      lines: [
        [0, 3], [1, 4], [2, 5], [3, 6], [4, 6], [4, 7], [5, 7],
        [6, 8], [7, 9], [7, 10], [8, 11], [9, 11], [10, 11]
      ]
    }
  };
  return drawings[scene];
}

/** The small star drawing at the top of a project's card. */
function createProjectSky(scene) {
  const drawing = getProjectDrawing(scene);
  if (!drawing) return "";
  const { rgb, stars, lines, rings = [] } = drawing;

  // Every line is drawn twice: a dim one that's always there, and a bright one for hovering.
  // pathLength="1" lets the CSS treat all lines as the same length.
  const shapes = [
    ...rings.map(([width, height]) => `<ellipse cx="120" cy="55" rx="${width}" ry="${height}" pathLength="1"`),
    ...lines.map(([from, to]) => {
      const [x1, y1] = stars[from];
      const [x2, y2] = stars[to];
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" pathLength="1"`;
    })
  ];
  const dim = shapes.map((shape) => `${shape} />`).join("");
  const bright = shapes.map((shape, i) => `${shape} style="--order: ${i}" />`).join("");
  const dots = stars
    .map(([x, y, size = 2.2, color = rgb]) => {
      const halo = `<circle cx="${x}" cy="${y}" r="${size * 2.6}" fill="rgba(${color}, 0.28)" />`;
      return `${halo}<circle cx="${x}" cy="${y}" r="${size}" fill="rgb(${color})" />`;
    })
    .join("");

  return `
    <div class="project-sky" style="--sky-rgb: ${rgb}" aria-hidden="true">
      <svg viewBox="0 0 240 110" focusable="false">
        <g class="project-sky__lines">${dim}</g>
        <g class="project-sky__lines project-sky__lines--bright">${bright}</g>
        <g class="project-sky__stars">${dots}</g>
      </svg>
    </div>`;
}

function renderProjects() {
  projectGrid.innerHTML = portfolioData.projects
    .map(
      (project, index) => `
        <button class="project-card" type="button" data-project-index="${index}">
          ${createProjectSky(project.scene)}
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
        <div class="project-case-study__grid">
          ${["features", "challenges"]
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
      ${
        project.details?.learnings
          ? `
      <div class="project-learnings">
        <h3>What I learned</h3>
        <p>${project.details.learnings}</p>
      </div>`
          : ""
      }
      <div class="tag-row">${createTags(project.tags)}</div>
      ${primaryCta || sourceCta ? `<div class="action-row">${primaryCta}${sourceCta}</div>` : ""}`;
    // Projects with an animated scene show it to the right of the description.
    const hero = project.scene
      ? `
      <div class="project-hero">
        <div class="project-hero__text">${intro}</div>
        <div class="about-constellation project-hero__scene" data-project-scene="${project.scene}">
          <div class="about-constellation__head">
            <p class="eyebrow">${project.sceneTitle}</p>
            <p class="about-constellation__hint">${project.sceneHint ?? "hover a star or drag to rotate"}</p>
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
  goToFirstTab.projects = () => setTab(0);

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
    // Rest while the mouse is over a window, so the window's own animations run smoothly.
    if (event.target instanceof Element && event.target.closest(".desktop-window")) {
      if (fadeTarget !== 0) onLeave();
      return;
    }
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
  goToFirstTab.about = () => {
    index = 0;
    render();
  };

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
 * By default, stars form a ball and connect to their nearest neighbors. Optional extras:
 * - tree: stars form a tree instead. Stars without a parent make up the trunk, in order from
 *   bottom to top, and the rest branch off the star set as their parent.
 * - paths: lists of stars. A gold path travels along each one in turn.
 * - radar: stars sit on a flat disc around the star marked center, and the highlighted one
 *   sends ripples toward it.
 * - custom: a scene whose stars already have x, y and z. It sways instead of spinning, and has:
 *   links (pairs of stars), story(elapsed) returning the star to highlight or null, and
 *   draw({ ctx, now, at, target, hovered }), where at(x, y, z) gives a spot on screen, target
 *   is the visitor's mouse, or null when it's away, and hovered is the star they're pointing
 *   at or have focused, if any. To respond to presses it also has:
 *   findTarget(x, y, at) returning whatever can be pressed at that spot, press(target), and
 *   isPlaying(), which keeps the story going while the visitor's mouse is over the scene.
 * - regions: splits the ball into up to four parts. Each star's region says which part it's in
 *   (0 to 3), and a star marked hub always shows its name. A region lights up together. It has
 *   onHighlight(region) and onPress(region), called when a visitor points at or presses a star.
 *   With galaxies: true, each region is a small galaxy turning around its hub instead. Keep them
 *   smooth discs: curved arms around a center can form a hateful symbol.
 */
function initConstellation(
  root,
  stars,
  { tree = false, paths = [], radar = false, custom = null, regions = null } = {}
) {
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

  const BRANCH_GROW_TIME = 900; // how long gold takes to flow out along the branches, in ms
  const BRANCH_FADE_TIME = 500; // how long the branches take to fade afterward, in ms
  const PATH_STEP_TIME = 4500; // time per star on the gold path, including the trip there, in ms
  const TRAVEL_TIME = 1200; // how long the gold path takes to reach the next star, in ms
  const PATH_FADE_TIME = 1200; // how long a finished path takes to fade out, in ms
  const PATH_RGB = "232, 204, 122";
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

  // 1. Place stars.
  // Ball: each star tries several random spots and keeps the one farthest from the others.
  function placeInBall() {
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
  }

  // Tree: a slightly winding trunk, with branches reaching out and up in every direction.
  function placeInTree() {
    const trunk = stars.filter((star) => !star.parent);
    trunk.forEach((star, i) => {
      const climb = i / Math.max(1, trunk.length - 1); // 0 = bottom, 1 = top
      const wind = climb * Math.PI * 3;
      star.x = Math.cos(wind) * 0.12;
      star.y = 0.9 - climb * 1.6;
      star.z = Math.sin(wind) * 0.12;

      const branches = stars.filter((other) => other.parent === star);
      branches.forEach((branch, j) => {
        // Spread evenly around the trunk, turning at each level so branches don't stack up.
        const direction = i * 2.4 + (j / branches.length) * Math.PI * 2 + randomBetween(-0.25, 0.25);
        const length = randomBetween(0.6, 0.85) * (1 - 0.35 * climb); // shorter near the top
        branch.x = star.x + Math.cos(direction) * length;
        branch.y = star.y - randomBetween(0.06, 0.2);
        branch.z = star.z + Math.sin(direction) * length;
      });
    });
  }

  // Radar: stars spread around a flat disc, at alternating distances from the center.
  function placeOnRadar() {
    const around = stars.filter((star) => !star.center);
    const distances = [0.92, 0.55, 0.76];
    stars.forEach((star) => Object.assign(star, { x: 0, y: 0, z: 0 }));
    around.forEach((star, i) => {
      const direction = (i / around.length) * Math.PI * 2 + randomBetween(-0.12, 0.12);
      const length = distances[i % distances.length] + randomBetween(-0.06, 0.06);
      star.x = Math.cos(direction) * length;
      star.z = Math.sin(direction) * length;
    });
  }

  // Regions: the same ball, but each star only tries spots inside its own region.
  function placeInRegions() {
    const SPOTS_TO_TRY = 20;
    // Four directions, evenly spaced around the ball
    const directions = [
      { x: -0.82, y: -0.57, z: 0 },
      { x: 0, y: 0.57, z: 0.82 },
      { x: 0.82, y: -0.57, z: 0 },
      { x: 0, y: 0.57, z: -0.82 }
    ].slice(0, Math.max(...stars.map((star) => star.region)) + 1);
    const regionAt = (spot) => {
      const closeness = directions.map(({ x, y, z }) => spot.x * x + spot.y * y + spot.z * z);
      return closeness.indexOf(Math.max(...closeness));
    };

    const placed = [];
    stars.forEach((star) => {
      if (!star.hub) return;
      const { x, y, z } = directions[star.region];
      Object.assign(star, { x: x * 0.8, y: y * 0.8, z: z * 0.8 });
      placed.push(star);
    });
    stars.forEach((star) => {
      if (star.hub) return;
      let bestGap = -1;
      for (let tried = 0; tried < SPOTS_TO_TRY; ) {
        const spot = randomPoint(0.55, 1);
        if (regionAt(spot) !== star.region) continue;
        tried++;
        const gap = Math.min(...placed.map((other) => distance(spot, other)));
        if (gap > bestGap) {
          bestGap = gap;
          Object.assign(star, spot);
        }
      }
      placed.push(star);
    });
  }

  // Galaxies: each region is a tilted disc of dust, with its stars in orbit around its hub.
  const GALAXY_REACH = 0.44; // size of each galaxy
  const GALAXY_DUST = 550; // tiny stars in each galaxy
  const GALAXY_TURN = reducedMotion ? 0 : 0.00009; // how fast they turn
  const GALAXY_LEAN = 0.85; // how far they tip toward you (0 = edge-on, 1.57 = face-on)
  // Where each one sits. Galaxies on opposite sides have different heights, so they don't collide.
  const galaxies = [
    { x: -0.62, y: -0.5, z: 0, roll: -0.3, turned: 0 },
    { x: 0, y: -0.2, z: 0.62, roll: 0.25, turned: 0 },
    { x: 0.62, y: 0.22, z: 0, roll: -0.2, turned: 0 },
    { x: 0, y: 0.5, z: -0.62, roll: 0.3, turned: 0 }
  ];
  let galaxyDust = [];

  // Moves a star or speck along its orbit. facing is the cluster's rotation, which is undone here
  // so every galaxy keeps its tilt toward the visitor.
  function moveInOrbit(point, facing) {
    const { x, y, z, roll, turned } = galaxies[point.region];
    const turn = point.orbit.start + turned * point.orbit.pace;
    const across = Math.cos(turn) * point.orbit.reach;
    const around = Math.sin(turn) * point.orbit.reach;
    const down = around * Math.sin(GALAXY_LEAN) + point.orbit.lift;
    const viewX = across * Math.cos(roll) - down * Math.sin(roll);
    const viewZ = around * Math.cos(GALAXY_LEAN);
    point.x = x + viewX * Math.cos(facing) - viewZ * Math.sin(facing);
    point.y = y + across * Math.sin(roll) + down * Math.cos(roll);
    point.z = z + viewX * Math.sin(facing) + viewZ * Math.cos(facing);
  }

  function placeInGalaxies() {
    galaxies.forEach((_, region) => {
      const orbiting = stars.filter((star) => star.region === region && !star.hub);
      const distances = [0.95, 0.5, 0.74];
      orbiting.forEach((star, i) => {
        const start = (i / orbiting.length) * Math.PI * 2 + randomBetween(-0.15, 0.15);
        star.orbit = { start, reach: distances[i % 3] * GALAXY_REACH, lift: 0, pace: 1 };
      });
    });
    stars.forEach((star) => {
      star.orbit ??= { start: 0, reach: 0, lift: 0, pace: 1 };
      moveInOrbit(star, 0);
    });

    const hubs = stars.filter((star) => star.hub);
    galaxyDust = hubs.flatMap((hub) =>
      Array.from({ length: GALAXY_DUST }, () => {
        const reach = Math.pow(Math.random(), 1.4); // thickest near the center
        return {
          region: hub.region,
          hub,
          color: reach < 0.16 ? "rgb(255, 244, 226)" : `rgb(${hub.rgb})`,
          size: randomBetween(1, 2),
          alpha: randomBetween(0.5, 1.2) * (1 - 0.5 * reach),
          orbit: {
            start: randomBetween(0, Math.PI * 2),
            reach: reach * GALAXY_REACH * 1.08,
            lift: randomBetween(-0.02, 0.02) * (1.6 - reach), // a slight bulge in the middle
            pace: 1.6 - reach // the middle turns faster
          }
        };
      })
    );
  }

  function drawGalaxyDust(width) {
    if (!galaxyDust.length) return;
    // A small glow at each center, flattened and tilted to match its disc
    stars.forEach((star) => {
      if (!star.hub) return;
      const radius = width * 0.43 * GALAXY_REACH * 0.5 * star.scale;
      ctx.save();
      ctx.translate(star.px, star.py);
      ctx.rotate(galaxies[star.region].roll * 0.6);
      ctx.scale(1, 0.42);
      ctx.globalAlpha = 0.22 + 0.2 * star.depth + 0.25 * star.lit;
      ctx.drawImage(imagesFor(star.rgb).glow, -radius, -radius, radius * 2, radius * 2);
      ctx.restore();
    });
    galaxyDust.forEach((speck) => {
      const size = speck.size * speck.scale;
      ctx.globalAlpha = Math.min(1, speck.alpha * (0.5 + 0.45 * speck.depth + 0.3 * speck.hub.lit));
      ctx.fillStyle = speck.color;
      ctx.fillRect(speck.px - size / 2, speck.py - size / 2, size, size);
    });
    ctx.globalAlpha = 1;
  }

  if (tree) placeInTree();
  else if (regions?.galaxies) placeInGalaxies();
  else if (regions) placeInRegions();
  else if (radar) placeOnRadar();
  else if (!custom) placeInBall();

  const dust = Array.from({ length: DUST_COUNT }, () => ({
    ...randomPoint(0.3, 1.4),
    size: randomBetween(0.4, 1.1)
  }));

  // 2. Connect stars.
  const links = new Set();

  function linkTree() {
    const trunk = stars.filter((star) => !star.parent);
    trunk.slice(1).forEach((star, i) => links.add({ a: trunk[i], b: star }));
    stars
      .filter((star) => star.parent)
      .forEach((star) => links.add({ a: star.parent, b: star, curved: true }));
  }

  function linkNeighbors() {
    // Every possible pair, shortest first.
    const pairs = stars
      .flatMap((a, i) => stars.slice(i + 1).map((b) => ({ a, b, length: distance(a, b) })))
      .sort((p, q) => p.length - q.length);

    // Join the nearest unconnected star until all of them are linked.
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
  }

  // Galaxies: centers join in a loop, and each star joins its two nearest in the same galaxy.
  function linkGalaxies() {
    const hubs = stars.filter((star) => star.hub);
    hubs.forEach((hub, i) => links.add({ a: hub, b: hubs[(i + 1) % hubs.length] }));
    stars.forEach((star) => {
      stars
        .filter((other) => other !== star && other.region === star.region)
        .sort((p, q) => distance(star, p) - distance(star, q))
        .slice(0, 2)
        .forEach((other) => {
          const known = [...links].some(({ a, b }) => (a === other && b === star) || (a === star && b === other));
          if (!known) links.add({ a: star, b: other, hidden: true });
        });
    });
  }

  if (tree) linkTree();
  else if (regions?.galaxies) linkGalaxies();
  else if (custom) custom.links.forEach(([a, b]) => links.add({ a, b }));
  else if (!radar) linkNeighbors();

  // Draw the stars.
  nodesHost.replaceChildren();
  stars.forEach((star) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "about-constellation__node";
    button.setAttribute("aria-label", `${star.name}, ${star.category}`);
    button.style.setProperty("--star-rgb", star.rgb);
    // The star itself is drawn on the canvas; the button holds its label and keyboard focus.
    star.size ??= randomBetween(3.5, 7);
    star.twinkleSpeed = (Math.PI * 2) / randomBetween(3000, 6000);
    star.twinkleStart = randomBetween(0, Math.PI * 2);

    const label = document.createElement("span");
    label.className = "about-constellation__label";
    label.textContent = star.name;

    const category = document.createElement("span");
    category.className = "about-constellation__category";
    category.textContent = star.category;

    label.appendChild(category);
    button.append(label);
    nodesHost.appendChild(button);
    star.el = button;
  });

  // The soft light behind the mouse is its own element, so moving it doesn't restyle the stars.
  const glowEl = document.createElement("div");
  glowEl.className = "about-constellation__glow";
  glowEl.setAttribute("aria-hidden", "true");
  sky.prepend(glowEl);

  // Each color's glow and rays are painted once, then reused for every star on every frame.
  const starImages = new Map();
  function imagesFor(rgb) {
    if (starImages.has(rgb)) return starImages.get(rgb);
    const paint = (width, height, makeGradient) => {
      const image = document.createElement("canvas");
      image.width = width;
      image.height = height;
      const imageCtx = image.getContext("2d");
      const { gradient, stops } = makeGradient(imageCtx);
      stops.forEach(([position, alpha]) => gradient.addColorStop(position, `rgba(${rgb}, ${alpha})`));
      imageCtx.fillStyle = gradient;
      imageCtx.fillRect(0, 0, width, height);
      return image;
    };
    const rayStops = [[0, 0], [0.5, 0.9], [1, 0]];
    const images = {
      glow: paint(64, 64, (c) => ({
        gradient: c.createRadialGradient(32, 32, 0, 32, 32, 32),
        stops: [[0, 0.75], [0.35, 0.5], [0.7, 0.12], [1, 0]]
      })),
      across: paint(64, 1, (c) => ({ gradient: c.createLinearGradient(0, 0, 64, 0), stops: rayStops })),
      down: paint(1, 64, (c) => ({ gradient: c.createLinearGradient(0, 0, 0, 64), stops: rayStops }))
    };
    starImages.set(rgb, images);
    return images;
  }

  // 4. A soft light follows the mouse, and stars brighten as it gets close.
  const REACH = 75; // how far the light spreads, in px
  const GLIDE = 0.3; // how closely the light follows the mouse (lower = more trailing)
  const FADE = 0.12; // how quickly brightness changes (lower = softer)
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
  let pitch = radar ? -0.65 : 0; // up/down rotation, changed only by dragging (radar starts seen from above)
  let speed = SPIN;
  let highlightedRegion = null;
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
    const step = Math.floor(journey.time / PATH_STEP_TIME);
    const timeInStep = journey.time % PATH_STEP_TIME;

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

  // While nobody is using the map, follow the path or highlight one star at a time.
  function updateShowcase(now, elapsed) {
    if (custom?.isPlaying()) {
      const star = custom.story(elapsed);
      showcased = lightOn || focused || drag.on ? null : star;
      nextShowcaseAt = now + SHOWCASE_DELAY;
      return;
    }
    if (lightOn || focused || drag.on) {
      showcased = null;
      journey.traveling = false;
      nextShowcaseAt = now + SHOWCASE_DELAY;
      return;
    }
    if (now < nextShowcaseAt) return;
    if (custom) {
      showcased = custom.story(elapsed);
      return;
    }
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
    const others = stars.filter((star) => star !== showcased && !star.center);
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
    return starNearMouse();
  }

  function starNearMouse() {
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
      // Specks are so small that squares look the same as circles and draw much faster.
      const radius = speck.size * speck.scale * 0.9;
      ctx.globalAlpha = 0.12 + 0.3 * speck.depth + 0.45 * lightAt(speck);
      ctx.fillStyle = "rgb(214, 228, 255)";
      ctx.fillRect(speck.px - radius, speck.py - radius, radius * 2, radius * 2);
    });
    ctx.globalAlpha = 1;
    drawGalaxyDust(width);

    // Lines blend between their stars' colors; nearer and better-lit ends are brighter.
    const lineColor = (star) => `rgba(${star.rgb}, ${(0.07 + 0.25 * star.depth + 0.5 * star.lit).toFixed(3)})`;
    links.forEach(({ a, b, curved, hidden }) => {
      // Hidden lines only show while both of their stars are lit.
      ctx.globalAlpha = hidden ? Math.min(a.lit, b.lit) : 1;
      if (ctx.globalAlpha < 0.02) return;
      const gradient = ctx.createLinearGradient(a.px, a.py, b.px, b.py);
      gradient.addColorStop(0, lineColor(a));
      gradient.addColorStop(1, lineColor(b));
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 0.5 + 0.35 * (a.depth + b.depth);
      ctx.beginPath();
      ctx.moveTo(a.px, a.py);
      // Tree branches leave the trunk sideways, then bend up to their star.
      if (curved) ctx.quadraticCurveTo(a.px + (b.px - a.px) * 0.6, a.py, b.px, b.py);
      else ctx.lineTo(b.px, b.py);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;

    if (radar) drawRadar(width, height);
    if (custom) {
      custom.draw({
        ctx,
        now: lastTime,
        at: spotAt,
        target: lightOn ? mouse : null,
        hovered: lightOn ? active : null
      });
    }
    drawPath();
    drawBranches(width, height);
    drawStars();
    if (regions) drawHubNames(width, height);
  }

  // Names of the hub stars. They fade toward the back, and hide rather than overlap.
  function drawHubNames(width, height) {
    // Names go just under their star, or under the whole galaxy.
    const galaxyDrop = GALAXY_REACH * Math.sin(GALAXY_LEAN) * Math.min(height * 0.43, width * 0.43 * 1.25) + 8;
    const drop = regions.galaxies ? galaxyDrop : 11;
    ctx.font = '500 15px "Space Grotesk", Inter, sans-serif';
    ctx.letterSpacing = "0.9px"; // matches the headings; older browsers ignore it
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.lineJoin = "round";
    ctx.lineWidth = 4;
    const taken = [];
    stars
      .filter((star) => star.hub)
      .sort((a, b) => b.depth - a.depth) // the nearest names get their spot first
      .forEach((star) => {
        star.nameWidth ??= ctx.measureText(star.name).width;
        const half = star.nameWidth / 2 + 6;
        const x = Math.max(half, Math.min(width - half, star.px));
        const y = Math.min(star.py + drop * star.scale, height - 20);
        const fits = taken.every((other) => Math.abs(other.x - x) > other.half + half || Math.abs(other.y - y) > 20);
        if (fits) taken.push({ x, y, half });
        // The highlighted star already shows its name in its label.
        const goal = fits && star !== active ? 1 : 0;
        star.nameAlpha = (star.nameAlpha ?? 0) + (goal - (star.nameAlpha ?? 0)) * 0.12;

        ctx.globalAlpha = star.nameAlpha * Math.min(1, Math.max(0.35 + 0.6 * star.depth, star.lit));
        ctx.strokeStyle = "rgba(8, 11, 19, 0.8)"; // dark outline for contrast
        ctx.strokeText(star.name, x, y);
        ctx.fillStyle = "rgb(240, 245, 255)";
        ctx.fillText(star.name, x, y);
      });
    ctx.globalAlpha = 1;
  }

  // Draws stars from back to front: a colored glow, thin cross-shaped rays and a bright core.
  function drawStars() {
    [...stars]
      .sort((a, b) => (a === active) - (b === active) || a.depth - b.depth)
      .forEach((star) => {
        const { px, py, scale, size, lit } = star;
        const images = imagesFor(star.rgb);
        const twinkle =
          star === active || reducedMotion
            ? 1
            : 0.78 + 0.22 * Math.cos(lastTime * star.twinkleSpeed + star.twinkleStart);
        ctx.globalAlpha = Math.min(1, Math.max(0.3 + 0.5 * star.depth, lit) * twinkle);

        const glow = (size / 2 + 10) * scale;
        ctx.drawImage(images.glow, px - glow, py - glow, glow * 2, glow * 2);
        const ray = size * 2 * scale * (1 + 0.8 * lit);
        ctx.drawImage(images.across, px - ray, py - scale / 2, ray * 2, scale);
        ctx.drawImage(images.down, px - scale / 2, py - ray, scale, ray * 2);

        ctx.fillStyle = "#f4f9ff";
        ctx.beginPath();
        ctx.arc(px, py, (size / 2) * scale * (1 + 0.35 * lit), 0, Math.PI * 2);
        ctx.fill();
      });
    ctx.globalAlpha = 1;
  }

  // Radar rings, a sweeping beam, and ripples from whichever sound is highlighted.
  function drawRadar(width, height) {
    const RIPPLE_TIME = 1400; // how long a ripple takes to reach the center, in ms
    const POINT_TIME = 500; // how long the direction line takes to appear, in ms
    const PULSE_TIME = 750; // time between pulses at the center, in ms
    const EDGE = 0.98;

    const onDisc = (x, z) => {
      const point = { x, y: 0, z };
      project(point, width, height);
      return point;
    };
    const drawRing = (x, z, radius, rgb, alpha, lineWidth) => {
      ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const turn = (i / 48) * Math.PI * 2;
        const point = onDisc(x + Math.cos(turn) * radius, z + Math.sin(turn) * radius);
        if (i === 0) ctx.moveTo(point.px, point.py);
        else ctx.lineTo(point.px, point.py);
      }
      ctx.stroke();
    };

    const middle = onDisc(0, 0);
    [EDGE / 3, (EDGE * 2) / 3, EDGE].forEach((radius) => drawRing(0, 0, radius, "124, 180, 255", 0.16, 0.8));

    // The beam is a fan of thin slices, each fainter than the one before.
    if (!reducedMotion) {
      const SLICES = 20;
      const beam = lastTime * 0.0008;
      for (let i = 0; i < SLICES; i++) {
        const from = onDisc(Math.cos(beam - i * 0.045) * EDGE, Math.sin(beam - i * 0.045) * EDGE);
        const to = onDisc(Math.cos(beam - (i + 1) * 0.045) * EDGE, Math.sin(beam - (i + 1) * 0.045) * EDGE);
        ctx.fillStyle = `rgba(124, 180, 255, ${(0.13 * (1 - i / SLICES)).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(middle.px, middle.py);
        ctx.lineTo(from.px, from.py);
        ctx.lineTo(to.px, to.py);
        ctx.fill();
      }
    }

    stars.forEach((star) => {
      if (star.center) return;
      // heard eases between 0 and 1, so one sound fades out while the next fades in.
      const before = star.heard ?? 0;
      if (star === active && before < 0.02) star.heardSince = lastTime;
      star.heard = before + ((star === active ? 1 : 0) - before) * 0.06;
      if (star.heard < 0.01) return;

      const time = lastTime - star.heardSince;
      const reach = Math.hypot(star.x, star.z);
      if (!reducedMotion) {
        for (let i = 0; i < 3; i++) {
          const age = time - (i * RIPPLE_TIME) / 3;
          if (age < 0) continue;
          const share = (age % RIPPLE_TIME) / RIPPLE_TIME;
          drawRing(star.x, star.z, reach * share, star.rgb, 0.6 * (1 - share) * star.heard, 1.2);
        }
      }

      // Once the sound arrives, the center pulses and a line points back to its source.
      const pointed = reducedMotion ? 1 : Math.max(0, Math.min(1, (time - RIPPLE_TIME) / POINT_TIME));
      if (pointed === 0) return;
      const share = pointed * pointed * (3 - 2 * pointed);
      ctx.strokeStyle = `rgba(${star.rgb}, ${(0.85 * star.heard).toFixed(3)})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(middle.px, middle.py);
      ctx.lineTo(middle.px + (star.px - middle.px) * share, middle.py + (star.py - middle.py) * share);
      ctx.stroke();
      if (!reducedMotion) {
        const pulse = ((time - RIPPLE_TIME) % PULSE_TIME) / PULSE_TIME;
        drawRing(0, 0, 0.04 + 0.16 * pulse, star.rgb, 0.85 * (1 - pulse) * star.heard, 1.6);
      }
    });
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

  // Gold flowing out to the specific topics of the active family, with their names in small text.
  function drawBranches(width, height) {
    const shown = stars.filter((star) => star.parent && star.shown > 0);
    if (!shown.length) return;
    const between = (from, to, share) => from + (to - from) * share;

    shown.forEach((star) => {
      const { parent, grown } = star;
      const share = grown * grown * (3 - 2 * grown);
      // The same curve as the branch's line, cut off at the distance gold has traveled.
      const bendX = between(parent.px, star.px, 0.6);
      const bendY = parent.py;
      const midX = between(parent.px, bendX, share);
      const midY = between(parent.py, bendY, share);
      const tipX = between(midX, between(bendX, star.px, share), share);
      const tipY = between(midY, between(bendY, star.py, share), share);
      ctx.strokeStyle = `rgba(${PATH_RGB}, ${((0.35 + 0.4 * star.depth) * star.shown).toFixed(3)})`;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(parent.px, parent.py);
      ctx.quadraticCurveTo(midX, midY, tipX, tipY);
      ctx.stroke();
      drawPathGlow(tipX, tipY, 9, 0.7 * star.shown);
    });

    ctx.font = '500 10px "Space Grotesk", Inter, sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    const LINE_HEIGHT = 13;

    // Space already used by labels, starting with the active star's own label.
    const taken = [];
    if (active) {
      active.labelWidth ??= active.el.querySelector(".about-constellation__label").offsetWidth;
      const flipped = active.el.classList.contains("about-constellation__node--flip");
      const left = flipped ? active.px - 18 - active.labelWidth : active.px + 18;
      taken.push({ left, right: left + active.labelWidth, top: active.py - 22, bottom: active.py + 22 });
    }

    // A name only shows right at its star. If it would overlap or be cut off, it stays hidden.
    const BELOW = 9;
    const ABOVE = -9 - LINE_HEIGHT;
    const isShowing = (star) => (star.nameAlpha ?? 0) > 0.5;
    shown
      .filter((star) => star !== active)
      // Names already showing keep their place; after that, the nearest stars go first.
      .sort((a, b) => isShowing(b) - isShowing(a) || b.depth - a.depth)
      .forEach((star) => {
        const name = star.shortName ?? star.name; // hovering still shows the full name
        const half = ctx.measureText(name).width / 2 + 3;
        const boxAt = (offset) => ({
          left: star.px - half,
          right: star.px + half,
          top: star.py + offset,
          bottom: star.py + offset + LINE_HEIGHT
        });
        // Hidden names need a little extra room to appear, so they don't flicker on and off.
        const room = isShowing(star) ? 0 : 5;
        const fits = (offset) => {
          const box = boxAt(offset);
          const inFrame = box.left >= 0 && box.right <= width && box.top >= 0 && box.bottom <= height;
          return (
            inFrame &&
            taken.every(
              (other) =>
                box.right + room <= other.left ||
                box.left - room >= other.right ||
                box.bottom + room <= other.top ||
                box.top - room >= other.bottom
            )
          );
        };

        // Only switch between below and above while the name is invisible.
        if ((star.nameAlpha ?? 0) < 0.02) star.nameOffset = fits(BELOW) ? BELOW : ABOVE;
        const visible = fits(star.nameOffset);
        if (visible) taken.push(boxAt(star.nameOffset));
        star.nameAlpha = (star.nameAlpha ?? 0) + ((visible ? 1 : 0) - (star.nameAlpha ?? 0)) * 0.12;

        const alpha = star.nameAlpha * star.shown * Math.max(0, (star.grown - 0.7) / 0.3);
        const textY = star.py + star.nameOffset;
        ctx.lineWidth = 3;
        ctx.lineJoin = "round";
        ctx.strokeStyle = `rgba(8, 11, 19, ${(0.85 * alpha).toFixed(3)})`; // dark outline for contrast
        ctx.strokeText(name, star.px, textY);
        ctx.fillStyle = `rgba(241, 232, 204, ${(0.95 * alpha).toFixed(3)})`;
        ctx.fillText(name, star.px, textY);
      });
  }

  const win = sky.closest(".desktop-window");

  function animate(now) {
    frameId = requestAnimationFrame(animate);
    // Rest while the window is behind another one or minimized.
    if (win && (!win.classList.contains("active") || win.classList.contains("minimized"))) return;
    const width = sky.clientWidth;
    const height = sky.clientHeight;
    if (!width || !height) return;
    const elapsed = Math.min(now - lastTime, 50); // avoids a jump after a pause
    lastTime = now;
    // Adjusts an easing amount for the time since the last frame, so the mouse feels equally
    // responsive on slow and fast screens.
    const ease = (amount) => 1 - Math.pow(1 - amount, elapsed / 16.7);

    // Ease the spin, tilt and light part of the way to their targets, so everything glides.
    if (drag.on) {
      // Turn with the mouse, and remember the speed so letting go carries on smoothly.
      const turned = drag.x * DRAG_TURN;
      angle += turned;
      pitch = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, pitch - drag.y * DRAG_TURN));
      speed += (turned / Math.max(elapsed, 1) - speed) * 0.3;
      drag.x = 0;
      drag.y = 0;
    } else if (custom) {
      // Sway gently around the front view, and swing back to it after a drag.
      const home = reducedMotion ? 0 : Math.sin(now * 0.0005) * 0.3;
      angle += Math.atan2(Math.sin(home - angle), Math.cos(home - angle)) * 0.04;
      pitch -= pitch * 0.04;
    } else {
      const spinShare = showcased ? SHOWCASE_SPIN : active ? SLOW_SPIN : 1;
      speed += (SPIN * spinShare - speed) * FADE;
      angle += speed * elapsed;
    }
    tilt.x += ((lightOn ? (mouse.x / width - 0.5) * 2 * TILT : 0) - tilt.x) * ease(0.1);
    tilt.y += ((lightOn ? (0.5 - mouse.y / height) * 2 * TILT : 0) - tilt.y) * ease(0.1);

    if (regions?.galaxies) {
      // A highlighted galaxy slows down, so its stars are easy to point at.
      galaxies.forEach((galaxy, region) => {
        const pace = active?.region === region ? 0.2 : 1;
        galaxy.pace = (galaxy.pace ?? 1) + (pace - (galaxy.pace ?? 1)) * ease(0.08);
        galaxy.turned += GALAXY_TURN * galaxy.pace * elapsed;
      });
      [...stars, ...galaxyDust].forEach((point) => moveInOrbit(point, angle + tilt.x));
      galaxyDust.forEach((speck) => project(speck, width, height));
    }
    stars.forEach((star) => project(star, width, height));
    dust.forEach((speck) => project(speck, width, height));

    updateShowcase(now, elapsed);
    const followed = focused ?? (followsPath && showcased ? journey.head : showcased);
    if (followed) {
      mouse.x = followed.px;
      mouse.y = followed.py;
    }
    // Softer transitions for the automatic showcase, quicker ones for the mouse.
    const glide = showcased ? SHOWCASE_GLIDE : ease(GLIDE);
    const fade = showcased ? SHOWCASE_FADE : ease(FADE);
    sky.classList.toggle("is-showcasing", Boolean(showcased));
    light.x += (mouse.x - light.x) * glide;
    light.y += (mouse.y - light.y) * glide;
    light.strength += ((lightOn || showcased ? 1 : 0) - light.strength) * fade;
    glowEl.style.transform = `translate(${light.x.toFixed(1)}px, ${light.y.toFixed(1)}px) translate(-50%, -50%)`;
    glowEl.style.opacity = light.strength.toFixed(3);

    const next = findActiveStar();
    if (next && next !== active) {
      // Open the label toward the middle so it isn't cut off.
      next.el.classList.toggle("about-constellation__node--flip", next.px > width * 0.55);
    }
    active = next;
    if (regions && active && active.region !== highlightedRegion) {
      highlightedRegion = active.region;
      regions.onHighlight(highlightedRegion);
    }

    // On a tree, a main topic and its branches light up together. So does a whole region.
    const family = active?.parent ?? active;
    stars.forEach((star) => {
      const onActiveBranch = star.parent && star.parent === family;
      if (onActiveBranch) {
        star.shown = 1;
        star.grown = reducedMotion ? 1 : Math.min(1, (star.grown ?? 0) + elapsed / BRANCH_GROW_TIME);
      } else if (star.shown > 0) {
        star.shown = Math.max(0, star.shown - elapsed / BRANCH_FADE_TIME);
        if (star.shown === 0) {
          star.grown = 0;
          star.nameAlpha = 0;
        }
      }
      const inActiveRegion = regions && active?.region === star.region;
      const goal = star === active ? 1 : onActiveBranch || inActiveRegion ? 0.85 : lightAt(star);
      star.lit += (goal - star.lit) * fade;

      // Only the star showing its label needs its button moved, plus a moment for the fade-out.
      const isActive = star === active;
      if (isActive) star.followUntil = now + 900;
      if (now < (star.followUntil ?? 0)) {
        star.el.style.transform = `translate(${star.px.toFixed(2)}px, ${star.py.toFixed(2)}px) translate(-50%, -50%)`;
      }
      if (isActive !== Boolean(star.wasActive)) {
        star.wasActive = isActive;
        star.el.classList.toggle("is-active", isActive);
      }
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
      drag.moved += Math.abs(x - mouse.x) + Math.abs(y - mouse.y);
    } else if (custom) {
      sky.style.cursor = custom.findTarget(x, y, spotAt) ? "pointer" : "";
    }
    pointLightAt(x, y);
    if (regions && !drag.on) sky.style.cursor = starNearMouse() ? "pointer" : "";
  }

  // Regions: a press without dragging, or Enter on a focused star, opens its region.
  if (regions) {
    sky.addEventListener("pointerup", () => {
      const star = drag.on && drag.moved <= 6 ? starNearMouse() : null;
      if (star) regions.onPress(star.region);
    });
    stars.forEach((star) => {
      star.el.addEventListener("click", (e) => {
        if (e.detail === 0) regions.onPress(star.region); // detail is 0 for keyboard presses
      });
    });
  }

  // Where a 3D point in a custom scene currently appears on screen.
  function spotAt(x, y, z) {
    const point = { x, y, z };
    project(point, sky.clientWidth, sky.clientHeight);
    return point;
  }

  // Custom scenes: a press without dragging, or Enter on a focused star, picks a target.
  if (custom) {
    sky.addEventListener("pointerup", (e) => {
      if (!drag.on || drag.moved > 6) return;
      const rect = sky.getBoundingClientRect();
      const target = custom.findTarget(e.clientX - rect.left, e.clientY - rect.top, spotAt);
      if (target) custom.press(target);
    });
    stars.forEach((star) => {
      star.el.addEventListener("click", (e) => {
        if (e.detail === 0) custom.press(star); // detail is 0 for keyboard presses
      });
    });
  }

  sky.addEventListener("pointermove", followPointer);

  // Press and drag to rotate the cluster.
  sky.addEventListener("pointerdown", (e) => {
    followPointer(e);
    if (e.button !== 0) return;
    drag.on = true;
    drag.x = 0;
    drag.y = 0;
    drag.moved = 0;
    sky.style.cursor = "";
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
  // Main topics from basics to advanced, each with the specific topics that branch off it.
  const topics = {
    "Big-O Notation": ["Time Complexity", "Space Complexity"],
    Arrays: ["Two Pointers", "Sliding Window", "Binary Search"],
    "Hash Tables": ["Hash Functions", "Collision Handling"],
    "Linked Lists": ["Doubly Linked Lists", "Fast & Slow Pointers"],
    "Stacks & Queues": ["Monotonic Stacks", "Deques"],
    Recursion: ["Backtracking", "Divide and Conquer"],
    Sorting: ["Merge Sort", "Quick Sort", "Heap Sort"],
    Trees: ["Tree Traversals", "Binary Search Trees", "Heaps", "Tries"],
    Graphs: ["Breadth-First Search", "Depth-First Search", "Dijkstra's Algorithm", "Topological Sort"],
    "Dynamic Programming": ["Memoization", "Tabulation", "Knapsack Problem"]
  };

  // Shorter versions for the small branch labels. Topics not listed here use their full name.
  const shortNames = {
    "Time Complexity": "Time",
    "Space Complexity": "Space",
    "Collision Handling": "Collisions",
    "Doubly Linked Lists": "Doubly Linked",
    "Fast & Slow Pointers": "Fast & Slow",
    "Divide and Conquer": "Divide & Conquer",
    "Tree Traversals": "Traversals",
    "Binary Search Trees": "BSTs",
    "Breadth-First Search": "BFS",
    "Depth-First Search": "DFS",
    "Dijkstra's Algorithm": "Dijkstra's",
    "Topological Sort": "Topo Sort"
  };

  // Colors from the bottom of the tree to the top: teal, blue, violet, pink.
  const colors = [
    [110, 226, 208],
    [124, 180, 255],
    [190, 160, 255],
    [255, 156, 206]
  ];
  function colorAt(climb) {
    const position = climb * (colors.length - 1);
    const i = Math.min(colors.length - 2, Math.floor(position));
    return colors[i].map((value, c) => Math.round(value + (colors[i + 1][c] - value) * (position - i))).join(", ");
  }

  const mainTopics = Object.keys(topics);
  const trunk = mainTopics.map((name, i) => ({
    name,
    category: "main topic",
    rgb: colorAt(i / (mainTopics.length - 1)),
    size: 7.5,
    lit: 0
  }));
  const branches = trunk.flatMap((parent) =>
    topics[parent.name].map((name) => ({
      name,
      shortName: shortNames[name],
      category: parent.name.toLowerCase(),
      rgb: parent.rgb,
      size: 4,
      lit: 0,
      parent
    }))
  );

  initConstellation(root, [...trunk, ...branches], { tree: true, paths: [trunk] });
}

/** echoAI scene: a radar of everyday sounds, colored by how urgent they are. */
function initEchoScene(root) {
  const urgent = { category: "urgent", rgb: "255, 138, 122", size: 6 };
  const important = { category: "important", rgb: "232, 204, 122", size: 5 };
  const everyday = { category: "everyday", rgb: "124, 180, 255", size: 4 };

  // Listed in order around the radar, mixed so each color is spread out.
  const sounds = [
    ["Smoke Alarm", urgent],
    ["Doorbell", important],
    ["Dog Barking", everyday],
    ["Siren", urgent],
    ["Phone Ringing", everyday],
    ["Baby Crying", important],
    ["Car Horn", urgent],
    ["Microwave Beep", everyday],
    ["Knocking", important],
    ["Glass Breaking", urgent],
    ["Conversation", everyday],
    ["Alarm Clock", important],
    ["Shouting", urgent],
    ["Running Water", everyday]
  ];

  const you = { name: "You", category: "listening", rgb: "214, 232, 255", size: 9, lit: 0, center: true };
  const stars = [you, ...sounds.map(([name, urgency]) => ({ name, ...urgency, lit: 0 }))];
  initConstellation(root, stars, { radar: true });
}

/** Spooky Scary Scram scene: a cat constellation watches a mouse pick one of three doors. */
function initScramScene(root) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const VIOLET = "190, 160, 255";
  const ORANGE = "255, 176, 110";
  const GOLD = "232, 204, 122";
  const RED = "255, 120, 110";
  const EYE = "196, 240, 130";
  const MOUSE = "226, 236, 255";

  // When each part of a round starts, in ms. The mouse runs in from 0.
  const ENTER_AT = 2600; // slips behind the door
  const WAIT_AT = 3000; // suspense
  const REVEAL_AT = 3800; // cheese or caught
  const FACT_AT = 6000; // a project fact lights up
  const END_AT = 9600;
  const CHEESE_CHANCE = 0.65;

  // The cat's head, going around from its left ear. Each star is a fact about the project.
  const head = [
    ["Door Picking", "gameplay", -0.5, -0.95, -0.1],
    ["Hide and Seek", "gameplay", -0.2, -0.68, 0],
    ["10+ Stages", "gameplay", 0.2, -0.68, 0],
    ["Win or Lose", "gameplay", 0.5, -0.95, -0.1],
    ["JavaScript", "built with", 0.58, -0.45, -0.15],
    ["HTML/CSS", "built with", 0.48, -0.1, -0.05],
    ["Event-Driven Logic", "built with", 0.2, 0.1, 0.1],
    ["Modular Components", "built with", -0.2, 0.1, 0.1],
    ["Responsive UI", "design", -0.48, -0.1, -0.05],
    ["1s Load Time", "down from 3s", -0.58, -0.45, -0.15]
  ].map(([name, category, x, y, z]) => ({ name, category, x, y, z, rgb: VIOLET, size: 4.5, lit: 0 }));
  const nose = { name: "The Cat", category: "always watching", x: 0, y: -0.16, z: 0.28, rgb: RED, size: 4, lit: 0 };

  const DOOR = { half: 0.16, top: 0.36, bottom: 0.84, z: 0.3 };
  const doors = [-0.55, 0, 0.55].map((middle, i) => ({
    name: `Door ${i + 1}`,
    category: "cheese or cat?",
    middle,
    x: middle + 0.1, // the star is the doorknob
    y: 0.62,
    z: DOOR.z,
    rgb: ORANGE,
    size: 3.5,
    lit: 0
  }));

  const clamp01 = (value) => Math.max(0, Math.min(1, value));
  const smooth = (value) => value * value * (3 - 2 * value);
  // playing is true while a door the visitor picked is playing out.
  const round = { time: 0, door: doors[1], cheese: true, fact: 0, playing: false, streak: 0 };
  const look = { x: 0, y: 0 };

  // Finds the door at a spot on screen, if there is one.
  function findDoor(x, y, at) {
    return doors.find((door) => {
      const topLeft = at(door.middle - DOOR.half, DOOR.top, DOOR.z);
      const bottomRight = at(door.middle + DOOR.half, DOOR.bottom, DOOR.z);
      return x >= topLeft.px && x <= bottomRight.px && y >= topLeft.py && y <= bottomRight.py;
    });
  }

  // Starts a round with the door the visitor picked.
  function pickDoor(door) {
    if (!doors.includes(door)) return;
    if (round.playing && round.time < REVEAL_AT + 700) return; // let the current pick finish
    round.door = door;
    round.cheese = Math.random() < CHEESE_CHANCE;
    round.streak = round.cheese ? round.streak + 1 : 0;
    round.time = reducedMotion ? REVEAL_AT : 0;
    round.playing = true;
  }

  // Moves the round along and returns the star to highlight, if any.
  function story(elapsed) {
    const hurry = round.playing && round.time < ENTER_AT ? 2 : 1; // the mouse runs faster when you pick
    round.time += elapsed * hurry;
    if (round.time >= FACT_AT) round.playing = false;
    if (reducedMotion && !round.playing && round.time < FACT_AT) round.time = FACT_AT; // facts only, no running
    if (round.time >= END_AT) {
      round.time = reducedMotion ? FACT_AT : 0;
      round.door = doors[Math.floor(Math.random() * doors.length)];
      round.cheese = Math.random() < CHEESE_CHANCE;
      round.fact = (round.fact + 1) % head.length;
    }
    if (round.time >= FACT_AT) return head[round.fact];
    return round.time >= ENTER_AT && round.time < REVEAL_AT ? round.door : null;
  }

  function draw({ ctx, now, at, target }) {
    const { time, door, cheese } = round;
    // How visible the result is: fades in at the reveal and out before the next fact.
    const reveal = smooth(clamp01((time - REVEAL_AT) / 300)) * (1 - smooth(clamp01((time - FACT_AT + 500) / 500)));
    const resultRgb = cheese ? GOLD : RED;

    const trace = (points) => {
      ctx.beginPath();
      points.forEach((point, i) => (i ? ctx.lineTo(point.px, point.py) : ctx.moveTo(point.px, point.py)));
    };
    const glow = (x, y, size, rgb, alpha) => {
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
      gradient.addColorStop(0, `rgba(${rgb}, ${alpha.toFixed(3)})`);
      gradient.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    };

    // Whiskers
    ctx.lineWidth = 0.9;
    ctx.strokeStyle = `rgba(${VIOLET}, 0.35)`;
    [-1, 1].forEach((side) => {
      [-0.24, -0.13, -0.02].forEach((tip) => {
        trace([at(side * 0.14, -0.13, 0.22), at(side * 0.8, tip, 0.05)]);
        ctx.stroke();
      });
    });

    // Floor and doors
    ctx.strokeStyle = `rgba(${ORANGE}, 0.2)`;
    trace([at(-0.95, DOOR.bottom, DOOR.z), at(0.95, DOOR.bottom, DOOR.z)]);
    ctx.stroke();
    const hovered = target && !round.playing ? findDoor(target.x, target.y, at) : null;
    doors.forEach((each) => {
      const chosen = each === door;
      const bright = each === hovered ? 1 : each.lit;
      // The chosen door trembles while you wait to find out what's behind it.
      const shake = chosen && time > WAIT_AT && time < REVEAL_AT ? Math.sin(now * 0.06) * 0.008 : 0;
      const left = each.middle - DOOR.half + shake;
      const right = each.middle + DOOR.half + shake;
      trace([
        at(left, DOOR.bottom, DOOR.z),
        at(left, DOOR.top, DOOR.z),
        at(right, DOOR.top, DOOR.z),
        at(right, DOOR.bottom, DOOR.z)
      ]);
      ctx.fillStyle = `rgba(${ORANGE}, ${(0.04 + 0.12 * bright).toFixed(3)})`;
      ctx.fill();
      if (chosen && reveal > 0) {
        ctx.fillStyle = `rgba(${resultRgb}, ${(0.28 * reveal).toFixed(3)})`;
        ctx.fill();
      }
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = `rgba(${ORANGE}, ${(0.45 + 0.45 * bright).toFixed(3)})`;
      ctx.stroke();
    });

    // What's behind the door: a wedge of cheese, or a pair of eyes
    if (reveal > 0) {
      const spot = at(door.middle, 0.6, DOOR.z);
      const size = 11 * spot.scale;
      glow(spot.px, spot.py, size * 3.5, resultRgb, 0.45 * reveal);
      ctx.fillStyle = `rgba(${resultRgb}, ${(0.95 * reveal).toFixed(3)})`;
      ctx.beginPath();
      if (cheese) {
        ctx.moveTo(spot.px - size, spot.py + size * 0.6);
        ctx.lineTo(spot.px + size, spot.py + size * 0.6);
        ctx.lineTo(spot.px + size, spot.py - size * 0.6);
        ctx.closePath();
      } else {
        ctx.ellipse(spot.px - size * 0.55, spot.py, size * 0.36, size * 0.24, 0.3, 0, Math.PI * 2);
        ctx.ellipse(spot.px + size * 0.55, spot.py, size * 0.36, size * 0.24, -0.3, 0, Math.PI * 2);
      }
      ctx.fill();

      const sign = at(door.middle, DOOR.top, DOOR.z);
      ctx.font = '600 12px "Space Grotesk", Inter, sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      const streak = round.playing && round.streak > 1 ? ` ${round.streak} in a row` : "";
      ctx.fillText(cheese ? `cheese!${streak}` : "caught!", sign.px, sign.py - 6);
    }

    // The mouse: runs along the floor, then shrinks away behind its door
    const run = smooth(clamp01(time / ENTER_AT));
    const enter = smooth(clamp01((time - ENTER_AT) / (WAIT_AT - ENTER_AT)));
    const hop = enter === 0 && run < 1 ? Math.abs(Math.sin(time * 0.014)) * 0.03 : 0;
    const mouse = at(-0.9 + (door.middle + 0.9) * run, 0.81 - hop - enter * 0.08, 0.42);
    const mouseAlpha = clamp01(time / 300) * (1 - enter);
    if (mouseAlpha > 0 && !reducedMotion) {
      const size = 7 * mouse.scale * (1 - 0.5 * enter);
      glow(mouse.px, mouse.py, size * 3, MOUSE, 0.35 * mouseAlpha);
      ctx.strokeStyle = `rgba(${MOUSE}, ${(0.8 * mouseAlpha).toFixed(3)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(mouse.px - size, mouse.py);
      ctx.quadraticCurveTo(mouse.px - size * 2, mouse.py + size * 0.6, mouse.px - size * 2.6, mouse.py - size * 0.5);
      ctx.stroke();
      ctx.fillStyle = `rgba(${MOUSE}, ${(0.95 * mouseAlpha).toFixed(3)})`;
      ctx.beginPath();
      ctx.ellipse(mouse.px, mouse.py, size * 1.15, size * 0.65, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(mouse.px + size * 0.45, mouse.py - size * 0.65, size * 0.38, 0, Math.PI * 2);
      ctx.fill();
    }

    // The cat's eyes follow the visitor's mouse, or the action when it's away
    const between = at(0, -0.38, 0.14);
    const doorSpot = at(door.middle, 0.6, DOOR.z);
    const prey = target && !round.playing
      ? { x: target.x, y: target.y }
      : time < ENTER_AT
        ? { x: mouse.px, y: mouse.py }
        : time < FACT_AT
          ? { x: doorSpot.px, y: doorSpot.py }
          : { x: between.px, y: between.py };
    const away = Math.hypot(prey.x - between.px, prey.y - between.py);
    const pull = away > 0 ? Math.min(1, away / 90) / away : 0;
    look.x += ((prey.x - between.px) * pull - look.x) * 0.25;
    look.y += ((prey.y - between.py) * pull - look.y) * 0.25;

    const blinkTime = now % 4300;
    const blink = reducedMotion || blinkTime > 180 ? 1 : Math.abs(blinkTime - 90) / 90;
    const pounce = cheese ? 0 : reveal; // eyes widen and turn red when the mouse is caught
    [-1, 1].forEach((side) => {
      const eye = at(side * 0.25, -0.38, 0.14);
      const wide = 17 * eye.scale;
      const tall = Math.max(0.6, 13 * eye.scale * blink * (1 + 0.3 * pounce));
      const rgb = pounce > 0.5 ? RED : EYE;
      glow(eye.px, eye.py, wide * 2.3, rgb, 0.35 * blink);
      ctx.fillStyle = `rgba(${rgb}, 0.92)`;
      ctx.beginPath();
      ctx.moveTo(eye.px - wide, eye.py);
      ctx.quadraticCurveTo(eye.px, eye.py - tall * 1.6, eye.px + wide, eye.py);
      ctx.quadraticCurveTo(eye.px, eye.py + tall * 1.6, eye.px - wide, eye.py);
      ctx.fill();
      ctx.fillStyle = "rgba(8, 11, 19, 0.95)";
      ctx.beginPath();
      ctx.ellipse(eye.px + look.x * wide * 0.4, eye.py + look.y * tall * 0.2, wide * 0.17, tall * 0.62, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  const links = head.map((star, i) => [star, head[(i + 1) % head.length]]);
  const custom = {
    links,
    story,
    draw,
    findTarget: findDoor,
    press: pickDoor,
    isPlaying: () => round.playing
  };
  initConstellation(root, [...head, nose, ...doors], { custom });
}

/** Ideal Course Mapping scene: a sample degree path, where delaying a course holds up later ones. */
function initCourseScene(root) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const GOLD = "232, 204, 122";
  const RED = "255, 120, 110";

  const SEMESTER_TIME = 2400; // time spent on each semester, in ms
  const FLOW_TIME = 900; // how long gold takes to reach the next semester, in ms
  const HOLD_TIME = 2500; // extra time at graduation before starting over, in ms
  const FADE_TIME = 900; // how long the finished path takes to fade out, in ms
  const SPREAD_TIME = 450; // how long a delay takes to reach the next course, in ms
  const DELAY_TIME = 6000; // how long a delay stays on screen, in ms
  const SLIP = reducedMotion ? 0 : 0.09; // how far delayed courses slide to the right

  const math = { area: "math", rgb: "124, 180, 255" };
  const computing = { area: "computing", rgb: "110, 226, 208" };
  const systems = { area: "systems", rgb: "190, 160, 255" };
  const core = { area: "core", rgb: "255, 156, 206" };

  // Each semester's courses from top to bottom: name, area, and the courses needed first.
  const semesters = [
    [["Calculus I", math, []], ["Intro to Programming", computing, []], ["English I", core, []]],
    [
      ["Calculus II", math, ["Calculus I"]],
      ["Object-Oriented Programming", computing, ["Intro to Programming"]],
      ["English II", core, ["English I"]]
    ],
    [
      ["Linear Algebra", math, ["Calculus II"]],
      ["Data Structures", computing, ["Object-Oriented Programming"]],
      ["Discrete Math", math, ["Calculus I"]]
    ],
    [
      ["Statistics", math, ["Calculus II"]],
      ["Algorithms", computing, ["Data Structures", "Discrete Math"]],
      ["Computer Organization", systems, ["Object-Oriented Programming"]]
    ],
    [
      ["Machine Learning", computing, ["Linear Algebra", "Statistics", "Algorithms"]],
      ["Databases", computing, ["Data Structures"]],
      ["Operating Systems", systems, ["Data Structures", "Computer Organization"]]
    ],
    [
      ["Artificial Intelligence", computing, ["Statistics", "Algorithms"]],
      ["Software Engineering", computing, ["Databases"]],
      ["Computer Networks", systems, ["Operating Systems"]]
    ],
    [
      ["Computer Vision", computing, ["Machine Learning"]],
      ["Capstone I", computing, ["Software Engineering"]],
      ["Cybersecurity", systems, ["Computer Networks"]]
    ],
    [["Computing Ethics", core, ["English II"]], ["Capstone II", computing, ["Capstone I"]]]
  ];

  const columnAt = (semester) => -0.98 + semester * 0.24;
  const byName = new Map();
  const courses = semesters.flatMap((list, semester) =>
    list.map(([name, { area, rgb }, needs], row) => {
      const course = {
        name,
        category: `${area}, year ${Math.floor(semester / 2) + 1}`,
        rgb,
        size: 5,
        lit: 0,
        semester,
        row,
        // Offsets keep the rows from looking like a plain grid and give the map depth.
        homeX: columnAt(semester),
        x: columnAt(semester),
        y: [-0.48, 0.02, 0.5][row] + Math.sin(semester * 1.7 + row) * 0.1,
        z: Math.sin(semester * 1.3 + row * 2.1) * 0.3,
        needs: needs.map((needed) => byName.get(needed)),
        needed: 0,
        slip: 0
      };
      byName.set(name, course);
      return course;
    })
  );

  // Courses that nothing else depends on lead straight to graduation.
  const graduation = {
    name: "Graduation",
    category: "right on time",
    rgb: GOLD,
    size: 9,
    lit: 0,
    semester: semesters.length,
    x: 1,
    y: 0,
    z: 0.1,
    needs: courses.filter((course) => !courses.some((other) => other.needs.includes(course))),
    needed: 0
  };
  const stars = [...courses, graduation];
  const links = stars.flatMap((star) => star.needs.map((needed) => [needed, star]));

  const clamp01 = (value) => Math.max(0, Math.min(1, value));
  const smooth = (value) => value * value * (3 - 2 * value);
  const GRADUATE_AT = semesters.length * SEMESTER_TIME;
  const END_AT = GRADUATE_AT + SEMESTER_TIME + HOLD_TIME;
  const plan = { time: 0, quiet: 0 }; // quiet dims the plan while the visitor explores
  const delay = { course: null, time: 0, steps: new Map() };

  // A star and everything that has to be taken before it.
  function chainTo(star, chain = new Set()) {
    chain.add(star);
    star.needs.forEach((needed) => chainTo(needed, chain));
    return chain;
  }
  stars.forEach((star) => {
    star.chain = chainTo(star);
  });

  // Every course held up by this one, with how many courses the delay passes through to reach it.
  function stepsAfter(course) {
    const steps = new Map([[course, 0]]);
    courses.forEach((other) => {
      const reachedFrom = other.needs.filter((needed) => steps.has(needed));
      if (reachedFrom.length) steps.set(other, Math.max(...reachedFrom.map((needed) => steps.get(needed))) + 1);
    });
    return steps;
  }

  // Finds the course nearest to a spot on screen, if one is close enough.
  function findCourse(x, y) {
    const score = (star) => Math.hypot(star.px - x, star.py - y) - star.depth * 10;
    const near = stars.filter((star) => Math.hypot(star.px - x, star.py - y) <= 44);
    if (!near.length) return null;
    const nearest = near.reduce((best, star) => (score(star) < score(best) ? star : best));
    return nearest === graduation ? null : nearest;
  }

  function delayCourse(course) {
    if (!courses.includes(course)) return;
    delay.course = course;
    delay.steps = stepsAfter(course);
    delay.time = reducedMotion ? semesters.length * SPREAD_TIME : 0; // skip the spreading
  }

  // Moves the delay or the plan along and returns the star to highlight, if any.
  function story(elapsed) {
    if (delay.course) {
      delay.time += elapsed;
      if (delay.time < DELAY_TIME) return delay.course;
      delay.course = null;
    }
    if (reducedMotion) {
      plan.time = GRADUATE_AT + SEMESTER_TIME; // show the finished path without moving
      return graduation;
    }
    plan.time += elapsed;
    if (plan.time >= END_AT) plan.time = 0;
    if (plan.time >= END_AT - FADE_TIME) return null;
    const semester = Math.floor(plan.time / SEMESTER_TIME);
    return courses.find((course) => course.semester === semester && course.row === 1) ?? graduation;
  }

  function draw({ ctx, now, at, hovered }) {
    const drawLine = (from, to, share, rgb, alpha, lineWidth) => {
      if (share <= 0 || alpha < 0.01) return;
      ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      ctx.moveTo(from.px, from.py);
      ctx.lineTo(from.px + (to.px - from.px) * share, from.py + (to.py - from.py) * share);
      ctx.stroke();
    };
    const drawRing = (star, size, rgb, alpha) => {
      if (alpha < 0.01) return;
      ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(star.px, star.py, size * star.scale, 0, Math.PI * 2);
      ctx.stroke();
    };

    plan.quiet += ((hovered || delay.course ? 1 : 0) - plan.quiet) * 0.12;
    const planAlpha = (1 - 0.85 * plan.quiet) * (1 - smooth(clamp01((plan.time - END_AT + FADE_TIME) / FADE_TIME)));
    const delayAlpha = delay.course ? 1 - smooth(clamp01((delay.time - DELAY_TIME + 600) / 600)) : 0;

    // Year names across the top, with the current year in gold
    const year = Math.floor(plan.time / SEMESTER_TIME / 2);
    ctx.font = '500 11px "Space Grotesk", Inter, sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    [0, 1, 2, 3].forEach((i) => {
      const spot = at(columnAt(i * 2 + 0.5), -0.88, 0);
      ctx.fillStyle = i === year && plan.quiet < 0.5 ? `rgba(${GOLD}, 0.9)` : "rgba(190, 205, 235, 0.5)";
      ctx.fillText(`year ${i + 1}`, spot.px, spot.py);
    });

    // Delayed courses slide right, then drift back. Hovering lights up everything needed first.
    stars.forEach((star) => {
      const needed = hovered && !delay.course && hovered.chain.has(star);
      star.needed += ((needed ? 1 : 0) - star.needed) * 0.12;
      if (star === graduation) return;
      const held = delayAlpha > 0.5 && delay.time >= delay.steps.get(star) * SPREAD_TIME;
      star.slip += ((held ? SLIP : 0) - star.slip) * 0.08;
      star.x = star.homeX + star.slip;
    });

    links.forEach(([from, to]) => {
      const flowed = smooth(clamp01((plan.time - to.semester * SEMESTER_TIME) / FLOW_TIME));
      drawLine(from, to, flowed, GOLD, 0.6 * planAlpha, 1.4);
      drawLine(from, to, 1, GOLD, 0.9 * Math.min(from.needed, to.needed), 1.8);
      if (delayAlpha > 0 && delay.steps.has(from) && delay.steps.has(to)) {
        const spread = clamp01(delay.time / SPREAD_TIME - delay.steps.get(to) + 1);
        drawLine(from, to, smooth(spread), RED, 0.9 * delayAlpha, 1.8);
      }
    });

    // Rings mark finished, needed and delayed courses
    stars.forEach((star) => {
      const finished = clamp01((plan.time - star.semester * SEMESTER_TIME - FLOW_TIME * 0.7) / 400);
      drawRing(star, star.size + 4, GOLD, Math.max(0.75 * finished * planAlpha, 0.9 * star.needed));
      if (delayAlpha > 0 && delay.steps.has(star)) {
        const arrived = clamp01((delay.time - delay.steps.get(star) * SPREAD_TIME) / 250);
        drawRing(star, star.size + 4 + 8 * (1 - arrived), RED, 0.95 * arrived * delayAlpha);
      }
    });

    // Ripples celebrate reaching graduation
    if (!reducedMotion && plan.time > GRADUATE_AT + FLOW_TIME) {
      [0, 0.5].forEach((offset) => {
        const share = (now / 1600 + offset) % 1;
        drawRing(graduation, 12 + 26 * share, GOLD, 0.7 * (1 - share) * planAlpha);
      });
    }

    // Counts the held-up courses as the delay reaches them
    if (delayAlpha > 0) {
      const count = [...delay.steps.values()].filter((step) => step > 0 && delay.time >= step * SPREAD_TIME).length;
      const message =
        delay.steps.size === 1
          ? "no other courses held up"
          : count > 0
            ? `${count} ${count === 1 ? "course" : "courses"} held up`
            : "";
      const spot = at(0, 0.9, 0);
      ctx.font = '600 13px "Space Grotesk", Inter, sans-serif';
      ctx.fillStyle = `rgba(${delay.steps.size === 1 ? GOLD : RED}, ${(0.95 * delayAlpha).toFixed(3)})`;
      ctx.fillText(message, spot.px, spot.py);
    }
  }

  const custom = {
    links,
    story,
    draw,
    findTarget: findCourse,
    press: delayCourse,
    isPlaying: () => delay.course !== null
  };
  initConstellation(root, stars, { custom });
}

/**
 * Projects overview: the skills map's constellation, split into one region per project.
 * Each project's stars are its tags from portfolioData, plus the details listed here.
 */
function initGalaxyScene(root) {
  const details = {
    smartpath: {
      rgb: "110, 226, 208",
      names: ["Knowledge Graphs", "Semantic Search", "Study Chatbot", "Custom Quizzes"]
    },
    echoai: { rgb: "124, 180, 255", names: ["Sound Direction", "Haptic Alerts", "Works Offline"] },
    scram: { rgb: "240, 150, 220", names: ["Door Picking", "Hide and Seek", "Multiple Stages"] },
    courses: {
      rgb: "232, 204, 122",
      names: ["Curricular Analytics", "Prerequisites", "Degree Planning", "Course Data"]
    }
  };
  const projects = portfolioData.projects.filter((project) => details[project.scene]);
  const stars = projects.flatMap((project, region) => {
    const { rgb, names } = details[project.scene];
    return [
      { name: project.title, category: "click to open", rgb, size: 10, lit: 0, region, hub: true },
      ...makeConstellationStars([{ label: project.title, rgb, names: [...project.tags, ...names] }]).map(
        (star) => ({ ...star, region })
      )
    ];
  });

  const captionTitle = root.querySelector("[data-galaxy-title]");
  const captionText = root.querySelector("[data-galaxy-text]");
  initConstellation(root, stars, {
    regions: {
      galaxies: true, // false = one shared constellation instead of four small galaxies
      // Shows the highlighted project's summary under the map.
      onHighlight(region) {
        const project = projects[region];
        captionTitle.textContent = project.title;
        captionTitle.style.color = `rgb(${details[project.scene].rgb})`;
        captionText.textContent = project.summary;
      },
      // Opens a project the same way as pressing its card.
      onPress(region) {
        const index = portfolioData.projects.indexOf(projects[region]);
        projectGrid.querySelector(`[data-project-index="${index}"]`)?.click();
      }
    }
  });
}

function initProjectScenes() {
  const scenes = {
    galaxy: initGalaxyScene,
    smartpath: initSmartPathScene,
    echoai: initEchoScene,
    scram: initScramScene,
    courses: initCourseScene
  };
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
initDockHiding();
initAboutProseSteps();
initAboutConstellation();
initProjectScenes();
initWindowDragging();
initStarfield();
