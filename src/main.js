import { PORTFOLIO } from './data/portfolio.js';
import { InteractiveEditorialBackground } from './utils/interactiveBg.js';
import {
  ASSISTANT_SUGGESTIONS,
  generateAssistantReply,
} from './utils/portfolioAssistant.js';
import {
  ALLOWED_EXTENSIONS,
  clearAllStoredMedia,
  loadAllStoredMedia,
  removeMediaSlot,
  saveMediaSlot,
} from './utils/mediaStore.js';

const appRoot = document.getElementById('app');
const interactiveBg = new InteractiveEditorialBackground();

function ensureAssistantRoot() {
  let root = document.getElementById('assistant-root');
  if (!root) {
    root = document.createElement('div');
    root.id = 'assistant-root';
    document.body.appendChild(root);
  }
  return root;
}

const assistantRoot = ensureAssistantRoot();

let storedMedia = {};
let failedImageUrls = new Set();
let mobileMenuOpen = false;
let mediaManagerOpen = false;
let bgMotionEnabled = true;
let lightboxImage = null; // { src, title }
let pendingUploadSlotId = null;
let toastTimer = null;

function createInitialAssistantMessages() {
  return [
    {
      id: 'welcome',
      role: 'assistant',
      answer: `Welcome. Ask me anything about ${PORTFOLIO.person.fullName}—her background, Excel / SQL / Power BI / Power Query capabilities, research briefs, six-stage process, CV, or contact channels.`,
      followUps: ASSISTANT_SUGGESTIONS,
    },
  ];
}

let assistantOpen = false;
let assistantThinking = false;
let assistantReplyTimer = null;
let assistantMessages = createInitialAssistantMessages();

function renderBgLayer(theme = 'light') {
  return `
    <div class="editorial-bg" aria-hidden="true">
      <canvas class="editorial-bg-canvas" data-bg-theme="${theme}"></canvas>
    </div>
  `;
}

/* ==========================================================================
   HELPERS & IMAGE RESOLUTION (ZERO BROKEN IMAGE ICONS)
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

function resolveSlotSrc(slotId, staticSrc) {
  const stored = storedMedia[slotId];
  if (stored && stored.dataUrl && !failedImageUrls.has(stored.dataUrl)) {
    return { src: stored.dataUrl, isUploaded: true, fileName: stored.fileName };
  }
  if (staticSrc && !failedImageUrls.has(staticSrc)) {
    return { src: staticSrc, isUploaded: false, fileName: null };
  }
  return { src: null, isUploaded: false, fileName: null };
}

function getAllMediaSlots() {
  const slots = [
    {
      slotId: PORTFOLIO.media.heroPortrait.slotId,
      group: 'Portraits',
      title: 'Homepage Hero Portrait',
      subtitle: PORTFOLIO.media.heroPortrait.placeholderSub,
      staticSrc: PORTFOLIO.media.heroPortrait.src,
      recommendedFile: PORTFOLIO.media.heroPortrait.recommendedFile,
    },
    {
      slotId: PORTFOLIO.media.aboutPortrait.slotId,
      group: 'Portraits',
      title: 'About Me Portrait',
      subtitle: PORTFOLIO.media.aboutPortrait.placeholderSub,
      staticSrc: PORTFOLIO.media.aboutPortrait.src,
      recommendedFile: PORTFOLIO.media.aboutPortrait.recommendedFile,
    },
  ];

  for (const study of PORTFOLIO.projects.items) {
    for (const shot of study.screenshots) {
      slots.push({
        slotId: shot.slotId,
        group: study.number,
        title: `${study.number} — ${shot.label}`,
        subtitle: shot.placeholderSub,
        staticSrc: shot.src,
        recommendedFile: shot.recommendedFile,
      });
    }
  }

  return slots;
}

function syncBodyLock() {
  const cvBackdrop = document.getElementById('cv-sheet-backdrop');
  const cvOpen = Boolean(cvBackdrop && !cvBackdrop.hidden);
  const mobileAssistantLock = assistantOpen && window.innerWidth < 560;
  document.body.classList.toggle('is-menu-open', mobileMenuOpen);
  document.body.classList.toggle(
    'is-modal-open',
    mediaManagerOpen || Boolean(lightboxImage) || cvOpen || mobileAssistantLock
  );
}

function showToast(message) {
  const toast = document.getElementById('editorial-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2600);
}

function downloadCvSummary() {
  const { person, about, expertise, approach, contact } = PORTFOLIO;
  const lines = [
    person.fullName.toUpperCase(),
    `${person.role} | ${person.toolsLine.join(' / ')}`,
    '====================================================================',
    '',
    'PROFILE',
    person.introduction,
    '',
    ...about.paragraphs,
    '',
    'CORE ANALYTICAL CAPABILITIES',
    ...expertise.items.map(
      (item) => `- ${item.name}: ${item.description}`
    ),
    '',
    'ANALYTICAL PROCESS',
    ...approach.stages.map((s) => `${s.num} ${s.title} — ${s.description}`),
    '',
    'CONTACT (PLACEHOLDERS)',
    ...contact.channels
      .filter((c) => c.type !== 'cv')
      .map((c) => `- ${c.label}: ${c.value}`),
    '',
    'Note: Replace with finalized PDF CV in public/Emenalo-Amarachi-Cynthia-CV.pdf.',
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Emenalo-Amarachi-Cynthia-CV-Summary.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast('CV summary downloaded');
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
          <a href="#home" class="brand-mark" data-nav-target="home" aria-label="${escapeHtml(PORTFOLIO.person.fullName)} — Home">
            <img
              src="${escapeHtml(PORTFOLIO.person.logo)}"
              alt="${escapeHtml(PORTFOLIO.person.fullName)} Data Analyst logo"
              class="brand-mark__logo"
              width="58"
              height="58"
            />
            <span class="brand-mark__text">
              <span class="brand-mark__name">${escapeHtml(PORTFOLIO.person.fullName.toUpperCase())}</span>
              <span class="brand-mark__sub">DATA ANALYST</span>
            </span>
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
            aria-label="${mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}"
          >
            <span class="nav-toggle__label">${mobileMenuOpen ? 'CLOSE' : 'MENU'}</span>
            <span class="hamburger" aria-hidden="true">
              <span class="hamburger__line"></span>
              <span class="hamburger__line"></span>
              <span class="hamburger__line"></span>
            </span>
          </button>
        </nav>
      </div>

      <div class="mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}" id="mobile-drawer" aria-hidden="${!mobileMenuOpen}">
        <ul class="mobile-drawer__list">
          ${PORTFOLIO.navigation
            .map(
              (item, idx) => `
            <li>
              <a
                href="${item.href}"
                class="mobile-drawer__link ${activeNav === item.id ? 'is-active' : ''}"
                data-nav-target="${item.id}"
              >
                <span>${item.label}</span>
                <span class="tabular" style="color: var(--bw-medium-grey);">0${idx + 1}</span>
              </a>
            </li>`
            )
            .join('')}
        </ul>

        <div class="mobile-drawer__foot">
          <div class="mobile-drawer__role">${escapeHtml(PORTFOLIO.person.role)} &middot; ${escapeHtml(PORTFOLIO.person.toolsLine.join(' / '))}</div>
          <div class="media-inline-actions">
            <button type="button" class="media-inline-action" data-open-media="true">MANAGE PHOTOS</button>
            <button type="button" class="media-inline-action" data-open-cv="true">PREVIEW CV</button>
          </div>
        </div>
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
        <div class="footer-actions">
          <button type="button" class="footer-top" id="toggle-bg-motion">
            ${bgMotionEnabled ? 'INTERACTIVE GRID: ON' : 'INTERACTIVE GRID: OFF'}
          </button>
          <button type="button" class="footer-top" id="open-media-manager" data-open-media="true">MANAGE PHOTOS</button>
          <a href="#top" class="footer-top" id="back-to-top">BACK TO TOP &uarr;</a>
        </div>
      </div>
    </footer>
  `;
}

/* ==========================================================================
   HOMEPAGE SECTIONS
   ========================================================================== */
