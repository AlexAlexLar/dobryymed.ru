(() => {
  'use strict';
  const menu = document.querySelector('.mast details');
  if (menu) {
    document.addEventListener('click', e => {
      if (menu.open && (!menu.contains(e.target) || e.target.closest('a'))) menu.open = false;
    });
    document.addEventListener('keydown', e => {
      if (menu.open && e.key === 'Escape') {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
    window.addEventListener('pageshow', () => { menu.open = false; });
  }
  // Статьям, справочнику и другим статическим страницам нужен только счётчик.
  const badge = document.querySelector('.dm-bag');
  if (!badge || document.querySelector('script[data-dm-store]')) return;
  const key = 'dobryymed:cart:1';
  function update() {
    let count = 0;
    try {
      const rows = JSON.parse(localStorage.getItem(key) || '[]');
      if (Array.isArray(rows)) for (const r of rows) {
        if (r && typeof r.key === 'string' && typeof r.title === 'string' &&
            Number.isFinite(r.price) && Number.isInteger(r.qty) && r.qty > 0 && r.qty <= 999) count += r.qty;
      }
    } catch { /* Ссылка на корзину доступна и при отключённом хранилище. */ }
    badge.textContent = count ? 'Корзина · ' + count : 'Корзина';
  }
  update();
  window.addEventListener('pageshow', update);
  window.addEventListener('storage', e => { if (e.key === key || e.key === null) update(); });
})();
