// Опубликованные материалы пасеки. Текст вставляется только как текст.
window.dmEditionReady=(async()=>{
 const key='dobryymed:edition:1';
 const valid=v=>v?.schema===1&&typeof v.rev==='string'&&v.rev&&v.products&&v.docs&&v.pages&&
  Object.keys(v.products).length>0&&Object.values(v.products).every(item=>Array.isArray(item?.keys));
 let data;
 try{
  const r=await fetch('/pult-data/live.json',{credentials:'omit',cache:'no-cache',signal:AbortSignal.timeout(4500)});
  if(!r.ok)throw Error('edition');
  data=await r.json();if(!valid(data))throw Error('schema');
  try{localStorage.setItem(key,JSON.stringify(data))}catch{}
 }catch{
  try{data=JSON.parse(localStorage.getItem(key))}catch{}
 }
 if(!valid(data))return null;
 document.documentElement.dataset.edition=data.rev;
 const main=document.querySelector('main');
 if(!main)return data;
 const route=location.pathname.replace(/index\.html$/,'').replace(/\/?$/,'/');
 function node(tag,value,cl){const n=document.createElement(tag);if(cl)n.className=cl;n.textContent=value||'';return n}
 function picture(img,src,alt){
  if(!img||!src?.startsWith('/images/'))return;
  img.removeAttribute('srcset');img.removeAttribute('sizes');
  img.src=src;img.alt=alt||'';
 }
 function prose(parent,text){
  parent.replaceChildren();
  for(const s of text.split(/\n+/).map(x=>x.trim()).filter(Boolean)){
   const h=s.startsWith('## ');
   parent.append(node(h?'h2':'p',h?s.slice(3):s,h?'text-2xl font-semibold':''))
  }
 }
 function blockImages(parent,imgs,title){
  for(const src of imgs){
   const img=node('img','','w-full rounded-2xl');img.loading='lazy';picture(img,src,title);parent.append(img)
  }
 }
 function showDoc(d){
  const card=node('article','','mx-auto max-w-3xl space-y-5 text-base leading-8');
  const back=node('a','← Все материалы','text-accent');back.href=route;
  card.append(back,node('h1',d.title,'shop-heading'));
  const body=node('div','','space-y-5');prose(body,d.desc);blockImages(card,d.imgs||[],d.title);card.append(body);
  main.replaceChildren(card);document.title=d.title+' · Добрый мёд'
 }
 try{
  const page=data.pages[route==='/'?'home':route.split('/')[1]],h=main.querySelector('h1');
  if(page&&h){
   if(page.heading){h.textContent=page.heading;document.title=page.heading+' · Добрый мёд'}
   if(page.desc){
    const para=route==='/about/'?[...main.querySelectorAll('p')].find(x=>x.textContent.includes('Мы всей семьёй')):h.parentElement.querySelector('h1 ~ p');
    if(para){
     const intro=node('div','',para.className+' space-y-3');prose(intro,page.desc);para.replaceWith(intro)
    }
   }
   if(page.imgs?.length){
    if(route==='/'){
     picture(main.querySelector('.scene img'),page.imgs[0],h.textContent)
    }else if(route==='/about/'){
     const thumbs=[...main.querySelectorAll('#gallery dialog button[data-src]')];
     const desc=new Map(thumbs.map(t=>[t.dataset.src,t.dataset.alt]));
     const label=(src,i)=>desc.get(src)||'Пасека Ларионовых · '+(i+1);
     if(thumbs.length){
      const wrap=thumbs[0].parentNode;
      for(const t of thumbs)t.remove();
      page.imgs.forEach((src,i)=>{
       const btn=thumbs[0].cloneNode(true);btn.dataset.src=src;btn.dataset.alt=label(src,i);
       btn.setAttribute('aria-label',btn.dataset.alt);picture(btn.querySelector('img'),src,'');wrap.append(btn)
      });
      const starts=[...main.querySelectorAll('#gallery [data-album-start]')];
      starts.forEach((t,i)=>{
       if(!t.querySelector('img')){t.dataset.albumStart='0';t.textContent='Смотреть все фото ('+page.imgs.length+')';return}
       if(i>=page.imgs.length){t.remove();return}
       const src=page.imgs[i],name=label(src,i);t.dataset.albumStart=i;t.setAttribute('aria-label',name);
       picture(t.querySelector('img'),src,name);
       for(const el of t.querySelectorAll('span'))if(!el.children.length&&el.textContent.trim())el.textContent=name
      })
     }
    }else{
     const box=node('div','','space-y-3');blockImages(box,page.imgs,h.textContent);h.after(box)
    }
   }
  }
  const docId=new URLSearchParams(location.search).get('publication');
  const requested=docId&&Object.hasOwn(data.docs,docId)?data.docs[docId]:null;
  if(requested&&!requested.hidden&&requested.path===route+'?publication='+encodeURIComponent(docId)){showDoc(requested);return data}
  const template=main.querySelector('article.reading-card')?.cloneNode(true);
  const list=main.querySelector('article.reading-card')?.parentNode;
  for(const d of Object.values(data.docs)){
   if(!d.path||!/^\/(articles|recipes|guide)\//.test(d.path))continue;
   if(d.path===route){
    if(d.hidden){main.replaceChildren(node('h1','Материал снят с публикации','shop-heading'));continue}
    if(d.title&&h){
     h.textContent=d.title;document.title=d.title+' · Добрый мёд';
     const last=main.querySelector('nav[aria-label="Хлебные крошки"] li:last-child');
     if(last&&!last.querySelector('a'))last.textContent=d.title
    }
    if(d.desc&&h){
     const text=d.desc.split(/\n+/).filter(Boolean);
     const lead=h.parentElement.querySelector('h1 ~ p');if(lead)lead.textContent=text.shift();
     const body=main.querySelector(':scope > article > div')||main.querySelector(':scope > article');
     if(body){
      if(text.length){body.classList.add('space-y-5');prose(body,text.join('\n'))}
      else body.closest('article').remove()
     }
    }
    if(d.imgs&&h){
     const img=h.parentElement.querySelector('.cover img');
     if(img&&d.imgs.length)picture(img,d.imgs[0],h.textContent);
     else if(img)img.closest('.cover').remove();
     const box=node('div','','space-y-3');blockImages(box,d.imgs.slice(img?1:0),h.textContent);h.parentElement.append(box)
    }
   }
   if(d.path.startsWith(route+'?publication=')&&template&&!d.hidden){
    const card=template.cloneNode(true);
    for(const a of card.querySelectorAll('a'))a.href=d.path;
    for(const el of card.querySelectorAll(':scope > .mt-4.flex'))el.remove();
    list.prepend(card)
   }
   for(const a of main.querySelectorAll('a[href]')){
    if(a.getAttribute('href')!==d.path)continue;
    // На страницах товаров ссылка может находиться внутри всей карточки товара.
    const card=a.closest('article.reading-card');
    if(d.hidden){(card||a).remove();continue}
    if(!card){
     const text=[...a.childNodes].find(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());
     if(d.title&&text)text.textContent=d.title;
     continue
    }
    const title=card.querySelector('h2,h3'),para=card.querySelector('p');
    if(title&&d.title)title.textContent=d.title;
    if(para&&d.desc)para.textContent=d.desc.split('\n')[0].slice(0,240);
    if(d.imgs){
     if(!d.imgs.length)card.querySelector('.cover')?.remove();
     else picture(card.querySelector('img'),d.imgs[0],d.title||title?.textContent)
    }
   }
  }
 }catch{ /* Сохраняем статическое содержимое страницы, если её разметка изменилась. */ }
 return data
})();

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
