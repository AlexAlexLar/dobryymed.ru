(()=>{
'use strict';
if(window.dmShopInstalled)return;window.dmShopInstalled=true;
const pics={"honey-perga-paste": "/images/thumb/bee-products/honey-perga-paste-1.webp", "zabrus": "/images/thumb/bee-products/zabrus-1.webp", "propolis": "/images/thumb/bee-products/propolis-1.webp", "pollen": "/images/thumb/bee-products/pollen-1.webp", "drone-homogenate": "/images/thumb/bee-products/drone-homogenate-1.webp", "wax-moth-extract": "/images/thumb/bee-products/wax-moth-extract-1.webp", "perga": "/images/thumb/bee-products/perga-1.webp", "cream-northern": "/images/thumb/bee-products/cream-northern-1.webp", "propolis-extract": "/images/thumb/bee-products/propolis-extract-1.webp", "cream-propolis": "/images/thumb/bee-products/cream-propolis-1.webp", "royal-jelly": "/images/thumb/bee-products/royal-jelly-1.webp", "buckwheat": "/images/thumb/honey/catalog/buckwheat.webp", "maple-hawthorn": "/images/thumb/honey/catalog/maple-hawthorn.webp", "buckwheat-mixed": "/images/thumb/honey/catalog/buckwheat-mixed.webp", "sainfoin": "/images/thumb/honey/catalog/sainfoin.webp", "maple-honey": "/images/thumb/honey/catalog/maple-honey.webp", "northern-light": "/images/thumb/honey/catalog/northern-light.webp", "goldenrod": "/images/thumb/honey/catalog/goldenrod.webp", "linden-shipov-les": "/images/thumb/honey/catalog/linden-shipov-les.webp", "acacia-snow-white": "/images/thumb/honey/catalog/acacia-snow-white.webp", "flower-mixed": "/images/thumb/honey/catalog/flower-mixed.webp", "acacia-light-gold": "/images/thumb/honey/catalog/acacia-light-gold.webp", "northern-forest-dark": "/images/thumb/honey/catalog/northern-forest-dark.webp", "may-honey": "/images/thumb/honey/catalog/may-honey.webp", "linden-bashkir": "/images/thumb/honey/catalog/linden-bashkir.webp", "barrel-1": "/images/barrels/0d59e87016e5aaf615a1.webp", "barrel-2": "/images/barrels/d7d847baf9ef6eb3b62b.webp", "barrel-3": "/images/barrels/fc80e1ed706ab3c8ccb9.webp", "barrel-4": "/images/barrels/7ed9ae8d6edf04afbe05.webp", "barrel-5": "/images/barrels/7819f8911e165a8982ed.webp", "barrel-6": "/images/barrels/f9516a21fe7801992fbe.webp", "barrel-7": "/images/barrels/68d33937ea6f45d02e8f.webp", "barrel-9": "/images/barrels/c05c2d8c6221a50586c6.webp", "barrel-10": "/images/barrels/74b3afbce128e121e0b6.webp", "barrel-11": "/images/barrels/0f4787551b49b1f4d15b.webp", "barrel-12": "/images/barrels/ef06654616b14b74fc95.webp", "barrel-13": "/images/barrels/0725304e71dddf5e60a6.webp", "barrel-14": "/images/barrels/78690751e0a8a9ea5570.webp", "barrel-15": "/images/barrels/d273ff99b7440d989036.webp", "barrel-16": "/images/barrels/1309306359618c9e9b1d.webp", "barrel-17": "/images/barrels/455e9b078fb29b8cab38.webp", "barrel-18": "/images/barrels/ec82620ed8a1b71dcf28.webp", "barrel-19": "/images/barrels/396066027e864bcfa0d5.webp", "barrel-20": "/images/barrels/88b118676322aefd5a8f.webp", "barrel-22": "/images/barrels/d82362c3668319d21778.webp", "barrel-23": "/images/barrels/2524ceab03d4cc31eb2f.webp", "barrel-28": "/images/barrels/0aa4ff64ed5c4b82423a.webp", "barrel-29": "/images/barrels/0161f43991cdb6d070d3.webp", "barrel-31": "/images/barrels/afb7c29a421b817da458.webp", "barrel-32": "/images/barrels/c18feddf2175d8ea25b5.webp"};
const BOOK='dobryymed:cart:1';
let items=[],index=new Map(),cash=[],ready=false,busy=false,cacheOK=true;
const el=(tag,c,t)=>{const a=document.createElement(tag);if(c)a.className=c;if(t!=null)a.textContent=t;return a};
const node=(tag,c,...args)=>{const a=el(tag,c);a.append(...args);return a};
const href=(t,url,c='dm-btn')=>{let a=el('a',c,t);a.href=url;return a};
const button=(txt,fn,c='')=>{let a=el('button',c,txt);a.type='button';a.onclick=fn;return a};
const rub=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:2})+' ₽';
const note=t=>el('div','dm-note',t);
const normalize=t=>t.toLocaleLowerCase('ru').replaceAll('ё','е');
const weightOf=r=>r.title.match(/\d+(?:[.,]\d+)?\s*кг/u)?.[0]||'';
const detail=r=>[r.pack,r.year&&('Урожай '+r.year)].filter(Boolean).join(' · ');
const honeyNames={"acacia-snow-white": "Акациевый мёд — кипенно-белый", "acacia-light-gold": "Акациевый мёд — светло-золотой", "may-honey": "Майский (акация, черноклён, сады)", "maple-honey": "Черноклёновый мёд", "maple-hawthorn": "Майский Черноклён-Боярышник 2025", "sainfoin": "Эспарцетовый мёд", "linden-shipov-les": "Липовый мёд «Шипов лес»", "linden-bashkir": "Липовый мёд «Башкирский»", "northern-light": "Северное разнотравье — светлый", "northern-forest-dark": "Северное разнотравье — лесной тёмный", "buckwheat": "Гречишный мёд", "buckwheat-mixed": "Гречишное разнотравье", "goldenrod": "Золотарниковый мёд", "flower-mixed": "Разнотравье цветочное", "cream-northern": "Крем-мёд (северный)", "cream-propolis-1": "Крем-мёд с прополисом 1%", "cream-propolis-2": "Крем-мёд с прополисом 2%", "cream-propolis-5": "Крем-мёд с прополисом 5%"};
const galleryFiles={"cream-northern": ["/images/bee-products/cream-northern-1.webp"], "cream-propolis": ["/images/bee-products/cream-propolis-1.webp"], "drone-homogenate": ["/images/bee-products/drone-homogenate-1.webp", "/images/bee-products/drone-homogenate-2.webp"], "honey-perga-paste": ["/images/bee-products/honey-perga-paste-1.webp", "/images/bee-products/honey-perga-paste-2.webp"], "perga": ["/images/bee-products/perga-1.webp", "/images/bee-products/perga-2.webp", "/images/bee-products/perga-3.webp"], "pollen": ["/images/bee-products/pollen-1.webp", "/images/bee-products/pollen-2.webp", "/images/bee-products/pollen-3.webp"], "propolis": ["/images/bee-products/propolis-1.webp", "/images/bee-products/propolis-2.webp"], "propolis-extract": ["/images/bee-products/propolis-extract-1.webp"], "royal-jelly": ["/images/bee-products/royal-jelly-1.webp", "/images/bee-products/royal-jelly-2.webp"], "wax-moth-extract": ["/images/bee-products/wax-moth-extract-1.webp"], "zabrus": ["/images/bee-products/zabrus-1.webp", "/images/bee-products/zabrus-2.webp"]};
const wood=r=>r.group==='Тара и изделия';
const sizeOf=r=>r.title.match(/\d+(?:[.,]\d+)?\s*(?:кг|литр[аов]*|см|мл)/iu)?.[0].replace(/(\d)(?=[а-я])/i,'$1 ')||'';
const design={
 'barrel-3':'Классический','barrel-4':'С кольцами, защёлка','barrel-5':'Плотная крышка','barrel-6':'Защёлка',
 'barrel-7':'Светлый','barrel-9':'Светлый, защёлка','barrel-10':'Светлый, шишечка',
 'barrel-11':'Тёмный, защёлка','barrel-12':'Тёмный, шишечка','barrel-13':'Двухцветный, защёлка','barrel-14':'Двухцветный, шишечка',
 'barrel-15':'Классический','barrel-16':'С ложкой','barrel-17':'На крышке, ручная работа','barrel-18':'На крышке, станок',
 'barrel-19':'На подставке, ручная работа','barrel-20':'На подставке, станок'
};
function heading(r){
 const t=r.title;
 if(wood(r)){
  // Расширения каталога показываются только после поступления варианта с ценой в выгрузку.
  if(/корзин/i.test(t))return 'Корзинки';
  if(/шкатулк/i.test(t))return 'Шкатулки для сотового мёда';
  if(/(?:^|[ «"])сота(?:$|[ »"])/i.test(t))return 'Сота';
  if(/мечеть/i.test(t))return 'Мечеть';
  if(/кубик/i.test(t))return 'Кубик';
  if(/Здоровья/i.test(t))return 'Бондарь';
  if(/Хохлома/.test(t))return 'Хохлома';
  return t.split(' ')[0]
 }
 if(r.group==='Мёд')return honeyNames[r.photo]||t;
 if(r.group==='Подарки'&&t.includes('наполнение'))return 'Бондарь с мёдом';
 if(r.group==='Свечи')return t.replace(/ (натуральная|цветная)$/,'');
 if(/^Перга в сотах/.test(t))return 'Перга в сотах';
 if(/^Сотовый мёд в блистере/.test(t))return 'Сотовый мёд в блистере';
 if(/^Сотовый мёд Северный/.test(t))return 'Северный сотовый мёд';
 if(/^Тыквенное масло/.test(t))return 'Тыквенное масло';
 if(/^Свежемороженая пыльца/.test(t))return 'Свежемороженая пыльца';
 if(r.photo==='cream-propolis')return t.split('%')[0]+'%';
 const labels={perga:'Перга',pollen:'Пыльца',propolis:'Прополис','honey-perga-paste':'Медово-перговая паста','cream-northern':'Крем-мёд',zabrus:'Забрус','royal-jelly':'Маточное молочко в шприце'};
 return labels[r.photo]||t
}
function styleOf(r){
 if(!wood(r))return '';
 const s=r.title+' '+r.pack;
 if(heading(r)==='Шкатулки для сотового мёда')return /медвед/i.test(s)?'С медведем':'Классическая';
 if(heading(r)==='Сота')return /стекл/i.test(s)?'Со стеклом':/т[её]мн/i.test(s)?'Тёмная':'Светлая';
 if(/чай(?: |$)/i.test(r.title))return 'Для чая';
 if(/индивидуальный/i.test(s))return 'Индивидуальный';
 if(/без окраса|без логотипа и окраса/i.test(s))return /без окраса, логотипа и крышки/i.test(s)?'Без окраса, логотипа и крышки':'Без окраса и логотипа';
 if(/без лого/i.test(s)){
  const color=/светл/i.test(s)?'Светлый':/т[её]мн/i.test(s)?'Тёмный':/двухцвет/i.test(s)?'Двухцветный':'';
  return [color,/шишечк/i.test(s)?'шишечка':/защ[её]лк/i.test(s)?'защёлка':'','без логотипа',/без окна/i.test(s)?'без окна':''].filter(Boolean).join(', ')
 }
 if(/перга/i.test(s))return 'Двухцветный «Перга»';
 if(design[r.photo])return design[r.photo];
 if(/Здоровья/i.test(s))return 'Двухцветный «Здоровья»';
 if(/Пыльца/.test(s))return 'Двухцветный «Пыльца»';
 if(/Гречишный мёд/.test(s))return 'Тёмный «Гречишный мёд»';
 if(/уплотнителем/.test(s))return 'Двухцветный, шишечка с уплотнителем';
 if(/^Купеческий тёмный/.test(s))return 'Тёмный';
 if(/Хохлома/.test(s))return s.includes('кольцами')?'Горшочек с кольцами':'Классический';
 return ''
}
function optionText(r){
 const t=r.title;
 if(wood(r)&&/^Шкатулки/.test(heading(r)))return (r.pack||t).replace(/(\d+)\s*[xх×]\s*(\d+)/i,'$1 × $2');
 if(wood(r)&&heading(r)==='Корзинки')return [t,r.pack].filter(Boolean).join(' · ');
 if(wood(r))return [(/^\d+,\d+-/.test(r.pack)?r.pack:sizeOf(r)),/^Горшочек с ложкой/.test(t)?'С ложкой':/из липы/.test(t)?'Липа':''].filter(Boolean).join(' · ')||t;
 let kind='';
 if(/подсушенная/.test(t))kind='Подсушенная с горчинкой';
 if(/не сушённая/.test(t))kind='Без горчинки, не сушённая';
 if(r.photo==='zabrus')kind=t.slice(7);
 if(/масло/.test(t))kind=sizeOf(r);
 if(r.group==='Подарки'&&t.includes('наполнение'))return [sizeOf(r),t.split('наполнение ')[1],r.year].filter(Boolean).join(' · ');
 if(r.group==='Свечи')kind=t.match(/(натуральная|цветная)$/)?.[0]||'';
 if(r.group==='Мёд'&&/Стекло/i.test(t)&&!/стекло/i.test(r.pack))kind=t.slice(t.indexOf('Стекло'));
 return [kind,r.pack,r.year].filter(Boolean).join(' · ')||t
}
function variant(r){return [optionText(r),outdated?'':rub(r.price),!r.buy?'Уточнить наличие':''].filter(Boolean).join(' · ')}
function mass(r){
 const s=(wood(r)||/масло|наполнение/.test(r.title)?sizeOf(r):r.pack).replace(',','.');
 return (parseFloat(s)||0)*(/кг|литр/.test(s)?1000:1)
}
const telegram='https://t.me/dobrypchelovod';
const external=(txt,url)=>Object.assign(href(txt,url),{rel:'noopener noreferrer',target:'_blank'});
const tag=r=>el('span',r.state==='В наличии'?'dm-tag':'dm-tag dm-order',r.state);
function load(){
 try{const x=JSON.parse(localStorage.getItem(BOOK)||'[]');
 cash=Array.isArray(x)?x.filter(l=>l&&typeof l.key==='string'&&Number.isInteger(l.qty)&&l.qty>0&&l.qty<=999&&Number.isFinite(l.price)&&typeof l.title==='string'):[];}
 catch{cacheOK=false}
}
function save(){try{localStorage.setItem(BOOK,JSON.stringify(cash));}catch{cacheOK=false}badge()}
function badge(){
 let btn=document.querySelector('.dm-bag');if(!btn){btn=href('','/cart/','dm-bag');const head=document.querySelector('header.mast'); if(head)head.after(btn);else document.body.prepend(btn)}
 const count=cash.reduce((n,x)=>n+x.qty,0);
 btn.textContent='Корзина'+(count?' · '+count:'');btn.href=onCart()?'#dm-order':'/cart/';btn.style.display=onCart()&&!count?'none':'flex';
 for(const b of document.querySelectorAll('button[data-dm-key]')){
  const q=cash.find(x=>x.key===b.dataset.dmKey)?.qty;
  b.textContent=q?'Добавлено · '+q:'В корзину'
 }
}
function picture(r){
 function blank(){const box=el('div','dm-art');
 const shapes={
 'Шкатулки для сотового мёда':'<path d="M8 32l47-16 21 13-47 16L8 32v22l21 15 47-16V29M29 45v24M8 39l21 14 47-16M44 48v6l12-4v-6"/>',
 'Корзинки':'<path d="M11 34h62l-8 35H19zM25 34C25 1 59 1 59 34M13 42h58M28 48l3 15M42 48v15M56 48l-3 15"/>',
 'Палочка':'<path d="M16 68l29-29m-7-9 16 16m-22-10 16 16m-4-28 16 16m-10-22 16 16m-9-21 14 14"/>',
 'Кубик':'<path d="M13 28 43 13l28 15v31L42 74 13 59zM13 28l29 15 29-15M42 43v31M27 21l29 15v30M28 66V36l29-15"/>',
 'Горшочек':'<path d="M17 29h50c-1 6-9 7-4 13 13 15 1 30-21 30S8 57 21 42c5-6-3-7-4-13ZM21 38h42M21 60h42M38 29 28 13c0-6 12-5 12 0l4 16"/>',
 'Кадушка':'<path d="M16 25Q42 11 68 25l-5 42q-21 9-42 0zM16 25q24 13 52 0M18 37q24 11 48 0M20 58q22 9 44 0M29 31l3 38M55 31l-3 38M42 32v39"/>',
 'Хохлома':'<path d="M20 23q22-10 44 0 12 24 0 43-22 9-44 0-12-19 0-43zM20 23q22 11 44 0M20 63q22-9 44 0M22 53q14-19 38-16M37 41q-4-10-11-4t11 4m7 4q8-10 12 0t-12 0"/><circle cx="37" cy="50" r="4"/>'
 };
 const icons={
 'Свечи':'<path d="M29 36h26v35H29z M29 44c9-8 15 11 26 0 M42 36V25 M42 9c-10 11-8 17 0 17 8-1 9-6 0-17Z M42 3v2 M24 19h-6 M59 19h6 M22 6l5 5 M62 6l-5 5"/>',
 'Подарки':'<path d="M17 37h50v34H17zM12 26h60v11H12zM37 26h10v45H37z M42 26C32-1 11 10 23 22q4 4 19 4C51-1 74 10 61 22q-5 4-19 4Z"/>',
 'Сотовый мёд':'<path d="M28 17l14 8v16l-14 8-14-8V25z M56 17l14 8v16l-14 8-14-8V25z M42 41l14 8v16l-14 8-14-8V49z M50 29l6-4 6 4 M22 29l6-4 6 4"/>',
 'Тара и изделия':'<ellipse cx="42" cy="18" rx="22" ry="7"/><path d="M20 18Q9 42 20 64q22 15 44 0 11-22 0-46 M17 28q25 12 50 0 M15 33q27 13 54 0 M15 51q27 13 54 0 M16 56q26 13 52 0 M31 24q-6 24 0 44 M53 24q6 24 0 44 M42 25v45"/>'
 };
 if(wood(r)&&Object.hasOwn(shapes,heading(r)))icons[r.group]=shapes[heading(r)];
 if(Object.hasOwn(icons,r.group)){box.innerHTML='<svg width="80" height="80" viewBox="0 0 84 84" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true">'+icons[r.group]+'</svg>';return box}
 box.innerHTML='<svg width="84" height="84" viewBox="0 0 84 84" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M42 8 71 25v34L42 76 13 59V25Z"/><ellipse cx="42" cy="45" rx="8" ry="15"/><path d="M35 41h14m-14 8h14m-13-9C19 11 13 55 34 46m14-6c17-29 23 15 2 6M39 31l-4-7m10 7 4-7"/></svg>';return box}
 if(!r.photo&&/^Пыльца \d/.test(r.title)&&!r.pack)r={...r,photo:'pollen'};
 if(!r.photo&&/^Перга (450|0,6)/.test(r.title))r={...r,photo:'perga'};
 if(!Object.hasOwn(pics,r.photo)){const box=blank();box.dataset.kind=r.group||'';return box}
 const a=el('img');a.src=pics[r.photo];a.alt='';a.loading='lazy';a.onerror=()=>a.replaceWith(blank());return a
}
function gallery(g,name){
 const box=el('div','dm-gallery'),slides=[];
 for(const r of g){
  const id=r.photo;
  if(!id||!Object.hasOwn(pics,id)||slides.some(s=>s.id===id))continue;
  const src=pics[id],full=src.replace('/thumb/','/');
  for(const url of new Set([full,...(galleryFiles[id]||[])])){
   slides.push({url,id,thumb:url===full?src:url,caption:[name,styleOf(r)].filter(Boolean).join(' · ')})
  }
 }
 if(!slides.length)return {box:picture(g[0]),select:()=>{}};
 let i=0,modal=null,skipClick=false;
 const img=el('img'),open=button('',()=>{if(!skipClick)expand()},'dm-zoom');
 open.setAttribute('aria-label','Увеличить фото · '+name);img.loading='lazy';
 const magnify=el('span','dm-magnify');magnify.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10" cy="10" r="6.8"/><path d="M15 15l6 6M7 10h6M10 7v6"/></svg>';magnify.setAttribute('aria-hidden','true');
 open.append(img,magnify);box.append(open);
 function update(pos){
  i=(pos+slides.length)%slides.length;
  const s=slides[i];img.alt=s.caption;img.src=s.thumb;
  for(const root of [box,modal].filter(Boolean)){
   const counter=root.querySelector('.dm-count');if(counter)counter.textContent=(i+1)+' / '+slides.length;
   root.querySelector('.dm-photo-label').textContent=(root===box&&box.classList.contains('dm-sample')?'Пример серии · ':'')+s.caption
  }
  if(modal){const large=modal.querySelector('img');large.alt=s.caption;large.src=s.url}
 }
 function controls(parent){
  const label=el('span','dm-photo-label');label.setAttribute('aria-live','polite');
  const bar=node('div','dm-controls',label);
  if(slides.length>1){
   const arrow=(dir,title)=>{const a=button(dir<0?'‹':'›',()=>update(i+dir),'dm-turn');a.setAttribute('aria-label',title);return a};
   const count=el('span','dm-count');count.setAttribute('aria-live','polite');
   bar.append(arrow(-1,'Предыдущее фото'),count,arrow(1,'Следующее фото'));
   let start=null;
   parent.addEventListener('touchstart',e=>{e.stopPropagation();skipClick=false;start=e.touches.length===1?e.touches[0]:null},{passive:true});
   parent.addEventListener('touchend',e=>{
    e.stopPropagation();if(!start)return;
    const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;start=null;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.6){update(i+(dx>0?-1:1));skipClick=true;setTimeout(()=>{skipClick=false},350)}
   },{passive:true});
   parent.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.stopPropagation();e.preventDefault();update(i+(e.key==='ArrowLeft'?-1:1))}}
  }
  parent.append(bar)
 }
 function expand(){
  modal=el('dialog','dm-viewer');modal.setAttribute('aria-label','Фотографии · '+name);
  const close=button('×',()=>modal.close(),'dm-close');close.setAttribute('aria-label','Закрыть фото');
  modal.append(close,el('img'));controls(modal);
  modal.onclick=e=>{if(e.target===modal)modal.close()};
  modal.onclose=()=>{modal.remove();modal=null;open.focus({preventScroll:true})};
  box.append(modal);update(i);modal.showModal()
 }
 if(slides.length>1)box.classList.add('dm-multiple');
 controls(box);update(0);
 return {box,select:r=>{
  const at=slides.findIndex(s=>s.id===r.photo);
  if(at>=0&&slides[i].id!==r.photo)update(at);
  box.classList.toggle('dm-sample',at<0);
  box.querySelector('.dm-photo-label').textContent=at<0?'Пример серии · '+slides[i].caption:slides[i].caption
 }}
}
function onCart(){return /^\/cart\/?$/.test(location.pathname)}
function orderLabel(r){
 if(wood(r))return [heading(r),styleOf(r),optionText(r)].filter(Boolean).join(' · ');
 return [r.title,detail(r)].filter(Boolean).join(' · ')
}
function choice(r,q){
 return {key:r.key,group:r.group,title:r.title,pack:r.pack,year:r.year,qty:q,price:r.price,state:r.state,photo:r.photo}
}
function same(r,l){return r&&r.buy&&r.year===l.year&&r.pack===l.pack&&r.title===l.title&&r.price===l.price&&r.state===l.state}
function plus(r){
 if(!cacheOK||busy){location.assign('/cart/');return}
 let t=cash.find(q=>q.key===r.key);
 if(t&&!same(r,t)){location.assign('/cart/');return}
 if(t){if(t.qty>=999)return;t.qty++}else if(cash.length<50)cash.push(choice(r,1));else{location.assign('/cart/');return}
 save();
 if(onCart()){
  const basket=document.getElementById('dm-order');
  if(basket)renderCart(basket)
 }
}
// Тексты независимы от цен, фото и права покупки. Ключ описания общий для всех фасовок одного сбора.
const hasStory=r=>['Мёд','Крем-мёд','Сотовый мёд','С пасеки'].includes(r.group);
const isHoney=r=>['Мёд','Сотовый мёд'].includes(r.group);
function storyGroup(r){
 const t=normalize(r.title);
 if(r.group==='Сотовый мёд')return /блистер/.test(t)?'comb-blister':/северн/.test(t)?'comb-north':/ведер/.test(t)?'comb-bucket':/гречиш/.test(t)?'comb-buckwheat':r.key;
 if(r.photo==='cream-propolis')return 'cream-propolis-'+(t.match(/(\d+)\s*%/)?.[1]||r.key);
 if(r.photo==='zabrus')return /майск/.test(t)?'zabrus-may':/северн/.test(t)?'zabrus-north':r.key;
 if(/^перга в сотах/.test(t))return 'comb-perga';
 if(/^перга/.test(t))return /подсушенная/.test(t)?'perga-dried':/не сушенная/.test(t)?'perga-raw':'perga';
 if(/^тыквенное масло/.test(t))return 'pumpkin';
 if(/^свежемороженая пыльца/.test(t))return 'pollen-frozen';
 if(/^медово-перговая смесь/.test(t))return 'perga-mix';
 return r.photo||r.key
}
const storyKey=r=>storyGroup(r)+'-'+(r.year||'nd');
const storyBase={"acacia-light-gold":{"intro":"Акациевый мёд обычно мягкий. Попробуйте сначала ложку мёда отдельно, затем с долькой яблока.","taste":"Деликатный, без резкого послевкусия","scent":"Лёгкий, цветочный","plants":"Акация","link":"Сравнить сорта мёда","read":"/articles/honey-types/","shade":"Светло-золотой"},"acacia-snow-white":{"intro":"Акациевый мёд обычно мягкий. Попробуйте сначала ложку мёда отдельно, затем с долькой яблока.","taste":"Деликатный, без резкого послевкусия","scent":"Лёгкий, цветочный","plants":"Акация","link":"Сравнить сорта мёда","read":"/articles/honey-types/","shade":"Кипенно-белый"},"linden-shipov-les":{"intro":"Липовый мёд узнают по аромату липового цвета. С несладкой выпечкой легче почувствовать его мягкий вкус.","taste":"Обычно мягкий, без резкой горечи","scent":"Цветочный, липовый","plants":"Липа","link":"Сравнить сорта мёда","read":"/articles/honey-types/"},"linden-bashkir":{"intro":"Липовый мёд узнают по аромату липового цвета. С несладкой выпечкой легче почувствовать его мягкий вкус.","taste":"Обычно мягкий, без резкой горечи","scent":"Цветочный, липовый","plants":"Липа","link":"Сравнить сорта мёда","read":"/articles/honey-types/"},"buckwheat":{"intro":"Гречишный мёд обычно темнее акациевого. Если сравниваете несколько сортов, оставьте его напоследок.","taste":"Яркий, с долгим послевкусием","scent":"Насыщенный, тёплый","shade":"Обычно тёмно-янтарный","link":"Сравнить сорта мёда","read":"/articles/honey-types/"},"northern-light":{"intro":"В разнотравье соединяется нектар разных растений. Их сочетание меняется от года к году, поэтому два сбора могут заметно отличаться по вкусу.","plants":"Разнотравье","link":"Сравнить сорта мёда","read":"/articles/honey-types/","shade":"Светлый"},"northern-forest-dark":{"intro":"В разнотравье соединяется нектар разных растений. Их сочетание меняется от года к году, поэтому два сбора могут заметно отличаться по вкусу.","plants":"Лесное разнотравье","link":"Сравнить сорта мёда","read":"/articles/honey-types/","shade":"Тёмный"},"buckwheat-mixed":{"intro":"В разнотравье соединяется нектар разных растений. Их сочетание меняется от года к году, поэтому два сбора могут заметно отличаться по вкусу.","plants":"Гречиха и разнотравье","link":"Сравнить сорта мёда","read":"/articles/honey-types/","area":"Алтай"},"flower-mixed":{"intro":"В разнотравье соединяется нектар разных растений. Их сочетание меняется от года к году, поэтому два сбора могут заметно отличаться по вкусу.","plants":"Разнотравье","link":"Сравнить сорта мёда","read":"/articles/honey-types/","taste":"Обычно мягкий, цветочный","scent":"Лёгкий, цветочный"},"may-honey":{"intro":"В этом майском мёде сочетается нектар акации, черноклёна и цветущих садов. Пробуйте его небольшими порциями, чтобы различить оттенки.","plants":"Акация, черноклён, сады","link":"Сравнить сорта мёда","read":"/articles/honey-types/"},"maple-hawthorn":{"intro":"Майский сбор назван по двум растениям. Чтобы сравнить его с черноклёновым мёдом, попробуйте оба сорта по очереди.","plants":"Черноклён и боярышник","link":"Сравнить сорта мёда","read":"/articles/honey-types/"},"maple-honey":{"intro":"Для знакомства с сортом попробуйте небольшую порцию без добавок. Обратите внимание, как меняется вкус после первой ложки.","plants":"Черноклён","storage":"В плотно закрытой банке вдали от солнца","link":"Сравнить сорта мёда","read":"/articles/honey-types/"},"goldenrod":{"intro":"Для знакомства с сортом попробуйте небольшую порцию без добавок. Обратите внимание, как меняется вкус после первой ложки.","plants":"Золотарник","storage":"В плотно закрытой банке вдали от солнца","link":"Сравнить сорта мёда","read":"/articles/honey-types/"},"sainfoin":{"intro":"Для знакомства с сортом попробуйте небольшую порцию без добавок. Обратите внимание, как меняется вкус после первой ложки.","plants":"Эспарцет","storage":"В плотно закрытой банке вдали от солнца","link":"Сравнить сорта мёда","read":"/articles/honey-types/"},"comb-north":{"intro":"Мёд остаётся в восковых ячейках. Для подачи отделите небольшой кусочек сот и положите на блюдце.","format":"Мёд в сотах","link":"Как хранить мёд","read":"/articles/how-to-store-honey/"},"comb-blister":{"intro":"Мёд остаётся в восковых ячейках. Для подачи отделите небольшой кусочек сот и положите на блюдце.","format":"Соты в блистере","link":"Как хранить мёд","read":"/articles/how-to-store-honey/"},"comb-bucket":{"intro":"Мёд остаётся в восковых ячейках. Для подачи отделите небольшой кусочек сот и положите на блюдце.","format":"Две мини-рамки в ведёрке","link":"Как хранить мёд","read":"/articles/how-to-store-honey/","plants":"Гречиха"},"comb-buckwheat":{"intro":"Мёд остаётся в восковых ячейках. Для подачи отделите небольшой кусочек сот и положите на блюдце.","format":"Мини-рамка в картоне","link":"Как хранить мёд","read":"/articles/how-to-store-honey/","plants":"Гречиха"},"cream-northern":{"intro":"Крем-мёд удобно намазывать тонким слоем на тост или блин.","body":"Кремовая","format":"Крем-мёд","link":"Как хранить мёд","read":"/articles/how-to-store-honey/"},"cream-propolis-1":{"intro":"В этой серии доля прополиса указана в названии. При сравнении банок смотрите и на процент, и на массу.","ingredients":"Крем-мёд с прополисом 1%","body":"Кремовая","link":"О продуктах пчеловодства","read":"/articles/bee-products-overview/"},"cream-propolis-2":{"intro":"В этой серии доля прополиса указана в названии. При сравнении банок смотрите и на процент, и на массу.","ingredients":"Крем-мёд с прополисом 2%","body":"Кремовая","link":"О продуктах пчеловодства","read":"/articles/bee-products-overview/"},"cream-propolis-5":{"intro":"В этой серии доля прополиса указана в названии. При сравнении банок смотрите и на процент, и на массу.","ingredients":"Крем-мёд с прополисом 5%","body":"Кремовая","link":"О продуктах пчеловодства","read":"/articles/bee-products-overview/"},"perga":{"intro":"Перга получается из пыльцы, которую пчёлы укладывают в соты. После извлечения гранулы часто сохраняют форму ячеек.","format":"Гранулы","body":"Зернистая","link":"О продуктах пчеловодства","read":"/articles/bee-products-overview/"},"perga-dried":{"intro":"Перга получается из пыльцы, которую пчёлы укладывают в соты. После извлечения гранулы часто сохраняют форму ячеек.","format":"Подсушенная перга","body":"Зернистая","link":"О продуктах пчеловодства","read":"/articles/bee-products-overview/","taste":"С горчинкой"},"perga-raw":{"intro":"Перга получается из пыльцы, которую пчёлы укладывают в соты. После извлечения гранулы часто сохраняют форму ячеек.","format":"Несушёная перга","body":"Зернистая","link":"О продуктах пчеловодства","read":"/articles/bee-products-overview/","taste":"Без горчинки"},"comb-perga":{"intro":"Пчёлы укладывают пыльцу в восковые ячейки. Здесь перга остаётся в самих сотах.","format":"Перга в сотах","link":"О продуктах пчеловодства","read":"/articles/bee-products-overview/"},"perga-mix":{"intro":"В этом продукте перга соединена с мёдом. Если хотите попробовать пергу отдельно, выберите гранулы или пергу в сотах.","ingredients":"Мёд и перга","link":"О продуктах пчеловодства","read":"/articles/bee-products-overview/"},"honey-perga-paste":{"intro":"В этом продукте перга соединена с мёдом. Если хотите попробовать пергу отдельно, выберите гранулы или пергу в сотах.","ingredients":"Мёд и перга","link":"О продуктах пчеловодства","read":"/articles/bee-products-overview/","body":"Паста","taste":"Сладкий, с заметной нотой перги"},"pollen":{"intro":"Пчёлы собирают цветочную пыльцу и приносят её в улей небольшими комочками. Другое название продукта — обножка.","format":"Цветочная пыльца","body":"Мелкие гранулы","link":"О продуктах пчеловодства","read":"/articles/bee-products-overview/"},"pollen-frozen":{"intro":"Пчёлы собирают цветочную пыльцу и приносят её в улей небольшими комочками. Другое название продукта — обножка.","format":"Свежемороженая пыльца","body":"Мелкие гранулы","link":"О продуктах пчеловодства","read":"/articles/bee-products-overview/","storage":"Перед заказом уточните условия охлаждения при перевозке."},"propolis":{"intro":"Пчёлы используют прополис, чтобы заделывать небольшие щели в улье.","format":"Смолистый материал","scent":"Характерный, выраженный","link":"О продуктах пчеловодства","read":"/articles/bee-products-overview/"},"royal-jelly":{"intro":"Маточное молочко расфасовано в шприц. Перед заказом уточните условия хранения и перевозки.","format":"Шприц","link":"О продуктах пчеловодства","read":"/articles/bee-products-overview/"},"zabrus-may":{"intro":"Забрус — восковые крышечки, которыми пчёлы запечатывают ячейки с мёдом.","format":"Майский забрус","link":"О продуктах пчеловодства","read":"/articles/bee-products-overview/"},"zabrus-north":{"intro":"Забрус — восковые крышечки, которыми пчёлы запечатывают ячейки с мёдом.","format":"Северный забрус","link":"О продуктах пчеловодства","read":"/articles/bee-products-overview/"},"wax-moth-extract":{"intro":"Перед заказом уточните состав по этикетке и условия хранения.","format":"Экстракт восковой моли, 25%","link":"Статьи пасеки","read":"/articles/"},"drone-homogenate":{"intro":"Перед заказом свяжитесь с пасекой, чтобы уточнить фасовку и условия перевозки.","format":"Трутнёвый гомогенат","link":"Статьи пасеки","read":"/articles/"},"pumpkin":{"intro":"Для меньшего объёма выберите бутылку 250 мл, для большего — 500 мл. Материал бутылки указан в выбранном варианте.","format":"Тыквенное масло","link":"Статьи пасеки","read":"/articles/"}};
const storyFields={area:'Место сбора',period:'Когда собрали',plants:'Медоносы',taste:'Вкус',scent:'Аромат',shade:'Цвет',body:'Текстура',finish:'Послевкусие',ingredients:'Состав',format:'Форма',storage:'Хранение',pairing:'С чем попробовать'};
let published={};
const readStories=()=>fetch('/dm-sbory.json',{credentials:'omit',cache:'no-cache',signal:AbortSignal.timeout(7000)}).then(r=>r.ok?r.json():null).then(data=>{
 if(data?.schema===1&&data.entries&&typeof data.entries==='object')published=data.entries
}).catch(()=>{});
const lookupStory=id=>Object.hasOwn(published,id)&&published[id]?.publish===true?published[id]:{};
const txtStory=x=>typeof x==='string'?x.trim():'';
const storyReady=readStories();
function addStoryButton(one,container,current){
 const caption=isHoney(one)?'Подробнее о сборе':'Подробнее о продукте';
 const open=button(caption,()=>showStory(current(),open),'dm-learn');
 open.setAttribute('aria-haspopup','dialog');
 const icon=el('span');icon.setAttribute('aria-hidden','true');
 icon.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14"/></svg>';
 open.prepend(icon);container.append(open)
}
function showStory(r,trigger){
 const modal=el('dialog','dm-story'),key=storyKey(r),kind=storyGroup(r),name=heading(r);
 modal.setAttribute('aria-label',name+(r.year?' · '+r.year:''));
 const close=button('×',()=>modal.close(),'dm-story-x');
 close.setAttribute('aria-label','Закрыть описание');close.autofocus=true;
 const product=el('div','dm-story-name');
 product.append(el('div','dm-caption',r.year?'Сбор '+r.year:(isHoney(r)?'Мёд с пасеки':'О продукте')),el('h2','',name));
 const head=node('header','dm-story-head',product,close);
 if(Object.hasOwn(pics,r.photo))head.prepend(picture(r));
 const content=el('div','dm-story-body'),footer=el('footer','dm-story-foot');
 const done=button('Вернуться к выбору',()=>modal.close(),'dm-story-return');
 const fill=()=>{
  const base=storyBase[kind]||{},entry=lookupStory(key);
  content.replaceChildren();footer.replaceChildren();
  const block=(data,caption)=>{
   const pairs=Object.entries(storyFields).filter(([k])=>txtStory(data[k])&&(data===entry||!txtStory(entry[k])));
   const intro=txtStory(data.intro);
   if(!pairs.length&&!intro)return;
   if(caption)content.append(el('h3','',caption));
   if(intro)content.append(el('p','',intro));
   if(pairs.length){
    const list=el('dl','');
    for(const [k,label] of pairs)list.append(node('div','',el('dt','',label),el('dd','',txtStory(data[k]))));
    content.append(list);
   }
  };
  block(entry,'');
  if(!txtStory(entry.intro)&&!Object.keys(storyFields).some(k=>txtStory(entry[k])))block(base,isHoney(r)?'О сорте':'Особенности продукта');
  const chosen=optionText(r).replace(/ · (19|20)\d\d$/,'');
  const desc=[chosen===name?'':chosen,outdated?'':rub(r.price)].filter(Boolean).join(' · ');
  if(desc)content.append(node('div','dm-story-pack',el('span','','Ваш выбор'),el('strong','',desc)));
  const hasArticle=!!txtStory(entry.article);
  const url=hasArticle?'/articles/?sbor='+encodeURIComponent(key):base.read||'/articles/';
  const label=hasArticle?(isHoney(r)?'Больше информации о мёде':'Подробнее в статье'):base.link||'Статьи пасеки';
  const read=href(label,url,'dm-story-link');
  read.target='_blank';read.rel='noopener';read.title='Откроется в новой вкладке';const arrow=el('span');arrow.setAttribute('aria-hidden','true');
  arrow.innerHTML='<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16 16 4M5 4h11v11"/></svg>';
  read.append(arrow);
  footer.append(read,done)
 };
 const panel=node('div','dm-story-sheet',head,content,footer);
 modal.append(panel);trigger.closest('.dm-root').append(modal);fill();
 modal.onclick=e=>{if(e.target===modal)modal.close()};
 modal.onclose=()=>{modal.remove();if(trigger.isConnected)trigger.focus({preventScroll:true})};
 modal.showModal();
 storyReady.then(()=>{if(modal.open&&Object.keys(lookupStory(key)).length)fill()})
}
async function renderStories(){
 if(!/^\/articles\/?$/.test(location.pathname))return;
 const main=document.querySelector('main#content');
 if(!main||main.querySelector('[data-dm-reading]'))return;
 await storyReady;
 if(!main.isConnected||main.querySelector('[data-dm-reading]'))return;
 const available=Object.keys(published).filter(id=>/^[a-z0-9-]+$/.test(id)&&txtStory(lookupStory(id).article)&&txtStory(lookupStory(id).name));
 const key=new URLSearchParams(location.search).get('sbor');
 if(!available.length)return;
 const section=el('section','dm-reading');section.dataset.dmReading='1';
 if(key&&available.includes(key)){
   const item=lookupStory(key),header=txtStory(item.title)||item.name;
   const title=el('h1','shop-heading',header);
   const root=el('article','dm-story-article');
   root.append(href('‹ Все статьи','/articles/','dm-reading-back'),el('p','dm-reading-kicker',item.name+(item.year?' · '+item.year:'')),title);
   for(const p of txtStory(item.article).split(/\n\s*\n/)){
     const s=p.trim();if(s)root.append(s.startsWith('## ')?el('h2','',s.slice(3)):el('p','',s));
   }
   const back=items.find(r=>hasStory(r)&&storyKey(r)===key);
   if(back)root.append(href('К карточке товара',(isHoney(back)?'/catalog/honey/':'/catalog/bee-products/')+'#'+back.key,'dm-reading-back'));
   section.append(root);main.dataset.dmArticle='1';document.title=header+' | Пасека Ларионовых';
 }else{
   section.append(el('h2','','Рассказы о сборах'));
   for(const id of available){
    const row=lookupStory(id);
    section.append(href((txtStory(row.title)||row.name)+(row.year?' · '+row.year:''),'/articles/?sbor='+id,'dm-reading-back'))
   }
 }
 if(main.hasAttribute('data-dm-article'))main.prepend(section);
 else main.firstElementChild?.after(section)
}

