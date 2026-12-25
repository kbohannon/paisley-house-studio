/* ==========================================================================
   Paisley House Studio LLC — Lightweight Interactions
   ========================================================================== */

(function () {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('phs-theme');
  if (savedTheme === 'lamplit') {
    root.setAttribute('data-theme', 'lamplit');
  }

  // Theme Toggle (Sunlit / Lamplit)
  const themeBtn = document.querySelector('[data-theme-toggle]');
  const updateThemeButton = () => {
    if (!themeBtn) return;
    const isLamplit = root.getAttribute('data-theme') === 'lamplit';
    themeBtn.setAttribute('aria-pressed', String(isLamplit));
    themeBtn.innerHTML = isLamplit
      ? '<span aria-hidden="true">☀</span> Sunlit'
      : '<span aria-hidden="true">☾</span> Lamplit';
  };
  updateThemeButton();

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isLamplit = root.getAttribute('data-theme') === 'lamplit';
      if (isLamplit) {
        root.removeAttribute('data-theme');
        localStorage.setItem('phs-theme', 'sunlit');
      } else {
        root.setAttribute('data-theme', 'lamplit');
        localStorage.setItem('phs-theme', 'lamplit');
      }
      updateThemeButton();
    });
  }

  // Mobile Menu Toggle
  const menuBtn = document.querySelector('[data-menu-toggle]');
  const navLinks = document.querySelector('[data-nav-links]');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // App Category Filter
  const filterBtns = document.querySelectorAll('[data-filter]');
  const appCards = document.querySelectorAll('[data-category]');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      appCards.forEach((card) => {
        const categories = (card.getAttribute('data-category') || '').split(' ');
        const match = target === 'all' || categories.includes(target);
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // Copy Email Buttons
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      if (!text) return;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = 'Copied!';
      } catch {
        btn.textContent = text;
      }
      setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    });
  });
})();
