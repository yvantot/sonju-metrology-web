/**
 * Public Forms Controller (RFQ / Inquiry Form & Newsletter Subscribe Form)
 *
 * Manages selected calibration instruments chips, boundary validation,
 * Supabase/Demo submission, and accessible user feedback.
 */

import { escapeHtml } from '../utils/dom.js';

export function initForms({ repository }) {
  const rfqForm = document.getElementById('rfq-form');
  const rfqFeedback = document.getElementById('rfq-feedback');
  const selectedListEl = document.getElementById('selected-instruments');
  const serviceSelect = document.getElementById('rfq-service');

  const subForm = document.getElementById('subscribe-form');
  const subFeedback = document.getElementById('subscribe-feedback');

  const selectedInstruments = new Set();

  function renderSelectedInstruments() {
    if (!selectedListEl) return;
    if (selectedInstruments.size === 0) {
      selectedListEl.innerHTML =
        '<span class="field__hint">Tip: Click "+ Add to RFQ" on any instrument in Calibration Capabilities to attach it here.</span>';
      return;
    }

    selectedListEl.innerHTML = Array.from(selectedInstruments)
      .map(
        (name) => `
        <span class="instrument-chip">
          <span>${escapeHtml(name)}</span>
          <button type="button" aria-label="Remove ${escapeHtml(name)}" data-remove-instrument="${escapeHtml(name)}">×</button>
        </span>
      `
      )
      .join('');
  }

  function addInstrument(name) {
    if (!name) return;
    selectedInstruments.add(name);
    renderSelectedInstruments();
    if (rfqForm) {
      rfqForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function preselectService(serviceName) {
    if (serviceSelect && serviceName) {
      serviceSelect.value = serviceName;
    }
    if (rfqForm) {
      rfqForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const nameInput = document.getElementById('rfq-name');
      if (nameInput) nameInput.focus();
    }
  }

  if (selectedListEl) {
    selectedListEl.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-remove-instrument]');
      if (!btn) return;
      selectedInstruments.delete(btn.dataset.removeInstrument);
      renderSelectedInstruments();
    });
    renderSelectedInstruments();
  }

  if (rfqForm && rfqFeedback) {
    rfqForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      rfqFeedback.className = 'form-feedback';
      rfqFeedback.textContent = '';

      const submitBtn = rfqForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      const formData = new FormData(rfqForm);
      const payload = {
        full_name: formData.get('full_name'),
        company: formData.get('company'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        service_type: formData.get('service_type'),
        instruments: Array.from(selectedInstruments),
        message: formData.get('message'),
      };

      try {
        const saved = await repository.submitInquiry(payload);
        rfqFeedback.className = 'form-feedback form-feedback--success';
        rfqFeedback.textContent = `Request submitted! Reference code: ${saved.reference_code}. Our Service Counselors will contact you shortly.`;
        rfqForm.reset();
        selectedInstruments.clear();
        renderSelectedInstruments();
      } catch (error) {
        rfqFeedback.className = 'form-feedback form-feedback--error';
        rfqFeedback.textContent = error.message || 'Unable to submit your request. Please try again.';
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  if (subForm && subFeedback) {
    subForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      subFeedback.className = 'form-feedback';
      subFeedback.textContent = '';

      const emailInput = document.getElementById('subscribe-email');
      const submitBtn = subForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        const result = await repository.subscribeNewsletter(emailInput?.value || '');
        subFeedback.className = 'form-feedback form-feedback--success';
        subFeedback.textContent = result.alreadySubscribed
          ? `${result.email} is already subscribed to SONJU updates.`
          : `Subscribed ${result.email} to SONJU Metrology Solutions updates!`;
        subForm.reset();
      } catch (error) {
        subFeedback.className = 'form-feedback form-feedback--error';
        subFeedback.textContent = error.message || 'Subscription failed. Please check your email.';
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  return { addInstrument, preselectService };
}
