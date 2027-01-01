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
// Упаковка. Фотографии серий и габариты не участвуют в расчёте цен и остатков.
for(const id of ["barrel-1","barrel-2","barrel-3","barrel-4","barrel-5","barrel-6","barrel-7","barrel-8","barrel-9","barrel-10","barrel-11","barrel-12","barrel-13","barrel-14","barrel-15","barrel-16","barrel-17","barrel-18","barrel-19","barrel-20","barrel-21","barrel-22","barrel-23","barrel-24","barrel-25","barrel-26","barrel-27","barrel-28","barrel-29","barrel-30","barrel-31","barrel-32","stick-16","stick-10","stick-8","spoon-13","spoon-birch","barrel-health","barrel-buckwheat","barrel-pollen","comb-wood","comb-card","basket-cube","basket-flowers"])pics[id]='/images/thumb/pack-202612/'+id+'.webp';
const packDimensions={"dm-887a7605f543d275":"50 × 80","dm-fcda72bb3775427b":"60 × 95","dm-7f003e11cc3cfa3a":"80 × 115","dm-3131f52291a987d3":"105 × 150","dm-136d98c82a7f4552":"120 × 180","dm-b3c4ce2752d371c9":"125 × 190","dm-3b78c04cdd0fec39":"140 × 215","dm-82282a24bbd5cb2c":"160 × 230","dm-a7902d3dba0a4ebf":"185 × 255","dm-295a4185a250e765":"210 × 280","dm-4de7f12a6314d5de":"220 × 300","dm-526e59532c454c8c":"230 × 325","dm-f25b6e69daaaa2d6":"250 × 347","dm-026630cd1dc4d3f6":"280 × 380","dm-ed8117685a37b88b":"300 × 390","dm-97d7fe233055fe48":"85 × 95","dm-b45f35baa4bdbdcd":"95 × 120","dm-36cb754764810a70":"120 × 145","dm-c974100d7b246977":"135 × 160","dm-881d3c29c5c5b321":"150 × 175","dm-6379d94fc17512b2":"185 × 195","dm-12bce01131aed30c":"195 × 210","dm-ba8931913563df4c":"205 × 225","dm-8a417c0f28712706":"240 × 250","dm-28d295d6c908c13e":"250 × 260","dm-08ad98cc286176e6":"260 × 280","dm-e2771462d8a44c2d":"85 × 96","dm-214c4af8d78a711a":"95 × 121","dm-2a5e663bcd602333":"120 × 146","dm-c11532d79bd3fff4":"160 × 135","dm-410a946505e84cd5":"175 × 150","dm-c3439c366715389e":"195 × 180","dm-a6d7ad8bbdc26168":"90 × 110","dm-f5458363af073756":"100 × 125","dm-ff6eb2e107108334":"115 × 156","dm-d8aeb933bb5e7a1c":"138 × 180","dm-543983d1f040e872":"85 × 95","dm-06a225f2df332890":"95 × 120","dm-a0323d12da62db84":"120 × 145","dm-6cbc09a9d943a0b5":"135 × 160","dm-99b44b4cb8a8907d":"150 × 175","dm-0697b84bf1c6ffb5":"90 × 92","dm-42efcf16f869c34e":"110 × 112","dm-cf181a67ea5194d2":"125 × 124","dm-74659c470abcae1f":"150 × 143","dm-f4085508ae91678d":"170 × 160","dm-05525cff18cd28eb":"190 × 180","dm-0ef4fc977b71e6f9":"210 × 178","dm-6c187602c7e50016":"215 × 205","dm-66d162fe1cb1ecbd":"240 × 230","dm-f2b26b8c6104f451":"260 × 250","dm-c4513171c0b70263":"280 × 270","dm-f1f222d20e11ef16":"320 × 310","dm-5e1720e990acdf97":"90 × 92","dm-5bae3885ed04530a":"110 × 112","dm-6ac21e1484b130cd":"125 × 124","dm-051d076beb682b42":"150 × 143","dm-4347f031f46c930c":"170 × 160","dm-e13623471a64839c":"190 × 180","dm-e32dc866b60c71d6":"210 × 178","dm-20a19bf15fff278e":"215 × 205","dm-54d5ad6b3884236b":"240 × 230","dm-c88546c42ac6f6e0":"260 × 250","dm-36329784581d068d":"280 × 270","dm-78e728eb88d87c4f":"320 × 310","dm-19ab4aa82d1fad2a":"90 × 92","dm-9d3c94b2bada33b7":"110 × 112","dm-753b17554cecc4a2":"125 × 124","dm-d437ba9d67a345b2":"150 × 143","dm-e8d7083e8e4b4d56":"170 × 160","dm-02bcb70fad4fdf99":"190 × 180","dm-7f380e08f76152a2":"200 × 190","dm-e961e62187f3ac6f":"215 × 205","dm-8241956d1829b505":"240 × 230","dm-63f80921a69814cc":"260 × 250","dm-16f9c4544f914ebd":"280 × 270","dm-c5ff612765f721a4":"320 × 310","dm-817a82b7b38b17a0":"350 × 340","dm-7df96f9d0b976c2f":"90 × 92","dm-27f25310aaf0fcd3":"110 × 112","dm-3600b2c7435fffcb":"125 × 124","dm-7dac1e6e7e269401":"150 × 143","dm-089c3dac263018b5":"170 × 160","dm-a0b04e423308d457":"190 × 180","dm-25aea9fa529efe87":"200 × 190","dm-9529c86ab92c0e07":"215 × 205","dm-5cd81950f7deb3cd":"240 × 230","dm-4d7d8f444c8a7969":"260 × 250","dm-ef23d9326e335236":"265 × 255","dm-e4778dd47b82b1bc":"280 × 270","dm-4a84b9bd1a7c2680":"320 × 310","dm-fd0bd10b32becd20":"350 × 340","dm-8c0aa45548336802":"90 × 92","dm-34e10d4ba9b86321":"110 × 112","dm-5997ceba8eaa0eb4":"125 × 124","dm-f862c1216f94fdd5":"150 × 143","dm-75fd3a53be5495d2":"170 × 160","dm-c6d0a37b16170495":"190 × 180","dm-e0bdddbff07df316":"200 × 190","dm-90154b37d6d466ed":"215 × 205","dm-73e6346989fde2a9":"240 × 230","dm-8d49af48666afdb1":"260 × 250","dm-75afe4e15cb55f78":"280 × 270","dm-a5e45716ff42ebb8":"320 × 310","dm-09b758d569250572":"350 × 340","dm-f0600b92321d1184":"90 × 92","dm-827df75f46cc8c79":"110 × 112","dm-182ff196d9451ddd":"125 × 124","dm-0400406e02631552":"150 × 143","dm-075721a65712044d":"170 × 160","dm-56833ed89baa137c":"190 × 180","dm-ea989890a5e6c83b":"200 × 190","dm-d0fa5abd5d24689f":"215 × 205","dm-da96012e7aa2fe66":"240 × 230","dm-8bd7b70711d1f5f8":"260 × 250","dm-d5b35cebe5ac2dfa":"280 × 270","dm-156ffb2f4873d5f4":"320 × 310","dm-80fdc00e3970a822":"350 × 340","dm-98929fbf86cf99ea":"90 × 92","dm-da7d4f8ecd107f89":"110 × 112","dm-d1316eecbe0597a1":"125 × 124","dm-e916b2a0938e9422":"150 × 143","dm-1d52d28fd6f93bca":"170 × 160","dm-ae54efdb9bb9b17b":"190 × 180","dm-60eec8582e87ddb2":"200 × 190","dm-42f952dd8db82b19":"215 × 205","dm-5e47cd3e4bc825f4":"240 × 230","dm-35c6719326250674":"260 × 250","dm-26ee0aad5ecc2105":"280 × 270","dm-8166c7adb54ab2a0":"320 × 310","dm-23adcf2e079372a3":"350 × 340","dm-24a510657dd69637":"90 × 92","dm-fe26fc77fc4ef4d3":"110 × 112","dm-8ab3aef9db64f4e0":"125 × 124","dm-6499bf16cc74e28a":"150 × 143","dm-3b51349979753e6c":"170 × 160","dm-6a58dc38021858d6":"190 × 180","dm-7ef808a9d12d5dd9":"190 × 180","dm-0e513f1ae285cc45":"200 × 190","dm-8c77396fc00beb3e":"215 × 205","dm-f9da56b9725d588f":"240 × 230","dm-df2729e1f946f537":"260 × 250","dm-ff9400a232460c89":"280 × 270","dm-967e0c9a333be98c":"320 × 310","dm-74e35d144469d331":"350 × 340","dm-8409c198a6446430":"95 × 115","dm-59c6d5b9059f59ef":"110 × 130","dm-abd965b12afab6c5":"125 × 150","dm-9641362b3e62ba19":"130 × 160","dm-efb1dd02675d66b2":"170 × 160","dm-8f31ea8ca9a468b4":"150 × 190","dm-d73493c4ff3a1eea":"180 × 260","dm-35c076692d0c7c78":"95 × 115","dm-f5082dee9c63e457":"110 × 130","dm-fcbcf3e292a56228":"125 × 150","dm-5c60076dbeb15749":"130 × 160","dm-b79be2a8ff76d64d":"80 × 210","dm-3dd431fd83093e61":"105 × 230","dm-563aa5da9161cdf0":"120 × 260","dm-3a5cb9faf21a2b04":"80 × 210","dm-e84e34c037039129":"105 × 230","dm-42d8f37af2426de4":"120 × 260","dm-a03dc3d2f182c363":"130 × 290","dm-7fae5eabc8da1916":"160 × 310","dm-a2c53be8df847c30":"180 × 330","dm-9f1a0d9c8a320492":"200 × 120","dm-39984cbd2a561cb8":"210 × 160","dm-ade19822285ca510":"220 × 190","dm-305cf2bbb0f1f818":"200 × 120","dm-fd485b88e7b99e28":"210 × 160","dm-c9132c6e6812e58a":"220 × 190","dm-c1274087cc08bbaf":"250 × 240","dm-f13f46d85e046b46":"260 × 240","dm-c579a1894fbf3e74":"70 × 90","dm-1b57de63c38997e9":"80 × 105","dm-8dbd74cea0133080":"90 × 130","dm-46f8068d97f94377":"110 × 140","dm-36a6936190ba9333":"125 × 150","dm-b6a595b82a7c8572":"100 × 127","dm-11d56cc9118ec458":"126 × 153","dm-9e6c9136185b4641":"136 × 173","dm-1ae8516d2ff9e672":"144 × 179","dm-8fb26efa604a71bc":"152 × 192","dm-e1e9b7f2815581c4":"190 × 237","dm-8d108bfd84febe01":"80 × 140","dm-1a2fdb533bc11abe":"140 × 120","dm-b520e3acd6b3e27d":"80 × 140","dm-9078510a6c7450b7":"140 × 120","dm-82f3f738e2a90fa7":"95 × 270","dm-894c406fabc4e9f6":"105 × 290","dm-9904fb5b1edb87da":"125 × 350","dm-46aa44fcb6202bf4":"70 × 90","dm-cde3b23f2818255a":"80 × 105","dm-942dd5e0db8239cb":"90 × 130","dm-9327c2ada5a9c43c":"110 × 140","dm-a2b33fcc2e6e16f5":"125 × 150","dm-4b6dcb84cf4e585c":"90 × 92","dm-e4290fddba9b338a":"110 × 112","dm-1f2500f0cab64eb4":"125 × 124","dm-b4d6e696704a13e5":"90 × 92","dm-36f1bcd95fea3528":"110 × 112","dm-c2fb4f1952f7b264":"125 × 124","dm-1ebd766b3d45b718":"150 × 143","dm-f10fe2fedfedbaea":"90 × 92","dm-e0879944854ea8f1":"110 × 112","dm-67fbd3ab4d6e3f6d":"125 × 124"};
const boxes='Шкатулки для сотового мёда',baskets='Корзинки',spoons='Деревянные ложки';
const barrelSeries={
 'barrel-1':'Медок',
 'barrel-2':'Царский',
 'barrel-3':'Туесок',
 'barrel-4':'Туесок с кольцами · крышка-защёлка',
 'barrel-5':'Туесок · плотная крышка',
 'barrel-6':'Туесок · крышка-защёлка',
 'barrel-7':'Купеческий светлый',
 'barrel-8':'Купеческий тёмный',
 'barrel-9':'Бондарь светлый · крышка-защёлка',
 'barrel-10':'Бондарь светлый · крышка-шишечка',
 'barrel-11':'Бондарь тёмный · крышка-защёлка',
 'barrel-12':'Бондарь тёмный · крышка-шишечка',
 'barrel-13':'Бондарь двухцветный · крышка-защёлка',
 'barrel-14':'Бондарь двухцветный · крышка-шишечка',
 'barrel-15':'Пасечник',
 'barrel-16':'Пасечник с ложкой',
 'barrel-17':'Медведь на крышке · ручная работа',
 'barrel-18':'Медведь на крышке · выточка на станке',
 'barrel-19':'Медведь на подставке · ручная работа',
 'barrel-20':'Медведь на подставке · выточка на станке',
 'barrel-21':'Кадушка',
 'barrel-22':'Пенёк',
 'barrel-23':'Улей',
 'barrel-24':'Кубик',
 'barrel-25':'Горшочек с ложкой',
 'barrel-26':'Горшочек Хохлома',
 'barrel-27':'Горшочек Хохлома с кольцами',
 'barrel-28':'Церковь',
 'barrel-29':'Сота светлая',
 'barrel-30':'Сота тёмная',
 'barrel-31':'Сота со стеклом',
 'barrel-32':'Дупло',
 'barrel-health':'Бондарь двухцветный · Бочонок здоровья',
 'barrel-buckwheat':'Бондарь тёмный · Гречишный мёд',
 'barrel-pollen':'Бондарь двухцветный · Пыльца',
};
const seriesOrder=[...Object.values(barrelSeries).slice(0,32),'Палочка',spoons,...Object.values(barrelSeries).slice(32),boxes,baskets];
const seriesName=r=>r.ed?.title||wood(r)&&barrelSeries[r.photo]||heading(r);
const shortSeries={[boxes]:'Шкатулки',[spoons]:'Ложки','Палочка':'Палочки'};
const packOptions={
 'sota-light':['Бочонок Сота светлый на 0,5 кг','Светлая · 0,5 кг','barrel-29'],
 'sota-dark':['Бочонок Сота тёмный на 0,5 кг','Тёмная · 0,5 кг','barrel-30'],
 'sota-glass':['Бочонок Сота со стеклом на 0,5 кг','Со стеклом · 0,5 кг','barrel-31'],
 'spoon-13':['Деревянная ложка для мёда 13 см','13 см','spoon-13'],
 'spoon-14.5':['Деревянная ложка для мёда из берёзы 14,5 см','14,5 см · берёза','spoon-birch'],
 'spoon-19':['Деревянная ложка для мёда из берёзы 19 см','19 см · берёза','spoon-birch'],
 'spoon-45':['Деревянная ложка для мёда из берёзы 45 см','45 см · берёза','spoon-birch'],
 'box-card':['Картонная шкатулка для сотового мёда','Картон · 145 × 435 мм','comb-card'],
 'box-wood':['Деревянная шкатулка для сотового мёда','Дерево · 145 × 435 мм','comb-wood'],
 'basket-cube-350':['Картонная корзинка на 2 баночки Куб по 0,35 кг','Куб · 2 × 350 г','basket-cube'],
 'basket-cell-350':['Картонная корзинка на 2 баночки Сота по 0,35 кг','Сота · 2 × 350 г','basket-flowers'],
 'basket-cube-500':['Картонная корзинка на 2 баночки Куб по 0,5 кг','Куб · 2 × 500 г','basket-flowers']
};
// Обычные переходы между статическими страницами перезагружают документ.
const standalone=!!document.querySelector('script[data-dm-store]');
const needsPackaging=!standalone||onCart()||location.pathname==='/'||location.pathname.startsWith('/catalog/packaging/');
const retailReady=!needsPackaging?Promise.resolve(null):fetch('/dm-packaging.json',{credentials:'omit',cache:'no-cache',signal:AbortSignal.timeout(5000)})
 .then(r=>r.json()).then(d=>/^\d{4}-\d\d-\d\d$/.test(d.date)&&d.offers?d:null).catch(()=>null);
