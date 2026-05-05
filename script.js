const projects = [
  {
    title: "Campus Course Planner",
    summary: "A planning tool for comparing courses, prerequisites, and semester load before registration.",
    description:
      "A full-stack planning surface built around fast scanning, editable semester groups, and clear prerequisite context.",
    tags: ["React", "TypeScript", "Postgres", "UX"],
    projectUrl: "#",
    sourceUrl: "#",
    theme: "planner"
  },
  {
    title: "ML Signal Explorer",
    summary: "An experiment dashboard for cleaning data, training models, and reading model behavior.",
    description:
      "A machine learning workflow UI focused on repeatable experiments, simple comparison views, and readable model summaries.",
    tags: ["Python", "ML", "Pandas", "FastAPI"],
    projectUrl: "#",
    sourceUrl: "#",
    theme: "ml"
  },
  {
    title: "Team Ops Tracker",
    summary: "A lightweight internal tool for organizing tasks, owners, notes, and delivery status.",
    description:
      "A collaborative project tracker that emphasizes clarity over ceremony: concise status, useful filters, and notes that stay attached to decisions.",
    tags: ["React", "Node.js", "Auth", "SQL"],
    projectUrl: "#",
    sourceUrl: "#",
    theme: "ops"
  },
  {
    title: "Systems Visualizer",
    summary: "A teaching aid that turns low-level program behavior into step-by-step visual states.",
    description:
      "An interactive visualization project for explaining execution, memory, and state transitions in a way that helps students debug their own thinking.",
    tags: ["Java", "C", "Canvas", "Teaching"],
    projectUrl: "#",
    sourceUrl: "#",
    theme: "systems"
  }
];

const fortunes = [
  "Ship small, learn fast.",
  "A bug you fear is only a typo in disguise.",
  "Your next commit brings calmer seas.",
  "The stars favor readable code.",
  "Strong tests make quiet waters.",
  "A clear name is a lighthouse for future you.",
  "Refactor only after the shape reveals itself."
];

const sectionLabels = {
  harbor: "Harbor",
  projects: "Islands",
  experience: "Ship Log",
  skills: "Map Room",
  contact: "Lighthouse"
};

const projectGrid = document.querySelector("[data-project-grid]");
const panel = document.querySelector("[data-project-panel]");
const panelTitle = document.querySelector("[data-panel-title]");
const panelDescription = document.querySelector("[data-panel-description]");
const panelTags = document.querySelector("[data-panel-tags]");
const panelVisual = document.querySelector("[data-panel-visual]");
const panelPrimary = document.querySelector("[data-panel-primary]");
const panelSecondary = document.querySelector("[data-panel-secondary]");
const rippleSurface = document.querySelector("[data-ripple-surface]");
const islandMap = document.querySelector(".island-map");
const scrollBoat = document.querySelector("[data-scroll-boat]");
const compass = document.querySelector("[data-compass]");
const compassLabel = document.querySelector("[data-compass-label]");
const fortuneDialog = document.querySelector("[data-fortune-dialog]");
const fortuneText = document.querySelector("[data-fortune-text]");
const navLinks = Array.from(document.querySelectorAll("[data-section-link]"));
const sections = Array.from(document.querySelectorAll("[data-section]"));
const mapView = document.querySelector("[data-map-view]");
const mapOpen = document.querySelector("[data-map-open]");
const mapClose = document.querySelector("[data-map-close]");
const mapLinks = Array.from(document.querySelectorAll("[data-map-link]"));

function createScreenshot(theme) {
  const visual = document.createElement("div");
  visual.className = `project-visual ${theme}`;
  visual.innerHTML = `
    <div class="screen-lines" aria-hidden="true">
      <span></span>
      <span></span>
      <span></span>
    </div>
  `;
  return visual;
}

function createTags(tags) {
  return tags.map((tag) => `<span class="tag">${tag}</span>`).join("");
}

function renderProjects() {
  projectGrid.innerHTML = projects
    .map(
      (project, index) => `
        <button class="project-card" type="button" data-project-index="${index}">
          <div class="project-visual ${project.theme}">
            <div class="screen-lines" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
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

function openProject(index) {
  const project = projects[index];
  if (!project) return;

  panelTitle.textContent = project.title;
  panelDescription.textContent = project.description;
  panelTags.innerHTML = createTags(project.tags);
  panelVisual.className = `panel-screenshot ${project.theme}`;
  panelVisual.innerHTML = createScreenshot(project.theme).innerHTML;
  panelPrimary.href = project.projectUrl;
  panelSecondary.href = project.sourceUrl;

  panel.classList.add("open");
  panel.setAttribute("aria-hidden", "false");
  document.body.classList.add("panel-open");
  panel.querySelector(".dialog-close").focus();
}

function closeProject() {
  panel.classList.remove("open");
  panel.setAttribute("aria-hidden", "true");
  document.body.classList.remove("panel-open");
}

function showFortune() {
  const now = new Date();
  const seed = Number(`${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, "0")}${String(now.getUTCDate()).padStart(2, "0")}`);
  fortuneText.textContent = fortunes[seed % fortunes.length];

  if (typeof fortuneDialog.showModal === "function") {
    fortuneDialog.showModal();
  } else {
    alert(`Today's fortune: ${fortuneText.textContent}`);
  }
}

