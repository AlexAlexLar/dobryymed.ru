(async () => {
  'use strict';
  const edition=await window.dmEditionReady;
  const album = document.querySelector('#gallery dialog');
  if (!album) return;
  const photo = new Image();
  photo.className = 'dm-fill object-contain';
  photo.decoding = 'async';
  const caption = album.querySelector('[data-caption]');
  const counter = album.querySelector('[data-number]');
  const thumbnails = [...album.querySelectorAll('button[data-src]')];
  let position = 0, trigger;
  function display(index) {
    position = (index + thumbnails.length) % thumbnails.length;
    const selected = thumbnails[position];
    thumbnails.forEach(b => {
      if (b === selected) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
    photo.alt = caption.textContent = selected.dataset.alt;
    if (!photo.isConnected) album.querySelector('[data-stage]').append(photo);
    if (photo.getAttribute('src') !== selected.dataset.src) photo.src = selected.dataset.src;
    counter.textContent = (position + 1) + ' / ' + thumbnails.length;
    selected.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
  }
  for (const button of document.querySelectorAll('#gallery [data-album-start]')) {
    button.addEventListener('click', () => {
      trigger = button;
      album.showModal();
      display(Number(button.dataset.albumStart));
    });
  }
  thumbnails.forEach((b, i) => b.addEventListener('click', () => display(i)));
  album.querySelector('[data-close]').addEventListener('click', () => album.close());
  for (const arrow of album.querySelectorAll('[data-step]')) {
    arrow.addEventListener('click', () => display(position + Number(arrow.dataset.step)));
  }
  album.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      display(position + (e.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  album.addEventListener('close', () => trigger?.focus({preventScroll:true}));
})();
