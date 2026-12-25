(() => {
  const dialog = document.getElementById('apiary-lightbox');
  const photos = [...document.querySelectorAll('[data-photo]')];
  if (!dialog || typeof dialog.showModal !== 'function' || !photos.length) return;
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  let index = 0, trigger = null, startX = null;
  function show(next) {
    index = (next + photos.length) % photos.length;
    const link = photos[index];
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    caption.textContent = image.alt + ' — ' + (index + 1) + ' из ' + photos.length;
  }
  photos.forEach((link, i) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); trigger = link; show(i); dialog.showModal();
  }));
  dialog.querySelector('.apiary-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.apiary-prev').addEventListener('click', () => show(index - 1));
  dialog.querySelector('.apiary-next').addEventListener('click', () => show(index + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); show(index + (event.key === 'ArrowRight' ? 1 : -1)); }
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
  image.addEventListener('touchstart', event => { startX = event.touches[0].clientX; }, { passive:true });
  image.addEventListener('touchend', event => { if (startX === null) return; const delta = event.changedTouches[0].clientX - startX; startX = null; if (Math.abs(delta) > 55) show(index + (delta < 0 ? 1 : -1)); }, { passive:true });
  dialog.addEventListener('close', () => { image.removeAttribute('src'); trigger?.focus(); });
})();