function openMapView() {
  mapView.classList.add("open");
  mapView.setAttribute("aria-hidden", "false");
  document.body.classList.add("map-open");
  mapClose.focus();
}

function closeMapView() {
  mapView.classList.remove("open");
  mapView.setAttribute("aria-hidden", "true");
  document.body.classList.remove("map-open");
}

function createRipple(event) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const rect = rippleSurface.getBoundingClientRect();
  const insideSurface =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom;

  if (!insideSurface) return;

  const ripple = document.createElement("span");
  ripple.className = "ripple";
  ripple.style.setProperty("--x", `${event.clientX - rect.left}px`);
  ripple.style.setProperty("--y", `${event.clientY - rect.top}px`);
  rippleSurface.appendChild(ripple);
  window.setTimeout(() => ripple.remove(), 1400);
}

function createAmbientRipple() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const rect = rippleSurface.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const ripple = document.createElement("span");
  ripple.className = "ripple";
  ripple.style.setProperty("--x", `${Math.random() * rect.width}px`);
  ripple.style.setProperty("--y", `${Math.random() * rect.height}px`);
  rippleSurface.appendChild(ripple);
  window.setTimeout(() => ripple.remove(), 1400);
}

let lastRipple = 0;
function handleRipple(event) {
  const now = Date.now();
  if (now - lastRipple < 85) return;
  lastRipple = now;
  createRipple(event);
}

function updateVoyage() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  const startProgress = sections.length > 0 ? 1 / sections.length : 0.2;
  const routeProgress = Math.max(0, (progress - startProgress) / Math.max(1 - startProgress, 0.001));
  const angle = -150 + routeProgress * 360;
  const angleRadians = angle * (Math.PI / 180);
  const centerX = 50;
  const centerY = 50;
  const radiusX = 29;
  const radiusY = 27;
  const isAtAbout = progress < startProgress;
  const x = isAtAbout ? 67 + progress * 22 : centerX + Math.cos(angleRadians) * radiusX;
  const y = isAtAbout ? 70 - progress * 135 : centerY + Math.sin(angleRadians) * radiusY;
  const rotation = isAtAbout ? -28 : angle + 90;

  scrollBoat.style.transform = `translate3d(${x}vw, ${y}vh, 0) rotate(${rotation}deg)`;
  scrollBoat.classList.add("visible");
}

function updateSectionNavigation(id) {
  navLinks.forEach((link) => link.classList.toggle("active", link.dataset.sectionLink === id));
  const index = sections.findIndex((section) => section.dataset.section === id);
  if (index >= 0) {
    compass.style.transform = `rotate(${index * 45}deg)`;
    compassLabel.textContent = sectionLabels[id] || "Voyage";
  }
}

function getActiveSectionId() {
  if (sections.length === 0) return "harbor";

  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  if (atBottom) return sections[sections.length - 1].dataset.section;

  const viewportFocusY = window.innerHeight * 0.4;
  let closestId = sections[0].dataset.section;
  let closestDistance = Number.POSITIVE_INFINITY;

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    const sectionCenter = rect.top + rect.height / 2;
    const distance = Math.abs(sectionCenter - viewportFocusY);
    if (distance < closestDistance) {
      closestDistance = distance;
      closestId = section.dataset.section;
    }
  });

  return closestId;
}

function observeSections() {
  let ticking = false;
  const updateActive = () => {
    updateSectionNavigation(getActiveSectionId());
    ticking = false;
  };

  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateActive);
  };

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  navLinks.forEach((link) => {
    link.addEventListener("click", () => updateSectionNavigation(link.dataset.sectionLink));
  });

  updateActive();
}

renderProjects();
observeSections();
updateVoyage();

projectGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-project-index]");
  if (!card) return;
  openProject(Number(card.dataset.projectIndex));
});

projectGrid.addEventListener("pointerover", (event) => {
  if (event.target.closest(".project-card")) islandMap.classList.add("hovering");
});

projectGrid.addEventListener("pointerout", (event) => {
  if (!projectGrid.contains(event.relatedTarget)) islandMap.classList.remove("hovering");
});

projectGrid.addEventListener("focusin", () => islandMap.classList.add("hovering"));
projectGrid.addEventListener("focusout", () => islandMap.classList.remove("hovering"));

document.querySelectorAll("[data-panel-close]").forEach((button) => {
  button.addEventListener("click", closeProject);
});

document.querySelector("[data-fortune-trigger]").addEventListener("click", showFortune);
document.querySelector("[data-dialog-close]").addEventListener("click", () => fortuneDialog.close());
mapOpen.addEventListener("click", openMapView);
mapClose.addEventListener("click", closeMapView);
mapLinks.forEach((link) => {
  link.addEventListener("click", closeMapView);
});

window.addEventListener("pointermove", handleRipple);
window.setInterval(createAmbientRipple, 320);
window.addEventListener("scroll", updateVoyage, { passive: true });
window.addEventListener("resize", updateVoyage);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMapView();
    closeProject();
    if (fortuneDialog.open) fortuneDialog.close();
  }
});
