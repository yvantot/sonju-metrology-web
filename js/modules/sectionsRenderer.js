/**
 * Public Sections Renderer
 *
 * Cleanly renders all data-driven page sections (Values, Milestones, Team,
 * Admin Team, Benefits & Wellness, Services, Advantages, Calibration
 * Capabilities, Compliance, On-Page FAQs, and Business Hours).
 */

import {
  BENEFITS_AND_WELLNESS,
  COMPLIANCE_PILLARS,
  CORE_VALUES,
  SERVICE_ADVANTAGES,
} from '../data/seedData.js';
import { countByDiscipline, filterCapabilities } from './capabilitiesFilter.js';
import { getBusinessHoursStatus } from './businessHours.js';
import { escapeHtml, getInitials } from '../utils/dom.js';

const VALUE_ICONS = {
  shield:
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  target:
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
  heart:
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
  award:
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.5 12.9 17 22l-5-3-5 3 1.5-9.1"/></svg>',
  crosshair:
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/></svg>',
  scale:
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3v18M5 7h14M6 7l-3 7h6L6 7zm12 0-3 7h6l-3-7z"/></svg>',
};

const DISCIPLINE_TABS = [
  { id: 'all', label: 'All Disciplines' },
  { id: 'dimensional', label: 'Dimensional' },
  { id: 'electrical', label: 'Electrical' },
  { id: 'industrial', label: 'Industrial' },
  { id: 'temperature', label: 'Temperature' },
  { id: 'radio-frequency', label: 'Radio Frequency' },
  { id: 'other', label: 'Other Capabilities' },
];

export function renderCoreValues() {
  const container = document.getElementById('values-grid');
  if (!container) return;

  container.innerHTML = CORE_VALUES.map(
    (val) => `
      <article class="value-card">
        <div class="value-card__icon">${VALUE_ICONS[val.icon] || VALUE_ICONS.shield}</div>
        <h3 class="value-card__title">${escapeHtml(val.title)}</h3>
        <p class="value-card__desc">${escapeHtml(val.description)}</p>
      </article>
    `
  ).join('');
}

export function renderBenefits() {
  const container = document.getElementById('benefits-grid');
  if (!container) return;

  container.innerHTML = BENEFITS_AND_WELLNESS.map(
    (item) => `
      <article class="benefit-card">
        <div class="benefit-card__top">
          <span class="benefit-card__tag">${escapeHtml(item.tag)}</span>
          <span class="badge badge--accent">Active Program</span>
        </div>
        <h3 class="benefit-card__title">${escapeHtml(item.title)}</h3>
        <p class="benefit-card__desc">${escapeHtml(item.description)}</p>
      </article>
    `
  ).join('');
}

export function renderCompliance() {
  const container = document.getElementById('compliance-grid');
  if (!container) return;

  container.innerHTML = COMPLIANCE_PILLARS.map(
    (pillar) => `
      <article class="compliance-card">
        <span class="compliance-card__code">${escapeHtml(pillar.code)}</span>
        <h3 class="compliance-card__title">${escapeHtml(pillar.title)}</h3>
        <p class="compliance-card__desc">${escapeHtml(pillar.description)}</p>
      </article>
    `
  ).join('');
}