function list(host,src){
 if(!src.length){host.append(note('Для этого раздела пока нет предложений.'),href('Весь ассортимент','/cart/#shop'));return}
 const q=el('input');q.type='search';q.placeholder='Сорт, фасовка или год';q.setAttribute('aria-label','Поиск по товарам');
 const active=el('input');active.type='checkbox';const cat=el('select');cat.setAttribute('aria-label','Раздел');
 cat.add(new Option('Все категории',''));for(let v of [...new Set(src.map(r=>r.group))])cat.add(new Option(v,v));
 const grid=el('div','dm-grid'),count=note('');let limit=12;const more=button('Показать ещё',()=>{limit+=12;draw()},'dm-more');
 const filters=node('div','dm-search',q,cat,node('label','',active,'В наличии'));if(cat.length<3)cat.remove();
 const menu=el('nav','dm-menu');menu.setAttribute('aria-label','Выбор серии');menu.tabIndex=-1;
 const label=el('div','dm-stamp');label.dataset.dmTime='';label.append(schedule());host.append(menu,filters,count,label,grid,more);
 const go=a=>{a.focus({preventScroll:true});a.scrollIntoView({block:'start'})};
 function draw(){
  grid.replaceChildren();menu.replaceChildren();
  const parts=normalize(q.value).trim().split(/\s+/),groups=new Map();
  for(let r of src){
   if(cat.value&&cat.value!==r.group||active.checked&&r.state!=='В наличии'||!parts.every(p=>normalize([heading(r),styleOf(r),r.title,detail(r),r.group].join(' ')).includes(p)))continue;
   const k=[heading(r),r.group].join('|');if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r)
  }
  const all=[...groups.values()],anchor=location.hash.slice(1);
  const match=g=>g.some(r=>r.photo===anchor||r.key===anchor);
  const series=all.length>0&&all.every(g=>wood(g[0]));
  if(anchor&&!series)all.sort((a,b)=>Number(match(b))-Number(match(a)));
  count.textContent=all.length?(series?'Серий — ':'Товаров — ')+groups.size+' · вариантов — '+all.reduce((n,g)=>n+g.length,0):'Измените запрос или снимите фильтр наличия.';
  if(series)menu.append(el('h2','','Выберите серию'));
  for(let g of all.slice(0,series?all.length:limit)){
   g.sort((a,b)=>(anchor?Number(b.photo===anchor||b.key===anchor)-Number(a.photo===anchor||a.key===anchor):0)||Number(b.buy)-Number(a.buy)||b.year-a.year||mass(a)-mass(b)||a.price-b.price);
   const one=g[0],name=heading(one),selected=note(''),info=el('div','dm-inner'),sel=el('select'),line=el('div','dm-flex'),action=el('div','dm-flex');
   const photo=gallery(g,name),styles=[...new Set(g.map(styleOf))],designSelect=el('select');
   const card=node('article','dm-item',photo.box,info);card.tabIndex=-1;card.dataset.variants=g.length;
   if(one.photo)card.dataset.photo=one.photo;
   if(anchor&&match(g))card.dataset.selected='1';
   if(series){
    const nav=button('',()=>go(card),'dm-series');
    nav.append(picture(g.find(r=>r.photo)||one),el('span','',name==='Шкатулки для сотового мёда'?'Шкатулки':name));
    if(name==='Шкатулки для сотового мёда')nav.setAttribute('aria-label',name);menu.append(nav)
   }
   sel.setAttribute('aria-label',wood(one)?'Размер и цена':'Фасовка и год');
   designSelect.setAttribute('aria-label','Исполнение');
   for(const style of styles)designSelect.add(new Option(style||'Стандартное',style));
   info.append(el('div','dm-caption',one.group),el('h3','',name));
   if(hasStory(one))addStoryButton(one,info,()=>g[Number(sel.value)]);
   if(styles.length>1)info.append(designSelect);
   if(g.length>1)info.append(sel);
   selected.setAttribute('aria-live','polite');line.setAttribute('aria-live','polite');
   info.append(selected,line,action);
   if(series)info.append(button('↑ Все серии',()=>go(menu),'dm-back'));
   function choose(){
    const r=g[Number(sel.value)];
    selected.textContent=[styleOf(r),optionText(r)].filter(t=>t&&t!==name).join(' · ');
    if(selected.textContent.length<20&&!r.year&&!styleOf(r)&&g.length>1)selected.textContent='';
    if(r.year)selected.textContent=selected.textContent.replace(new RegExp(r.year+'$'),'Урожай '+r.year);
    photo.select(r);
    line.replaceChildren(el('b','',outdated?'Цена по запросу':rub(r.price)),tag(r));
    const amount=cash.find(x=>x.key===r.key)?.qty;
    const add=button(amount?'Добавлено · '+amount:'В корзину',()=>plus(r),'dm-buy');add.dataset.dmKey=r.key;
    const request='Здравствуйте! Подскажите, есть ли в наличии '+orderLabel(r)+'?';
    action.replaceChildren(r.buy?add:external('Спросить в Telegram ↗',telegram+'?text='+encodeURIComponent(request)))
   }
   let firstChoice=true;
   function sizes(){
    sel.replaceChildren();
    const subset=g.filter(r=>styleOf(r)===designSelect.value);
    subset.sort((a,b)=>b.year-a.year||mass(a)-mass(b)||a.price-b.price);
    for(const r of subset)sel.add(new Option(variant(r),String(g.indexOf(r))));
    const requested=firstChoice&&subset.find(r=>r.key===anchor);
    firstChoice=false;
    sel.value=String(g.indexOf(requested||subset.find(r=>r.buy)||subset[0]));
    choose()
   }
   sel.onchange=choose;designSelect.onchange=sizes;sizes();grid.append(card)
  }
  more.hidden=series||all.length<=limit;more.classList.toggle('dm-hide',more.hidden);
 }
 cat.onchange=q.oninput=active.onchange=()=>{limit=12;draw()};draw();
 const selected=grid.querySelector('[data-selected]');if(selected)selected.scrollIntoView({block:'start'});
}
const warning=t=>el('div','dm-danger',t);
function renderCart(host){
 host.replaceChildren();
 host.append(el('p','dm-caption','Семейная пасека Ларионовых'),el('h1','','Корзина'));
 if(!cacheOK){host.append(warning('Чтобы сохранить корзину, разрешите хранение данных сайта в браузере.'),href('Связаться с пасекой','/contacts/'));return}
 if(!cash.length){host.append(node('div','dm-box',note('Пока пусто. Выберите товары ниже и добавьте их в корзину.')));return}
 const box=el('div','dm-box'),form=el('section','dm-box dm-form');let sum=0,stale=false;
 for(let l of cash){
  const r=index.get(l.key),valid=same(r,l);
  const desc=node('div','',el('h3','',valid&&wood(r)?heading(r):l.title),note(valid&&wood(r)?[styleOf(r),optionText(r)].filter(Boolean).join(' · '):detail(l)),note(l.state+' · '+rub(l.price)+' за шт.'));
  sum+=Math.round(l.price*100)*l.qty;
  if(!valid){stale=true;desc.append(warning(r?.buy?'Условия изменились. '+rub(r.price)+' · '+r.state:'Этот вариант сейчас недоступен.'));
   if(r?.buy)desc.append(button('Согласен с изменениями',()=>{Object.assign(l,choice(r,l.qty));save();renderCart(host)}))}
  function step(q){if(busy||q>999)return;l.qty=q;cash=cash.filter(a=>a.qty>0);save();renderCart(host)}
  desc.append(node('div','dm-step',button('−',()=>step(l.qty-1)),String(l.qty),button('+',()=>step(l.qty+1)),button('Убрать',()=>step(0),'dm-delete')));
  box.append(node('div','dm-line',picture(l),desc,el('b','',rub(l.qty*l.price))))
 }
 box.append(href('Ещё товары ↓','#shop'));
 form.append(node('div','dm-flex',el('b','','Итого'),el('strong','',rub(sum/100))),note('Стоимость доставки согласуем отдельно. Оплата после подтверждения заказа.'));
 host.append(node('div','dm-layout',box,form));
 if(stale||!ready){if(stale)form.append(warning('Проверьте изменения в корзине.'));return}
 form.append(el('h3','','Как оформить заказ'),note('Позвоните на пасеку, чтобы подтвердить состав заказа и договориться о доставке. Можно скопировать список и отправить его нам в мессенджере.'));
 const lines=()=>['Здравствуйте! Хочу заказать продукцию пасеки.',...cash.map((v,i)=>(i+1)+'. '+orderLabel(index.get(v.key))+' — '+v.qty+' шт. × '+rub(v.price)+(v.state==='Наполнение под заказ'?' (под заказ)':'')),'Итого без доставки — '+rub(sum/100)+'.','Подтвердите, пожалуйста, наличие и стоимость доставки.'].join('\n');
 const feedback=el('div','dm-note');feedback.setAttribute('role','status');
 const copy=button('Скопировать заказ',async()=>{
   try{await navigator.clipboard.writeText(lines());feedback.textContent='Список скопирован. Вставьте его в сообщение пасеке.'}
   catch{const text=el('textarea','dm-copy');text.value=lines();text.readOnly=true;text.rows=6;text.setAttribute('aria-label','Текст заказа');feedback.replaceChildren('Скопируйте выделенный текст',text);text.focus();text.select()}
 },'dm-copy-btn');
 const phone=href('Позвонить +7 921 093-59-90','tel:+79210935990','dm-btn dm-buy');
 const draft=encodeURIComponent(lines()),short=draft.length<=3500;
 const tg=external('Написать в Telegram ↗',telegram+(short?'?text='+draft:''));
 const wa=external('Написать в WhatsApp ↗','https://wa.me/79210935990'+(short?'?text='+draft:''));
 const max=external('Написать в MAX ↗','https://max.ru/u/f9LHodD0cOLqatKL66jC-o9M0VfbMkz45EPceX6uCOBDM0S9ViB8JscWGXI');
 const vk=external('Написать в ВК ↗','https://vk.me/dobryjmedru');
 form.append(phone,copy,feedback,note(short?'В Telegram и WhatsApp откроется черновик. Для MAX и ВК скопируйте заказ и вставьте его в чат.':'Скопируйте длинный заказ и вставьте его в выбранный чат.'),tg,max,wa,vk,note('Заказ сохранён на этом устройстве. Для оформления отправьте сообщение или позвоните.'));
}
function hydrate(){
 badge();renderStories().catch(()=>{});
 for(const a of document.querySelectorAll('.showcase.products a:not([data-now])')){
  const id=a.hash.slice(1),pick=items.find(r=>r.photo===id&&r.buy);a.dataset.now='1';a.append(el('span','dm-tip',pick&&!outdated?[!pick.pack&&weightOf(pick),detail(pick),rub(pick.price),pick.state].filter(Boolean).join(' · '):'Смотреть варианты'))
 }
 if(onCart()){
  document.documentElement.dataset.dmCart='';
  const old=document.querySelector('main#content');if(!old||document.querySelector('[data-dm-main]'))return;
  const root=el('main','dm-root');root.dataset.dmMain='1';const area=el('div','dm-page'),cart=el('section'),shop=el('section');shop.id='shop';cart.id='dm-order';cart.style.scrollMarginTop='80px';
  shop.append(el('h2','','Весь ассортимент'));
  area.append(cart,shop);root.append(area);old.after(root);renderCart(cart);if(ready)list(shop,items);else shop.append(warning('Каталог временно недоступен. Вы можете оформить заказ по телефону.'),href('Позвонить','tel:+79210935990'));
  if(location.hash==='#shop')shop.scrollIntoView();
 }else{
  delete document.documentElement.dataset.dmCart;document.querySelector('[data-dm-main]')?.remove();
  for(const a of document.querySelectorAll('.offers,.order-card')){
   if(a.matches('.order-card')&&a.closest('.offers')||a.nextElementSibling?.hasAttribute('data-now'))continue;
   const ids=new Set(a.matches('.order-card')?[a.id]:[...a.querySelectorAll('.order-card')].map(b=>b.id));
   const part=location.pathname.replace(/\/$/,'');
   const rows=items.filter(x=>part.startsWith('/catalog/candles')?x.group==='Свечи':part.startsWith('/catalog/sets')?x.group==='Подарки':part==='/catalog/honey'?['Мёд','Сотовый мёд','Крем-мёд'].includes(x.group):part.startsWith('/catalog/packaging')?x.group==='Тара и изделия':part==='/catalog/bee-products'?['С пасеки','Крем-мёд','Сотовый мёд'].includes(x.group):ids.has(x.photo)&&x.photo);
   const host=el('section','dm-root');host.dataset.now='1';a.after(host);if(ready)list(host,rows);else host.append(warning('Для уточнения наличия свяжитесь с пасекой.'),href('Контакты','/contacts/'))
  }
 }
}
// Только опубликованные товарные данные. Первичный снимок загружается с домена пасеки.
const PUBLIC_SHEET='1pqvHF81qcw5HzJMYyjmCdRVf5O7JdRWuFIGtfWnXSfY';
const FEED='https://docs.google.com/spreadsheets/d/'+PUBLIC_SHEET+'/gviz/tq?gid=0&headers=1&range=A1%3AL1000';
const SNAP='dobryymed:prices:1';
let stamp='',outdated=false;
function decodeTable(res){
 if(res?.status!=='ok')throw Error('catalog');
 const {cols,rows}=res.table;
 const time=cols[9].label.replace(/^Обновлено /,''),version=cols[11].label.replace(/^Версия /,'');
 if(cols[10].label!=='Строк '+rows.length)throw Error('size');
 const grid=rows.map(({c})=>Array.from({length:9},(_,i)=>c[i]?.v??''));
 return {time,version,grid}
}
async function verified(v){
 if(!v||!Array.isArray(v.grid)||!v.grid.length||v.grid.length>999||!/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(v.time)||!/^[a-f0-9]{16}$/.test(v.version))throw Error('snapshot');
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(v.grid)));
 if(Array.from(new Uint8Array(digest).slice(0,8),n=>n.toString(16).padStart(2,'0')).join('')!==v.version)throw Error('integrity');
 const ids=new Set();
 for(const r of v.grid){
  if(r.length!==9||!/^dm-[a-f0-9]{16}$/.test(r[0])||ids.has(r[0])||!r[1]||typeof r[5]!=='number'||r[5]<=0||!['ДА','НЕТ'].includes(r[7])||!['В наличии','Наполнение под заказ','Уточнить наличие'].includes(r[6]))throw Error('record');
  ids.add(r[0])
 }
 return v
}
async function remote(){
 const cb='dmPublicCatalog'+Math.floor(Math.random()*1e9);
 return new Promise((ok,fail)=>{
   const tag=el('script');tag.referrerPolicy='no-referrer';tag.async=true;
   const done=()=>{clearTimeout(timer);tag.remove();delete window[cb]};
   const reject=()=>{done();fail(Error('offline'))};
   const timer=setTimeout(reject,6500);
   window[cb]=response=>{done();try{ok(decodeTable(response))}catch(e){fail(e)}};
   tag.onerror=reject;tag.src=FEED+'&tqx=out:json;responseHandler:'+cb;
   document.head.append(tag)
 })
}
function showPrices(v){
 stamp=v.time;
 const lag=Date.now()-Date.parse(v.time.replace(' ','T')+'+03:00');
 outdated=!(lag>=-300000&&lag<=27*3600000);
 items=v.grid.map(([key,title,pack,group,year,price,state,buy,photo])=>({key,title,pack,group,year,price,state:outdated?'Уточнить наличие':state,buy:!outdated&&buy==='ДА',photo}));
 index=new Map(items.map(r=>[r.key,r]));ready=true;
 document.documentElement.dataset.snapshot=v.version;
 document.documentElement.dataset.updated=v.time
}
function schedule(){
 const ts=stamp.slice(0,10).split('-').reverse().join('.')+' в '+stamp.slice(11,16)+' МСК';
 return outdated?warning('Последнее обновление '+ts+'. Уточните актуальные цены и наличие по телефону.'):note('Цены и наличие обновлены '+ts+'.')
}
async function refresh(received){
 const fresh=received||await verified(await remote());
 if(fresh.time<stamp)return;
 try{localStorage.setItem(SNAP,JSON.stringify(fresh))}catch{}
 const changed=!ready||fresh.version!==document.documentElement.dataset.snapshot||outdated;
 showPrices(fresh);document.documentElement.dataset.dmSource='sheet';
 if(!changed){
  for(const s of document.querySelectorAll('[data-dm-time]'))s.replaceChildren(schedule());
  return
 }
 for(const s of document.querySelectorAll('.dm-root[data-now],[data-dm-main],.dm-tip'))s.remove();
 for(const a of document.querySelectorAll('.showcase.products a[data-now]'))delete a.dataset.now;
 hydrate()
}
async function start(){
 load();badge();
 const next=remote().then(verified).catch(()=>null);
 const local=await Promise.allSettled([Promise.resolve().then(()=>verified(JSON.parse(localStorage.getItem(SNAP)))),fetch('/dm-catalog.json',{credentials:'omit',cache:'no-cache'}).then(r=>r.json()).then(verified)]);
 const snapshot=local.map(r=>r.value).filter(Boolean).sort((a,b)=>b.time.localeCompare(a.time))[0];
 if(snapshot){showPrices(snapshot);document.documentElement.dataset.dmSource='local'}
 else {const v=await next;if(v)showPrices(v)}
 document.documentElement.dataset.dm='1';hydrate();
 let tick;
 new MutationObserver(list=>{if(list.some(m=>[...m.addedNodes].some(n=>n.nodeType===1&&!n.closest('.dm-root,.dm-bag,.dm-tip')))){clearTimeout(tick);tick=setTimeout(hydrate,120)}}).observe(document.body,{childList:true,subtree:true});
 window.addEventListener('pageshow',e=>{if(e.persisted&&!busy)location.reload()});
 window.addEventListener('storage',e=>{if(e.key===BOOK){load();badge();if(onCart())location.reload()}});
 const v=await next;if(v)await refresh(v);
 setInterval(()=>{if(!document.hidden)refresh().catch(()=>{})},30*60000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-Date.parse(stamp.replace(' ','T')+'+03:00')>1800000)refresh().catch(()=>{})});
}
start().catch(()=>{if(!ready){document.documentElement.dataset.dm='1';hydrate()}})
})();