function renderHeroSection() {
  const { person, media } = PORTFOLIO;
  const heroSlot = media.heroPortrait;
  const resolved = resolveSlotSrc(heroSlot.slotId, heroSlot.src);

  const portraitBody = resolved.src
    ? `<img src="${escapeHtml(resolved.src)}" alt="${escapeHtml(heroSlot.alt)}" data-managed-img="${heroSlot.slotId}" />`
    : `
      <div class="hero-portrait__placeholder">
        <div class="hero-portrait__monogram">${escapeHtml(person.initials)}</div>
        <div class="hero-portrait__rule" aria-hidden="true"></div>
        <div class="hero-portrait__label">${escapeHtml(heroSlot.placeholderTitle)}</div>
        <div class="hero-portrait__sub">JPG &middot; PNG &middot; WebP</div>
      </div>
    `;

  const captionAction = resolved.src
    ? `
      <span class="media-inline-actions">
        <button type="button" class="media-inline-action" data-upload-slot="${heroSlot.slotId}">REPLACE PHOTO</button>
        ${resolved.isUploaded ? `<button type="button" class="media-inline-action" data-remove-slot="${heroSlot.slotId}">REMOVE</button>` : ''}
      </span>
    `
    : `<button type="button" class="media-inline-action" data-upload-slot="${heroSlot.slotId}">UPLOAD PHOTO</button>`;

  return `
    <section class="hero section--white" id="home">
      ${renderBgLayer('light')}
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

            <a href="#projects" class="cta-button" data-nav-target="projects">
              <span>EXPLORE MY WORK</span>
              <span class="cta-button__arrow" aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <figure class="hero-portrait">
            <div class="hero-portrait__mount">
              <div class="hero-portrait__frame">
                ${portraitBody}
              </div>
            </div>
            <figcaption class="hero-portrait__caption">
              <span>${escapeHtml(heroSlot.caption)}</span>
              ${captionAction}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  `;
}

function renderAboutSection() {
  const { about, person, media } = PORTFOLIO;
  const aboutSlot = media.aboutPortrait;
  const resolved = resolveSlotSrc(aboutSlot.slotId, aboutSlot.src);

  const portraitBody = resolved.src
    ? `<img src="${escapeHtml(resolved.src)}" alt="${escapeHtml(aboutSlot.alt)}" data-managed-img="${aboutSlot.slotId}" />`
    : `
      <div class="portrait-placeholder">
        <div class="portrait-frame__monogram">${escapeHtml(person.initials)}</div>
        <div class="portrait-frame__rule" aria-hidden="true"></div>
        <div class="portrait-frame__label">${escapeHtml(aboutSlot.placeholderTitle)}</div>
        <div class="portrait-frame__sub">3 : 4 Editorial Frame &middot; JPG / PNG / WebP</div>
      </div>
    `;

  const captionAction = resolved.src
    ? `
      <span class="media-inline-actions">
        <button type="button" class="media-inline-action" data-upload-slot="${aboutSlot.slotId}">REPLACE</button>
        ${resolved.isUploaded ? `<button type="button" class="media-inline-action" data-remove-slot="${aboutSlot.slotId}">REMOVE</button>` : ''}
      </span>
    `
    : `<button type="button" class="media-inline-action" data-upload-slot="${aboutSlot.slotId}">UPLOAD PHOTO</button>`;

  return `
    <section class="section section--light-grey section--ruled-top" id="about">
      ${renderBgLayer('light')}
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
          <figure class="portrait-figure">
            <div class="portrait-mount">
              <div class="portrait-frame">
                ${portraitBody}
              </div>
            </div>
            <figcaption class="portrait-caption">
              <span>${escapeHtml(aboutSlot.caption)}</span>
              ${captionAction}
            </figcaption>
          </figure>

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
        </div>
      </div>
    </section>
  `;
}

