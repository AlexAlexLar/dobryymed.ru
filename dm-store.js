(()=>{
'use strict';
if(window.dmShopInstalled)return;window.dmShopInstalled=true;
const pics={"drone-homogenate": "/images/thumb/bee-products/drone-homogenate-1.webp", "propolis": "/images/thumb/bee-products/propolis-1.webp", "zabrus": "/images/thumb/bee-products/zabrus-1.webp", "perga": "/images/thumb/bee-products/perga-1.webp", "propolis-extract": "/images/thumb/bee-products/propolis-extract-1.webp", "royal-jelly": "/images/thumb/bee-products/royal-jelly-1.webp", "pollen": "/images/thumb/bee-products/pollen-1.webp", "cream-northern": "/images/thumb/bee-products/cream-northern-1.webp", "honey-perga-paste": "/images/thumb/bee-products/honey-perga-paste-1.webp", "wax-moth-extract": "/images/thumb/bee-products/wax-moth-extract-1.webp", "cream-propolis": "/images/thumb/bee-products/cream-propolis-1.webp", "acacia-light-gold": "/images/thumb/honey/catalog/acacia-light-gold.webp", "linden-bashkir": "/images/thumb/honey/catalog/linden-bashkir.webp", "buckwheat": "/images/thumb/honey/catalog/buckwheat.webp", "sainfoin": "/images/thumb/honey/catalog/sainfoin.webp", "maple-honey": "/images/thumb/honey/catalog/maple-honey.webp", "buckwheat-mixed": "/images/thumb/honey/catalog/buckwheat-mixed.webp", "northern-forest-dark": "/images/thumb/honey/catalog/northern-forest-dark.webp", "flower-mixed": "/images/thumb/honey/catalog/flower-mixed.webp", "acacia-snow-white": "/images/thumb/honey/catalog/acacia-snow-white.webp", "may-honey": "/images/thumb/honey/catalog/may-honey.webp", "northern-light": "/images/thumb/honey/catalog/northern-light.webp", "maple-hawthorn": "/images/thumb/honey/catalog/maple-hawthorn.webp", "linden-shipov-les": "/images/thumb/honey/catalog/linden-shipov-les.webp", "goldenrod": "/images/thumb/honey/catalog/goldenrod.webp", "barrel-1": "/images/barrels/0d59e87016e5aaf615a1.webp", "barrel-2": "/images/barrels/d7d847baf9ef6eb3b62b.webp", "barrel-3": "/images/barrels/fc80e1ed706ab3c8ccb9.webp", "barrel-4": "/images/barrels/7ed9ae8d6edf04afbe05.webp", "barrel-5": "/images/barrels/7819f8911e165a8982ed.webp", "barrel-6": "/images/barrels/f9516a21fe7801992fbe.webp", "barrel-7": "/images/barrels/68d33937ea6f45d02e8f.webp", "barrel-9": "/images/barrels/c05c2d8c6221a50586c6.webp", "barrel-10": "/images/barrels/74b3afbce128e121e0b6.webp", "barrel-11": "/images/barrels/0f4787551b49b1f4d15b.webp", "barrel-12": "/images/barrels/ef06654616b14b74fc95.webp", "barrel-13": "/images/barrels/0725304e71dddf5e60a6.webp", "barrel-14": "/images/barrels/78690751e0a8a9ea5570.webp", "barrel-15": "/images/barrels/d273ff99b7440d989036.webp", "barrel-16": "/images/barrels/1309306359618c9e9b1d.webp", "barrel-17": "/images/barrels/455e9b078fb29b8cab38.webp", "barrel-18": "/images/barrels/ec82620ed8a1b71dcf28.webp", "barrel-19": "/images/barrels/396066027e864bcfa0d5.webp", "barrel-20": "/images/barrels/88b118676322aefd5a8f.webp", "barrel-22": "/images/barrels/d82362c3668319d21778.webp", "barrel-23": "/images/barrels/2524ceab03d4cc31eb2f.webp", "barrel-28": "/images/barrels/0aa4ff64ed5c4b82423a.webp", "barrel-29": "/images/barrels/0161f43991cdb6d070d3.webp", "barrel-31": "/images/barrels/afb7c29a421b817da458.webp", "barrel-32": "/images/barrels/c18feddf2175d8ea25b5.webp"};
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
function heading(r){
 if(r.group==='Мёд'&&r.photo)return honeyNames[r.photo]||r.title;
 if(r.photo?.startsWith('barrel-'))return r.title.replace(/\s+на\s+\d.*$/i,'')+(r.pack&&/Крышка/i.test(r.pack)?' · '+r.pack.toLowerCase():'');
 return r.title
}
const honeyNames={"acacia-snow-white": "Акациевый мёд — кипенно-белый", "acacia-light-gold": "Акациевый мёд — светло-золотой", "may-honey": "Майский (акация, черноклён, сады)", "maple-honey": "Черноклёновый мёд", "maple-hawthorn": "Майский Черноклён-Боярышник 2025", "sainfoin": "Эспарцетовый мёд", "linden-shipov-les": "Липовый мёд «Шипов лес»", "linden-bashkir": "Липовый мёд «Башкирский»", "northern-light": "Северное разнотравье — светлый", "northern-forest-dark": "Северное разнотравье — лесной тёмный", "buckwheat": "Гречишный мёд", "buckwheat-mixed": "Гречишное разнотравье", "goldenrod": "Золотарниковый мёд", "flower-mixed": "Разнотравье цветочное", "cream-northern": "Крем-мёд (северный)", "cream-propolis-1": "Крем-мёд с прополисом 1%", "cream-propolis-2": "Крем-мёд с прополисом 2%", "cream-propolis-5": "Крем-мёд с прополисом 5%"};
function variant(r){
 const weight=weightOf(r);
 const pack=r.pack&&!/\d/.test(r.pack)&&weight ? weight+' · '+r.pack : r.pack||weight;
 return [pack,r.year&&('Урожай '+r.year),(outdated?'':rub(r.price))].filter(Boolean).join(' · ');
}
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
 const icons={
 'Свечи':'<path d="M29 36h26v35H29z M29 44c9-8 15 11 26 0 M42 36V25 M42 9c-10 11-8 17 0 17 8-1 9-6 0-17Z M42 3v2 M24 19h-6 M59 19h6 M22 6l5 5 M62 6l-5 5"/>',
 'Подарки':'<path d="M17 37h50v34H17zM12 26h60v11H12zM37 26h10v45H37z M42 26C32-1 11 10 23 22q4 4 19 4C51-1 74 10 61 22q-5 4-19 4Z"/>',
 'Сотовый мёд':'<path d="M28 17l14 8v16l-14 8-14-8V25z M56 17l14 8v16l-14 8-14-8V25z M42 41l14 8v16l-14 8-14-8V49z M50 29l6-4 6 4 M22 29l6-4 6 4"/>',
 'Тара и изделия':'<ellipse cx="42" cy="18" rx="22" ry="7"/><path d="M20 18Q9 42 20 64q22 15 44 0 11-22 0-46 M17 28q25 12 50 0 M15 33q27 13 54 0 M15 51q27 13 54 0 M16 56q26 13 52 0 M31 24q-6 24 0 44 M53 24q6 24 0 44 M42 25v45"/>'
 };
 if(Object.hasOwn(icons,r.group)){box.innerHTML='<svg width="80" height="80" viewBox="0 0 84 84" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true">'+icons[r.group]+'</svg>';return box}
 box.innerHTML='<svg width="84" height="84" viewBox="0 0 84 84" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M42 8 71 25v34L42 76 13 59V25Z"/><ellipse cx="42" cy="45" rx="8" ry="15"/><path d="M35 41h14m-14 8h14m-13-9C19 11 13 55 34 46m14-6c17-29 23 15 2 6M39 31l-4-7m10 7 4-7"/></svg>';return box}
 if(!r.photo&&/^Пыльца \d/.test(r.title)&&!r.pack)r={...r,photo:'pollen'};
 if(!r.photo&&/^Перга (450|0,6)/.test(r.title))r={...r,photo:'perga'};
 if(!Object.hasOwn(pics,r.photo)){const box=blank();box.dataset.kind=r.group||'';return box}
 const a=el('img');a.src=pics[r.photo];a.alt='';a.loading='lazy';a.onerror=()=>a.replaceWith(blank());return a
}
function onCart(){return /^\/cart\/?$/.test(location.pathname)}
function choice(r,q){
 return {key:r.key,title:r.title,pack:r.pack,year:r.year,qty:q,price:r.price,state:r.state,photo:r.photo}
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
function list(host,src){
 if(!src.length){host.append(note('Для этого раздела пока нет предложений.'),href('Весь ассортимент','/cart/#shop'));return}
 const q=el('input');q.type='search';q.placeholder='Сорт, фасовка или год';q.setAttribute('aria-label','Поиск по товарам');
 const active=el('input');active.type='checkbox';const cat=el('select');cat.setAttribute('aria-label','Раздел');
 cat.add(new Option('Все категории',''));for(let v of [...new Set(src.map(r=>r.group))])cat.add(new Option(v,v));
 const grid=el('div','dm-grid'),count=note('');let limit=12;const more=button('Показать ещё',()=>{limit+=12;draw()},'dm-more');
 const filters=node('div','dm-search',q,cat,node('label','',active,'В наличии'));if(cat.length<3)cat.remove();
 const label=el('div','dm-stamp');label.dataset.dmTime='';label.append(schedule());host.append(filters,count,label,grid,more);
 function draw(){
  grid.replaceChildren();
  const parts=normalize(q.value).trim().split(/\s+/),groups=new Map();
  for(let r of src){
   if(cat.value&&cat.value!==r.group||active.checked&&r.state!=='В наличии'||!parts.every(p=>normalize([r.title,detail(r),r.group].join(' ')).includes(p)))continue;
   const k=[heading(r),r.photo,r.group].join('|');if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r)
  }
  let all=[...groups.values()];const anchor=location.hash.slice(1);
  if(anchor)all.sort((a,b)=>Number(b[0].photo===anchor)-Number(a[0].photo===anchor));
  count.textContent=all.length?'Найдено товаров — '+groups.size:'Измените запрос или снимите фильтр наличия.';
  for(let g of all.slice(0,limit)){
   g.sort((a,b)=>Number(b.buy)-Number(a.buy)||Number(b.state==='В наличии')-Number(a.state==='В наличии')||b.year-a.year||a.price-b.price);
   const one=g[0],selected=note(''),info=el('div','dm-inner'),sel=el('select'),line=el('div','dm-flex'),action=el('div','dm-flex');
   sel.setAttribute('aria-label','Фасовка и год');g.forEach((v,i)=>sel.add(new Option(variant(v),String(i))));
   function choose(){
    let r=g[Number(sel.value)];selected.textContent=variant(r).split(' · ').slice(0,-1).join(' · ');
    line.replaceChildren(el('b','',outdated?'Цена по запросу':rub(r.price)),tag(r));
    const amount=cash.find(x=>x.key===r.key)?.qty;
    const add=button(amount?'Добавлено · '+amount:'В корзину',()=>plus(r),'dm-buy');add.dataset.dmKey=r.key;
    action.replaceChildren(r.buy?add:href('Спросить на пасеке','/contacts/'))
   }
   info.append(el('div','dm-caption',one.group),el('h3','',g.length>1?heading(one):one.title));
   if(g.length>1)info.append(sel,selected);else if(detail(one))info.append(note(detail(one)));
   sel.onchange=choose;choose();info.append(line,action);
   const card=node('article','dm-item',picture(one),info);if(one.photo)card.dataset.photo=one.photo;grid.append(card)
  }
  more.hidden=all.length<=limit;more.classList.toggle('dm-hide',more.hidden);
 }
 cat.onchange=q.oninput=active.onchange=()=>{limit=12;draw()};draw();
 const selected=location.hash.slice(1);if(selected&&selected!=='shop'&&grid.firstChild?.dataset.photo===selected)grid.firstChild.scrollIntoView({block:'start'});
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
  const desc=node('div','',el('h3','',l.title),note(detail(l)),note(l.state+' · '+rub(l.price)+' за шт.'));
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
 const lines=()=>['Здравствуйте! Хочу заказать продукцию пасеки.',...cash.map((v,i)=>(i+1)+'. '+[v.title,detail(v)].filter(Boolean).join(' · ')+' — '+v.qty+' шт. × '+rub(v.price)+(v.state==='Наполнение под заказ'?' (под заказ)':'')),'Итого без доставки — '+rub(sum/100)+'.','Подтвердите, пожалуйста, наличие и стоимость доставки.'].join('\n');
 const feedback=el('div','dm-note');feedback.setAttribute('role','status');
 const copy=button('Скопировать заказ',async()=>{
   try{await navigator.clipboard.writeText(lines());feedback.textContent='Список скопирован. Вставьте его в сообщение пасеке.'}
   catch{const text=el('textarea','dm-copy');text.value=lines();text.readOnly=true;text.rows=6;text.setAttribute('aria-label','Текст заказа');feedback.replaceChildren('Скопируйте выделенный текст',text);text.focus();text.select()}
 },'dm-copy-btn');
 const phone=href('Позвонить +7 921 093-59-90','tel:+79210935990','dm-btn dm-buy');
 const messenger=href('Написать в Telegram ↗','https://t.me/dobryjmed','dm-btn');messenger.target='_blank';messenger.rel='noopener noreferrer';
 form.append(phone,copy,feedback,messenger,note('Корзина сохранена на этом устройстве. Заказ ещё не отправлен.'));
}
function hydrate(){
 badge();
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
   const rows=items.filter(x=>part.startsWith('/catalog/candles')?x.group==='Свечи':part.startsWith('/catalog/sets')?x.group==='Подарки':part==='/catalog/honey'?['Мёд','Сотовый мёд','Крем-мёд'].includes(x.group):part==='/catalog/packaging'?x.group==='Тара и изделия':part==='/catalog/bee-products'?['С пасеки','Крем-мёд','Сотовый мёд'].includes(x.group):ids.has(x.photo)&&x.photo);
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
