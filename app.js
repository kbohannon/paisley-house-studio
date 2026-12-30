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

  // Inline App Launch Waitlists (Supabase public.studio_waitlist — insert-only RLS)
  const WAITLIST_ENDPOINT = 'https://yhxeeakfwmndvpnjmwrz.supabase.co/rest/v1/studio_waitlist';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_W5Vsw5sDqTy5vuwrjSicsA_7u5sUXPm';

  document.querySelectorAll('[data-waitlist-form]').forEach((form) => {
    const appName = form.getAttribute('data-waitlist-form') || 'Paisley House Studio';
    const input = form.querySelector('input[type="email"]');
    const submitBtn = form.querySelector('button[type="submit"]');
    const statusEl = form.parentElement.querySelector('[data-waitlist-status]');
    const storageKey = 'phs-waitlist-' + appName.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    // Restore joined state if visitor already signed up
    if (localStorage.getItem(storageKey) && statusEl) {
      statusEl.textContent = `✓ You're on the ${appName} list—I'll email you at launch.`;
      statusEl.classList.add('is-success');
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!input || !submitBtn || !statusEl) return;

      const email = input.value.trim().toLowerCase();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        statusEl.textContent = 'Please enter a valid email address.';
        statusEl.className = 'waitlist-status is-error';
        input.focus();
        return;
      }

      const originalLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Joining…';
      statusEl.textContent = '';
      statusEl.className = 'waitlist-status';

      try {
        const res = await fetch(WAITLIST_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: SUPABASE_PUBLISHABLE_KEY,
            Prefer: 'return=minimal',
          },
          body: JSON.stringify({
            email,
            app_name: appName,
            source_url: window.location.href.slice(0, 500),
          }),
        });

        // 201 Created = new signup; 409 Conflict = already on list for this app
        if (!res.ok && res.status !== 409) throw new Error('Request failed');

        localStorage.setItem(storageKey, email);
        input.value = '';
        submitBtn.textContent = 'Joined ✓';
        statusEl.textContent = `✓ You're on the ${appName} list! I'll send one note when it launches.`;
        statusEl.className = 'waitlist-status is-success';
      } catch {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
        statusEl.innerHTML =
          `Couldn't reach the signup service—email <a href="mailto:hello@paisleyhouse.studio?subject=${encodeURIComponent(
            appName + ' Launch Waitlist'
          )}&body=${encodeURIComponent('Please notify me when ' + appName + ' launches! Email: ' + email)}">hello@paisleyhouse.studio</a> and I'll add you.`;
        statusEl.className = 'waitlist-status is-error';
      }
    });
  });
})();
