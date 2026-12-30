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
        return `<span class="material-symbols-rounded" aria-hidden="true">mail</span>`;
      case "facebook":
        return `<span class="material-symbols-rounded" aria-hidden="true">public</span>`;
      case "instagram":
        return `<span class="material-symbols-rounded" aria-hidden="true">photo_camera</span>`;
      case "linkedin":
        return `<span class="material-symbols-rounded" aria-hidden="true">work</span>`;
      default:
        return `<span class="material-symbols-rounded" aria-hidden="true">link</span>`;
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
                <span class="material-symbols-rounded is-filled" style="font-size:28px;" aria-hidden="true">pets</span>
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
              <span class="flip-card__hint" aria-hidden="true">Tap <span class="material-symbols-rounded" aria-hidden="true">refresh</span></span>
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
              View Project <span class="material-symbols-rounded" aria-hidden="true">north_east</span>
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

  let activeFurryController = null;

  function renderFurryCaseStudy(project, nextProject) {
    const approaches = project.approaches || [];
    const logoSvg = {
      vetster: `<svg viewBox="0 0 180 44" width="136" height="34"><path d="M10 8l14 28L38 8" fill="none" stroke="#ff3d8b" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M18 8l6 14 6-14" fill="none" stroke="#ff3d8b" stroke-width="3" stroke-linejoin="round"/><text x="50" y="31" fill="#0e2a47" font-family="Outfit,sans-serif" font-size="25" font-weight="800" letter-spacing="-0.8">Vetster</text></svg>`,
      pawp: `<svg viewBox="0 0 160 48" width="124" height="36"><circle cx="28" cy="24" r="18" fill="#ffd1e8"/><circle cx="22" cy="19" r="2.2" fill="#111"/><path d="M31 19q3-3 6 0" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round"/><path d="M24 26q4 5 8 0" fill="none" stroke="#111" stroke-width="2.2" stroke-linecap="round"/><text x="56" y="32" fill="#111" font-family="Outfit,sans-serif" font-size="27" font-weight="800" letter-spacing="-1">pawp</text></svg>`,
      airvet: `<svg viewBox="0 0 160 44" width="124" height="34"><text x="80" y="32" text-anchor="middle" fill="#0066ff" font-family="Outfit,sans-serif" font-size="31" font-weight="800" letter-spacing="-1.6">airvet</text></svg>`,
      petdesk: `<svg viewBox="0 0 180 44" width="138" height="34"><circle cx="20" cy="22" r="14" fill="#6b35d6"/><g fill="#fff" transform="translate(20 23)"><ellipse cx="0" cy="3" rx="4.2" ry="3.2"/><circle cx="-5" cy="-3" r="1.8"/><circle cx="-1.8" cy="-5.8" r="1.8"/><circle cx="1.8" cy="-5.8" r="1.8"/><circle cx="5" cy="-3" r="1.8"/></g><text x="42" y="31" fill="#2d1666" font-family="Outfit,sans-serif" font-size="25" font-weight="800" letter-spacing="-0.8">PetDesk</text></svg>`
    };
    const logosHtml = ["vetster", "pawp", "airvet", "petdesk"]
      .map((k) => `<div class="furry-cs__logo-item">${logoSvg[k]}</div>`)
      .join("");

    caseStudyContent.innerHTML = `
      <div class="furry-cs">
        <div class="container">
          <div class="furry-cs__topbar">
            <a href="#projects" class="furry-cs__nav-btn furry-cs__nav-btn--back" data-nav="projects"><span class="material-symbols-rounded" aria-hidden="true">arrow_back</span> Back</a>
            <a href="#project/${nextProject.slug}" class="furry-cs__nav-btn furry-cs__nav-btn--next">Next Project <span class="material-symbols-rounded" aria-hidden="true">arrow_forward</span></a>
          </div>

          <figure class="furry-cs__hero">
            <img src="assets/furry-hero.png" alt="Furry App — Pet social feed and veterinary telehealth platform" />
            <a
              href="${project.prototypeUrl || "#prototype"}"
              class="furry-cs__proto-hotspot"
              data-prototype-link="${project.prototypeUrl || "#prototype"}"
              ${project.prototypeUrl && project.prototypeUrl !== "#prototype" ? `target="_blank" rel="noopener noreferrer"` : ""}
              aria-label="Try Furry App interactive prototype"
              title="Try it in prototype"
            ></a>
          </figure>

          <section class="furry-cs__story" aria-label="Problem and Overview">
            <article class="furry-cs__story-card">
              <h2 class="furry-cs__story-label">Problem</h2>
              <p class="furry-cs__scrub" data-furry-scrub>
                Pet parents are forced to choose between <strong>unverified social media advice</strong> and <strong>expensive clinic visits</strong> for everyday questions, with no trusted space for quick, verified vet guidance.
              </p>
            </article>

            <article class="furry-cs__story-card">
              <h2 class="furry-cs__story-label">Overview</h2>
              <p class="furry-cs__scrub" data-furry-scrub>
                Furry is a <strong>mobile app</strong> that bridges the gap between casual pet social feeds and veterinary telehealth. It gives pet parents one <strong>trusted place to share</strong> everyday updates, <strong>get quick verified vet advice</strong>, and <strong>book private, upfront-priced appointments</strong> with automatic medical context.
              </p>
            </article>
          </section>
        </div>

        <section class="furry-cs__approach" id="furryApproach">
          <div class="furry-cs__approach-sticky">
            <div class="container">
              <div class="furry-cs__approach-grid">
                <div class="furry-cs__approach-left">
                  <h2 class="furry-cs__approach-heading">My Approach</h2>

                  <div class="furry-cs__copy-stage">
                    ${approaches
                      .map(
                        (a, i) => `
                      <div class="furry-cs__copy-item${i === 0 ? " is-active" : ""}" data-furry-copy="${i}">
                        <h3 class="furry-cs__copy-title">${a.title}</h3>
                        <p class="furry-cs__copy-caption">${a.caption}</p>
                      </div>`
                      )
                      .join("")}
                  </div>

                  <div class="furry-cs__approach-ticks" aria-label="Approach steps">
                    ${approaches
                      .map(
                        (a, i) => `
                      <button type="button" class="furry-cs__tick${i === 0 ? " is-active" : ""}" data-furry-tick="${i}" aria-label="View approach ${i + 1}: ${a.title}"></button>`
                      )
                      .join("")}
                  </div>
                </div>

                <div class="furry-cs__approach-media">
                  ${approaches
                    .map(
                      (a, i) => `
                    <div class="furry-cs__approach-slide${i === 0 ? " is-active" : ""}" data-furry-slide="${i}">
                      <img src="${a.image}" alt="${a.title}" loading="eager" />
                    </div>`
                    )
                    .join("")}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="furry-cs__process" id="furryProcess">
          <div class="furry-cs__process-sticky">
            <div class="container">
              <div class="furry-cs__process-grid">
                <div>
                  <h2 class="furry-cs__process-heading">Design Process</h2>
                  <ol class="furry-cs__process-list">
                    <li class="furry-cs__step is-active" data-furry-step="0"><span>1</span><span class="furry-cs__step-dots"></span><span>Wireframe</span></li>
                    <li class="furry-cs__step" data-furry-step="1"><span>2</span><span class="furry-cs__step-dots"></span><span>High Fidelity</span></li>
                    <li class="furry-cs__step" data-furry-step="2"><span>3</span><span class="furry-cs__step-dots"></span><span>Design Kit</span></li>
                  </ol>
                </div>

                <div class="furry-cs__process-visual">
                  <div class="furry-cs__screen is-active" data-furry-screen="0">
                    <svg viewBox="0 0 520 520" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><rect width="520" height="520" fill="#f2f2f2"/><g transform="translate(260 278) rotate(8)"><rect x="-102" y="-196" width="204" height="392" rx="34" fill="#111"/><rect x="-92" y="-186" width="184" height="372" rx="26" fill="#fff"/><rect x="-32" y="-176" width="64" height="9" rx="4.5" fill="#111"/><rect x="-74" y="-142" width="148" height="100" rx="10" fill="none" stroke="#b5b5c0" stroke-width="2" stroke-dasharray="5 5"/><line x1="-74" y1="-142" x2="74" y2="-42" stroke="#d4d4dc" stroke-width="1.5"/><line x1="74" y1="-142" x2="-74" y2="-42" stroke="#d4d4dc" stroke-width="1.5"/><rect x="-74" y="-22" width="108" height="12" rx="4" fill="#dcdce2"/><rect x="-74" y="0" width="148" height="8" rx="4" fill="#e9e9ee"/><rect x="-74" y="16" width="128" height="8" rx="4" fill="#e9e9ee"/><rect x="-74" y="48" width="148" height="72" rx="10" fill="#f3f3f6"/><rect x="-74" y="136" width="148" height="32" rx="16" fill="#111" opacity="0.14"/></g></svg>
                  </div>
                  <div class="furry-cs__screen" data-furry-screen="1">
                    <svg viewBox="0 0 520 520" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><rect width="520" height="520" fill="#fff4ee"/><g transform="translate(260 278) rotate(8)"><rect x="-102" y="-196" width="204" height="392" rx="34" fill="#111"/><rect x="-92" y="-186" width="184" height="372" rx="26" fill="#fff"/><rect x="-32" y="-176" width="64" height="9" rx="4.5" fill="#111"/><text x="-72" y="-140" fill="#ff6c30" font-family="Outfit,sans-serif" font-size="17" font-weight="800">furry</text><rect x="-74" y="-122" width="148" height="122" rx="14" fill="#ffe1d1"/><circle cx="0" cy="-62" r="32" fill="#d9a579"/><rect x="-74" y="18" width="118" height="12" rx="6" fill="#111" opacity="0.88"/><rect x="-74" y="38" width="140" height="8" rx="4" fill="#8c8c8c" opacity="0.45"/><rect x="-74" y="64" width="148" height="52" rx="12" fill="#fff4ee"/><rect x="-74" y="132" width="148" height="36" rx="18" fill="#ff6c30"/><rect x="-38" y="147" width="76" height="6" rx="3" fill="#fff"/></g></svg>
                  </div>
                  <div class="furry-cs__screen" data-furry-screen="2">
                    <svg viewBox="0 0 520 520" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><rect width="520" height="520" fill="#f2f2f2"/><g transform="translate(260 278) rotate(8)"><rect x="-102" y="-196" width="204" height="392" rx="34" fill="#111"/><rect x="-92" y="-186" width="184" height="372" rx="26" fill="#fff"/><rect x="-32" y="-176" width="64" height="9" rx="4.5" fill="#111"/><text x="-72" y="-140" fill="#111" font-family="Outfit,sans-serif" font-size="14" font-weight="800">Design Kit</text><rect x="-72" y="-120" width="32" height="32" rx="8" fill="#ff6c30"/><rect x="-34" y="-120" width="32" height="32" rx="8" fill="#fff4ee"/><rect x="4" y="-120" width="32" height="32" rx="8" fill="#9cd464"/><rect x="42" y="-120" width="32" height="32" rx="8" fill="#111"/><rect x="-72" y="-72" width="146" height="58" rx="10" fill="#f4f4f4"/><text x="-58" y="-36" fill="#111" font-family="Outfit,sans-serif" font-size="24" font-weight="800">Aa</text><rect x="-72" y="4" width="146" height="32" rx="16" fill="#ff6c30"/><rect x="-72" y="48" width="146" height="32" rx="16" fill="#111"/><rect x="-72" y="92" width="146" height="32" rx="16" fill="#f0f0f0"/></g></svg>
                  </div>
                </div>
              </div>
              <p class="furry-cs__cue is-visible" id="furryProcessCue"><span class="material-symbols-rounded" aria-hidden="true">arrow_upward</span> Scroll to explore process</p>
            </div>
          </div>
        </section>

        <section class="furry-cs__platforms">
          <h2 class="furry-cs__centered-heading">Existing Platforms</h2>
          <p class="furry-cs__platforms-intro">
            While telehealth apps lack social feeds and care trackers lack instant community,
            <img src="assets/furry-logo.png" alt="furry" class="furry-cs__inline-logo-img" />
            <strong>bridges the gap by combining a social pet feed, verified vet triage, and one-tap booking in one place.</strong>
          </p>
          <div class="furry-cs__marquee">
            <div class="furry-cs__marquee-track">${logosHtml}${logosHtml}${logosHtml}${logosHtml}</div>
          </div>
        </section>

        <section class="furry-cs__impact">
          <div class="container">
            <h2 class="furry-cs__centered-heading">Projected Impact</h2>
            <div class="furry-cs__impact-grid" id="furryImpactGrid">
              <article class="furry-cs__impact-card">
                <p class="furry-cs__impact-val" data-furry-from="0" data-furry-to="60" data-furry-suffix="% Faster">60% Faster</p>
                <p class="furry-cs__impact-sub">Vet telehealth response time</p>
              </article>
              <article class="furry-cs__impact-card">
                <p class="furry-cs__impact-val" data-furry-from="1" data-furry-to="3" data-furry-suffix="x Higher">3x Higher</p>
                <p class="furry-cs__impact-sub">User engagement vs. generic pet apps</p>
              </article>
              <article class="furry-cs__impact-card">
                <p class="furry-cs__impact-val" data-furry-from="0" data-furry-to="85" data-furry-suffix="% Complete">85% Complete</p>
                <p class="furry-cs__impact-sub">Pet medical context before visits</p>
              </article>
            </div>
            <p class="furry-cs__disclaimer">Projected metrics based on UX hypotheses and concept testing; not live production data.</p>
          </div>
        </section>
      </div>`;

    initFurryInteractions(approaches.length);
  }

  function initFurryInteractions(approachCount) {
    // 1. Scroll-scrubbed Problem & Overview word reveal + blinking cursor
    const scrubs = Array.from(caseStudyContent.querySelectorAll("[data-furry-scrub]")).map((p) => {
      const nodes = Array.from(p.childNodes);
      const words = [];
      p.innerHTML = "";
      nodes.forEach((node) => {
        const isBold = node.nodeType === 1 && node.tagName === "STRONG";
        (node.textContent || "").split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            p.appendChild(document.createTextNode(" "));
            return;
          }
          const span = document.createElement("span");
          span.className = "furry-cs__word" + (isBold ? " is-bold" : "");
          span.textContent = part;
          p.appendChild(span);
          words.push(span);
        });
      });
      const caret = document.createElement("span");
      caret.className = "furry-cs__caret";
      caret.setAttribute("aria-hidden", "true");
      p.appendChild(caret);
      return { el: p, words, caret, last: -1 };
    });

    // 2. My Approach — single big card scroll swapper
    const approachEl = document.getElementById("furryApproach");
    const approachCopies = Array.from(caseStudyContent.querySelectorAll("[data-furry-copy]"));
    const approachSlides = Array.from(caseStudyContent.querySelectorAll("[data-furry-slide]"));
    const approachTicks = Array.from(caseStudyContent.querySelectorAll("[data-furry-tick]"));
    let currentApproach = 0;

    function setApproach(idx) {
      const clamped = Math.max(0, Math.min(approachCount - 1, idx));
      if (clamped === currentApproach && approachSlides[clamped]?.classList.contains("is-active")) return;
      currentApproach = clamped;
      approachCopies.forEach((c, i) => c.classList.toggle("is-active", i === clamped));
      approachSlides.forEach((s, i) => s.classList.toggle("is-active", i === clamped));
      approachTicks.forEach((t, i) => t.classList.toggle("is-active", i === clamped));
    }

    approachTicks.forEach((tick, i) => {
      tick.addEventListener("click", () => {
        if (!approachEl) return;
        const scrollable = approachEl.offsetHeight - window.innerHeight;
        if (scrollable <= 0) { setApproach(i); return; }
        const targetTop = approachEl.offsetTop + (i / approachCount) * scrollable + 12;
        window.scrollTo({ top: targetTop, behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
      });
    });

    // 3. Design Process — scroll-pinned 3-stage switcher
    const processEl = document.getElementById("furryProcess");
    const steps = Array.from(caseStudyContent.querySelectorAll("[data-furry-step]"));
    const screens = Array.from(caseStudyContent.querySelectorAll("[data-furry-screen]"));
    const processCue = document.getElementById("furryProcessCue");
    let currentStage = 0;

    function updateFurryScroll() {
      if (viewProject.hidden || prefersReducedMotion.matches) return;
      const vh = window.innerHeight;

      scrubs.forEach((item) => {
        const rect = item.el.getBoundingClientRect();
        const raw = (vh * 0.85 - rect.top) / (vh * 0.56);
        const progress = Math.max(0, Math.min(1, raw));
        const count = Math.round(progress * item.words.length);
        if (count === item.last) return;
        item.last = count;
        item.words.forEach((w, idx) => w.classList.toggle("is-lit", idx < count));
        if (count <= 0) item.el.insertBefore(item.caret, item.words[0]);
        else if (count >= item.words.length) item.el.appendChild(item.caret);
        else item.words[count - 1].after(item.caret);
      });

      if (approachEl && approachCount > 0) {
        const scrollable = approachEl.offsetHeight - vh;
        if (scrollable > 0) {
          const rect = approachEl.getBoundingClientRect();
          const p = Math.max(0, Math.min(0.999, -rect.top / scrollable));
          setApproach(Math.floor(p * approachCount));
        }
      }

      if (processEl) {
        const scrollable = processEl.offsetHeight - vh;
        if (scrollable > 0) {
          const rect = processEl.getBoundingClientRect();
          const p = Math.max(0, Math.min(0.999, -rect.top / scrollable));
          const st = Math.floor(p * 3);
          if (st !== currentStage) {
            currentStage = st;
            steps.forEach((s, i) => s.classList.toggle("is-active", i === st));
            screens.forEach((sc, i) => sc.classList.toggle("is-active", i === st));
            if (processCue) processCue.classList.toggle("is-visible", st === 0);
          }
        }
      }
    }

    // 4. Projected Impact count-up (once)
    const impactGrid = document.getElementById("furryImpactGrid");
    const metricEls = Array.from(caseStudyContent.querySelectorAll("[data-furry-to]"));
    let counted = false;
    function runCount() {
      if (counted) return;
      counted = true;
      metricEls.forEach((el) => {
        const from = parseFloat(el.getAttribute("data-furry-from") || "0");
        const to = parseFloat(el.getAttribute("data-furry-to") || "0");
        const suffix = el.getAttribute("data-furry-suffix") || "";
        if (prefersReducedMotion.matches) { el.textContent = `${to}${suffix}`; return; }
        const start = performance.now();
        function step(now) {
          const p = Math.min((now - start) / 1400, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${Math.round(from + (to - from) * eased)}${suffix}`;
          if (p < 1) requestAnimationFrame(step);
        }
        el.textContent = `${from}${suffix}`;
        requestAnimationFrame(step);
      });
    }
    if (impactGrid && "IntersectionObserver" in window) {
      const obs = new IntersectionObserver((entries, o) => {
        if (entries.some((e) => e.isIntersecting)) { runCount(); o.disconnect(); }
      }, { threshold: 0.3 });
      obs.observe(impactGrid);
    }

    activeFurryController = { update: updateFurryScroll };
    updateFurryScroll();
  }

  function renderCaseStudy(slug) {
    const idx = DATA.projects.findIndex((p) => p.slug === slug);
    const project = DATA.projects[idx >= 0 ? idx : 0];
    const nextProject = DATA.projects[(idx + 1) % DATA.projects.length];

    if (project.slug === "furry-app") {
      renderFurryCaseStudy(project, nextProject);
      return;
    }
    activeFurryController = null;

    caseStudyContent.innerHTML = `
      <div class="container">
        <a href="#projects" class="case-study__back" data-nav="projects"><span class="material-symbols-rounded" aria-hidden="true">arrow_back</span> Back to Projects</a>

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
            <span class="case-study__next-title">${nextProject.title} <span class="material-symbols-rounded" aria-hidden="true">north_east</span></span>
          </a>
          <a href="#contact" class="btn btn--primary" data-scroll="contact">Discuss this project</a>
        </div>
      </div>`;
  }

  function renderAbout() {
    const p = DATA.profile;
    aboutContent.innerHTML = `
      <div class="container">
        <a href="#home" class="case-study__back" data-nav="home"><span class="material-symbols-rounded" aria-hidden="true">arrow_back</span> Back to Home</a>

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
    if (open && header) header.classList.remove("is-hidden");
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
  let lastScrollY = window.scrollY;
  const SCROLL_DELTA_THRESHOLD = 6;

  function updateScrollEffects() {
    scrollTicking = false;
    const currentY = Math.max(0, window.scrollY);
    const delta = currentY - lastScrollY;

    if (header) {
      header.classList.toggle("is-scrolled", currentY > 12);

      // Always keep navbar visible at top or while mobile menu is open
      if (currentY <= 40 || (mobileMenu && mobileMenu.classList.contains("is-open"))) {
        header.classList.remove("is-hidden");
        lastScrollY = currentY;
      } else if (delta > SCROLL_DELTA_THRESHOLD) {
        // Scrolling down → hide navbar
        header.classList.add("is-hidden");
        lastScrollY = currentY;
      } else if (delta < -SCROLL_DELTA_THRESHOLD) {
        // Scrolling up → show navbar
        header.classList.remove("is-hidden");
        lastScrollY = currentY;
      }
    } else {
      lastScrollY = currentY;
    }

    if (!viewProject.hidden && activeFurryController) {
      activeFurryController.update();
    }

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

    const protoBtn = e.target.closest("[data-prototype-link]");
    if (protoBtn) {
      const url = protoBtn.getAttribute("data-prototype-link");
      if (!url || url === "#prototype") {
        e.preventDefault();
        showToast("Add your Furry App prototype link in js/data.js");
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
