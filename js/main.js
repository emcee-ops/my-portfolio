/* ==========================================================================
   JHUNMAR Portfolio — Vanilla JS Controller
   Choreographed Multi-Cursor Build Intro (~2.95s) · Icon-Only Figma Cursor ·
   Magnetic Buttons · Luxury Scroll Reveals · 3D Flip Grid · Hash Router
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isFinePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const isTouchLayout = () =>
    window.matchMedia("(hover: none), (pointer: coarse)").matches || window.innerWidth <= 768;

  // DOM Cache
  const body = document.body;
  const header = document.getElementById("siteHeader");
  const heroCollage = document.getElementById("heroCollage");
  const projectsGrid = document.getElementById("projectsGrid");
  const processList = document.getElementById("processList");
  const footerSocials = document.getElementById("footerSocials");
  const viewHome = document.getElementById("viewHome");
  const viewProject = document.getElementById("viewProject");
  const viewAbout = document.getElementById("viewAbout");
  const caseStudyContent = document.getElementById("caseStudyContent");
  const aboutContent = document.getElementById("aboutContent");
  const buildFrames = document.getElementById("buildFrames");
  const ghostArrow = document.getElementById("ghostCursorArrow");
  const ghostText = document.getElementById("ghostCursorText");
  const ghostCross = document.getElementById("ghostCursorCross");
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const toastEl = document.getElementById("toast");
  const replayIntroBtn = document.getElementById("replayIntroBtn");
  const currentYearEl = document.getElementById("currentYear");

  let toastTimer = null;
  let buildTimers = [];
  let autoFlipTimer = null;
  let autoFlipResetTimer = null;
  let lastAutoFlipIdx = -1;
  let currentActiveProcessIdx = 0;

  /* ------------------------------------------------------------------------
     Utility: Toast Feedback
     ------------------------------------------------------------------------ */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     Utility: Copy Email Safely
     ------------------------------------------------------------------------ */
  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(successMsg))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const input = document.createElement("textarea");
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.left = "-9999px";
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch {
      showToast(text);
    }
    document.body.removeChild(input);
  }

  /* ------------------------------------------------------------------------
     SVG Icon Library (Minimal Monochrome)
     ------------------------------------------------------------------------ */
  function getSocialIcon(id) {
    switch (id) {
      case "gmail":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14"/><path d="M3 7l9 6 9-6"/></svg>`;
      case "facebook":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 9h3V5h-3c-2.2 0-4 1.8-4 4v3H7v4h3v4h4v-4h3l1-4h-4V9z"/></svg>`;
      case "instagram":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r="0.8" fill="currentColor" stroke="none"/></svg>`;
      case "linkedin":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16"/><path d="M8 10v6"/><circle cx="8" cy="7.5" r="0.8" fill="currentColor" stroke="none"/><path d="M12 16v-6"/><path d="M12 12.5c0-1.4 1.1-2.5 2.5-2.5S17 11.1 17 12.5V16"/></svg>`;
      default:
        return "";
    }
  }

  /* ------------------------------------------------------------------------
     Clean Borderless Monochrome Project Mockups
     ------------------------------------------------------------------------ */
  function renderProjectVisual(project) {
    if (project.image) {
      return `<img class="project-card__cover-img" src="${project.image}" alt="${project.title} preview" loading="lazy" />`;
    }

    switch (project.mockupType) {
      case "konek2card":
        return `
          <div class="mockup mockup--konek2card" aria-hidden="true">
            <div class="mk-phone">
              <div class="mk-phone__notch"></div>
              <div class="mk-card-bal">
                <span class="mk-mini-label">Available</span>
                <span class="mk-mini-val">₱24,580</span>
              </div>
              <div class="mk-actions-row">
                <div class="mk-chip">OUT</div>
                <div class="mk-chip">SEND</div>
                <div class="mk-chip">SAVE</div>
              </div>
              <div class="mk-line"></div>
              <div class="mk-line mk-line--short"></div>
              <div class="mk-line"></div>
            </div>
            <div class="mk-phone mk-phone--dark">
              <div class="mk-phone__notch"></div>
              <span class="mk-mini-label" style="text-align:center;">Enter MPIN</span>
              <div class="mk-dots">
                <span class="is-filled"></span>
                <span class="is-filled"></span>
                <span class="is-filled"></span>
                <span></span>
              </div>
              <div class="mk-keypad">
                <span>1</span><span>2</span><span>3</span>
                <span>4</span><span>5</span><span>6</span>
                <span>7</span><span>8</span><span>9</span>
              </div>
            </div>
          </div>`;
      case "furry":
        return `
          <div class="mockup mockup--furry" aria-hidden="true">
            <div class="mk-phone">
              <div class="mk-phone__notch"></div>
              <span class="mk-mini-val">Daily Care</span>
              <div class="mk-check-row"><span class="mk-checkbox is-done"></span><div class="mk-line"></div></div>
              <div class="mk-check-row"><span class="mk-checkbox is-done"></span><div class="mk-line mk-line--short"></div></div>
              <div class="mk-check-row"><span class="mk-checkbox"></span><div class="mk-line"></div></div>
              <div class="mk-check-row"><span class="mk-checkbox"></span><div class="mk-line mk-line--short"></div></div>
            </div>
            <div class="mk-phone" style="transform:translateY(-8%);">
              <div class="mk-phone__notch"></div>
              <div class="mk-furry-photo">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="6.5" cy="9.5" r="2"/>
                  <circle cx="10.2" cy="6.2" r="2"/>
                  <circle cx="14.2" cy="6.2" r="2"/>
                  <circle cx="17.8" cy="9.5" r="2"/>
                  <path d="M12 11.2c-3 0-5.2 2.4-5.2 4.8 0 1.6 1.2 2.5 2.7 2.5 1 0 1.8-.4 2.5-.4s1.5.4 2.5.4c1.5 0 2.7-.9 2.7-2.5 0-2.4-2.2-4.8-5.2-4.8z"/>
                </svg>
              </div>
              <div class="mk-line"></div>
              <div class="mk-line mk-line--short"></div>
            </div>
          </div>`;
      case "bytebazaar":
        return `
          <div class="mockup mockup--bytebazaar" aria-hidden="true">
            <div class="mk-browser">
              <div class="mk-browser__bar">
                <span>BYTEBAZAAR</span>
                <span style="font-family:var(--font-mono);font-size:0.45rem;opacity:0.55;">CART (2)</span>
              </div>
              <div class="mk-browser__grid">
                <div class="mk-prod">
                  <div class="mk-prod__img mk-prod__img--dark"></div>
                  <div class="mk-line"></div>
                  <span class="mk-prod__price">₱3,499</span>
                </div>
                <div class="mk-prod">
                  <div class="mk-prod__img"></div>
                  <div class="mk-line mk-line--short"></div>
                  <span class="mk-prod__price">₱2,190</span>
                </div>
                <div class="mk-prod">
                  <div class="mk-prod__img"></div>
                  <div class="mk-line"></div>
                  <span class="mk-prod__price">₱4,850</span>
                </div>
              </div>
            </div>
            <div class="mk-browser-mobile">
              <div class="mk-browser-mobile__box"></div>
              <div class="mk-browser-mobile__btn">BUY</div>
            </div>
          </div>`;
      case "noted":
      default:
        return `
          <div class="mockup mockup--noted" aria-hidden="true">
            <div class="mk-noted-app">
              <aside class="mk-noted-side">
                <div class="mk-noted-brand">NOTED</div>
                <div class="mk-folder">▾ Workspace</div>
                <div class="mk-folder mk-folder--sub">▸ UX Case Studies</div>
                <div class="mk-folder mk-folder--sub">▸ Research Notes</div>
                <div class="mk-folder">▸ Personal</div>
                <div class="mk-folder">▸ Archive</div>
              </aside>
              <div class="mk-noted-main">
                <div class="mk-noted-head">
                  <span class="mk-noted-title">Design Sprint</span>
                  <span class="mk-timer">25:00</span>
                </div>
                <div class="mk-noted-lines">
                  <div class="mk-line mk-line--dark" style="width:92%;"></div>
                  <div class="mk-line mk-line--dark" style="width:76%;"></div>
                  <div class="mk-line mk-line--dark" style="width:84%;"></div>
                  <div class="mk-line mk-line--dark" style="width:52%;"></div>
                </div>
              </div>
            </div>
          </div>`;
    }
  }

  /* ------------------------------------------------------------------------
     1. Render Sections (Strictly Zero Numbering!)
     ------------------------------------------------------------------------ */
  function renderHeroCards() {
    if (!heroCollage) return;
    heroCollage.innerHTML = DATA.heroCards
      .map(
        (card) => `
        <div
          class="flip-card"
          data-slot="${card.slot}"
          data-variant="${card.variant}"
          data-card-id="${card.id}"
          data-build="card-${card.slot}"
          role="button"
          tabindex="0"
          aria-pressed="false"
          aria-label="${card.label} — flip to view portrait"
        >
          <div class="flip-card__inner">
            <div class="flip-card__face flip-card__front">
              <span class="flip-card__hint" aria-hidden="true">Tap ↻</span>
              <span class="flip-card__label">${card.label}</span>
            </div>
            <div class="flip-card__face flip-card__back">
              <img
                class="flip-card__img"
                src="${card.image}"
                alt="${card.alt}"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </div>`
      )
      .join("");

    heroCollage.querySelectorAll(".flip-card").forEach((card) => {
      card.addEventListener("click", () => {
        if (body.classList.contains("is-building")) return;
        const flipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", String(flipped));
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const flipped = card.classList.toggle("is-flipped");
          card.setAttribute("aria-pressed", String(flipped));
        }
      });
    });
  }

  function renderProjects() {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = DATA.projects
      .map((project) => {
        const href = project.externalPage ? project.externalPage : `#project/${project.slug}`;
        const extAttrs = project.externalPage ? ` target="_blank" rel="noopener noreferrer"` : "";
        return `
        <article class="project-card reveal" data-project-card="${project.slug}">
          <a href="${href}" class="project-card__link" data-project-link="${project.slug}"${extAttrs} aria-label="View ${project.title} case study">
            <div class="project-card__media">
              ${renderProjectVisual(project)}
            </div>
          </a>
          <div class="project-card__meta">
            <h3 class="project-card__title">
              <a href="${href}" data-project-link="${project.slug}"${extAttrs}>${project.title}</a>
            </h3>
            <p class="project-card__desc">${project.shortDescription}</p>
            <a href="${href}" class="project-card__cta-mobile" data-project-link="${project.slug}"${extAttrs}>
              View Project ↗
            </a>
          </div>
        </article>`;
      })
      .join("");
  }

  function renderProcess() {
    if (!processList) return;
    processList.innerHTML = DATA.process
      .map(
        (step, idx) => `
        <li
          class="process-item ${idx === 0 ? "is-active" : ""}"
          data-process-idx="${idx}"
          tabindex="0"
          role="button"
          aria-expanded="${idx === 0 ? "true" : "false"}"
        >
          <div class="process-item__inner">
            <h3 class="process-item__title">${step.title}</h3>
            <p class="process-item__desc">${step.description}</p>
          </div>
        </li>`
      )
      .join("");

    processList.querySelectorAll(".process-item").forEach((item) => {
      const activate = () => setActiveProcess(Number(item.dataset.processIdx));
      item.addEventListener("click", activate);
      item.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    });
  }

  function renderFooterSocials() {
    if (!footerSocials) return;
    footerSocials.innerHTML = DATA.profile.socials
      .map((s) => {
        const attrs = s.external ? ` target="_blank" rel="noopener noreferrer"` : "";
        const copyAttr = s.copyable ? ` data-copy-email="${s.handle}"` : "";
        return `
        <li>
          <a href="${s.href}" class="social-link"${attrs}${copyAttr} aria-label="${s.label}: ${s.handle}">
            ${getSocialIcon(s.id)}
            <span>${s.label}</span>
          </a>
        </li>`;
      })
      .join("");
  }

  function renderCaseStudy(slug) {
    const idx = DATA.projects.findIndex((p) => p.slug === slug);
    const project = DATA.projects[idx >= 0 ? idx : 0];
    const nextProject = DATA.projects[(idx + 1) % DATA.projects.length];

    caseStudyContent.innerHTML = `
      <div class="container">
        <a href="#projects" class="case-study__back" data-nav="projects">← Back to Projects</a>

        <header class="case-study__header">
          <p class="case-study__eyebrow">${project.category} · ${project.year}</p>
          <h1 class="case-study__title">${project.title}</h1>
          <p class="case-study__lead">${project.shortDescription}</p>
        </header>

        <div class="case-study__meta-grid">
          <div>
            <p class="case-study__meta-label">Role</p>
            <p class="case-study__meta-val">${project.role}</p>
          </div>
          <div>
            <p class="case-study__meta-label">Platform</p>
            <p class="case-study__meta-val">${project.platform}</p>
          </div>
          <div>
            <p class="case-study__meta-label">Tools</p>
            <p class="case-study__meta-val">${project.tools}</p>
          </div>
          <div>
            <p class="case-study__meta-label">Year</p>
            <p class="case-study__meta-val">${project.year}</p>
          </div>
        </div>

        <div class="case-study__hero-visual">
          ${renderProjectVisual(project)}
        </div>

        <div class="case-study__metrics">
          ${project.metrics
            .map(
              (m) => `
            <div>
              <p class="case-study__metric-val">${m.value}</p>
              <p class="case-study__metric-label">${m.label}</p>
            </div>`
            )
            .join("")}
        </div>

        <div class="case-study__two-col">
          <h2 class="case-study__section-title">Overview</h2>
          <p class="case-study__body">${project.overview}</p>
        </div>

        <div class="case-study__two-col">
          <h2 class="case-study__section-title">The Problem</h2>
          <p class="case-study__body">${project.problem}</p>
        </div>

        <div class="case-study__two-col">
          <h2 class="case-study__section-title">The Approach</h2>
          <p class="case-study__body">${project.solution}</p>
        </div>

        <div class="case-study__two-col" style="border-bottom:none;">
          <h2 class="case-study__section-title">Key Flows & Highlights</h2>
          <div class="case-study__highlights">
            ${project.highlights
              .map(
                (h) => `
              <div class="highlight-card">
                <h3 class="highlight-card__title">${h.title}</h3>
                <p class="highlight-card__detail">${h.detail}</p>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <div class="case-study__next">
          <a href="#project/${nextProject.slug}" class="case-study__next-link">
            <span class="case-study__next-label">Next Project</span>
            <span class="case-study__next-title">${nextProject.title} ↗</span>
          </a>
          <a href="#contact" class="btn btn--primary" data-scroll="contact">Discuss this project</a>
        </div>
      </div>`;
  }

  function renderAbout() {
    const p = DATA.profile;
    aboutContent.innerHTML = `
      <div class="container">
        <a href="#home" class="case-study__back" data-nav="home">← Back to Home</a>

        <div class="about-grid">
          <figure class="about-portrait">
            <img src="${p.portrait}" alt="${p.fullName}" />
          </figure>

          <div class="about-content">
            <div>
              <p class="case-study__eyebrow" style="margin-bottom:0.6rem;">${p.role} · ${p.location}</p>
              <h1 class="about-title">${p.fullName}</h1>
            </div>

            ${p.bioExtended.map((para) => `<p class="about-bio">${para}</p>`).join("")}

            <div class="hero__actions" style="margin-top:0.25rem;">
              <a href="#contact" class="btn btn--primary" data-scroll="contact">Get in touch</a>
              <a href="${p.resumeUrl}" class="btn btn--secondary" data-resume>My resume</a>
            </div>

            <div class="about-credentials">
              ${p.credentials
                .map(
                  (c) => `
                <div class="credential-row">
                  <div>
                    <p class="credential-row__title">${c.title}</p>
                    <p class="credential-row__org">${c.org}</p>
                  </div>
                  <span class="credential-row__period">${c.period}</span>
                </div>`
                )
                .join("")}
            </div>

            <div class="about-lists">
              <div>
                <h2 class="about-list-title">Capabilities</h2>
                <ul class="about-list">
                  ${p.capabilities.map((item) => `<li>${item}</li>`).join("")}
                </ul>
              </div>
              <div>
                <h2 class="about-list-title">Tools & Methods</h2>
                <ul class="about-list">
                  ${p.tools.map((item) => `<li>${item}</li>`).join("")}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     2. Choreographed Multi-Cursor Figma Build Intro (~2.95s)
        3 distinct cursors drag & snap every element live onto the artboard!
     ------------------------------------------------------------------------ */
  function clearBuildTimers() {
    buildTimers.forEach((id) => window.clearTimeout(id));
    buildTimers = [];
  }

  function later(ms, fn) {
    buildTimers.push(window.setTimeout(fn, ms));
  }

  function moveGhost(el, x, y, durationMs, opacity = 1, ease = "cubic-bezier(0.16, 1, 0.3, 1)") {
    if (!el) return;
    el.style.transition = `transform ${durationMs}ms ${ease}, opacity 280ms ease`;
    el.style.opacity = String(opacity);
    el.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
  }

  function spawnSelectionFrame(rect, isText = false, holdMs = 460) {
    if (!buildFrames || !rect || rect.width === 0 || rect.height === 0) return;
    const pad = isText ? 4 : 0;
    const frame = document.createElement("div");
    frame.className = `build-frame${isText ? " build-frame--text" : ""}`;
    frame.style.left = `${rect.left - pad}px`;
    frame.style.top = `${rect.top - pad}px`;
    frame.style.width = `${rect.width + pad * 2}px`;
    frame.style.height = `${rect.height + pad * 2}px`;
    frame.innerHTML = `
      <span class="build-frame__handle build-frame__handle--tl"></span>
      <span class="build-frame__handle build-frame__handle--tr"></span>
      <span class="build-frame__handle build-frame__handle--bl"></span>
      <span class="build-frame__handle build-frame__handle--br"></span>
    `;
    buildFrames.appendChild(frame);

    window.requestAnimationFrame(() => frame.classList.add("is-active"));

    later(holdMs, () => {
      frame.classList.add("is-exit");
      frame.classList.remove("is-active");
      later(360, () => frame.remove());
    });
  }

  function runBuildIntro(force = false) {
    clearBuildTimers();
    if (buildFrames) buildFrames.innerHTML = "";

    if (prefersReducedMotion.matches && !force) {
      body.classList.remove("is-building");
      body.classList.add("is-ready");
      return;
    }

    // Reset all targets hidden with subtle pre-drop offsets
    const targets = Array.from(document.querySelectorAll("[data-build]"));
    body.classList.remove("is-ready");
    body.classList.add("is-building");

    targets.forEach((el) => {
      el.classList.remove("is-placed");
      el.style.transition = "none";
      el.style.opacity = "0";
      const key = el.dataset.build;
      if (key === "brand") {
        el.style.transform = "translate3d(-24px, -14px, 0) scale(0.97)";
      } else if (key.startsWith("nav-")) {
        el.style.transform = "translate3d(18px, -12px, 0)";
      } else if (key.startsWith("card-")) {
        el.style.transform = "translate3d(0, 22px, 0) scale(0.94)";
      } else if (key === "bio") {
        el.style.transform = "translate3d(-16px, 12px, 0)";
      } else {
        el.style.transform = "translate3d(0, 16px, 0) scale(0.97)";
      }
    });

    void body.offsetHeight;

    // Position the 3 distinct cursors offstage
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    moveGhost(ghostArrow, -40, 80, 0, 0);
    moveGhost(ghostText, vw + 40, 60, 0, 0);
    moveGhost(ghostCross, vw * 0.5, vh * 0.65, 0, 0);

    function place(selector, ghost, offsetX, offsetY, startMs, travelMs, isText = false, frameHold = 420) {
      const el = document.querySelector(selector);
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const targetX = rect.left + rect.width * offsetX;
      const targetY = rect.top + rect.height * offsetY;

      later(startMs, () => {
        moveGhost(ghost, targetX, targetY, travelMs, 1);
      });

      later(startMs + Math.round(travelMs * 0.72), () => {
        el.style.transition = "";
        el.style.opacity = "";
        el.style.transform = "";
        el.classList.add("is-placed");
        window.requestAnimationFrame(() => {
          spawnSelectionFrame(el.getBoundingClientRect(), isText, frameHold);
        });
      });
    }

    // Beat 1 (0.08s – 0.85s): Pointer arrow places JHUNMAR wordmark; I-Beam places nav links
    place('[data-build="brand"]', ghostArrow, 0.78, 0.52, 80, 420, true, 520);
    place('[data-build="nav-1"]', ghostText, 0.5, 0.5, 220, 360, true, 320);
    place('[data-build="nav-2"]', ghostText, 0.5, 0.5, 420, 300, true, 320);
    place('[data-build="nav-3"]', ghostText, 0.5, 0.5, 620, 300, true, 360);

    // Beat 2 (0.62s – 2.02s): Crosshair + Pointer cursor place all 6 staggered hero cards
    place('[data-build="card-col1-top"]', ghostCross, 0.5, 0.5, 620, 360, false, 360);
    place('[data-build="card-col2-top"]', ghostArrow, 0.45, 0.45, 760, 380, false, 360);
    place('[data-build="card-col1-mid"]', ghostCross, 0.5, 0.5, 960, 340, false, 340);
    place('[data-build="card-col2-mid"]', ghostArrow, 0.52, 0.48, 1140, 340, false, 340);
    place('[data-build="card-col3-mid"]', ghostCross, 0.5, 0.5, 1340, 360, false, 360);
    place('[data-build="card-col2-bot"]', ghostArrow, 0.5, 0.52, 1520, 340, false, 380);

    // Beat 3 (1.72s – 2.55s): I-Beam drops bio; Pointer drops buttons; Crosshair drops stats
    place('[data-build="bio"]', ghostText, 0.85, 0.55, 1720, 420, true, 540);
    place('[data-build="btn-1"]', ghostArrow, 0.65, 0.5, 1980, 340, false, 380);
    place('[data-build="btn-2"]', ghostArrow, 0.65, 0.5, 2220, 280, false, 380);
    place('[data-build="stat-1"]', ghostCross, 0.5, 0.45, 1960, 380, false, 380);
    place('[data-build="stat-2"]', ghostCross, 0.5, 0.45, 2220, 300, false, 420);

    // Beat 4 (2.68s – 3.05s): All 3 collaborator cursors exit cleanly; hand off to live UI
    later(2620, () => {
      moveGhost(ghostArrow, -80, vh * 0.82, 420, 0);
      moveGhost(ghostText, -60, vh * 0.55, 420, 0);
      moveGhost(ghostCross, vw + 80, vh * 0.72, 420, 0);
    });

    later(2950, () => {
      targets.forEach((el) => {
        el.style.transition = "";
        el.style.transform = "";
        el.style.opacity = "";
      });
      body.classList.remove("is-building");
      body.classList.add("is-ready");
      if (buildFrames) buildFrames.innerHTML = "";
    });
  }

  /* ------------------------------------------------------------------------
     3. Icon-Only Global Custom Figma Cursor (NO Name Pill!)
     ------------------------------------------------------------------------ */
  function initCustomCursor() {
    if (!isFinePointer()) return;

    const cursor = document.getElementById("customCursor");
    if (!cursor) return;

    body.classList.add("has-custom-cursor");

    let targetX = -120;
    let targetY = -120;
    let currentX = -120;
    let currentY = -120;
    let isVisible = false;
    let hasPointerPos = false;
    let activeMode = "default";

    function setMode(mode) {
      if (mode === activeMode) return;
      activeMode = mode;
      cursor.classList.remove("is-interactive", "is-card-hover", "is-project-hover");
      if (mode === "project") cursor.classList.add("is-project-hover");
      else if (mode === "card") cursor.classList.add("is-card-hover");
      else if (mode === "interactive") cursor.classList.add("is-interactive");
    }

    function updateCursorStateAt(el) {
      if (!el || !el.closest) {
        setMode("default");
        cursor.classList.remove("is-on-dark");
        return;
      }
      cursor.classList.toggle("is-on-dark", Boolean(el.closest(".site-footer")));

      if (el.closest(".project-card__media")) setMode("project");
      else if (el.closest(".flip-card")) setMode("card");
      else if (el.closest("a, button, [role='button'], .process-item")) setMode("interactive");
      else setMode("default");
    }

    window.addEventListener(
      "pointermove",
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        hasPointerPos = true;
        if (!isVisible) {
          currentX = targetX;
          currentY = targetY;
          isVisible = true;
          cursor.classList.add("is-visible");
        }
        updateCursorStateAt(e.target);
      },
      { passive: true }
    );

    // Re-evaluate hovered element on scroll so "View Project ↗" clears immediately
    window.addEventListener(
      "scroll",
      () => {
        if (!hasPointerPos) return;
        updateCursorStateAt(document.elementFromPoint(targetX, targetY));
      },
      { passive: true }
    );

    window.addEventListener("pointerdown", () => cursor.classList.add("is-down"));
    window.addEventListener("pointerup", () => cursor.classList.remove("is-down"));
    document.addEventListener("pointerleave", () => {
      isVisible = false;
      cursor.classList.remove("is-visible");
    });

    function tick() {
      const ease = prefersReducedMotion.matches ? 1 : 0.22;
      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;
      cursor.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      window.requestAnimationFrame(tick);
    }
    window.requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     4. Subtle Magnetic Hover Drift on Hero Buttons (Desktop)
     ------------------------------------------------------------------------ */
  function initMagneticButtons() {
    if (!isFinePointer() || prefersReducedMotion.matches) return;
    document.querySelectorAll(".hero__actions .btn").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        if (body.classList.contains("is-building")) return;
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Luxury Scroll-Triggered Reveal Observer
     ------------------------------------------------------------------------ */
  function initReveals() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     6. Mobile / Touch Automatic Random Hero Card Flip
     ------------------------------------------------------------------------ */
  function startAutoFlip() {
    stopAutoFlip();
    if (prefersReducedMotion.matches || !isTouchLayout()) return;

    autoFlipTimer = window.setInterval(() => {
      if (document.hidden || viewHome.hidden || body.classList.contains("is-building")) return;
      const cards = heroCollage ? Array.from(heroCollage.querySelectorAll(".flip-card")) : [];
      if (!cards.length) return;

      let nextIdx = Math.floor(Math.random() * cards.length);
      if (cards.length > 1 && nextIdx === lastAutoFlipIdx) {
        nextIdx = (nextIdx + 1) % cards.length;
      }
      lastAutoFlipIdx = nextIdx;

      const card = cards[nextIdx];
      cards.forEach((c) => {
        if (c !== card) {
          c.classList.remove("is-flipped");
          c.setAttribute("aria-pressed", "false");
        }
      });

      card.classList.add("is-flipped");
      card.setAttribute("aria-pressed", "true");

      window.clearTimeout(autoFlipResetTimer);
      autoFlipResetTimer = window.setTimeout(() => {
        card.classList.remove("is-flipped");
        card.setAttribute("aria-pressed", "false");
      }, 1750);
    }, 2600);
  }

  function stopAutoFlip() {
    window.clearInterval(autoFlipTimer);
    window.clearTimeout(autoFlipResetTimer);
  }

  /* ------------------------------------------------------------------------
     7. Mobile Hamburger Menu
     ------------------------------------------------------------------------ */
  function setMobileMenu(open) {
    if (!navToggle || !mobileMenu) return;
    navToggle.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    body.classList.toggle("menu-open", open);
  }

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      setMobileMenu(!mobileMenu.classList.contains("is-open"));
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu && mobileMenu.classList.contains("is-open")) {
      setMobileMenu(false);
    }
  });

  /* ------------------------------------------------------------------------
     8. "How I work?" Scroll-Linked Dynamic Scale Accordion
     ------------------------------------------------------------------------ */
  function setActiveProcess(idx) {
    if (!processList) return;
    const items = processList.querySelectorAll(".process-item");
    if (!items.length) return;
    const clamped = Math.max(0, Math.min(items.length - 1, idx));
    if (clamped === currentActiveProcessIdx && items[clamped].classList.contains("is-active")) return;

    currentActiveProcessIdx = clamped;
    items.forEach((item, i) => {
      const active = i === clamped;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-expanded", String(active));
    });
  }

  let scrollTicking = false;
  function updateScrollEffects() {
    scrollTicking = false;
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
    if (viewHome.hidden || !processList) return;

    const sectionRect = processList.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const items = Array.from(processList.querySelectorAll(".process-item"));
    if (!items.length) return;

    if (sectionRect.top > vh * 0.55) {
      setActiveProcess(0);
      return;
    }
    if (sectionRect.bottom < vh * 0.35) {
      setActiveProcess(items.length - 1);
      return;
    }

    const focusY = vh * 0.44;
    let bestIdx = 0;
    let bestDist = Infinity;
    items.forEach((item, i) => {
      const r = item.getBoundingClientRect();
      const dist = Math.abs(r.top + r.height * 0.5 - focusY);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    });
    setActiveProcess(bestIdx);
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollEffects);
      }
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     9. Client-Side Hash Router
     ------------------------------------------------------------------------ */
  function setActiveNav(key) {
    document.querySelectorAll(".site-nav__link").forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === key);
    });
  }

  function route(scrollTarget) {
    const hash = window.location.hash || "#home";
    setMobileMenu(false);

    if (hash.startsWith("#project/")) {
      renderCaseStudy(hash.replace("#project/", "").trim());
      viewHome.hidden = true;
      viewAbout.hidden = true;
      viewProject.hidden = false;
      setActiveNav("projects");
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    if (hash === "#about") {
      renderAbout();
      viewHome.hidden = true;
      viewProject.hidden = true;
      viewAbout.hidden = false;
      setActiveNav("about");
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    viewProject.hidden = true;
    viewAbout.hidden = true;
    viewHome.hidden = false;

    if (hash === "#projects" || scrollTarget === "projects") {
      setActiveNav("projects");
      const target = document.getElementById("projects");
      if (target) {
        window.requestAnimationFrame(() =>
          target.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth" })
        );
      }
    } else if (hash === "#process") {
      setActiveNav("home");
      const target = document.getElementById("process");
      if (target) {
        window.requestAnimationFrame(() =>
          target.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth" })
        );
      }
    } else if (hash === "#contact" || scrollTarget === "contact") {
      const target = document.getElementById("contact");
      if (target) {
        window.requestAnimationFrame(() =>
          target.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth" })
        );
      }
    } else {
      setActiveNav("home");
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    updateScrollEffects();
  }

  window.addEventListener("hashchange", () => route());

  document.addEventListener("click", (e) => {
    const resumeBtn = e.target.closest("[data-resume]");
    if (resumeBtn) {
      const url = DATA.profile.resumeUrl;
      if (!url || url === "#resume") {
        e.preventDefault();
        showToast("Add your resume PDF path in js/data.js");
      }
      return;
    }

    const copyBtn = e.target.closest("[data-copy-email]");
    if (copyBtn) {
      const email = copyBtn.getAttribute("data-copy-email");
      if (email) copyText(email, `Copied ${email}`);
      return;
    }

    const scrollBtn = e.target.closest("[data-scroll]");
    if (scrollBtn) {
      const el = document.getElementById(scrollBtn.getAttribute("data-scroll"));
      if (el) {
        e.preventDefault();
        setMobileMenu(false);
        el.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
      }
      return;
    }

    const mobileNav = e.target.closest("[data-mobile-nav]");
    if (mobileNav) {
      setMobileMenu(false);
      if (mobileNav.getAttribute("data-mobile-nav") === "contact") {
        e.preventDefault();
        const el = document.getElementById("contact");
        if (el) el.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
      }
    }
  });

  if (replayIntroBtn) {
    replayIntroBtn.addEventListener("click", () => {
      if (viewHome.hidden) window.location.hash = "#home";
      window.scrollTo({ top: 0, behavior: "instant" });
      window.requestAnimationFrame(() => {
        window.setTimeout(() => runBuildIntro(true), 120);
      });
    });
  }

  window.addEventListener("resize", () => startAutoFlip());

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  function init() {
    if (currentYearEl) currentYearEl.textContent = String(new Date().getFullYear());

    renderHeroCards();
    renderProjects();
    renderProcess();
    renderFooterSocials();
    initCustomCursor();
    initMagneticButtons();
    initReveals();

    const initialHash = window.location.hash;
    if (initialHash && (initialHash.startsWith("#project/") || initialHash === "#about")) {
      body.classList.remove("is-building");
      body.classList.add("is-ready");
      route();
    } else {
      runBuildIntro();
      if (initialHash === "#projects" || initialHash === "#process" || initialHash === "#contact") {
        route();
      }
    }

    startAutoFlip();
    updateScrollEffects();
  }

  init();
})();
