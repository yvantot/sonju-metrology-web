/**
 * Public Application Bootstrapper (index.html)
 *
 * Wires configuration, Supabase/Demo repository, navigation, dynamic sections,
 * RFQ/Newsletter forms, and the floating FAQ Bot cleanly at the application edge.
 */

import { SUPABASE_CONFIG, isSupabaseConfigured } from './config.js';
import { createSupabaseClient } from './services/supabaseClient.js';
import { createRepository } from './data/repository.js';
import { initNavigation } from './modules/navigation.js';
import { initForms } from './modules/formsController.js';
import { initFaqBot } from './modules/faqBotUI.js';
import {
  initAdvantagesTabs,
  initCapabilitiesExplorer,
  initCertLightbox,
  initMilestones,
  renderBenefits,
  renderBusinessHours,
  renderCompliance,
  renderCoreValues,
  renderFaqAccordion,
  renderServices,
  renderTeamDirectory,
} from './modules/sectionsRenderer.js';

function updateDatabaseModePill(mode) {
  const pill = document.getElementById('db-mode-pill');
  if (!pill) return;

  if (mode === 'supabase') {
    pill.classList.add('db-mode-pill--live');
    pill.innerHTML = '<span class="db-mode-pill__dot" aria-hidden="true"></span><span>PostgreSQL Live</span>';
    pill.title = 'Connected to Supabase (PostgreSQL) — Open Admin Portal';
  } else {
    pill.classList.remove('db-mode-pill--live');
    pill.innerHTML = '<span class="db-mode-pill__dot" aria-hidden="true"></span><span>Demo DB · Admin</span>';
    pill.title = 'Running in Local Demo Mode (configure js/config.js for Supabase) — Open Admin Portal';
  }
}

async function bootstrap() {
  initNavigation();
  initCertLightbox();
  renderCoreValues();
  renderBenefits();
  renderCompliance();
  renderBusinessHours();

  const supabaseClient = isSupabaseConfigured(SUPABASE_CONFIG)
    ? createSupabaseClient(SUPABASE_CONFIG)
    : null;
  const repository = createRepository({ supabaseClient });
  updateDatabaseModePill(repository.mode);

  const prefs = repository.getPreferences();
  const forms = initForms({ repository });

  initAdvantagesTabs({
    initialTab: prefs.advantageTab,
    onTabChange: (tabId) => {
      prefs.advantageTab = tabId;
      repository.savePreferences(prefs);
    },
  });

  let catalog;
  try {
    catalog = await repository.getPublicCatalog();
  } catch (error) {
    console.error('Failed to load catalog from Supabase; falling back to local demo data:', error);
    const fallbackRepo = createRepository({ supabaseClient: null });
    catalog = await fallbackRepo.getPublicCatalog();
  }

  renderServices(catalog.services, {
    onSelectService: (serviceTitle) => forms.preselectService(serviceTitle),
  });

  initMilestones(catalog.milestones, {
    initialEra: prefs.milestoneEra,
    onEraChange: (era) => {
      prefs.milestoneEra = era;
      repository.savePreferences(prefs);
    },
  });

  renderTeamDirectory(catalog.team);

  initCapabilitiesExplorer(catalog.capabilities, {
    initialDiscipline: prefs.capabilityDiscipline,
    initialNewOnly: prefs.capabilityNewOnly,
    onFilterChange: (state) => {
      prefs.capabilityDiscipline = state.discipline;
      prefs.capabilityNewOnly = state.newOnly;
      repository.savePreferences(prefs);
    },
    onAddInstrumentToRfq: (instrumentName) => forms.addInstrument(instrumentName),
  });

  renderFaqAccordion(catalog.faqs);

  initFaqBot({
    getFaqs: () => catalog.faqs,
  });

  const openBotBtn = document.getElementById('open-faq-bot-inline');
  if (openBotBtn) {
    openBotBtn.addEventListener('click', () => {
      document.getElementById('faq-bot-launcher')?.click();
    });
  }
}

bootstrap();