function renderExpertiseSection() {
  const { expertise } = PORTFOLIO;

  return `
    <section class="section section--white section--ruled-top" id="expertise">
      ${renderBgLayer('light')}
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
              <div class="expertise-row__head">
                <div class="expertise-row__num">${item.num}</div>
                <h3 class="expertise-row__name">${escapeHtml(item.name)}</h3>
              </div>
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
    <section class="section section--light-grey section--ruled-top" id="projects">
      ${renderBgLayer('light')}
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
            .map((study) => {
              const slot = study.previewSlot;
              const resolved = resolveSlotSrc(slot.slotId, slot.src);

              const canvasContent = resolved.src
                ? `<img src="${escapeHtml(resolved.src)}" alt="${escapeHtml(slot.alt)}" data-managed-img="${slot.slotId}" />`
                : `
                  <div class="project-placeholder">
                    <div class="project-placeholder__num tabular">${escapeHtml(study.id)}</div>
                    <div class="project-placeholder__rule" aria-hidden="true"></div>
                    <div class="project-placeholder__title">${escapeHtml(slot.placeholderTitle)}</div>
                    <div class="project-placeholder__sub">${escapeHtml(study.categoryLabel)}</div>
                  </div>
                `;

              const footAction = resolved.src
                ? `
                  <span class="media-inline-actions">
                    <button type="button" class="media-inline-action" data-zoom-src="${escapeHtml(resolved.src)}" data-zoom-title="${escapeHtml(study.number + ' — ' + study.categoryLabel)}">ENLARGE</button>
                    <button type="button" class="media-inline-action" data-upload-slot="${slot.slotId}">REPLACE</button>
                    ${resolved.isUploaded ? `<button type="button" class="media-inline-action" data-remove-slot="${slot.slotId}">REMOVE</button>` : ''}
                  </span>
                `
                : `<button type="button" class="media-inline-action" data-upload-slot="${slot.slotId}">UPLOAD SCREENSHOT</button>`;

              return `
                <article class="project-entry">
                  <div class="project-preview">
                    <div class="project-preview__bar">
                      <strong>${escapeHtml(study.number)}</strong>
                      <span>${escapeHtml(study.categoryLabel)}</span>
                    </div>

                    <a
                      href="#/study/${study.id}"
                      class="project-preview__canvas"
                      aria-label="Open research brief: ${escapeHtml(study.title)}"
                    >
                      ${canvasContent}
                    </a>

                    <div class="project-preview__foot">
                      <span class="project-preview__filename">${resolved.fileName ? escapeHtml(resolved.fileName) : 'JPG · PNG · WebP'}</span>
                      ${footAction}
                    </div>
                  </div>

                  <div class="project-content">
                    <div class="project-meta">
                      <span class="project-meta__num">${escapeHtml(study.number)}</span>
                      <span class="project-meta__status">${escapeHtml(study.status)}</span>
                    </div>

                    <h3 class="project-title">
                      <a href="#/study/${study.id}">${escapeHtml(study.title)}</a>
                    </h3>

                    <div class="project-tools">
                      ${study.tools
                        .map((t) => `<span class="project-tool-label">${escapeHtml(t)}</span>`)
                        .join('')}
                    </div>

                    <p class="project-desc">${escapeHtml(study.shortDescription)}</p>

                    <a href="#/study/${study.id}" class="editorial-link">
                      <span>READ RESEARCH BRIEF</span>
                      <span class="editorial-link__arrow" aria-hidden="true">&rarr;</span>
                    </a>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderApproachSection() {
  const { approach } = PORTFOLIO;

  return `
    <section class="section section--white section--ruled-top" id="approach">
      ${renderBgLayer('light')}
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
                <span class="approach-stage__connector" aria-hidden="true"></span>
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
    <section class="section section--light-grey section--ruled-top" id="contact">
      ${renderBgLayer('light')}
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
                      class="contact-btn contact-btn--solid"
                      data-copy-email="${escapeHtml(ch.value)}"
                    >${escapeHtml(ch.actionLabel)}</button>
                  `;
                } else if (ch.type === 'cv') {
                  actionMarkup = `
                    <button
                      type="button"
                      class="contact-btn"
                      id="open-cv-sheet"
                      data-open-cv="true"
                    >${escapeHtml(ch.actionLabel)}</button>
                  `;
                } else {
                  actionMarkup = `
                    <a
                      href="${escapeHtml(ch.href)}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="contact-btn"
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
   DEDICATED PROJECT DETAIL PUBLICATION VIEW (MULTI-SCREENSHOT EXHIBITS)
   ========================================================================== */
function renderStudyPage(studyId) {
  const studies = PORTFOLIO.projects.items;
  const idx = studies.findIndex((s) => s.id === studyId);
  const study = studies[idx] || studies[0];
  const prevStudy = studies[(idx - 1 + studies.length) % studies.length];
  const nextStudy = studies[(idx + 1) % studies.length];

  return `
    <main class="study-page section--white">
      ${renderBgLayer('light')}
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
              <dt>Exhibits</dt>
              <dd>${escapeHtml(study.specs.imageSpace)}</dd>
            </div>
            <div class="study-spec-row">
              <dt>Status</dt>
              <dd>${escapeHtml(study.specs.datasetStatus)}</dd>
            </div>
          </dl>
        </header>

        <section class="study-gallery" aria-label="Project screenshot exhibits">
          ${study.screenshots
            .map((shot, sIdx) => {
              const resolved = resolveSlotSrc(shot.slotId, shot.src);
              const exhibitContent = resolved.src
                ? `
                  <button
                    type="button"
                    class="study-exhibit__zoom"
                    data-zoom-src="${escapeHtml(resolved.src)}"
                    data-zoom-title="${escapeHtml(shot.label)}"
                    aria-label="Inspect full-size screenshot: ${escapeHtml(shot.label)}"
                  >
                    <img src="${escapeHtml(resolved.src)}" alt="${escapeHtml(shot.label)}" data-managed-img="${shot.slotId}" />
                  </button>
                `
                : `
                  <div class="project-placeholder">
                    <div class="project-placeholder__num tabular">0${sIdx + 1}</div>
                    <div class="project-placeholder__rule" aria-hidden="true"></div>
                    <div class="project-placeholder__title">${escapeHtml(shot.placeholderTitle)}</div>
                    <div class="project-placeholder__sub">${escapeHtml(shot.placeholderSub)}</div>
                  </div>
                `;

              const actions = resolved.src
                ? `
                  <span class="media-inline-actions">
                    <button type="button" class="media-inline-action" data-zoom-src="${escapeHtml(resolved.src)}" data-zoom-title="${escapeHtml(shot.label)}">ENLARGE</button>
                    <button type="button" class="media-inline-action" data-upload-slot="${shot.slotId}">REPLACE</button>
                    ${resolved.isUploaded ? `<button type="button" class="media-inline-action" data-remove-slot="${shot.slotId}">REMOVE</button>` : ''}
                  </span>
                `
                : `<button type="button" class="media-inline-action" data-upload-slot="${shot.slotId}">UPLOAD SCREENSHOT</button>`;

              return `
                <figure class="study-exhibit">
                  <div class="study-exhibit__head">
                    <strong>${escapeHtml(shot.label)}</strong>
                    <span>JPG &middot; PNG &middot; WebP</span>
                  </div>
                  <div class="study-exhibit__canvas">
                    ${exhibitContent}
                  </div>
                  <figcaption class="study-exhibit__foot">
                    <span class="project-preview__filename">${resolved.fileName ? escapeHtml(resolved.fileName) : escapeHtml(shot.recommendedFile)}</span>
                    ${actions}
                  </figcaption>
                </figure>
              `;
            })
            .join('')}
        </section>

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
   MODALS — CV SHEET, MEDIA MANAGER & FULLSCREEN SCREENSHOT LIGHTBOX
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
        <p style="font-family: var(--font-serif); font-style: italic; font-size: 1.2rem; color: var(--bw-medium-grey); margin-bottom: 1.5rem;">
          ${escapeHtml(person.role)} &middot; ${escapeHtml(person.toolsLine.join(' / '))}
        </p>

        <p style="font-size: 0.92rem; line-height: 1.75; color: var(--bw-medium-grey); padding-block: 1.25rem; border-top: 1px solid var(--bw-light-grey); border-bottom: 1px solid var(--bw-light-grey); margin-bottom: 1.5rem;">
          ${escapeHtml(person.introduction)}
        </p>

        <div style="margin-bottom: 1.5rem;">
          <div class="folio-label" style="margin-bottom: 0.75rem;">
            <span class="folio-label__num">01</span>
            <span>CORE CAPABILITIES</span>
          </div>
          <p style="font-size: 0.9rem; color: var(--bw-black);">
            ${expertise.items.map((e) => escapeHtml(e.name)).join(' &middot; ')}
          </p>
        </div>

        <div class="biography-note" style="margin-top: 0; margin-bottom: 1.75rem;">
          <strong>CV File Placeholder:</strong> Place your finalized PDF curriculum vitae in
          <code>public/Emenalo-Amarachi-Cynthia-CV.pdf</code> and link it in
          <code>src/data/portfolio.js</code> to enable direct PDF download.
        </div>

        <div class="cv-actions">
          <button type="button" class="cta-button" id="download-cv-summary">
            <span>DOWNLOAD CV SUMMARY</span>
            <span class="cta-button__arrow" aria-hidden="true">&darr;</span>
          </button>
          <button type="button" class="editorial-link" id="print-cv-sheet">
            <span>PRINT / SAVE PDF</span>
            <span class="editorial-link__arrow" aria-hidden="true">&rarr;</span>
          </button>
          <button type="button" class="sheet-dialog__close" id="close-cv-sheet-secondary">
            RETURN
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderMediaManagerModal() {
  const slots = getAllMediaSlots();
  const uploadedCount = Object.keys(storedMedia).length;

  return `
    <div class="sheet-backdrop" id="media-manager-backdrop" ${mediaManagerOpen ? '' : 'hidden'} role="dialog" aria-modal="true" aria-labelledby="media-manager-title">
      <div class="sheet-dialog">
        <div class="sheet-dialog__top">
          <div class="folio-label">
            <span class="folio-label__num">MEDIA</span>
            <span>/</span>
            <span>PHOTOGRAPH &amp; SCREENSHOT MANAGER</span>
          </div>
          <button type="button" class="sheet-dialog__close" id="close-media-manager">CLOSE &times;</button>
        </div>

        <h2 id="media-manager-title" class="section-title" style="font-size: 2rem; margin-bottom: 0.6rem;">
          Portfolio Image Spaces
        </h2>
        <p style="font-size: 0.88rem; line-height: 1.7; color: var(--bw-medium-grey);">
          Upload real portraits and project screenshots (<strong>JPG, PNG, WebP</strong>) to preview them immediately in this browser while preserving natural proportions. For permanent online publishing, save your images in <code>public/images/</code> and reference them in <code>src/data/portfolio.js</code>.
        </p>

        <div class="media-manager-list">
          ${slots
            .map((slot) => {
              const resolved = resolveSlotSrc(slot.slotId, slot.staticSrc);
              return `
                <div class="media-manager-row">
                  <div class="media-manager-thumb">
                    ${
                      resolved.src
                        ? `<img src="${escapeHtml(resolved.src)}" alt="${escapeHtml(slot.title)}" />`
                        : '<span>EMPTY</span>'
                    }
                  </div>
                  <div>
                    <div class="media-manager-row__title">${escapeHtml(slot.title)}</div>
                    <div class="media-manager-row__meta">
                      ${resolved.fileName ? `Uploaded: ${escapeHtml(resolved.fileName)}` : escapeHtml(slot.recommendedFile)}
                    </div>
                  </div>
                  <div class="media-inline-actions">
                    <button type="button" class="media-inline-action" data-upload-slot="${slot.slotId}">
                      ${resolved.src ? 'REPLACE' : 'UPLOAD'}
                    </button>
                    ${
                      resolved.isUploaded
                        ? `<button type="button" class="media-inline-action" data-remove-slot="${slot.slotId}">REMOVE</button>`
                        : ''
                    }
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>

        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 1rem;">
          ${
            uploadedCount > 0
              ? `<button type="button" class="sheet-dialog__close" id="clear-all-media">RESET ALL BROWSER UPLOADS</button>`
              : `<span style="font-size: 0.74rem; color: var(--bw-medium-grey);">Supports JPG, PNG &amp; WebP &middot; Original proportions preserved</span>`
          }
          <button type="button" class="editorial-link" id="done-media-manager">
            <span>RETURN TO PORTFOLIO</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderLightboxModal() {
  return `
    <div class="sheet-backdrop" id="lightbox-backdrop" ${lightboxImage ? '' : 'hidden'} role="dialog" aria-modal="true" aria-label="Full-size screenshot preview">
      <div class="sheet-dialog sheet-dialog--lightbox">
        <div class="sheet-dialog__top">
          <div class="folio-label">
            <span class="folio-label__num">EXHIBIT</span>
            <span>/</span>
            <span>${lightboxImage ? escapeHtml(lightboxImage.title) : ''}</span>
          </div>
          <button type="button" class="sheet-dialog__close" id="close-lightbox">CLOSE &times;</button>
        </div>
        <div class="lightbox-canvas">
          ${lightboxImage ? `<img src="${escapeHtml(lightboxImage.src)}" alt="${escapeHtml(lightboxImage.title)}" />` : ''}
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
    ${renderMediaManagerModal()}
    ${renderLightboxModal()}
    <input
      type="file"
      id="portfolio-file-input"
      class="sr-only"
      accept="${ALLOWED_EXTENSIONS},image/jpeg,image/png,image/webp"
      aria-label="Upload photograph or project screenshot"
    />
    <div class="editorial-toast" id="editorial-toast" role="status" aria-live="polite"></div>
  `;

  bindEvents(route);
  syncBodyLock();
  interactiveBg.setEnabled(bgMotionEnabled);
  interactiveBg.mount(appRoot);
}

function getNavHeight() {
  const header = document.querySelector('.site-header');
  return header ? header.getBoundingClientRect().height : 70;
}

function scrollToSection(sectionId) {
  if (!sectionId || sectionId === 'home' || sectionId === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(sectionId);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - getNavHeight() + 1;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

function setMobileMenuState(open) {
  mobileMenuOpen = open;
  const toggleBtn = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (drawer) {
    drawer.classList.toggle('is-open', mobileMenuOpen);
    drawer.setAttribute('aria-hidden', String(!mobileMenuOpen));
  }
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-expanded', String(mobileMenuOpen));
    toggleBtn.setAttribute(
      'aria-label',
      mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
    const labelEl = toggleBtn.querySelector('.nav-toggle__label');
    if (labelEl) labelEl.textContent = mobileMenuOpen ? 'CLOSE' : 'MENU';
  }
  syncBodyLock();
}

function bindEvents(route) {
  // Mobile hamburger toggle
  const toggleBtn = document.getElementById('nav-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      setMobileMenuState(!mobileMenuOpen);
    });
  }

  // Navigation links
  document.querySelectorAll('[data-nav-target]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const target = link.getAttribute('data-nav-target');
      setMobileMenuState(false);

      if (route.view === 'study') {
        event.preventDefault();
        window.location.hash = `#${target}`;
        window.setTimeout(() => scrollToSection(target), 40);
      } else {
        event.preventDefault();
        history.replaceState(null, '', `#${target}`);
        scrollToSection(target);
        updateActiveNavLink(target);
      }
    });
  });

  // Interactive background motion toggle
  const toggleBgBtn = document.getElementById('toggle-bg-motion');
  if (toggleBgBtn) {
    toggleBgBtn.addEventListener('click', () => {
      bgMotionEnabled = !bgMotionEnabled;
      interactiveBg.setEnabled(bgMotionEnabled);
      toggleBgBtn.textContent = bgMotionEnabled
        ? 'INTERACTIVE GRID: ON'
        : 'INTERACTIVE GRID: OFF';
      showToast(
        bgMotionEnabled
          ? 'Interactive coordinate grid enabled'
          : 'Static editorial grid enabled'
      );
    });
  }

  // Back to top
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Graceful image error fallback (zero broken image icons)
  document.querySelectorAll('img[data-managed-img]').forEach((img) => {
    img.addEventListener('error', () => {
      const src = img.getAttribute('src');
      if (src) {
        failedImageUrls.add(src);
        renderApp();
      }
    });
  });

  // Upload & Remove actions for portraits and project screenshots
  const fileInput = document.getElementById('portfolio-file-input');
  document.querySelectorAll('[data-upload-slot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      pendingUploadSlotId = btn.getAttribute('data-upload-slot');
      if (fileInput) {
        fileInput.value = '';
        fileInput.click();
      }
    });
  });

  if (fileInput) {
    fileInput.addEventListener('change', async () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file || !pendingUploadSlotId) return;
      try {
        const record = await saveMediaSlot(pendingUploadSlotId, file);
        storedMedia[pendingUploadSlotId] = record;
        failedImageUrls.delete(record.dataUrl);
        renderApp();
        showToast('Image updated cleanly');
      } catch (err) {
        showToast(err instanceof Error ? err.message : 'Unsupported image format');
      } finally {
        pendingUploadSlotId = null;
      }
    });
  }

  document.querySelectorAll('[data-remove-slot]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const slotId = btn.getAttribute('data-remove-slot');
      if (!slotId) return;
      await removeMediaSlot(slotId);
      delete storedMedia[slotId];
      renderApp();
      showToast('Restored editorial placeholder');
    });
  });

  // Lightbox enlarge screenshot (ideal for reading Excel/SQL/Power BI captures on phones)
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const closeLightboxBtn = document.getElementById('close-lightbox');
  const closeLightbox = () => {
    lightboxImage = null;
    if (lightboxBackdrop) lightboxBackdrop.hidden = true;
    syncBodyLock();
  };

  document.querySelectorAll('[data-zoom-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lightboxImage = {
        src: btn.getAttribute('data-zoom-src'),
        title: btn.getAttribute('data-zoom-title') || 'Project Screenshot',
      };
      renderApp();
    });
  });
  if (closeLightboxBtn) closeLightboxBtn.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) {
    lightboxBackdrop.addEventListener('click', (e) => {
      if (e.target === lightboxBackdrop) closeLightbox();
    });
  }

  // Media Manager modal triggers (footer + mobile drawer)
  const mediaBackdrop = document.getElementById('media-manager-backdrop');
  const closeMediaBtn = document.getElementById('close-media-manager');
  const doneMediaBtn = document.getElementById('done-media-manager');
  const clearAllBtn = document.getElementById('clear-all-media');

  const closeMediaManager = () => {
    mediaManagerOpen = false;
    if (mediaBackdrop) mediaBackdrop.hidden = true;
    syncBodyLock();
  };

  document.querySelectorAll('[data-open-media]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mobileMenuOpen = false;
      mediaManagerOpen = true;
      renderApp();
    });
  });
  if (closeMediaBtn) closeMediaBtn.addEventListener('click', closeMediaManager);
  if (doneMediaBtn) doneMediaBtn.addEventListener('click', closeMediaManager);
  if (mediaBackdrop) {
    mediaBackdrop.addEventListener('click', (e) => {
      if (e.target === mediaBackdrop) closeMediaManager();
    });
  }
  if (clearAllBtn) {
    clearAllBtn.addEventListener('click', async () => {
      await clearAllStoredMedia();
      storedMedia = {};
      renderApp();
      showToast('All browser uploads cleared');
    });
  }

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

  // CV Sheet modal + Download / Print
  const cvBackdrop = document.getElementById('cv-sheet-backdrop');
  const closeCv = document.getElementById('close-cv-sheet');
  const closeCvSecondary = document.getElementById('close-cv-sheet-secondary');
  const printCv = document.getElementById('print-cv-sheet');
  const downloadCv = document.getElementById('download-cv-summary');

  const closeCvModal = () => {
    if (cvBackdrop) cvBackdrop.hidden = true;
    syncBodyLock();
  };

  document.querySelectorAll('[data-open-cv]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setMobileMenuState(false);
      if (cvBackdrop) {
        cvBackdrop.hidden = false;
        syncBodyLock();
      }
    });
  });
  if (closeCv) closeCv.addEventListener('click', closeCvModal);
  if (closeCvSecondary) closeCvSecondary.addEventListener('click', closeCvModal);
  if (cvBackdrop) {
    cvBackdrop.addEventListener('click', (e) => {
      if (e.target === cvBackdrop) closeCvModal();
    });
  }
  if (printCv) {
    printCv.addEventListener('click', () => window.print());
  }
  if (downloadCv) {
    downloadCv.addEventListener('click', downloadCvSummary);
  }

  // Active nav highlighting on scroll (homepage only)
  if (route.view === 'home') {
    setupScrollSpy();
  }
}

