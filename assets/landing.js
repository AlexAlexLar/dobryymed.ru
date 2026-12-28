// Меню работает через нативные details и summary и без сценария.
(() => {
  'use strict';
  const menu = document.querySelector('.mast details');
  if (menu) {
    document.addEventListener('click', event => {
      if (menu.open && (!menu.contains(event.target) || event.target.closest('a'))) menu.open = false;
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
    window.addEventListener('pageshow', () => { menu.open = false; });
  }

  const hero = document.querySelector('.hero');
  if (!hero) return;
  const image = hero.querySelector('.scene img');
  const controls = hero.querySelector('.slide-nav');
  const counter = controls.querySelector('span');
  const slides = [
    [image.src, image.srcset, image.alt],
    ['/images/landing/apiary-1536.webp', '/images/landing/apiary-720.webp 720w, /images/landing/apiary-1536.webp 1536w', 'Разноцветные ульи нашей северной пасеки'],
    ['/images/landing/family-harvest-1536.webp', '/images/landing/family-harvest-720.webp 720w, /images/landing/family-harvest-1536.webp 1536w', 'Ларионовы на сборе мёда']
  ];
  let active = 0, pending = 0, request = 0;
  const pad = n => String(n).padStart(2, '0');
  function step(dir) {
    pending = (pending + dir + slides.length) % slides.length;
    const id = ++request;
    const [src, srcset, alt] = slides[pending];
    const photo = new Image();
    controls.setAttribute('aria-busy', 'true');
    photo.onload = () => {
      if (id !== request) return;
      active = pending;
      image.srcset = srcset;
      image.src = src;
      image.alt = alt;
      counter.textContent = pad(active + 1) + '　/　' + pad(slides.length);
      controls.removeAttribute('aria-busy');
    };
    photo.onerror = () => {
      if (id !== request) return;
      pending = active;
      controls.removeAttribute('aria-busy');
      counter.textContent = 'Фото недоступно';
    };
    photo.sizes = image.sizes;
    photo.srcset = srcset;
    photo.src = src;
  }
  controls.querySelector('button:first-child').addEventListener('click', () => step(-1));
  controls.querySelector('button:last-child').addEventListener('click', () => step(1));
  controls.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      step(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
  controls.hidden = false;
})();