export function renderServices(services, { onSelectService } = {}) {
  const container = document.getElementById('services-grid');
  if (!container) return;

  container.innerHTML = services
    .map(
      (svc) => `
      <article class="service-card">
        ${
          svc.image_url
            ? `<div class="service-card__media"><img src="${escapeHtml(svc.image_url)}" alt="${escapeHtml(svc.title)} at SONJU Metrology Solutions" loading="lazy"></div>`
            : ''
        }
        <div class="service-card__body">
          <div class="service-card__head">
            <span class="service-card__code">${escapeHtml(svc.code)}</span>
            <h3 class="service-card__title">${escapeHtml(svc.title)}</h3>
          </div>
          <p class="service-card__summary">${escapeHtml(svc.summary)}</p>
          <ul class="service-card__list">
            ${(svc.highlights || [])
              .map(
                (line) =>
                  `<li><span class="service-card__check" aria-hidden="true">✓</span><span>${escapeHtml(line)}</span></li>`
              )
              .join('')}
          </ul>
          <div class="service-card__footer">
            <button
              type="button"
              class="btn btn--outline btn--sm"
              data-request-service="${escapeHtml(svc.title)}"
            >
              Request ${escapeHtml(svc.title)} Quote →
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  container.onclick = (event) => {
    const btn = event.target.closest('[data-request-service]');
    if (!btn || typeof onSelectService !== 'function') return;
    onSelectService(btn.dataset.requestService);
  };
}

export function initAdvantagesTabs({ initialTab = 'operational-efficiency', onTabChange } = {}) {
  const tabsEl = document.getElementById('advantages-tabs');
  const panelEl = document.getElementById('advantage-panel');
  if (!tabsEl || !panelEl) return;

  let activeId = SERVICE_ADVANTAGES.some((a) => a.id === initialTab)
    ? initialTab
    : SERVICE_ADVANTAGES[0].id;

  function render() {
    tabsEl.innerHTML = SERVICE_ADVANTAGES.map(
      (group) => `
        <button
          type="button"
          role="tab"
          aria-selected="${group.id === activeId}"
          class="adv-tab ${group.id === activeId ? 'is-active' : ''}"
          data-adv-id="${escapeHtml(group.id)}"
        >
          ${escapeHtml(group.label)}
        </button>
      `
    ).join('');

    const active = SERVICE_ADVANTAGES.find((g) => g.id === activeId) || SERVICE_ADVANTAGES[0];
    panelEl.innerHTML = `
      <div class="advantage-panel__intro">
        <h3>${escapeHtml(active.label)}</h3>
        <p>${escapeHtml(active.subtitle)}</p>
      </div>
      <div class="advantage-items">
        ${active.items
          .map(
            (item) => `
          <div class="advantage-item">
            <div class="advantage-item__num">${escapeHtml(item.code)}</div>
            <div class="advantage-item__title">${escapeHtml(item.title)}</div>
            <p class="advantage-item__desc">${escapeHtml(item.description)}</p>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  }

  tabsEl.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-adv-id]');
    if (!btn) return;
    activeId = btn.dataset.advId;
    render();
    if (typeof onTabChange === 'function') onTabChange(activeId);
  });

  render();
}

export function initMilestones(milestones, { initialEra = 'all', onEraChange } = {}) {
  const filtersEl = document.getElementById('milestone-filters');
  const gridEl = document.getElementById('milestones-timeline');
  if (!filtersEl || !gridEl) return;

  const eras = [
    { id: 'all', label: 'All Years (2009–2026)' },
    { id: '2009-2014', label: '2009–2014 · Foundation' },
    { id: '2016-2022', label: '2016–2022 · Modernization' },
    { id: '2023-2026', label: '2023–2026 · Nationwide Growth' },
  ];

  let activeEra = eras.some((e) => e.id === initialEra) ? initialEra : 'all';

  function render() {
    filtersEl.innerHTML = eras
      .map(
        (era) => `
        <button
          type="button"
          class="filter-pill ${era.id === activeEra ? 'is-active' : ''}"
          data-era="${escapeHtml(era.id)}"
        >
          ${escapeHtml(era.label)}
        </button>
      `
      )
      .join('');

    const visible =
      activeEra === 'all'
        ? milestones
        : milestones.filter((item) => item.era === activeEra);

    gridEl.innerHTML = visible
      .map(
        (ms) => `
        <article class="milestone-card">
          <div class="milestone-card__head">
            <span class="milestone-card__year">${escapeHtml(ms.year)}</span>
            <span class="badge badge--grey mono">${escapeHtml(ms.era)}</span>
          </div>
          <h3 class="milestone-card__title">${escapeHtml(ms.title)}</h3>
          <ul class="milestone-card__list">
            ${(ms.highlights || []).map((line) => `<li>${escapeHtml(line)}</li>`).join('')}
          </ul>
        </article>
      `
      )
      .join('');
  }

  filtersEl.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-era]');
    if (!btn) return;
    activeEra = btn.dataset.era;
    render();
    if (typeof onEraChange === 'function') onEraChange(activeEra);
  });

  render();
}

export function renderTeamDirectory(teamMembers) {
  const executiveEl = document.getElementById('team-executive-grid');
  const adminLeadEl = document.getElementById('admin-leadership-grid');
  const adminAssistEl = document.getElementById('admin-assistants-grid');
  const counselorsEl = document.getElementById('service-counselors-grid');

  const renderCards = (members) =>
    members
      .map(
        (m) => `
      <article class="team-card">
        <div class="team-card__avatar">
          ${
            m.photo_url
              ? `<img src="${escapeHtml(m.photo_url)}" alt="Portrait of ${escapeHtml(m.full_name)}" loading="lazy">`
              : `<span aria-hidden="true">${escapeHtml(getInitials(m.full_name))}</span>`
          }
        </div>
        <div>
          <h4 class="team-card__name">${escapeHtml(m.full_name)}</h4>
          <div class="team-card__role">${escapeHtml(m.role)}</div>
          ${m.bio ? `<p class="team-card__bio">${escapeHtml(m.bio)}</p>` : ''}
        </div>
      </article>
    `
      )
      .join('');

  if (executiveEl) {
    executiveEl.innerHTML = renderCards(teamMembers.filter((m) => m.department === 'executive'));
  }
  if (adminLeadEl) {
    adminLeadEl.innerHTML = renderCards(
      teamMembers.filter((m) => m.department === 'admin-leadership')
    );
  }
  if (adminAssistEl) {
    adminAssistEl.innerHTML = renderCards(
      teamMembers.filter((m) => m.department === 'admin-assistants')
    );
  }
  if (counselorsEl) {
    counselorsEl.innerHTML = renderCards(
      teamMembers.filter((m) => m.department === 'service-counselors')
    );
  }
}

export function initCapabilitiesExplorer(
  capabilities,
  {
    initialDiscipline = 'all',
    initialNewOnly = false,
    onFilterChange,
    onAddInstrumentToRfq,
  } = {}
) {
  const tabsEl = document.getElementById('capability-tabs');
  const searchEl = document.getElementById('capability-search');
  const newOnlyEl = document.getElementById('capability-new-only');
  const countEl = document.getElementById('capability-count');
  const gridEl = document.getElementById('capabilities-grid');

  if (!tabsEl || !searchEl || !newOnlyEl || !countEl || !gridEl) return;

  const counts = countByDiscipline(capabilities);
  let state = {
    discipline: DISCIPLINE_TABS.some((t) => t.id === initialDiscipline)
      ? initialDiscipline
      : 'all',
    query: '',
    newOnly: Boolean(initialNewOnly),
  };

  newOnlyEl.checked = state.newOnly;

  function render() {
    tabsEl.innerHTML = DISCIPLINE_TABS.map(
      (tab) => `
        <button
          type="button"
          class="filter-pill ${tab.id === state.discipline ? 'is-active' : ''}"
          data-discipline="${escapeHtml(tab.id)}"
        >
          ${escapeHtml(tab.label)} <span class="mono">(${counts[tab.id] || 0})</span>
        </button>
      `
    ).join('');

    const matches = filterCapabilities(capabilities, state);
    countEl.textContent =
      matches.length === 1
        ? 'Showing 1 instrument'
        : `Showing ${matches.length} instruments`;

    if (matches.length === 0) {
      gridEl.innerHTML = `
        <div class="empty-state">
          <p><strong>No matching instruments found.</strong></p>
          <p>Try a broader keyword or contact our Service Counselors to confirm custom scope availability.</p>
        </div>
      `;
      return;
    }

    gridEl.innerHTML = matches
      .map(
        (item) => `
        <article class="capability-card ${item.is_new ? 'capability-card--new' : ''}">
          <div class="capability-card__top">
            <span class="capability-card__discipline">${escapeHtml(item.discipline_label)}</span>
            ${item.is_new ? '<span class="badge badge--new">New</span>' : ''}
          </div>
          <h3 class="capability-card__name">${escapeHtml(item.instrument_name)}</h3>
          ${item.notes ? `<p class="capability-card__notes">${escapeHtml(item.notes)}</p>` : ''}
          <div class="capability-card__actions">
            <button
              type="button"
              class="btn btn--outline btn--sm"
              data-add-instrument="${escapeHtml(item.instrument_name)}"
            >
              + Add to RFQ
            </button>
          </div>
        </article>
      `
      )
      .join('');
  }

  tabsEl.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-discipline]');
    if (!btn) return;
    state.discipline = btn.dataset.discipline;
    render();
    if (typeof onFilterChange === 'function') onFilterChange(state);
  });

  searchEl.addEventListener('input', () => {
    state.query = searchEl.value;
    render();
  });

  newOnlyEl.addEventListener('change', () => {
    state.newOnly = newOnlyEl.checked;
    render();
    if (typeof onFilterChange === 'function') onFilterChange(state);
  });

  gridEl.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-add-instrument]');
    if (!btn || typeof onAddInstrumentToRfq !== 'function') return;
    onAddInstrumentToRfq(btn.dataset.addInstrument);
  });

  render();
}

export function renderFaqAccordion(faqs) {
  const listEl = document.getElementById('faq-accordion-list');
  if (!listEl) return;

  listEl.innerHTML = faqs
    .map(
      (faq, index) => `
      <details class="faq-item" ${index === 0 ? 'open' : ''}>
        <summary>${escapeHtml(faq.question)}</summary>
        <div class="faq-item__body">${escapeHtml(faq.answer)}</div>
      </details>
    `
    )
    .join('');
}

export function renderBusinessHours() {
  const statusEl = document.getElementById('business-hours-status');
  const scheduleEl = document.getElementById('business-hours-schedule');
  if (!statusEl || !scheduleEl) return;

  const info = getBusinessHoursStatus(new Date());
  statusEl.className = `hours-box__status ${info.isOpen ? 'hours-box__status--open' : ''}`;
  statusEl.innerHTML = `<span class="hours-box__dot" aria-hidden="true"></span><span>${escapeHtml(info.statusLabel)}</span>`;
  scheduleEl.textContent = info.detailLabel;
}

export function initCertLightbox() {
  const lightbox = document.getElementById('cert-lightbox');
  const titleEl = document.getElementById('cert-lightbox-title');
  const imgEl = document.getElementById('cert-lightbox-img');
  const closeBtn = document.getElementById('cert-lightbox-close');
  if (!lightbox || !titleEl || !imgEl || !closeBtn) return;

  function open(src, title) {
    imgEl.src = src;
    imgEl.alt = title;
    titleEl.textContent = title;
    lightbox.hidden = false;
    closeBtn.focus();
  }

  function close() {
    lightbox.hidden = true;
    imgEl.src = '';
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-cert-src]');
    if (trigger) {
      open(trigger.dataset.certSrc, trigger.dataset.certTitle || 'Certificate Preview');
      return;
    }
    if (event.target === lightbox) {
      close();
    }
  });

  closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !lightbox.hidden) close();
  });
}