function updateActiveNavLink(activeId) {
  document.querySelectorAll('.nav-link, .mobile-drawer__link').forEach((el) => {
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

// Auto-close mobile drawer when resizing up to tablet/desktop
window.addEventListener('resize', () => {
  if (window.innerWidth >= 768 && mobileMenuOpen) {
    setMobileMenuState(false);
  }
});

// Listen to route changes
window.addEventListener('hashchange', () => {
  const route = getCurrentRoute();
  mobileMenuOpen = false;
  mediaManagerOpen = false;
  lightboxImage = null;
  renderApp();
  if (route.view === 'study') {
    window.scrollTo({ top: 0, behavior: 'instant' });
  } else if (route.section && route.section !== 'home') {
    window.setTimeout(() => scrollToSection(route.section), 40);
  }
});

// Escape closes active drawer, assistant, or modal
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (assistantOpen) {
      setAssistantOpen(false);
    }
    if (mobileMenuOpen) {
      setMobileMenuState(false);
    }
    const cvBackdrop = document.getElementById('cv-sheet-backdrop');
    if (cvBackdrop && !cvBackdrop.hidden) {
      cvBackdrop.hidden = true;
    }
    if (mediaManagerOpen) {
      mediaManagerOpen = false;
      const mediaBackdrop = document.getElementById('media-manager-backdrop');
      if (mediaBackdrop) mediaBackdrop.hidden = true;
    }
    if (lightboxImage) {
      lightboxImage = null;
      const lightboxBackdrop = document.getElementById('lightbox-backdrop');
      if (lightboxBackdrop) lightboxBackdrop.hidden = true;
    }
    syncBodyLock();
  }
});

