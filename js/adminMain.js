/**
 * Admin Portal Bootstrapper (admin.html)
 *
 * Manages SONJU PostgreSQL tables via Supabase REST/Auth when configured,
 * or via Local Demo Mode (localStorage) for instant offline evaluation.
 */

import { SUPABASE_CONFIG, isSupabaseConfigured } from './config.js';
import { createSupabaseClient } from './services/supabaseClient.js';
import { createRepository } from './data/repository.js';
import { ALLOWED_DISCIPLINES, ALLOWED_INQUIRY_STATUSES } from './utils/validators.js';
import { escapeHtml, formatDateTime } from './utils/dom.js';

const SESSION_KEY = 'sonju_admin_demo_signed_in';

async function bootstrapAdmin() {
  const isLive = isSupabaseConfigured(SUPABASE_CONFIG);
  const supabaseClient = isLive ? createSupabaseClient(SUPABASE_CONFIG) : null;
  const repository = createRepository({ supabaseClient });

  const modeBadge = document.getElementById('admin-mode-badge');
  const authSection = document.getElementById('admin-auth-section');
  const dashboardSection = document.getElementById('admin-dashboard-section');
  const authSubtitle = document.getElementById('admin-auth-subtitle');
  const authForm = document.getElementById('admin-auth-form');
  const authFeedback = document.getElementById('admin-auth-feedback');
  const demoBtn = document.getElementById('demo-login-btn');
  const signOutBtn = document.getElementById('admin-signout-btn');
  const resetDemoBtn = document.getElementById('admin-reset-demo-btn');
  const noticeEl = document.getElementById('admin-notice');
  const tabsEl = document.getElementById('admin-tabs');
  const panelEl = document.getElementById('admin-panel');

  const kpiInquiries = document.getElementById('kpi-inquiries');
  const kpiFaqs = document.getElementById('kpi-faqs');
  const kpiCaps = document.getElementById('kpi-capabilities');
  const kpiSubs = document.getElementById('kpi-subscribers');

  let activeTab = 'inquiries';
  let state = {
    inquiries: [],
    faqs: [],
    capabilities: [],
    subscribers: [],
  };

  if (isLive) {
    modeBadge.textContent = 'Supabase PostgreSQL (Live)';
    modeBadge.className = 'badge badge--new';
    authSubtitle.textContent =
      'Sign in with your Supabase Auth staff account to manage PostgreSQL records under Row Level Security.';
    demoBtn.hidden = true;
    resetDemoBtn.hidden = true;
  } else {
    modeBadge.textContent = 'Local Demo Mode (localStorage)';
    modeBadge.className = 'badge badge--grey';
    authSubtitle.textContent =
      'Supabase keys are not yet configured in js/config.js. Enter Demo Admin Mode to test CRUD locally, or configure Supabase for live PostgreSQL.';
    authForm.hidden = true;
    demoBtn.hidden = false;
    resetDemoBtn.hidden = false;
  }

  function showNotice(message, isError = false) {
    noticeEl.hidden = false;
    noticeEl.textContent = message;
    noticeEl.className = isError ? 'form-feedback form-feedback--error' : 'admin-notice';
  }

  function clearNotice() {
    noticeEl.hidden = true;
    noticeEl.textContent = '';
  }

  async function refreshData() {
    try {
      const [inquiries, faqs, capabilities, subscribers] = await Promise.all([
        repository.listInquiries(),
        repository.listFaqs(),
        repository.listCapabilities(),
        repository.listSubscribers(),
      ]);
      state = { inquiries, faqs, capabilities, subscribers };

      kpiInquiries.textContent = String(inquiries.length);
      kpiFaqs.textContent = String(faqs.length);
      kpiCaps.textContent = String(capabilities.length);
      kpiSubs.textContent = String(subscribers.length);

      const warning = repository.getStorageWarning();
      if (warning) showNotice(warning, true);

      renderActiveTab();
    } catch (error) {
      showNotice(error.message || 'Unable to load records from database.', true);
    }
  }

  function renderTabs() {
    const tabs = [
      { id: 'inquiries', label: `Inquiries / RFQs (${state.inquiries.length})` },
      { id: 'faqs', label: `FAQ Bot Entries (${state.faqs.length})` },
      { id: 'capabilities', label: `Capabilities (${state.capabilities.length})` },
      { id: 'subscribers', label: `Subscribers (${state.subscribers.length})` },
    ];
    tabsEl.innerHTML = tabs
      .map(
        (t) => `
        <button
          type="button"
          class="filter-pill ${t.id === activeTab ? 'is-active' : ''}"
          data-admin-tab="${escapeHtml(t.id)}"
        >
          ${escapeHtml(t.label)}
        </button>
      `
      )
      .join('');
  }

  function renderActiveTab() {
    renderTabs();

    if (activeTab === 'inquiries') {
      renderInquiriesPanel();
    } else if (activeTab === 'faqs') {
      renderFaqsPanel();
    } else if (activeTab === 'capabilities') {
      renderCapabilitiesPanel();
    } else {
      renderSubscribersPanel();
    }
  }

  function renderInquiriesPanel() {
    const rows = state.inquiries.length
      ? state.inquiries
          .map(
            (inq) => `
          <tr>
            <td class="mono"><strong>${escapeHtml(inq.reference_code)}</strong><br><span class="field__hint">${escapeHtml(formatDateTime(inq.created_at))}</span></td>
            <td>
              <strong>${escapeHtml(inq.full_name)}</strong>
              ${inq.company ? `<br><span class="field__hint">${escapeHtml(inq.company)}</span>` : ''}
              <br><span class="field__hint">${escapeHtml(inq.email)}${inq.phone ? ` · ${escapeHtml(inq.phone)}` : ''}</span>
            </td>
            <td>
              <span class="badge badge--accent">${escapeHtml(inq.service_type)}</span>
              ${
                inq.instruments?.length
                  ? `<div class="field__hint" style="margin-top:0.35rem;">Instruments: ${escapeHtml(inq.instruments.join(', '))}</div>`
                  : ''
              }
              <p style="margin-top:0.35rem;">${escapeHtml(inq.message)}</p>
            </td>
            <td>
              <select class="status-select" data-inquiry-status="${escapeHtml(inq.id)}" aria-label="Status for ${escapeHtml(inq.reference_code)}">
                ${ALLOWED_INQUIRY_STATUSES.map(
                  (st) =>
                    `<option value="${escapeHtml(st)}" ${inq.status === st ? 'selected' : ''}>${escapeHtml(st)}</option>`
                ).join('')}
              </select>
            </td>
            <td>
              <button type="button" class="btn btn--danger btn--sm" data-delete-inquiry="${escapeHtml(inq.id)}">Delete</button>
            </td>
          </tr>
        `
          )
          .join('')
      : '<tr><td colspan="5">No customer inquiries yet. Submit one from the public RFQ form to see it here.</td></tr>';

    panelEl.innerHTML = `
      <div class="admin-panel__header">
        <div>
          <h2>Quotations & Inquiries</h2>
          <p class="field__hint">Table: <code>public.inquiries</code> — Update triage status or remove closed entries.</p>
        </div>
      </div>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Reference</th>
              <th>Client</th>
              <th>Scope & Message</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  function renderFaqsPanel() {
    const rows = state.faqs
      .map(
        (faq) => `
        <tr>
          <td><span class="badge badge--grey">${escapeHtml(faq.category)}</span></td>
          <td>
            <strong>${escapeHtml(faq.question)}</strong>
            <p class="field__hint" style="margin-top:0.25rem;">${escapeHtml(faq.answer)}</p>
          </td>
          <td class="mono" style="font-size:0.75rem;">${escapeHtml((faq.keywords || []).join(', '))}</td>
          <td>
            <button type="button" class="btn btn--danger btn--sm" data-delete-faq="${escapeHtml(faq.id)}">Delete</button>
          </td>
        </tr>
      `
      )
      .join('');

    panelEl.innerHTML = `
      <div class="admin-panel__header">
        <div>
          <h2>FAQ Bot Knowledge Base</h2>
          <p class="field__hint">Table: <code>public.faqs</code> — Entries here power both the on-page FAQ section and SONJU MetroBot.</p>
        </div>
      </div>
      <form id="admin-add-faq-form" class="admin-inline-form">
        <div class="field">
          <label for="faq-category">Category</label>
          <input id="faq-category" name="category" required placeholder="e.g. Calibration, Logistics, Compliance">
        </div>
        <div class="field">
          <label for="faq-keywords">Keywords (comma-separated)</label>
          <input id="faq-keywords" name="keywords" placeholder="e.g. turnaround, rush, certificate, cebu">
        </div>
        <div class="field admin-inline-form__full">
          <label for="faq-question">Question</label>
          <input id="faq-question" name="question" required placeholder="Enter customer FAQ question">
        </div>
        <div class="field admin-inline-form__full">
          <label for="faq-answer">Answer</label>
          <textarea id="faq-answer" name="answer" required placeholder="Enter clear, accurate answer"></textarea>
        </div>
        <div class="admin-inline-form__full">
          <button type="submit" class="btn btn--primary">Add FAQ Entry</button>
        </div>
      </form>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Question & Answer</th>
              <th>Bot Keywords</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  function renderCapabilitiesPanel() {
    const disciplineOptions = Object.entries(ALLOWED_DISCIPLINES)
      .map(([value, label]) => `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`)
      .join('');

    const rows = state.capabilities
      .map(
        (cap) => `
        <tr>
          <td><span class="badge badge--grey">${escapeHtml(cap.discipline_label)}</span></td>
          <td>
            <strong>${escapeHtml(cap.instrument_name)}</strong>
            ${cap.is_new ? ' <span class="badge badge--new">New</span>' : ''}
          </td>
          <td>${escapeHtml(cap.notes || '—')}</td>
          <td>
            <button type="button" class="btn btn--danger btn--sm" data-delete-cap="${escapeHtml(cap.id)}">Delete</button>
          </td>
        </tr>
      `
      )
      .join('');

    panelEl.innerHTML = `
      <div class="admin-panel__header">
        <div>
          <h2>Calibration Capabilities Scope</h2>
          <p class="field__hint">Table: <code>public.calibration_capabilities</code> — Add new accredited instruments or mark new scope highlights.</p>
        </div>
      </div>
      <form id="admin-add-cap-form" class="admin-inline-form">
        <div class="field">
          <label for="cap-discipline">Discipline</label>
          <select id="cap-discipline" name="discipline">${disciplineOptions}</select>
        </div>
        <div class="field">
          <label for="cap-name">Instrument Name</label>
          <input id="cap-name" name="instrument_name" required placeholder="e.g. Particle Counter">
        </div>
        <div class="field">
          <label for="cap-notes">Technical Notes</label>
          <input id="cap-notes" name="notes" placeholder="e.g. Cleanroom airborne particle counter verification">
        </div>
        <div class="field" style="justify-content:center;">
          <label style="display:flex;align-items:center;gap:0.5rem;">
            <input type="checkbox" name="is_new" style="width:auto;">
            Mark as New Capability
          </label>
        </div>
        <div class="admin-inline-form__full">
          <button type="submit" class="btn btn--primary">Add Instrument</button>
        </div>
      </form>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Discipline</th>
              <th>Instrument</th>
              <th>Notes</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  function renderSubscribersPanel() {
    const rows = state.subscribers.length
      ? state.subscribers
          .map(
            (sub) => `
          <tr>
            <td class="mono">${escapeHtml(sub.email)}</td>
            <td>${escapeHtml(formatDateTime(sub.created_at))}</td>
            <td>
              <button type="button" class="btn btn--danger btn--sm" data-delete-sub="${escapeHtml(sub.id)}">Remove</button>
            </td>
          </tr>
        `
          )
          .join('')
      : '<tr><td colspan="3">No newsletter subscribers yet.</td></tr>';

    panelEl.innerHTML = `
      <div class="admin-panel__header">
        <div>
          <h2>Newsletter Subscribers</h2>
          <p class="field__hint">Table: <code>public.subscribers</code> — Audience subscribed for SONJU symposiums and accreditation updates.</p>
        </div>
      </div>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Subscribed At</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  function enterDashboard() {
    authSection.hidden = true;
    dashboardSection.hidden = false;
    signOutBtn.hidden = false;
    refreshData();
  }

  function leaveDashboard() {
    authSection.hidden = false;
    dashboardSection.hidden = true;
    signOutBtn.hidden = true;
    clearNotice();
  }

  // --- Event Listeners ---

  authForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    authFeedback.className = 'form-feedback';
    authFeedback.textContent = '';

    const data = new FormData(authForm);
    try {
      await supabaseClient.signInWithPassword(data.get('email'), data.get('password'));
      authForm.reset();
      enterDashboard();
    } catch (error) {
      authFeedback.className = 'form-feedback form-feedback--error';
      authFeedback.textContent = error.message || 'Sign-in failed. Verify your Supabase Auth credentials.';
    }
  });

  demoBtn.addEventListener('click', () => {
    sessionStorage.setItem(SESSION_KEY, '1');
    enterDashboard();
  });

  signOutBtn.addEventListener('click', async () => {
    sessionStorage.removeItem(SESSION_KEY);
    if (supabaseClient) {
      await supabaseClient.signOut().catch(() => {});
    }
    leaveDashboard();
  });

  resetDemoBtn.addEventListener('click', () => {
    repository.resetDemoData();
    showNotice('Demo database restored to initial SONJU seed records.');
    refreshData();
  });

  tabsEl.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-admin-tab]');
    if (!btn) return;
    activeTab = btn.dataset.adminTab;
    clearNotice();
    renderActiveTab();
  });

  panelEl.addEventListener('change', async (event) => {
    const select = event.target.closest('[data-inquiry-status]');
    if (!select) return;
    try {
      await repository.updateInquiryStatus(select.dataset.inquiryStatus, select.value);
      showNotice(`Inquiry status updated to "${select.value}".`);
      await refreshData();
    } catch (error) {
      showNotice(error.message || 'Failed to update inquiry status.', true);
    }
  });

  panelEl.addEventListener('click', async (event) => {
    const delInq = event.target.closest('[data-delete-inquiry]');
    if (delInq) {
      await repository.deleteInquiry(delInq.dataset.deleteInquiry);
      showNotice('Inquiry deleted.');
      await refreshData();
      return;
    }

    const delFaq = event.target.closest('[data-delete-faq]');
    if (delFaq) {
      await repository.deleteFaq(delFaq.dataset.deleteFaq);
      showNotice('FAQ entry removed.');
      await refreshData();
      return;
    }

    const delCap = event.target.closest('[data-delete-cap]');
    if (delCap) {
      await repository.deleteCapability(delCap.dataset.deleteCap);
      showNotice('Capability entry removed.');
      await refreshData();
      return;
    }

    const delSub = event.target.closest('[data-delete-sub]');
    if (delSub) {
      await repository.deleteSubscriber(delSub.dataset.deleteSub);
      showNotice('Subscriber removed.');
      await refreshData();
    }
  });

  panelEl.addEventListener('submit', async (event) => {
    if (event.target.id === 'admin-add-faq-form') {
      event.preventDefault();
      const fd = new FormData(event.target);
      try {
        await repository.createFaq({
          category: fd.get('category'),
          question: fd.get('question'),
          answer: fd.get('answer'),
          keywords: fd.get('keywords'),
          is_featured: true,
        });
        showNotice('New FAQ added! SONJU MetroBot will answer this immediately.');
        await refreshData();
      } catch (error) {
        showNotice(error.message || 'Failed to add FAQ.', true);
      }
      return;
    }

    if (event.target.id === 'admin-add-cap-form') {
      event.preventDefault();
      const fd = new FormData(event.target);
      try {
        await repository.createCapability({
          discipline: fd.get('discipline'),
          instrument_name: fd.get('instrument_name'),
          notes: fd.get('notes'),
          is_new: fd.get('is_new') === 'on',
        });
        showNotice('Instrument added to calibration capabilities.');
        await refreshData();
      } catch (error) {
        showNotice(error.message || 'Failed to add instrument.', true);
      }
    }
  });

  if (!isLive && sessionStorage.getItem(SESSION_KEY) === '1') {
    enterDashboard();
  }
}

bootstrapAdmin();