let retail=null;
// Только утверждённые исполнения. У одной корзинки и бочонка может быть слово «Сота».
function packCode(r){
 const s=normalize(r.title+' '+r.pack).replace(/(\d),(\d)/g,'$1.$2');
 if(/корзин/.test(s)){
  const small=/0\.35\s*кг|350\s*(?:г|гр)/.test(s),large=/0\.5\s*кг|500\s*(?:г|гр)/.test(s);
  if(/куб/.test(s))return small?'basket-cube-350':large?'basket-cube-500':'';
  return /сота/.test(s)&&small?'basket-cell-350':''
 }
 if(/шкатулк|бокс.*сотов/.test(s)){
  if(/медвед/.test(s)||/\d{3}\s*[xх×*]\s*\d{3}/.test(s)&&!/145\s*[xх×*]\s*435/.test(s))return '';
  if(/картон/.test(s))return 'box-card';
  return /дерев/.test(s)||/^шкатулка для сотового меда$/.test(normalize(r.title))?'box-wood':''
 }
 if(/ложка/.test(s)&&!/горшоч|пасечник/.test(s)){
  const len=s.match(/(\d+(?:\.\d+)?)\s*см/)?.[1];return len?'spoon-'+len:''
 }
 if(/(?:^|[ «"])сота(?:$|[ »"])/.test(s)&&/0\.5\s*кг|500\s*г/.test(s))
  return /стекл/.test(s)?'sota-glass':/темн/.test(s)?'sota-dark':/светл/.test(s)?'sota-light':'';
 return ''
}
function assignPackPhoto(r){
 const t=r.title+' '+r.pack;
 if(/здоровья/i.test(t))return 'barrel-health';
 if(/пыльца/i.test(t))return 'barrel-pollen';
 if(/гречишный м[её]д/i.test(t))return 'barrel-buckwheat';
 if(/уплотнителем/.test(t))return 'barrel-14';
 if(/^Купеческий тёмный/.test(t))return 'barrel-8';
 if(/Хохлома/.test(t))return /кольцами/.test(t)?'barrel-27':'barrel-26';
 if(/^Кадушка/.test(t))return 'barrel-21';
 if(/^Палочка/.test(t))return 'stick-'+parseInt(sizeOf(r),10);
 if(/^Горшочек с ложкой/.test(t))return 'barrel-25';
 if(/кубик/i.test(t))return 'barrel-24';
 return r.photo
}
function withPackaging(list){
 const found=new Set();
 for(const r of list.filter(wood)){
  const code=packCode(r);
  if(Object.hasOwn(packOptions,code)){
   found.add(code);r.packCode=code;r.photo=packOptions[code][2]
  }else r.photo=assignPackPhoto(r)
 }
 if(!retail)return list;
 for(const [code,[title,pack,photo]] of Object.entries(packOptions)){
  const offer=retail.offers[code];
  if(found.has(code)||!offer||!Number.isFinite(offer.price)||offer.price<=0||typeof offer.available!=='boolean')continue;
  const buy=offer.available&&!outdated;
  list.push({key:'pack-'+code,group:'Тара и изделия',title,pack,photo,packCode:code,retailDate:retail.date,year:'',price:offer.price,buy,state:buy?'В наличии':'Уточнить наличие'})
 }
 return list
}
function packCaption(r){
 if(barrelSeries[r.photo])return barrelSeries[r.photo];
 if(r.photo==='spoon-birch')return 'Ложки из берёзы';
 if(r.photo==='basket-flowers')return 'Корзинка с жёлтыми цветами';
 
 if(r.packCode)return [shortSeries[heading(r)]||heading(r),optionText(r).split(' · 145')[0]].join(' · ');
 if(/^Палочка/.test(r.title))return 'Палочка · '+sizeOf(r);
 return [heading(r),styleOf(r)].filter(Boolean).join(' · ')
}
function packNote(r){
 if(heading(r)===baskets)return 'Картонная упаковка для двух стеклянных баночек.';
 if(heading(r)===boxes)return 'Для магазинной рамки с сотовым мёдом. Размер рамки 145 × 435 мм.';
 if(packDimensions[r.key])return 'Размеры '+packDimensions[r.key]+' мм';
 if(heading(r)==='Дупло')return 'Для орехов, сухофруктов и других сыпучих продуктов.';
 return ''
}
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
  if(r.packCode?.startsWith('box-'))return boxes;
  if(r.packCode?.startsWith('basket-'))return baskets;
  if(r.packCode?.startsWith('spoon-')||/^Деревянная ложка/i.test(t))return spoons;
  if(r.packCode?.startsWith('sota-'))return 'Сота';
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
 if(!wood(r)||r.packCode)return '';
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
 if(/уплотнителем/.test(s))return 'Двухцветный, шишечка с уплотнителем';
 if(design[r.photo])return design[r.photo];
 if(/Здоровья/i.test(s))return 'Двухцветный «Здоровья»';
 if(/Пыльца/.test(s))return 'Двухцветный «Пыльца»';
 if(/Гречишный мёд/.test(s))return 'Тёмный «Гречишный мёд»';
 if(/^Купеческий тёмный/.test(s))return 'Тёмный';
 if(/Хохлома/.test(s))return s.includes('кольцами')?'Горшочек с кольцами':'Классический';
 return ''
}
function optionText(r){
 const t=r.title;
 if(r.packCode)return packOptions[r.packCode][1];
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
function capacity(r){
 const size=sizeOf(r)||optionText(r);
 return /уплотнителем/i.test(r.title+' '+r.pack)?size+' · с уплотнителем':size
}
function variant(r){return [wood(r)&&barrelSeries[r.photo]?capacity(r):optionText(r),outdated?'':rub(r.price),!r.buy?'Уточнить наличие':''].filter(Boolean).join(' · ')}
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
 btn.textContent='Корзина'+(count?' · '+count:'');btn.href=onCart()?'#dm-order':'/cart/';btn.hidden=onCart()&&!count;
 for(const b of document.querySelectorAll('button[data-dm-key]')){
  const q=cash.find(x=>x.key===b.dataset.dmKey)?.qty;
  b.textContent=q?'Добавлено · '+q:'В корзину'
 }
}
function picture(r){
 if(r.ed?.imgs?.[0]){const image=el('img');image.loading='lazy';image.alt=r.ed.title||'';image.src=r.ed.imgs[0];return image}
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
function gallery(g,name,onPick){
 const box=el('div','dm-gallery'),slides=[];
 const custom=g[0].ed?.imgs;
 if(custom?.length)custom.forEach((url,i)=>slides.push({url,thumb:url,id:'custom-'+i,caption:name}));
 else for(const r of g){
  const id=r.photo;
  if(!id||!Object.hasOwn(pics,id)||slides.some(s=>s.id===id))continue;
  const src=pics[id],full=src.replace('/thumb/','/');
  for(const url of new Set([full,...(galleryFiles[id]||[])])){
   slides.push({url,id,thumb:url===full?src:url,caption:wood(r)?packCaption(r):[name,styleOf(r)].filter(Boolean).join(' · ')})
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
 function browse(step){
  update(i+step);
  if(!custom?.length&&wood(g[0]))onPick(slides[i].id)
 }
 function controls(parent){
  const label=el('span','dm-photo-label');label.setAttribute('aria-live','polite');
  const bar=node('div','dm-controls',label);
  if(slides.length>1){
   const arrow=(dir,title)=>{const a=button(dir<0?'‹':'›',()=>browse(dir),'dm-turn');a.setAttribute('aria-label',title);return a};
   const count=el('span','dm-count');count.setAttribute('aria-live','polite');
   bar.append(arrow(-1,'Предыдущее фото'),count,arrow(1,'Следующее фото'));
   let start=null;
   parent.addEventListener('touchstart',e=>{e.stopPropagation();skipClick=false;start=e.touches.length===1?e.touches[0]:null},{passive:true});
   parent.addEventListener('touchend',e=>{
    e.stopPropagation();if(!start)return;
    const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;start=null;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.6){browse(dx>0?-1:1);skipClick=true;setTimeout(()=>{skipClick=false},350)}
   },{passive:true});
   parent.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.stopPropagation();e.preventDefault();browse(e.key==='ArrowLeft'?-1:1)}}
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
  if(custom?.length)return;
  const at=slides.findIndex(s=>s.id===r.photo);
  if(at>=0&&slides[i].id!==r.photo)update(at);
  box.classList.toggle('dm-sample',at<0);
  box.querySelector('.dm-photo-label').textContent=at<0?'Пример серии · '+slides[i].caption:slides[i].caption
 }}
}
function onCart(){return /^\/cart\/?$/.test(location.pathname)}
function orderLabel(r){
 if(r.ed?.title)return [r.ed.title,styleOf(r),optionText(r)].filter(Boolean).join(' · ');
 if(wood(r))return [heading(r),styleOf(r),optionText(r)].filter(Boolean).join(' · ');
 return [r.title,detail(r)].filter(Boolean).join(' · ')
}
function choice(r,q){
 return {key:r.key,group:r.group,title:r.title,pack:r.pack,year:r.year,qty:q,price:r.price,state:r.state,photo:r.photo}
}
function same(r,l){return r&&r.buy&&r.year===l.year&&r.pack===l.pack&&r.title===l.title&&r.price===l.price&&r.state===l.state}
function plus(r){
 if(expireIfNeeded()||outdated)return;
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
const storyFields={crystal:'Кристаллизация',notes:'Особенности сбора',area:'Место сбора',period:'Когда собрали',plants:'Медоносы',taste:'Вкус',scent:'Аромат',shade:'Цвет',body:'Текстура',finish:'Послевкусие',ingredients:'Состав',format:'Форма',storage:'Хранение',pairing:'С чем попробовать'};
let published={};
const readStories=()=>fetch('/dm-sbory.json',{credentials:'omit',cache:'no-cache',signal:AbortSignal.timeout(7000)}).then(r=>r.ok?r.json():null).then(data=>{
 if(data?.schema===1&&data.entries&&typeof data.entries==='object')published=data.entries
}).catch(()=>{});
const lookupStory=id=>Object.hasOwn(published,id)&&published[id]?.publish===true?published[id]:{};
const txtStory=x=>typeof x==='string'?x.trim():'';
const needsStories=!standalone||onCart()||/^\/(articles\/?$|catalog\/(honey|bee-products)(\/|$))/.test(location.pathname);
const storyReady=needsStories?readStories():Promise.resolve();
function addStoryButton(one,container,current){
 const caption=isHoney(one)?'Подробнее о сборе':'Подробнее о продукте';
 const open=button(caption,()=>showStory(current(),open),'dm-learn');
 open.setAttribute('aria-haspopup','dialog');
 const icon=el('span');icon.setAttribute('aria-hidden','true');
 icon.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14"/></svg>';
 open.prepend(icon);container.append(open)
}
function showStory(r,trigger){
 const modal=el('dialog','dm-story'),key=storyKey(r),kind=storyGroup(r),name=r.ed?.title||heading(r);
 modal.setAttribute('aria-label',name+(r.year?' · '+r.year:''));
 const close=button('×',()=>modal.close(),'dm-story-x');
 close.setAttribute('aria-label','Закрыть описание');close.autofocus=true;
 const product=el('div','dm-story-name');
 product.append(el('div','dm-caption',r.year?'Сбор '+r.year:(isHoney(r)?'Мёд с пасеки':'О продукте')),el('h2','',name));
 const head=node('header','dm-story-head',product,close);
 if(r.ed?.imgs?.length||Object.hasOwn(pics,r.photo))head.prepend(picture(r));
 const content=el('div','dm-story-body'),footer=el('footer','dm-story-foot');
 const done=button('Вернуться к выбору',()=>modal.close(),'dm-story-return');
 const fill=()=>{
  const base=storyBase[kind]||{},custom=r.ed?.stories?.[r.year||'Без года']||{};
  const entry={...lookupStory(key),...custom};
  if(r.ed?.desc!==undefined)entry.intro=r.ed.desc;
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
  const doc=edition?.docs?.[custom.article||r.ed?.article];
  const linked=doc&&!doc.hidden&&/^\/(articles|recipes|guide)\//.test(doc.path);
  const hasArticle=!!txtStory(lookupStory(key).article);
  const url=linked?doc.path:hasArticle?'/articles/?sbor='+encodeURIComponent(key):base.read||'/articles/';
  const label=linked||hasArticle?(isHoney(r)?'Больше информации о мёде':'Подробнее в статье'):base.link||'Статьи пасеки';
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
 if(new URLSearchParams(location.search).has('publication'))return;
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
 const q=el('input');q.type='search';q.placeholder=src.every(wood)?'Серия, размер или материал':'Сорт, фасовка или год';q.setAttribute('aria-label','Поиск по товарам');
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
   if(cat.value&&cat.value!==r.group||active.checked&&r.state!=='В наличии'||!parts.every(p=>normalize([seriesName(r),heading(r),styleOf(r),r.title,detail(r),r.group,wood(r)?optionText(r):"",wood(r)?['упаковка',packNote(r),shortSeries[heading(r)],heading(r)===boxes?'сотовый мёд соты бокс':heading(r)===baskets?'корзиночки корзина банки картон':heading(r)===spoons?'ложка':heading(r)==='Палочка'?'':'бочонки бочонок'].join(' '):''].join(' ')).includes(p)))continue;
   const k=r.cardId||[seriesName(r),r.group].join('|');if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r)
  }
  const all=[...groups.values()],anchor=location.hash.slice(1);
  const match=g=>g.some(r=>r.photo===anchor||r.key===anchor);
  const series=all.length>0&&all.every(g=>wood(g[0]));
  if(anchor&&!series)all.sort((a,b)=>Number(match(b))-Number(match(a)));
  count.textContent=all.length?(series?'Серий — ':'Товаров — ')+groups.size+' · вариантов — '+all.reduce((n,g)=>n+g.length,0):'Измените запрос или снимите фильтр наличия.';
  if(series){
   const rank=g=>{const i=seriesOrder.indexOf(seriesName(g[0]));return i<0?100:i};
   all.sort((a,b)=>rank(a)-rank(b));
   menu.append(el('h2','','Выберите серию'))
  }
  for(let g of all.slice(0,series?all.length:limit)){
   g.sort((a,b)=>(anchor?Number(b.photo===anchor||b.key===anchor)-Number(a.photo===anchor||a.key===anchor):0)||Number(b.buy)-Number(a.buy)||b.year-a.year||mass(a)-mass(b)||a.price-b.price);
   const one=g[0],name=seriesName(one),isBarrel=wood(one)&&!!barrelSeries[one.photo],selected=note(''),info=el('div','dm-inner'),sel=el('select'),line=el('div','dm-flex'),action=el('div','dm-flex');
   const photo=gallery(g,name,pickPhoto),styles=[...new Set(g.map(styleOf))],designSelect=el('select');
   const card=node('article','dm-item',photo.box,info);card.tabIndex=-1;card.dataset.variants=g.length;
   if(wood(one))card.classList.add('dm-pack');
   if(one.photo)card.dataset.photo=one.photo;
   if(anchor&&match(g))card.dataset.selected='1';
   if(series){
    const nav=button('',()=>go(card),'dm-series');
    nav.append(picture(g.find(r=>r.photo)||one),el('span','',shortSeries[name]||name));
    nav.setAttribute('aria-label',name);nav.dataset.series=one.photo||one.key;menu.append(nav)
   }
   sel.setAttribute('aria-label',isBarrel?'Вместимость · '+name:wood(one)?'Размер и цена':'Фасовка и год');
   designSelect.setAttribute('aria-label','Исполнение');
   for(const style of styles)designSelect.add(new Option(style||'Стандартное',style));
   info.append(el('div','dm-caption',one.group),el('h3','',name));
   if(one.ed?.desc)info.append(note(one.ed.desc));
   if(hasStory(one)||one.ed?.article||one.ed?.stories)addStoryButton(one,info,()=>g[Number(sel.value)]);
   const specs=el('div','dm-spec'),origin=el('small','dm-origin');
   if(!isBarrel&&styles.length>1)info.append(designSelect);
   if(g.length>1)info.append(sel);
   selected.setAttribute('aria-live','polite');line.setAttribute('aria-live','polite');
   info.append(selected);
   if(wood(one))info.append(specs);
   if(wood(one))line.classList.add('dm-price');
   info.append(line,action);
   if(wood(one))info.insertBefore(origin,line);
   if(series)info.append(button('↑ Все серии',()=>go(menu),'dm-back'));
   function choose(){
    const r=g[Number(sel.value)];
    selected.textContent=[styleOf(r),optionText(r)].filter(t=>t&&t!==name).join(' · ');
    if(selected.textContent.length<20&&!r.year&&!styleOf(r)&&g.length>1)selected.textContent='';
    if(r.year)selected.textContent=selected.textContent.replace(new RegExp(r.year+'$'),'Урожай '+r.year);
    card.dataset.choice=r.key;
    if(wood(r)){
     specs.textContent=packNote(r);
     origin.textContent=r.retailDate?'По прайсу от '+r.retailDate.split('-').reverse().join('.'):'';
     if(isBarrel)selected.textContent=g.length===1?capacity(r):"";
     if(g.length>1&&(r.packCode||styles.length>1))selected.textContent='';
     if(r.packCode?.startsWith('box-'))specs.textContent='Для магазинной рамки с сотовым мёдом.';
    }
    photo.select(r);
    line.replaceChildren(el('b','',outdated?'Цена по запросу':rub(r.price)),tag(r));
    const amount=cash.find(x=>x.key===r.key)?.qty;
    const add=button(amount?'Добавлено · '+amount:'В корзину',()=>plus(r),'dm-buy');add.dataset.dmKey=r.key;
    const request='Здравствуйте! Подскажите, есть ли в наличии '+orderLabel(r)+'?';
    action.replaceChildren(r.buy?add:external('Спросить в Telegram ↗',telegram+'?text='+encodeURIComponent(request)))
   }
   let firstChoice=true;
   function pickPhoto(id){
    const now=g[Number(sel.value)];
    if(now.photo===id)return;
    const variants=g.filter(r=>r.photo===id);
    const next=variants.find(r=>sizeOf(r)&&sizeOf(r)===sizeOf(now))||variants.find(r=>r.buy)||variants[0];
    if(!next)return;
    designSelect.value=styleOf(next);sizes(next)
   }
   function sizes(preferred){
    sel.replaceChildren();
    const subset=isBarrel?g:g.filter(r=>styleOf(r)===designSelect.value);
    subset.sort((a,b)=>b.year-a.year||mass(a)-mass(b)||a.price-b.price);
    for(const r of subset)sel.add(new Option(variant(r),String(g.indexOf(r))));
    const requested=preferred||(firstChoice&&subset.find(r=>r.key===anchor||r.photo===anchor));
    firstChoice=false;
    sel.value=String(g.indexOf(requested||subset.find(r=>r.buy)||subset[0]));
    choose()
   }
   sel.onchange=choose;designSelect.onchange=()=>{
    const current=g[Number(sel.value)];
    sizes(g.find(r=>styleOf(r)===designSelect.value&&sizeOf(r)&&sizeOf(r)===sizeOf(current)))
   };sizes();grid.append(card)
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
  const r=index.get(l.key),valid=r?.key===l.key&&same(r,l);
  const desc=node('div','',el('h3','',valid&&r.ed?.title?r.ed.title:valid&&wood(r)?heading(r):l.title),note(valid&&wood(r)?[styleOf(r),optionText(r)].filter(Boolean).join(' · '):detail(l)),note(l.state+' · '+rub(l.price)+' за шт.'));
  sum+=Math.round(l.price*100)*l.qty;
  if(!valid){stale=true;desc.append(warning(r?.buy?'Условия изменились. '+rub(r.price)+' · '+r.state:'Этот вариант сейчас недоступен.'));
   if(r?.buy)desc.append(button('Согласен с изменениями',()=>{
    const other=cash.find(x=>x!==l&&x.key===r.key);
    if(other){
     if(other.qty+l.qty>999)return;
     Object.assign(other,choice(r,other.qty+l.qty));cash=cash.filter(x=>x!==l)
    }else Object.assign(l,choice(r,l.qty));
    save();renderCart(host)
   }))}
  function step(q){if(busy||q>999)return;l.qty=q;cash=cash.filter(a=>a.qty>0);save();renderCart(host)}
  desc.append(node('div','dm-step',button('−',()=>step(l.qty-1)),String(l.qty),button('+',()=>step(l.qty+1)),button('Убрать',()=>step(0),'dm-delete')));
  box.append(node('div','dm-line',picture(valid?r:l),desc,el('b','',rub(l.qty*l.price))))
 }
 box.append(href('Ещё товары ↓','#shop'));
 form.append(node('div','dm-flex',el('b','','Итого'),el('strong','',rub(sum/100))),note('Стоимость доставки согласуем отдельно. Оплата после подтверждения заказа.'));
 host.append(node('div','dm-layout',box,form));
 if(stale||!ready){if(stale)form.append(warning('Проверьте изменения в корзине.'));return}
 form.append(el('h3','','Как оформить заказ'),note('Позвоните на пасеку, чтобы подтвердить состав заказа и договориться о доставке. Можно скопировать список и отправить его нам в мессенджере.'));
 const lines=()=>['Здравствуйте! Хочу заказать продукцию пасеки.',...cash.map((v,i)=>(i+1)+'. '+orderLabel(index.get(v.key))+' — '+v.qty+' шт. × '+rub(v.price)+(v.state==='Наполнение под заказ'?' (под заказ)':'')),'Итого без доставки — '+rub(sum/100)+'.','Подтвердите, пожалуйста, наличие и стоимость доставки.'].join('\n');
 const feedback=el('div','dm-note');feedback.setAttribute('role','status');
 const copy=button('Скопировать заказ',async()=>{
   if(expireIfNeeded()||outdated)return;
   try{await navigator.clipboard.writeText(lines());feedback.textContent='Список скопирован. Вставьте его в сообщение пасеке.'}
   catch{const text=el('textarea','dm-copy');text.value=lines();text.readOnly=true;text.rows=6;text.setAttribute('aria-label','Текст заказа');feedback.replaceChildren('Скопируйте выделенный текст',text);text.focus();text.select()}
 },'dm-copy-btn');
 const phone=href('Позвонить +7 921 093-59-90','tel:+79210935990','dm-btn dm-buy');
 const draft=encodeURIComponent(lines()),short=draft.length<=3500;
 const tg=external('Написать в Telegram ↗',telegram+(short?'?text='+draft:''));
 const wa=external('Написать в WhatsApp ↗','https://wa.me/79210935990'+(short?'?text='+draft:''));
 if(short)for(const link of [tg,wa])link.onclick=link.onauxclick=e=>{if(expireIfNeeded()||outdated)e.preventDefault()};
 const max=external('Написать в MAX ↗','https://max.ru/u/f9LHodD0cOLqatKL66jC-o9M0VfbMkz45EPceX6uCOBDM0S9ViB8JscWGXI');
 const vk=external('Написать в ВК ↗','https://vk.me/dobryjmedru');
 form.append(phone,copy,feedback,note(short?'В Telegram и WhatsApp откроется черновик. Для MAX и ВК скопируйте заказ и вставьте его в чат.':'Скопируйте длинный заказ и вставьте его в выбранный чат.'),tg,max,wa,vk,note('Заказ сохранён на этом устройстве. Для оформления отправьте сообщение или позвоните.'));
}
function hydrate(){
 badge();renderStories().catch(()=>{});
 const shelf=document.querySelector('.showcase.products');
 if(shelf&&ready&&edition){
  const links=[...shelf.querySelectorAll('a')];
  if(!shelf.originalLinks)shelf.originalLinks=links.map(a=>a.cloneNode(true));
  else links.splice(0,links.length,...shelf.originalLinks);
  const featured=[...new Set(items.filter(r=>r.ed?.featured).map(r=>r.cardId))];
  const paths={'Мёд':'honey','Крем-мёд':'honey','Сотовый мёд':'honey','С пасеки':'bee-products','Подарки':'sets','Тара и изделия':'packaging','Свечи':'candles'};
  if(links.length){
   const initial=links.map(a=>items.find(r=>r.photo===a.hash.slice(1))).filter(Boolean);
   const ordered=[...featured.map(id=>items.find(r=>r.cardId===id)),...initial.filter(r=>!featured.includes(r.cardId))];
   const template=links[0];shelf.replaceChildren();
   for(const r of ordered.slice(0,Math.max(featured.length,links.length))){
    const orig=links.find(a=>a.hash.slice(1)===r.photo);
    const link=(orig||template).cloneNode(true);
    link.removeAttribute('data-now');link.querySelectorAll('.dm-tip').forEach(t=>t.remove());
    const title=link.querySelector('h3');
    if(title&&(r.ed.title||!orig))title.textContent=seriesName(r);
    const image=link.querySelector('img');
    if(image&&(r.ed.imgs?.length||!orig)){const img=picture(r);img.className=image.className;img.alt=seriesName(r);image.replaceWith(img)}
    if(!orig)link.href='/catalog/'+paths[r.group]+'/#'+r.key;
    shelf.append(link)
   }
  }
 }
 for(const a of document.querySelectorAll('.showcase.products a:not([data-now])')){
  const id=a.hash.slice(1),pick=items.find(r=>(r.photo===id||r.key===id)&&r.buy);a.dataset.now='1';a.append(el('span','dm-tip',pick&&!outdated?[!pick.pack&&weightOf(pick),detail(pick),rub(pick.price),pick.state].filter(Boolean).join(' · '):'Смотреть варианты'))
 }
 if(onCart()){
  document.documentElement.dataset.dmCart='';
  const old=document.querySelector('main#content');if(!old||document.querySelector('[data-dm-main]'))return;
  const root=el('main','dm-root');root.dataset.dmMain='1';root.id='cart-content';document.querySelector('a[href="#content"],a[href="#cart-content"]')?.setAttribute('href','#cart-content');const area=el('div','dm-page'),cart=el('section'),shop=el('section');shop.id='shop';cart.id='dm-order';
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
let stamp='',outdated=false,edition=null,activeSnapshot,expiryTimer;
const maxAge=27*3600000;
const age=()=>Date.now()-Date.parse(stamp.replace(' ','T')+'+03:00');
const expired=lag=>!(lag>=-300000&&lag<=maxAge);

function editorial(list){

 if(!edition)return list;
 const links=new Map();
 for(const [id,card] of Object.entries(edition.products))for(const key of card.keys)links.set(key,{id,card});
 return list.filter(r=>{
  const link=links.get(r.packCode?'pack-'+r.packCode:r.key);
  if(!link||link.card.hidden)return false;
  r.cardId=link.id;r.ed=link.card;return true
 })
}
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
 const at=Date.parse(v.time.replace(' ','T')+'+03:00');
 if(!Number.isFinite(at)||at>Date.now()+300000||new Date(at+10800000).toISOString().slice(0,19).replace('T',' ')!==v.time)throw Error('timestamp');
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
// Вкладка может проснуться после истечения срока, пока ответ Google ещё не получен.
function expireIfNeeded(){
 if(!ready||outdated||!expired(age()))return false;
 renderPrices(activeSnapshot);return true
}
function showPrices(v){
 activeSnapshot=v;stamp=v.time;
 const lag=age();
 outdated=expired(lag);
 clearTimeout(expiryTimer);
 if(!outdated)expiryTimer=setTimeout(expireIfNeeded,maxAge-lag+1);
 items=v.grid.map(([key,title,pack,group,year,price,state,buy,photo])=>({key,title,pack,group,year,price,state:outdated?'Уточнить наличие':state,buy:!outdated&&buy==='ДА',photo}));
 items=editorial(withPackaging(items));
 index=new Map(items.map(r=>[r.key,r]));
 // Старый заказ после появления варианта в основной выгрузке подлежит повторной проверке.
 for(const r of items)if(r.packCode&&!r.retailDate)index.set('pack-'+r.packCode,r);
 ready=true;
 document.documentElement.dataset.snapshot=v.version;
 document.documentElement.dataset.updated=v.time
}
function schedule(){
 const ts=stamp.slice(0,10).split('-').reverse().join('.')+' в '+stamp.slice(11,16)+' МСК';
 return outdated?warning('Последнее обновление '+ts+'. Уточните актуальные цены и наличие по телефону.'):note('Основной каталог обновлён '+ts+'.')
}
async function siteBackup(){
 const response=await fetch('/dm-catalog.json',{credentials:'omit',cache:'no-cache',signal:AbortSignal.timeout(6000)});
 if(!response.ok)throw Error('backup');
 return verified(await response.json())
}
function remember(snapshot){
 try{localStorage.setItem(SNAP,JSON.stringify(snapshot))}catch{}
}
async function refresh(received){
 expireIfNeeded();
 let fresh=received,source='sheet';
 if(!fresh){
  try{fresh=await verified(await remote())}catch{}
  if(!fresh||fresh.time<stamp||expired(Date.now()-Date.parse(fresh.time.replace(' ','T')+'+03:00'))){
   const backup=await siteBackup().catch(()=>null);
   if(backup&&(!fresh||backup.time>fresh.time)){fresh=backup;source='local'}
  }
 }
 if(!fresh||fresh.time<stamp){expireIfNeeded();return}
 remember(fresh);
 document.documentElement.dataset.dmSource=source;
 renderPrices(fresh)
}
function renderPrices(fresh){
 const changed=!ready||fresh.version!==document.documentElement.dataset.snapshot,previous=outdated;
 showPrices(fresh);
 if(!changed&&previous===outdated){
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
 const local=await Promise.allSettled([Promise.resolve().then(()=>verified(JSON.parse(localStorage.getItem(SNAP)))),siteBackup()]);
 retail=await retailReady;
 edition=await window.dmEditionReady;
 const snapshot=local.map(r=>r.value).filter(Boolean).sort((a,b)=>b.time.localeCompare(a.time))[0];
 if(snapshot){showPrices(snapshot);document.documentElement.dataset.dmSource='local';if(snapshot===local[1].value)remember(snapshot)}
 else {const v=await next;if(v)showPrices(v)}
 document.documentElement.dataset.dm='1';hydrate();
 let tick;
 if(!standalone)new MutationObserver(list=>{if(list.some(m=>[...m.addedNodes].some(n=>n.nodeType===1&&!n.closest('.dm-root,.dm-bag,.dm-tip')))){clearTimeout(tick);tick=setTimeout(hydrate,120)}}).observe(document.body,{childList:true,subtree:true});
 window.addEventListener('pageshow',e=>{if(e.persisted&&!busy)location.reload()});
 window.addEventListener('storage',e=>{if(e.key===BOOK){load();badge();if(onCart())location.reload()}});
 const v=await next;if(v)await refresh(v);
 setInterval(()=>{if(!document.hidden)refresh().catch(()=>{})},30*60000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-Date.parse(stamp.replace(' ','T')+'+03:00')>1800000)refresh().catch(()=>{})});
}
start().catch(()=>{if(!ready){document.documentElement.dataset.dm='1';hydrate()}})
})();