/* ==========================================================================
   SMALL MONOCHROME EDITORIAL AI ASSISTANT
   ========================================================================== */
function setAssistantOpen(open) {
  assistantOpen = open;
  if (assistantOpen && mobileMenuOpen) {
    setMobileMenuState(false);
  }
  renderAssistantWidget();
  syncBodyLock();

  if (assistantOpen) {
    window.requestAnimationFrame(() => {
      scrollAssistantToBottom();
      const input = document.getElementById('assistant-input');
      if (input && window.innerWidth >= 768) {
        input.focus();
      }
    });
  }
}

function scrollAssistantToBottom() {
  const stream = document.getElementById('assistant-messages');
  if (stream) {
    stream.scrollTop = stream.scrollHeight;
  }
}

function submitAssistantQuery(rawText) {
  const query = String(rawText || '').trim();
  if (!query || assistantThinking) return;

  assistantMessages.push({
    id: `u-${Date.now()}`,
    role: 'user',
    text: query,
  });

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const pushAnswer = () => {
    const reply = generateAssistantReply(query);
    assistantThinking = false;
    assistantMessages.push({
      id: `a-${Date.now()}`,
      role: 'assistant',
      ...reply,
    });
    renderAssistantWidget();
    window.requestAnimationFrame(scrollAssistantToBottom);
  };

  if (prefersReduced) {
    pushAnswer();
    return;
  }

  assistantThinking = true;
  renderAssistantWidget();
  window.requestAnimationFrame(scrollAssistantToBottom);

  window.clearTimeout(assistantReplyTimer);
  assistantReplyTimer = window.setTimeout(pushAnswer, 220);
}

