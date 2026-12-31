const header = document.querySelector(".header");
const progress = document.querySelector(".scroll-progress");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

function updateScrollUI() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progress) progress.style.width = `${percent}%`;
  if (header) header.classList.toggle("scrolled", window.scrollY > 24);
}
window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
      menuToggle.focus();
    }
  });
}

// Reveal sections as they enter view; falls back to visible content without IntersectionObserver.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealItems.forEach((item, index) => {
    item.style.setProperty("--reveal-delay", `${(index % 3) * 85}ms`);
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Gentle pointer tilt on desktop only.
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
if (canHover && !reducedMotion) {
  const hero = document.querySelector(".hero");
  const heroAmbience = document.querySelector(".hero-ambience");
  if (hero && heroAmbience) {
    let pointerFrame = 0;
    let pointerEvent;
    hero.addEventListener("pointermove", (event) => {
      pointerEvent = event;
      if (pointerFrame) return;
      pointerFrame = window.requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        heroAmbience.style.setProperty("--pointer-x", `${pointerEvent.clientX - rect.left}px`);
        heroAmbience.style.setProperty("--pointer-y", `${pointerEvent.clientY - rect.top}px`);
        pointerFrame = 0;
      });
    });
    hero.addEventListener("pointerleave", () => {
      heroAmbience.style.removeProperty("--pointer-x");
      heroAmbience.style.removeProperty("--pointer-y");
    });
  }

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--tilt-x", `${-y * 2.5}deg`);
      card.style.setProperty("--tilt-y", `${x * 2.5}deg`);
      card.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.style.removeProperty("--pointer-x");
      card.style.removeProperty("--pointer-y");
    });
  });
}

// Expand the gallery on demand to keep the first view focused.
const showProjectsButton = document.getElementById("show-all-projects");
const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll("#project-grid .project-card");
const filterStatus = document.getElementById("project-filter-status");
function displayProjects(filter, expanded) {
  let visible = 0;
  filterButtons.forEach(button => {
    const active = filter === button.dataset.filter;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  projectCards.forEach(card => {
    const matches = filter === "all" || card.dataset.categories.trim().split(/\s+/).includes(filter);
    const show = matches && (expanded || !card.classList.contains("extra-project"));
    card.classList.toggle("filter-hidden", !show);
    card.classList.toggle("project-expanded", show && card.classList.contains("extra-project"));
    if (show) {
      visible++;
      card.classList.add("is-visible");
    }
  });
  if (filterStatus) filterStatus.textContent = "Showing " + visible + " of " + projectCards.length + " projects.";
  if (showProjectsButton) {
    const all = expanded && filter === "all";
    showProjectsButton.setAttribute("aria-expanded", String(all));
    showProjectsButton.innerHTML = all ? 'Show fewer projects <span>−</span>' : 'Show all projects <span>＋</span>';
  }
}
filterButtons.forEach(button => button.addEventListener("click", () => displayProjects(button.dataset.filter, true)));
showProjectsButton?.addEventListener("click", () => displayProjects("all", showProjectsButton.getAttribute("aria-expanded") !== "true"));

const quickAnswers = {
  focus: { title: "Roles I'm targeting", text: "I'm seeking Machine Learning Engineer, AI Engineer and Junior Data Scientist roles and internships from January 2027. My background is in SEO and digital marketing." },
  projects: { title: "Projects worth reviewing", text: "Start with retail demand forecasting for model evaluation, VisionLab for image classification and FastAPI, or MiniGPT Nexus for local RAG." },
  services: { title: "Ways I can help", text: "I build forecasting models, evaluate classifiers, analyse data in SQL and package Python tools with FastAPI and Docker." },
  approach: { title: "My project approach", text: "Clarify the business question, inspect the available data or code, establish a baseline, document assumptions, validate results, and communicate limitations with practical next steps. I distinguish learning projects from verified client outcomes." }
};
const quickQuestionButtons = document.querySelectorAll("[data-answer]");
const answerTitle = document.getElementById("quick-answer-title");
const answerText = document.getElementById("quick-answer-text");
const answerKicker = document.querySelector(".answer-kicker");
quickQuestionButtons.forEach((button, index) => button.addEventListener("click", () => {
  const answer = quickAnswers[button.dataset.answer];
  if (!answer || !answerTitle || !answerText) return;
  quickQuestionButtons.forEach((item) => {
    const active = item === button;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  answerTitle.textContent = answer.title;
  answerText.textContent = answer.text;
  if (answerKicker) answerKicker.textContent = `PORTFOLIO GUIDE / ${String(index + 1).padStart(2, "0")}`;
}));
