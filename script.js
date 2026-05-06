const portfolioData = {
  projects: [
    {
      title: "Campus Course Planner",
      summary: "A planning tool for comparing courses, prerequisites, and semester load before registration.",
      description:
        "A full-stack planning surface built around fast scanning, editable semester groups, and clear prerequisite context. Replace this placeholder with your strongest deployed project.",
      tags: ["React", "TypeScript", "Postgres", "UX"],
      projectUrl: "#",
      sourceUrl: "#",
      theme: "planner"
    },
    {
      title: "ML Signal Explorer",
      summary: "An experiment dashboard for cleaning data, training models, and reading model behavior.",
      description:
        "A machine learning workflow UI focused on repeatable experiments, comparison views, and readable model summaries.",
      tags: ["Python", "ML", "Pandas", "FastAPI"],
      projectUrl: "#",
      sourceUrl: "#",
      theme: "ml"
    },
    {
      title: "Team Ops Tracker",
      summary: "A lightweight internal tool for organizing tasks, owners, notes, and delivery status.",
      description:
        "A collaborative project tracker emphasizing concise status, useful filters, and notes attached to delivery decisions.",
      tags: ["React", "Node.js", "Auth", "SQL"],
      projectUrl: "#",
      sourceUrl: "#",
      theme: "ops"
    },
    {
      title: "Systems Visualizer",
      summary: "A teaching aid that turns low-level program behavior into step-by-step visual states.",
      description:
        "An interactive visualization project for explaining execution, memory, and state transitions in a way that helps students debug their thinking.",
      tags: ["Java", "C", "Canvas", "Teaching"],
      projectUrl: "#",
      sourceUrl: "#",
      theme: "systems"
    }
  ],
  experience: [
    {
      date: "2026",
      title: "Georgia Tech Computer Science",
      meta: "Software engineering, systems, and applied computing",
      body:
        "Studying computer science with a focus on building practical software systems that are clear, reliable, and useful."
    },
    {
      date: "2025",
      title: "Coursework & Project Development",
      meta: "Systems, data structures, algorithms, software design",
      body:
        "Built and tested production-style assignments with attention to correctness, performance, and readable implementation."
    },
    {
      date: "2024",
      title: "Collaboration & Involvement",
      meta: "Engineering teams, peer learning, project delivery",
      body:
        "Collaborated across design and engineering tasks, turning early ideas into demos, documentation, and working software."
    }
  ],
  skills: {
    Frontend: ["React", "TypeScript", "HTML", "CSS", "Responsive UI", "Accessibility"],
    Backend: ["Python", "Node.js", "REST APIs", "Postgres", "Authentication", "Testing"],
    Systems: ["Java", "C", "C++", "Linux", "Memory", "Debugging"],
    "Data/ML": ["Pandas", "NumPy", "Model Evaluation", "Data Cleaning", "Statistics"],
    Tools: ["Git", "GitHub", "Docker", "VS Code", "Figma", "CI/CD"]
  }
};

const windows = Array.from(document.querySelectorAll("[data-window]"));
const windowTriggers = Array.from(document.querySelectorAll("[data-window-trigger]"));
const windowCloseButtons = Array.from(document.querySelectorAll("[data-window-close]"));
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

function setActiveWindow(id, shouldFocus = true) {
  const target = windows.find((windowElement) => windowElement.dataset.window === id);
  if (!target) return;

  topZIndex += 1;
  target.classList.remove("closed");
  target.classList.add("active");
  target.style.zIndex = String(topZIndex);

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

  const front = openWindows.reduce((best, current) =>
    parseZIndex(current) >= parseZIndex(best) ? current : best
  );
  setActiveWindow(front.dataset.window, false);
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
renderExperience();
renderSkills();
syncDockRunningState();
updateMenuClock();
setInterval(updateMenuClock, 30_000);

windowTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    setActiveWindow(trigger.dataset.windowTrigger);
  });
});

windowCloseButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    closeWindow(button.dataset.windowClose);
  });
});

windows.forEach((windowElement) => {
  windowElement.addEventListener("pointerdown", () => {
    setActiveWindow(windowElement.dataset.window, false);
  });
  windowElement.addEventListener("focusin", () => {
    setActiveWindow(windowElement.dataset.window, false);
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

initStarfield();
