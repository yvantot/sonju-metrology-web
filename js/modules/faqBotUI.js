/**
 * Floating FAQ Bot Widget Controller ("SONJU MetroBot")
 *
 * Connects the pure faqBotEngine to the bottom-right chat panel.
 * Supports quick-reply chips, natural English & Taglish questions, and direct
 * navigation to the RFQ form or Calibration Capabilities explorer.
 */

import { answerFaqQuery } from './faqBotEngine.js';
import { escapeHtml } from '../utils/dom.js';

const QUICK_PROMPTS = [
  { label: 'Services offered', query: 'What services does SONJU offer?' },
  { label: 'ISO 17025 Accreditation', query: 'Is SONJU accredited to ISO/IEC 17025:2017?' },
  { label: 'Calibration Scope', query: 'What instruments and calibration disciplines do you cover?' },
  { label: 'Onsite & Pick-up', query: 'Do you offer onsite calibration or pick-up and delivery?' },
  { label: 'Location & Hours', query: 'Where is SONJU located and what are your business hours?' },
  { label: 'Request Quotation', query: 'How do I request a calibration quotation?' },
];

export function initFaqBot({ getFaqs }) {
  const launcher = document.getElementById('faq-bot-launcher');
  const panel = document.getElementById('faq-bot-panel');
  const closeBtn = document.getElementById('faq-bot-close');
  const messagesEl = document.getElementById('faq-bot-messages');
  const chipsEl = document.getElementById('faq-bot-chips');
  const form = document.getElementById('faq-bot-form');
  const input = document.getElementById('faq-bot-input');

  if (!launcher || !panel || !messagesEl || !chipsEl || !form || !input) return null;

  let initialized = false;

  function scrollToLatest() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function appendMessage({ role, text, category = '', ctaTarget = null }) {
    const bubble = document.createElement('div');
    bubble.className = `bot-msg bot-msg--${role}`;

    const parts = [];
    if (role === 'bot' && category) {
      parts.push(`<span class="bot-msg__meta">${escapeHtml(category)}</span>`);
    }
    parts.push(`<span>${escapeHtml(text)}</span>`);

    if (ctaTarget) {
      const label =
        ctaTarget === '#rfq-form'
          ? 'Open Request for Quotation Form →'
          : ctaTarget === '#capabilities'
            ? 'Browse Calibration Capabilities →'
            : 'View Location & Directions →';
      parts.push(
        `<div><a class="bot-msg__action" href="${escapeHtml(ctaTarget)}">${escapeHtml(label)}</a></div>`
      );
    }

    bubble.innerHTML = parts.join('');
    messagesEl.appendChild(bubble);
    scrollToLatest();
  }

  function renderChips() {
    chipsEl.innerHTML = QUICK_PROMPTS.map(
      (chip) =>
        `<button type="button" class="faq-chip" data-query="${escapeHtml(chip.query)}">${escapeHtml(chip.label)}</button>`
    ).join('');
  }

  function openPanel() {
    panel.hidden = false;
    launcher.setAttribute('aria-expanded', 'true');
    if (!initialized) {
      initialized = true;
      renderChips();
      appendMessage({
        role: 'bot',
        category: 'SONJU MetroBot',
        text: 'Hi! Ask me about SONJU’s ISO/IEC 17025:2017 accreditation, calibration instruments, onsite or pick-up service, location, or how to request a quotation (English or Taglish).',
      });
    }
    input.focus();
  }

  function closePanel() {
    panel.hidden = true;
    launcher.setAttribute('aria-expanded', 'false');
    launcher.focus();
  }

  function handleUserQuestion(rawText) {
    const text = String(rawText || '').trim();
    if (!text) return;

    appendMessage({ role: 'user', text });
    const response = answerFaqQuery(text, getFaqs());
    appendMessage({
      role: 'bot',
      category: response.category,
      text: response.answer,
      ctaTarget: response.ctaTarget,
    });
  }

  launcher.addEventListener('click', () => {
    if (panel.hidden) {
      openPanel();
    } else {
      closePanel();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closePanel);
  }

  chipsEl.addEventListener('click', (event) => {
    const chip = event.target.closest('.faq-chip');
    if (!chip) return;
    handleUserQuestion(chip.dataset.query || '');
  });

  messagesEl.addEventListener('click', (event) => {
    const link = event.target.closest('.bot-msg__action');
    if (!link) return;
    panel.hidden = true;
    launcher.setAttribute('aria-expanded', 'false');
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const query = input.value;
    input.value = '';
    handleUserQuestion(query);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) {
      closePanel();
    }
  });

  return { openPanel, closePanel, handleUserQuestion };
}
