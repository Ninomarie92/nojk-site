(() => {
  const btn = document.querySelector('[data-menu-btn]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  if (btn && drawer) {
    const close = () => {
      drawer.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    };
    btn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  const pkgSelect = document.querySelector('select[name="package"]');
  if (pkgSelect) {
    document.querySelectorAll('[data-select-package]').forEach(el => {
      el.addEventListener('click', () => {
        const val = el.getAttribute('data-select-package');
        if (val) pkgSelect.value = val;
      });
    });
  }
})();
