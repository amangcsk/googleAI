/**
 * Shared navigation behaviour for index.html and gemini.html
 * - highlights where you are (page or section) in the top nav
 * - remembers the large-text preference across both pages
 * - back-to-top button, Esc / backdrop click closes any open modal
 */
(function () {
  const LARGE_KEY = 'hub_large_text';
  const root = document.documentElement;

  // Apply saved text size before paint
  if (localStorage.getItem(LARGE_KEY) === '1') root.classList.add('large-text');

  function syncFontButton() {
    const btn = document.getElementById('font-toggle');
    if (!btn) return;
    const on = root.classList.contains('large-text');
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    const label = btn.querySelector('[data-label]');
    if (label) label.textContent = on ? '글자 보통' : '글자 크게';
  }

  function initFontToggle() {
    const btn = document.getElementById('font-toggle');
    if (!btn) return;
    syncFontButton();
    btn.addEventListener('click', () => {
      const on = root.classList.toggle('large-text');
      localStorage.setItem(LARGE_KEY, on ? '1' : '0');
      syncFontButton();
    });
  }

  function initCurrentMarker() {
    const nav = document.querySelector('.site-nav');
    if (!nav) return;
    const page = document.body.getAttribute('data-page');

    // Page-level marker (e.g. the beginner classroom page)
    const pageLink = nav.querySelector(`[data-nav-page="${page}"]`);
    if (pageLink) {
      pageLink.setAttribute('aria-current', 'page');
      return;
    }

    // Section-level marker on the hub page
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    const targets = links
      .map(a => document.getElementById(a.getAttribute('href').slice(1)))
      .filter(Boolean);
    if (!targets.length || !('IntersectionObserver' in window)) return;

    const setCurrent = (id) => {
      links.forEach(a => {
        if (a.getAttribute('href') === '#' + id) {
          if (a.getAttribute('aria-current') === 'location') return;
          a.setAttribute('aria-current', 'location');
          // keep the active item visible in the (mobile) horizontal menu
          // without touching the page's own vertical scroll
          if (nav.scrollWidth > nav.clientWidth) {
            const left = a.offsetLeft - nav.offsetLeft;
            if (left < nav.scrollLeft || left + a.offsetWidth > nav.scrollLeft + nav.clientWidth) {
              nav.scrollLeft = left - 16;
            }
          }
        } else {
          a.removeAttribute('aria-current');
        }
      });
    };

    const visible = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
      // the first target (in document order) that is on screen wins
      const current = targets.find(t => (visible.get(t.id) || 0) > 0);
      if (current) setCurrent(current.id);
      else links.forEach(a => a.removeAttribute('aria-current'));
    }, { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.01] });

    targets.forEach(t => io.observe(t));
  }

  function initToTop() {
    const btn = document.getElementById('to-top');
    if (!btn) return;
    const onScroll = () => btn.classList.toggle('is-visible', window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    btn.addEventListener('click', () => window.scrollTo(0, 0));
  }

  function initModalDismiss() {
    const openModals = () => [...document.querySelectorAll('[id$="-modal"]')]
      .filter(m => !m.classList.contains('hidden'));

    const close = (modal) => {
      const closer = modal.querySelector('[data-action^="close"]');
      if (closer) closer.click();
    };

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') openModals().forEach(close);
    });

    document.addEventListener('click', (e) => {
      const m = e.target;
      if (m && m.id && m.id.endsWith('-modal') && !m.classList.contains('hidden')) close(m);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initFontToggle();
    initCurrentMarker();
    initToTop();
    initModalDismiss();
  });
})();
