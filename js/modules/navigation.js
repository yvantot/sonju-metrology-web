/**
 * Accessible Navigation Controller
 *
 * Handles desktop dropdown menus (Company, Our Team, Services), mobile drawer,
 * Escape-key dismissal, outside-click closing, and clean link closing.
 */

export function initNavigation() {
  const nav = document.getElementById('primary-nav');
  const toggleBtn = document.getElementById('nav-toggle');
  if (!nav || !toggleBtn) return;

  const dropdownItems = Array.from(nav.querySelectorAll('.nav__item--has-dropdown'));

  function closeAllDropdowns(except = null) {
    for (const item of dropdownItems) {
      if (item === except) continue;
      item.classList.remove('is-open');
      const trigger = item.querySelector('.nav__trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    }
  }

  function setMobileOpen(isOpen) {
    nav.classList.toggle('is-mobile-open', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  toggleBtn.addEventListener('click', () => {
    const currentlyOpen = nav.classList.contains('is-mobile-open');
    setMobileOpen(!currentlyOpen);
  });

  for (const item of dropdownItems) {
    const trigger = item.querySelector('.nav__trigger');
    if (!trigger) continue;

    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      const willOpen = !item.classList.contains('is-open');
      closeAllDropdowns(item);
      item.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  }

  // Close menus whenever a section link is clicked
  nav.addEventListener('click', (event) => {
    const anchor = event.target.closest('a[href]');
    if (!anchor) return;
    closeAllDropdowns();
    setMobileOpen(false);
  });

  document.addEventListener('click', (event) => {
    if (!nav.contains(event.target) && !toggleBtn.contains(event.target)) {
      closeAllDropdowns();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeAllDropdowns();
      setMobileOpen(false);
    }
  });
}
