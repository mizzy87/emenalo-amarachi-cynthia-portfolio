import { PORTFOLIO } from './data/portfolio.js';
import { renderHeroPlateContent, renderProjectPlate } from './components/plates.js';

const appRoot = document.getElementById('app');

let activeHeroPlate = 'variance';
let mobileMenuOpen = false;
let toastTimer = null;

/* ==========================================================================
   HELPERS
   ========================================================================== */
function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getCurrentRoute() {
  const hash = window.location.hash || '';
  const studyMatch = hash.match(/^#\/study\/(\d+)$/);
  if (studyMatch) {
    return { view: 'study', studyId: studyMatch[1] };
  }
  return { view: 'home', section: hash.replace(/^#/, '') || 'home' };
}

function showToast(message) {
  const toast = document.getElementById('editorial-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2400);
}

/* ==========================================================================
   HEADER & FOOTER
   ========================================================================== */
function renderHeader(route) {
  const activeNav = route.view === 'study' ? 'projects' : route.section || 'home';

  return `
    <header class="site-header">
      <div class="container">
        <nav class="site-nav" aria-label="Primary navigation">
          <a href="#home" class="brand-mark" data-nav-target="home">
            ${escapeHtml(PORTFOLIO.person.fullName.toUpperCase())}
          </a>

          <ul class="nav-links">
            ${PORTFOLIO.navigation
              .map(
                (item) => `
              <li class="nav-links__item">
                <a
                  href="${item.href}"
                  class="nav-link ${activeNav === item.id ? 'is-active' : ''}"
                  data-nav-target="${item.id}"
                >${item.label}</a>
              </li>`
              )
              .join('')}
          </ul>

          <button
            type="button"
            class="nav-toggle"
            id="nav-toggle"
            aria-expanded="${mobileMenuOpen ? 'true' : 'false'}"
            aria-controls="mobile-drawer"
          >
            ${mobileMenuOpen ? 'CLOSE' : 'INDEX'}
          </button>
        </nav>
      </div>

      <div class="mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}" id="mobile-drawer">
        <ul class="mobile-drawer__list">
          ${PORTFOLIO.navigation
            .map(
              (item, idx) => `
            <li>
              <a href="${item.href}" class="mobile-drawer__link" data-nav-target="${item.id}">
                <span>${item.label}</span>
                <span class="tabular" style="color: var(--accent-gold);">0${idx + 1}</span>
              </a>
            </li>`
            )
            .join('')}
        </ul>
      </div>
    </header>
  `;
}

function renderFooter() {
  const year = new Date().getFullYear();
  return `
    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-brand">${escapeHtml(PORTFOLIO.person.fullName.toUpperCase())}</div>
        <div class="footer-meta">&copy; ${year} &middot; ${escapeHtml(PORTFOLIO.person.role)} &middot; Editorial Portfolio</div>
        <a href="#top" class="footer-top" id="back-to-top">BACK TO TOP &uarr;</a>
      </div>
    </footer>
  `;
}

/* ==========================================================================
   HOMEPAGE SECTIONS
   ========================================================================== */
function renderHeroSection() {
  const { person } = PORTFOLIO;

  return `
    <section class="hero section--ivory" id="home">
      <div class="container">
        <div class="hero-grid">
          <div class="hero-copy">
            <div class="hero-folio">
              <span class="hero-folio__rule" aria-hidden="true"></span>
              <span>PORTFOLIO &middot; DATA ANALYTICS</span>
            </div>

            <h1 class="hero-headline">
              Making Data<br />
              Speak Clearly.
            </h1>

            <div class="hero-identity">
              <div class="hero-identity__name">${escapeHtml(person.fullName.toUpperCase())}</div>
              <div class="hero-identity__role">${escapeHtml(person.role)}</div>
              <div class="hero-identity__tools">
                ${person.toolsLine.map((t) => escapeHtml(t)).join('<span>/</span>')}
              </div>
            </div>

            <p class="hero-intro">
              ${escapeHtml(person.introduction)}
            </p>

            <a href="#projects" class="editorial-link" data-nav-target="projects">
              <span>EXPLORE MY WORK</span>
              <span class="editorial-link__arrow" aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <aside class="report-plate" aria-label="Illustrative Analytical Report Specimen">
            <div class="report-plate__top">
              <div class="report-plate__fig">
                <span>FIG. 01</span> ANALYTICAL REPORT SPECIMEN
              </div>
              <div class="plate-tabs" role="tablist" aria-label="Specimen view selector">
                <button
                  type="button"
                  role="tab"
                  class="plate-tab ${activeHeroPlate === 'variance' ? 'is-active' : ''}"
                  aria-selected="${activeHeroPlate === 'variance'}"
                  data-plate-view="variance"
                >MARGIN VARIANCE</button>
                <button
                  type="button"
                  role="tab"
                  class="plate-tab ${activeHeroPlate === 'channels' ? 'is-active' : ''}"
                  aria-selected="${activeHeroPlate === 'channels'}"
                  data-plate-view="channels"
                >CHANNEL MIX</button>
                <button
                  type="button"
                  role="tab"
                  class="plate-tab ${activeHeroPlate === 'ledger' ? 'is-active' : ''}"
                  aria-selected="${activeHeroPlate === 'ledger'}"
                  data-plate-view="ledger"
                >DATA LEDGER</button>
              </div>
            </div>

            <div class="report-plate__body" id="hero-plate-body">
              ${renderHeroPlateContent(activeHeroPlate)}
            </div>

            <div class="report-plate__foot">
              <span>Illustrative analytical specimen &middot; Demonstrates structured visual reporting.</span>
              <span class="tabular">PLATE I</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  `;
}

function renderAboutSection() {
  const { about, person } = PORTFOLIO;

  const portraitVisual = person.portraitSrc
    ? `<img src="${escapeHtml(person.portraitSrc)}" alt="${escapeHtml(person.portraitAlt)}" />`
    : `
      <div class="portrait-frame__inner" aria-hidden="true"></div>
      <div class="portrait-frame__monogram">${escapeHtml(person.initials)}</div>
      <div class="portrait-frame__rule" aria-hidden="true"></div>
      <div class="portrait-frame__label">PORTRAIT PLACEHOLDER<br />3 : 4 EDITORIAL PLATE</div>
    `;

  return `
    <section class="section section--ivory section--ruled-top" id="about">
      <div class="container">
        <div class="section-header">
          <div class="folio-label">
            <span class="folio-label__num">${about.folioNum}</span>
            <span>/</span>
            <span>${about.folioLabel}</span>
          </div>
          <div>
            <h2 class="section-title">${escapeHtml(about.heading)}</h2>
          </div>
        </div>

        <div class="about-grid">
          <div class="biography-body">
            <p class="biography-lead">
              &ldquo;${escapeHtml(about.lead)}&rdquo;
            </p>
            ${about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}

            <div class="biography-note">
              <strong>Editorial Note:</strong> ${escapeHtml(about.editorialNote)}
            </div>

            <dl class="bio-ledger">
              ${about.ledger
                .map(
                  (row) => `
                <div class="bio-ledger__row">
                  <dt class="bio-ledger__label">${escapeHtml(row.label)}</dt>
                  <dd class="bio-ledger__value">${escapeHtml(row.value)}</dd>
                </div>`
                )
                .join('')}
            </dl>
          </div>

          <figure class="portrait-figure">
            <div class="portrait-frame">
              ${portraitVisual}
            </div>
            <figcaption class="portrait-caption">
              <span>${escapeHtml(person.fullName)}</span>
              <span class="portrait-caption__plate">PORTRAIT PLATE</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  `;
}

function renderExpertiseSection() {
  const { expertise } = PORTFOLIO;

  return `
    <section class="section section--navy" id="expertise">
      <div class="container">
        <div class="section-header">
          <div class="folio-label">
            <span class="folio-label__num">${expertise.folioNum}</span>
            <span>/</span>
            <span>${expertise.folioLabel}</span>
          </div>
          <div>
            <h2 class="section-title">${escapeHtml(expertise.heading)}</h2>
            <p class="section-subtitle">${escapeHtml(expertise.subtitle)}</p>
          </div>
        </div>

        <div class="expertise-list">
          ${expertise.items
            .map(
              (item) => `
            <article class="expertise-row">
              <div class="expertise-row__num">${item.num}</div>
              <h3 class="expertise-row__name">${escapeHtml(item.name)}</h3>
              <p class="expertise-row__desc">${escapeHtml(item.description)}</p>
              <ul class="expertise-row__focus">
                ${item.focus.map((point) => `<li>${escapeHtml(point)}</li>`).join('')}
              </ul>
            </article>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderSelectedWorkSection() {
  const { projects } = PORTFOLIO;

  return `
    <section class="section section--ivory" id="projects">
      <div class="container">
        <div class="section-header">
          <div class="folio-label">
            <span class="folio-label__num">${projects.folioNum}</span>
            <span>/</span>
            <span>${projects.folioLabel}</span>
          </div>
          <div>
            <h2 class="section-title">${escapeHtml(projects.heading)}</h2>
            <p class="section-subtitle">${escapeHtml(projects.subtitle)}</p>
          </div>
        </div>

        <div class="publication-notice">
          <span class="publication-notice__tag">${escapeHtml(projects.noticeTag)}</span>
          <span>${escapeHtml(projects.noticeText)}</span>
        </div>

        <div class="projects-stack">
          ${projects.items
            .map(
              (study) => `
            <article class="project-entry">
              <a
                href="#/study/${study.id}"
                class="project-preview"
                aria-label="Open research brief: ${escapeHtml(study.title)}"
              >
                <div class="project-preview__bar">
                  <strong>${escapeHtml(study.number)}</strong>
                  <span>${escapeHtml(study.tools.join(' · '))}</span>
                </div>
                <div class="project-preview__plate">
                  ${renderProjectPlate(study.plateType, false)}
                </div>
              </a>

              <div class="project-content">
                <div class="project-meta">
                  <span class="project-meta__num">${escapeHtml(study.number)}</span>
                  <span class="project-meta__status">${escapeHtml(study.status)}</span>
                </div>

                <h3 class="project-title">
                  <a href="#/study/${study.id}">${escapeHtml(study.title)}</a>
                </h3>

                <div class="project-tools">
                  ${study.tools.map((t) => escapeHtml(t)).join('<span>/</span>')}
                </div>

                <p class="project-desc">${escapeHtml(study.shortDescription)}</p>

                <a href="#/study/${study.id}" class="editorial-link">
                  <span>READ RESEARCH BRIEF</span>
                  <span class="editorial-link__arrow" aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </article>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderApproachSection() {
  const { approach } = PORTFOLIO;

  return `
    <section class="section section--navy" id="approach">
      <div class="container">
        <div class="section-header">
          <div class="folio-label">
            <span class="folio-label__num">${approach.folioNum}</span>
            <span>/</span>
            <span>${approach.folioLabel}</span>
          </div>
          <div>
            <h2 class="section-title">${escapeHtml(approach.heading)}</h2>
            <p class="section-subtitle">${escapeHtml(approach.subtitle)}</p>
          </div>
        </div>

        <div class="approach-grid">
          ${approach.stages
            .map(
              (stage) => `
            <article class="approach-stage">
              <div class="approach-stage__header">
                <span class="approach-stage__num">${stage.num}</span>
                <span class="approach-stage__phase">${escapeHtml(stage.phase)}</span>
              </div>
              <h3 class="approach-stage__title">${escapeHtml(stage.title)}</h3>
              <p class="approach-stage__desc">${escapeHtml(stage.description)}</p>
            </article>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderContactSection() {
  const { contact } = PORTFOLIO;

  return `
    <section class="section section--ivory" id="contact">
      <div class="container">
        <div class="section-header">
          <div class="folio-label">
            <span class="folio-label__num">${contact.folioNum}</span>
            <span>/</span>
            <span>${contact.folioLabel}</span>
          </div>
          <div>
            <h2 class="section-title">${escapeHtml(contact.heading)}</h2>
          </div>
        </div>

        <div class="contact-grid">
          <div>
            <p class="contact-statement">${escapeHtml(contact.statement)}</p>
            <p class="contact-note">${escapeHtml(contact.note)}</p>
          </div>

          <div class="contact-directory">
            ${contact.channels
              .map((ch) => {
                let actionMarkup = '';
                if (ch.type === 'email') {
                  actionMarkup = `
                    <button
                      type="button"
                      class="contact-row__action"
                      data-copy-email="${escapeHtml(ch.value)}"
                    >${escapeHtml(ch.actionLabel)}</button>
                  `;
                } else if (ch.type === 'cv') {
                  actionMarkup = `
                    <button
                      type="button"
                      class="contact-row__action"
                      id="open-cv-sheet"
                    >${escapeHtml(ch.actionLabel)}</button>
                  `;
                } else {
                  actionMarkup = `
                    <a
                      href="${escapeHtml(ch.href)}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="contact-row__action"
                    >${escapeHtml(ch.actionLabel)}</a>
                  `;
                }

                return `
                  <div class="contact-row">
                    <div class="contact-row__label">${escapeHtml(ch.label)}</div>
                    <div>
                      <div class="contact-row__value">${escapeHtml(ch.value)}</div>
                      <span class="contact-row__sub">${escapeHtml(ch.note)}</span>
                    </div>
                    ${actionMarkup}
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

/* ==========================================================================
   DEDICATED PROJECT DETAIL PUBLICATION VIEW
   ========================================================================== */
function renderStudyPage(studyId) {
  const studies = PORTFOLIO.projects.items;
  const idx = studies.findIndex((s) => s.id === studyId);
  const study = studies[idx] || studies[0];
  const prevStudy = studies[(idx - 1 + studies.length) % studies.length];
  const nextStudy = studies[(idx + 1) % studies.length];

  return `
    <main class="study-page section--ivory">
      <div class="container">
        <div class="study-breadcrumb">
          <a href="#projects" class="editorial-link" data-nav-target="projects">
            <span aria-hidden="true">&larr;</span>
            <span>RETURN TO SELECTED WORK</span>
          </a>
          <div class="folio-label">
            <span class="folio-label__num">${escapeHtml(study.number)}</span>
            <span>/</span>
            <span>RESEARCH PUBLICATION BRIEF</span>
          </div>
        </div>

        <header class="study-hero">
          <div>
            <div class="project-meta" style="border-bottom: none; padding-bottom: 0; margin-bottom: 0.4rem;">
              <span class="project-meta__num">${escapeHtml(study.number)}</span>
              <span class="project-meta__status">${escapeHtml(study.status)}</span>
            </div>
            <h1 class="study-hero__title">${escapeHtml(study.title)}</h1>
            <p class="study-hero__abstract">${escapeHtml(study.shortDescription)}</p>
          </div>

          <dl class="study-spec-table">
            <div class="study-spec-row">
              <dt>Document</dt>
              <dd>${escapeHtml(study.specs.documentType)}</dd>
            </div>
            <div class="study-spec-row">
              <dt>Tools</dt>
              <dd>${escapeHtml(study.specs.primaryTools)}</dd>
            </div>
            <div class="study-spec-row">
              <dt>Status</dt>
              <dd>${escapeHtml(study.specs.datasetStatus)}</dd>
            </div>
            <div class="study-spec-row">
              <dt>Artifacts</dt>
              <dd>${escapeHtml(study.specs.deliverables)}</dd>
            </div>
          </dl>
        </header>

        <figure class="study-exhibit">
          <div class="study-exhibit__head">
            <span>EXHIBIT I &mdash; ${escapeHtml(study.number)} VISUAL PLATE</span>
            <span>PLACEHOLDER STRUCTURE</span>
          </div>
          <div class="study-exhibit__body">
            ${renderProjectPlate(study.plateType, true)}
          </div>
        </figure>

        <section class="study-body-grid">
          <div class="study-body-grid__label"><span>01</span> EXECUTIVE SUMMARY</div>
          <div>
            <h2 class="study-section-heading">Scope &amp; Business Objective</h2>
            <p class="study-prose">${escapeHtml(study.executiveSummary)}</p>

            <ul class="study-list">
              ${study.businessQuestions
                .map(
                  (q, i) => `
                <li>
                  <span class="study-list__num">Q0${i + 1}</span>
                  <div><strong>${escapeHtml(q.label)}:</strong> ${escapeHtml(q.text)}</div>
                </li>`
                )
                .join('')}
            </ul>
          </div>
        </section>

        <section class="study-body-grid">
          <div class="study-body-grid__label"><span>02</span> METHODOLOGY</div>
          <div>
            <h2 class="study-section-heading">Data Preparation &amp; Analytical Process</h2>
            <ul class="study-list" style="margin-top: 0;">
              ${study.methodology
                .map(
                  (step, i) => `
                <li>
                  <span class="study-list__num">0${i + 1}</span>
                  <div>${escapeHtml(step)}</div>
                </li>`
                )
                .join('')}
            </ul>
          </div>
        </section>

        <section class="study-body-grid">
          <div class="study-body-grid__label"><span>03</span> FINDINGS &amp; INSIGHTS</div>
          <div>
            <h2 class="study-section-heading">Analytical Conclusions (Placeholder)</h2>
            <ul class="study-list" style="margin-top: 0;">
              ${study.findingsPlaceholder
                .map(
                  (item, i) => `
                <li>
                  <span class="study-list__num">F0${i + 1}</span>
                  <div>
                    <strong>${escapeHtml(item.title)}</strong><br />
                    ${escapeHtml(item.detail)}
                  </div>
                </li>`
                )
                .join('')}
            </ul>
          </div>
        </section>

        <section class="study-body-grid">
          <div class="study-body-grid__label"><span>04</span> TECHNICAL APPENDIX</div>
          <div>
            <h2 class="study-section-heading">Reproducible Logic &amp; Documentation</h2>
            <div class="study-code-block">
              <div class="study-code-caption">${escapeHtml(study.appendixLabel)}</div>
              <pre><code>${escapeHtml(study.appendixCode)}</code></pre>
            </div>
          </div>
        </section>

        <nav class="study-footer-nav" aria-label="Adjacent research briefs">
          <a href="#/study/${prevStudy.id}" class="editorial-link">
            <span aria-hidden="true">&larr;</span>
            <span>PREVIOUS: ${escapeHtml(prevStudy.number)}</span>
          </a>
          <a href="#projects" class="editorial-link" data-nav-target="projects">
            <span>ALL SELECTED WORK</span>
          </a>
          <a href="#/study/${nextStudy.id}" class="editorial-link">
            <span>NEXT: ${escapeHtml(nextStudy.number)}</span>
            <span class="editorial-link__arrow" aria-hidden="true">&rarr;</span>
          </a>
        </nav>
      </div>
    </main>
  `;
}

/* ==========================================================================
   CURRICULUM VITAE PLACEHOLDER SHEET (PRINTABLE)
   ========================================================================== */
function renderCvSheetModal() {
  const { person, expertise } = PORTFOLIO;

  return `
    <div class="sheet-backdrop" id="cv-sheet-backdrop" hidden role="dialog" aria-modal="true" aria-labelledby="cv-sheet-title">
      <div class="sheet-dialog">
        <div class="sheet-dialog__top">
          <div class="folio-label">
            <span class="folio-label__num">CV</span>
            <span>/</span>
            <span>PLACEHOLDER DOSSIER</span>
          </div>
          <button type="button" class="sheet-dialog__close" id="close-cv-sheet">CLOSE &times;</button>
        </div>

        <h2 id="cv-sheet-title" class="section-title" style="font-size: 2.15rem; margin-bottom: 0.35rem;">
          ${escapeHtml(person.fullName)}
        </h2>
        <p style="font-family: var(--font-serif); font-style: italic; font-size: 1.2rem; color: var(--text-charcoal-muted); margin-bottom: 1.5rem;">
          ${escapeHtml(person.role)} &middot; ${escapeHtml(person.toolsLine.join(' / '))}
        </p>

        <p style="font-size: 0.92rem; line-height: 1.75; color: var(--text-charcoal-muted); padding-block: 1.25rem; border-top: 1px solid var(--rule-dark); border-bottom: 1px solid var(--rule-dark); margin-bottom: 1.5rem;">
          ${escapeHtml(person.introduction)}
        </p>

        <div style="margin-bottom: 1.5rem;">
          <div class="folio-label" style="margin-bottom: 0.75rem;">
            <span class="folio-label__num">01</span>
            <span>CORE CAPABILITIES</span>
          </div>
          <p style="font-size: 0.9rem; color: var(--text-charcoal);">
            ${expertise.items.map((e) => escapeHtml(e.name)).join(' &middot; ')}
          </p>
        </div>

        <div class="biography-note" style="margin-top: 0; margin-bottom: 1.75rem;">
          <strong>CV File Placeholder:</strong> Place your finalized PDF curriculum vitae in
          <code>public/Emenalo-Amarachi-Cynthia-CV.pdf</code> and link it in
          <code>src/data/portfolio.js</code> to enable direct PDF download.
        </div>

        <div style="display: flex; flex-wrap: wrap; gap: 1.5rem; align-items: center;">
          <button type="button" class="editorial-link" id="print-cv-sheet">
            <span>PRINT SUMMARY SHEET</span>
            <span class="editorial-link__arrow" aria-hidden="true">&rarr;</span>
          </button>
          <button type="button" class="sheet-dialog__close" id="close-cv-sheet-secondary">
            RETURN TO PORTFOLIO
          </button>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   APPLICATION RENDER & EVENTS
   ========================================================================== */
function renderApp() {
  const route = getCurrentRoute();

  if (route.view === 'study') {
    const activeStudy =
      PORTFOLIO.projects.items.find((s) => s.id === route.studyId) ||
      PORTFOLIO.projects.items[0];
    document.title = `${activeStudy.number}: ${activeStudy.title} — ${PORTFOLIO.person.fullName}`;
  } else {
    document.title = `${PORTFOLIO.person.fullName} — ${PORTFOLIO.person.role}`;
  }

  const mainContent =
    route.view === 'study'
      ? renderStudyPage(route.studyId)
      : `
        <main>
          ${renderHeroSection()}
          ${renderAboutSection()}
          ${renderExpertiseSection()}
          ${renderSelectedWorkSection()}
          ${renderApproachSection()}
          ${renderContactSection()}
        </main>
      `;

  appRoot.innerHTML = `
    <div id="top"></div>
    ${renderHeader(route)}
    ${mainContent}
    ${renderFooter()}
    ${renderCvSheetModal()}
    <div class="editorial-toast" id="editorial-toast" role="status" aria-live="polite"></div>
  `;

  bindEvents(route);
}

function scrollToSection(sectionId) {
  if (!sectionId || sectionId === 'home' || sectionId === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(sectionId);
  if (el) {
    const navOffset = 76;
    const top = el.getBoundingClientRect().top + window.scrollY - navOffset + 1;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

function bindEvents(route) {
  // Mobile menu toggle
  const toggleBtn = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      mobileMenuOpen = !mobileMenuOpen;
      drawer.classList.toggle('is-open', mobileMenuOpen);
      toggleBtn.setAttribute('aria-expanded', String(mobileMenuOpen));
      toggleBtn.textContent = mobileMenuOpen ? 'CLOSE' : 'INDEX';
    });
  }

  // Navigation links (handles cross-view jump from Study page back to homepage section)
  document.querySelectorAll('[data-nav-target]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const target = link.getAttribute('data-nav-target');
      mobileMenuOpen = false;
      if (drawer) drawer.classList.remove('is-open');
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.textContent = 'INDEX';
      }

      if (route.view === 'study') {
        event.preventDefault();
        window.location.hash = `#${target}`;
        // After hashchange renders homepage, scroll cleanly to section
        window.setTimeout(() => scrollToSection(target), 30);
      } else {
        event.preventDefault();
        history.replaceState(null, '', `#${target}`);
        scrollToSection(target);
        updateActiveNavLink(target);
      }
    });
  });

  // Back to top
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Hero analytical specimen tabs
  const plateBody = document.getElementById('hero-plate-body');
  document.querySelectorAll('[data-plate-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextView = btn.getAttribute('data-plate-view');
      if (!nextView || nextView === activeHeroPlate) return;
      activeHeroPlate = nextView;
      document.querySelectorAll('[data-plate-view]').forEach((b) => {
        const isSelected = b.getAttribute('data-plate-view') === activeHeroPlate;
        b.classList.toggle('is-active', isSelected);
        b.setAttribute('aria-selected', String(isSelected));
      });
      if (plateBody) {
        plateBody.innerHTML = renderHeroPlateContent(activeHeroPlate);
      }
    });
  });

  // Copy email action
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-copy-email');
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email address copied to clipboard');
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });

  // CV Sheet modal
  const cvBackdrop = document.getElementById('cv-sheet-backdrop');
  const openCv = document.getElementById('open-cv-sheet');
  const closeCv = document.getElementById('close-cv-sheet');
  const closeCvSecondary = document.getElementById('close-cv-sheet-secondary');
  const printCv = document.getElementById('print-cv-sheet');

  const closeModal = () => {
    if (cvBackdrop) cvBackdrop.hidden = true;
  };

  if (openCv && cvBackdrop) {
    openCv.addEventListener('click', () => {
      cvBackdrop.hidden = false;
    });
  }
  if (closeCv) closeCv.addEventListener('click', closeModal);
  if (closeCvSecondary) closeCvSecondary.addEventListener('click', closeModal);
  if (cvBackdrop) {
    cvBackdrop.addEventListener('click', (e) => {
      if (e.target === cvBackdrop) closeModal();
    });
  }
  if (printCv) {
    printCv.addEventListener('click', () => window.print());
  }

  // Active nav highlighting on scroll (homepage only)
  if (route.view === 'home') {
    setupScrollSpy();
  }
}

function updateActiveNavLink(activeId) {
  document.querySelectorAll('.nav-link').forEach((el) => {
    el.classList.toggle('is-active', el.getAttribute('data-nav-target') === activeId);
  });
}

let activeObserver = null;
function setupScrollSpy() {
  if (activeObserver) activeObserver.disconnect();
  const sections = ['home', 'about', 'expertise', 'projects', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!sections.length || !('IntersectionObserver' in window)) return;

  activeObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) {
        updateActiveNavLink(visible[0].target.id);
      }
    },
    { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
  );

  sections.forEach((sec) => activeObserver.observe(sec));
}

// Listen to route changes
window.addEventListener('hashchange', () => {
  const route = getCurrentRoute();
  mobileMenuOpen = false;
  renderApp();
  if (route.view === 'study') {
    window.scrollTo({ top: 0, behavior: 'instant' });
  } else if (route.section && route.section !== 'home') {
    window.setTimeout(() => scrollToSection(route.section), 30);
  }
});

// Escape closes CV sheet
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const cvBackdrop = document.getElementById('cv-sheet-backdrop');
    if (cvBackdrop && !cvBackdrop.hidden) {
      cvBackdrop.hidden = true;
    }
  }
});

// Initial mount
renderApp();