async function handleAssistantAction(actionType, actionTarget) {
  const isCompactViewport = window.innerWidth < 768;

  if (actionType === 'nav' && actionTarget) {
    if (isCompactViewport) setAssistantOpen(false);
    const route = getCurrentRoute();
    if (route.view === 'study') {
      window.location.hash = `#${actionTarget}`;
      window.setTimeout(() => scrollToSection(actionTarget), 50);
    } else {
      history.replaceState(null, '', `#${actionTarget}`);
      scrollToSection(actionTarget);
      updateActiveNavLink(actionTarget);
    }
    return;
  }

  if (actionType === 'study' && actionTarget) {
    if (isCompactViewport) setAssistantOpen(false);
    window.location.hash = `#/study/${actionTarget}`;
    return;
  }

  if (actionType === 'cv') {
    setAssistantOpen(false);
    const cvBackdrop = document.getElementById('cv-sheet-backdrop');
    if (cvBackdrop) {
      cvBackdrop.hidden = false;
      syncBodyLock();
    }
    return;
  }

  if (actionType === 'download-cv') {
    downloadCvSummary();
    return;
  }

  if (actionType === 'copy-email') {
    const emailChannel = PORTFOLIO.contact.channels.find((c) => c.id === 'email');
    const email = emailChannel ? emailChannel.value : '';
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      showToast('Email address copied to clipboard');
    } catch {
      window.location.href = `mailto:${email}`;
    }
    return;
  }

  if (actionType === 'media') {
    setAssistantOpen(false);
    mediaManagerOpen = true;
    renderApp();
    return;
  }

  if (actionType === 'toggle-bg') {
    bgMotionEnabled = !bgMotionEnabled;
    interactiveBg.setEnabled(bgMotionEnabled);
    const toggleBgBtn = document.getElementById('toggle-bg-motion');
    if (toggleBgBtn) {
      toggleBgBtn.textContent = bgMotionEnabled
        ? 'INTERACTIVE GRID: ON'
        : 'INTERACTIVE GRID: OFF';
    }
    showToast(
      bgMotionEnabled
        ? 'Interactive coordinate grid enabled'
        : 'Static editorial grid enabled'
    );
  }
}

