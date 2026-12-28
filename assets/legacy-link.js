(() => {
  'use strict';
  const target = document.querySelector('main a[href]').getAttribute('href');
  const anchors = {honey:'assortment',nature:'gallery','natural-honey':'acacia-snow-white','cream-honey':'cream-northern'};
  const hash = location.hash.slice(1);
  location.replace(target + location.search + (hash ? '#' + (Object.hasOwn(anchors,hash) ? anchors[hash] : hash) : ''));
})();
