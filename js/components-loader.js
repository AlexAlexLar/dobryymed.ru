import { updateCartBadge } from '/js/cart-utils.js';
function sectionFor(path) {
  if (path === '/' || path === '/index.html') return 'home';
  if (path === '/about.html') return 'about';
  if (path === '/products.html' || path === '/honey.html' || path.startsWith('/products/')) return 'catalog';
  if (path === '/articles.html' || path === '/vse_dlya_meda.html' || path === '/vse_o_pylce.html' || path.startsWith('/articles/')) return 'articles';
  return '';
}
async function loadComponent(id, url) {
  const target = document.getElementById(id);
  if (!target) return null;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Unable to load ' + url + ': ' + response.status);
  target.innerHTML = await response.text();
  return target;
}
loadComponent('header-placeholder', '/components/header.html').then(container => {
  if (!container) return;
  const section = sectionFor(window.location.pathname);
  container.querySelectorAll('nav a[data-section]').forEach(link => {
    const active = link.dataset.section === section;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
  });
  try { updateCartBadge(); } catch (error) { console.error('Cart badge:', error); }
}).catch(console.error);
loadComponent('footer-placeholder', '/components/footer.html').then(container => {
  if (container && window.location.hash === '#site-contacts') document.getElementById('site-contacts')?.scrollIntoView();
}).catch(console.error);