function renderAssistantWidget() {
  const lastAssistantIdx = assistantMessages.reduce(
    (acc, msg, idx) => (msg.role === 'assistant' ? idx : acc),
    -1
  );

  const messagesHtml = assistantMessages
    .map((msg, idx) => {
      if (msg.role === 'user') {
        return `
          <div class="assistant-msg assistant-msg--user">
            <div class="assistant-msg__meta">YOU</div>
            <div class="assistant-msg__bubble">${escapeHtml(msg.text)}</div>
          </div>
        `;
      }

      const bulletsHtml =
        msg.bullets && msg.bullets.length
          ? `<ul class="assistant-msg__list">${msg.bullets
              .map((b) => `<li>${escapeHtml(b)}</li>`)
              .join('')}</ul>`
          : '';

      const actionsHtml =
        msg.actions && msg.actions.length
          ? `<div class="assistant-msg__actions">${msg.actions
              .map(
                (a) => `
              <button
                type="button"
                class="assistant-action-btn"
                data-assistant-action="${escapeHtml(a.type)}"
                data-assistant-target="${escapeHtml(a.target || '')}"
              >${escapeHtml(a.label)}</button>`
              )
              .join('')}</div>`
          : '';

      const followUpsHtml =
        idx === lastAssistantIdx &&
        !assistantThinking &&
        msg.followUps &&
        msg.followUps.length
          ? `<div class="assistant-prompts" aria-label="Suggested questions">${msg.followUps
              .map(
                (q) => `
              <button
                type="button"
                class="assistant-prompt-chip"
                data-assistant-prompt="${escapeHtml(q)}"
              >${escapeHtml(q)}</button>`
              )
              .join('')}</div>`
          : '';

      return `
        <div class="assistant-msg assistant-msg--bot">
          <div class="assistant-msg__meta">ASSISTANT</div>
          <div class="assistant-msg__body">
            <p>${escapeHtml(msg.answer)}</p>
            ${bulletsHtml}
            ${actionsHtml}
          </div>
          ${followUpsHtml}
        </div>
      `;
    })
    .join('');

  const thinkingHtml = assistantThinking
    ? `
      <div class="assistant-msg assistant-msg--bot assistant-msg--thinking">
        <div class="assistant-msg__meta">ASSISTANT</div>
        <div class="assistant-msg__body">
          <p class="assistant-thinking-line">ANALYZING QUERY &middot;&middot;&middot;</p>
        </div>
      </div>
    `
    : '';

  assistantRoot.innerHTML = `
    <div class="assistant-shell ${assistantOpen ? 'is-open' : ''}">
      <section
        class="assistant-panel"
        id="assistant-panel"
        role="dialog"
        aria-label="Portfolio AI Assistant"
        aria-hidden="${!assistantOpen}"
        ${assistantOpen ? '' : 'hidden'}
      >
        <header class="assistant-header">
          <div>
            <div class="assistant-header__folio">AI &middot; PORTFOLIO ASSISTANT</div>
            <h2 class="assistant-header__title">Ask About Cynthia</h2>
          </div>
          <div class="assistant-header__controls">
            <button type="button" class="assistant-header__btn" id="assistant-reset" title="Clear conversation">
              RESET
            </button>
            <button type="button" class="assistant-header__btn" id="assistant-close" aria-label="Close AI assistant">
              CLOSE &times;
            </button>
          </div>
        </header>

        <div class="assistant-messages" id="assistant-messages" aria-live="polite">
          ${messagesHtml}
          ${thinkingHtml}
        </div>

        <form class="assistant-form" id="assistant-form" autocomplete="off">
          <label for="assistant-input" class="sr-only">Ask a question about Emenalo Amarachi Cynthia</label>
          <input
            type="text"
            id="assistant-input"
            class="assistant-input"
            placeholder="Ask about skills, projects, CV..."
            maxlength="240"
            ${assistantThinking ? 'disabled' : ''}
          />
          <button
            type="submit"
            class="assistant-send"
            aria-label="Send question"
            ${assistantThinking ? 'disabled' : ''}
          >
            SEND
          </button>
        </form>
      </section>

      <button
        type="button"
        class="assistant-launcher"
        id="assistant-launcher"
        aria-expanded="${assistantOpen ? 'true' : 'false'}"
        aria-controls="assistant-panel"
        aria-label="${assistantOpen ? 'Close Portfolio AI Assistant' : 'Open Portfolio AI Assistant'}"
      >
        <span class="assistant-launcher__mark" aria-hidden="true">${assistantOpen ? '&times;' : '+'}</span>
        <span class="assistant-launcher__label">${assistantOpen ? 'CLOSE' : 'AI ASSISTANT'}</span>
      </button>
    </div>
  `;

  // Bind assistant controls
  const launcher = document.getElementById('assistant-launcher');
  const closeBtn = document.getElementById('assistant-close');
  const resetBtn = document.getElementById('assistant-reset');
  const form = document.getElementById('assistant-form');
  const input = document.getElementById('assistant-input');

  if (launcher) {
    launcher.addEventListener('click', () => setAssistantOpen(!assistantOpen));
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', () => setAssistantOpen(false));
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      window.clearTimeout(assistantReplyTimer);
      assistantThinking = false;
      assistantMessages = createInitialAssistantMessages();
      renderAssistantWidget();
      window.requestAnimationFrame(scrollAssistantToBottom);
    });
  }
  if (form && input) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      input.value = '';
      submitAssistantQuery(val);
    });
  }

  assistantRoot.querySelectorAll('[data-assistant-prompt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const prompt = btn.getAttribute('data-assistant-prompt');
      if (prompt) submitAssistantQuery(prompt);
    });
  });

  assistantRoot.querySelectorAll('[data-assistant-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-assistant-action');
      const target = btn.getAttribute('data-assistant-target');
      handleAssistantAction(type, target);
    });
  });
}

// Hydrate stored browser uploads before initial render
async function bootstrap() {
  storedMedia = await loadAllStoredMedia();
  renderApp();
  renderAssistantWidget();
}

bootstrap();
