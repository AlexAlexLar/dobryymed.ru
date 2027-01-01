'use strict';
const inventory=(()=>{
let retail,outdated=false;
const pics={"honey-perga-paste": "/images/thumb/bee-products/honey-perga-paste-1.webp", "zabrus": "/images/thumb/bee-products/zabrus-1.webp", "propolis": "/images/thumb/bee-products/propolis-1.webp", "pollen": "/images/thumb/bee-products/pollen-1.webp", "drone-homogenate": "/images/thumb/bee-products/drone-homogenate-1.webp", "wax-moth-extract": "/images/thumb/bee-products/wax-moth-extract-1.webp", "perga": "/images/thumb/bee-products/perga-1.webp", "cream-northern": "/images/thumb/bee-products/cream-northern-1.webp", "propolis-extract": "/images/thumb/bee-products/propolis-extract-1.webp", "cream-propolis": "/images/thumb/bee-products/cream-propolis-1.webp", "royal-jelly": "/images/thumb/bee-products/royal-jelly-1.webp", "buckwheat": "/images/thumb/honey/catalog/buckwheat.webp", "maple-hawthorn": "/images/thumb/honey/catalog/maple-hawthorn.webp", "buckwheat-mixed": "/images/thumb/honey/catalog/buckwheat-mixed.webp", "sainfoin": "/images/thumb/honey/catalog/sainfoin.webp", "maple-honey": "/images/thumb/honey/catalog/maple-honey.webp", "northern-light": "/images/thumb/honey/catalog/northern-light.webp", "goldenrod": "/images/thumb/honey/catalog/goldenrod.webp", "linden-shipov-les": "/images/thumb/honey/catalog/linden-shipov-les.webp", "acacia-snow-white": "/images/thumb/honey/catalog/acacia-snow-white.webp", "flower-mixed": "/images/thumb/honey/catalog/flower-mixed.webp", "acacia-light-gold": "/images/thumb/honey/catalog/acacia-light-gold.webp", "northern-forest-dark": "/images/thumb/honey/catalog/northern-forest-dark.webp", "may-honey": "/images/thumb/honey/catalog/may-honey.webp", "linden-bashkir": "/images/thumb/honey/catalog/linden-bashkir.webp", "barrel-1": "/images/barrels/0d59e87016e5aaf615a1.webp", "barrel-2": "/images/barrels/d7d847baf9ef6eb3b62b.webp", "barrel-3": "/images/barrels/fc80e1ed706ab3c8ccb9.webp", "barrel-4": "/images/barrels/7ed9ae8d6edf04afbe05.webp", "barrel-5": "/images/barrels/7819f8911e165a8982ed.webp", "barrel-6": "/images/barrels/f9516a21fe7801992fbe.webp", "barrel-7": "/images/barrels/68d33937ea6f45d02e8f.webp", "barrel-9": "/images/barrels/c05c2d8c6221a50586c6.webp", "barrel-10": "/images/barrels/74b3afbce128e121e0b6.webp", "barrel-11": "/images/barrels/0f4787551b49b1f4d15b.webp", "barrel-12": "/images/barrels/ef06654616b14b74fc95.webp", "barrel-13": "/images/barrels/0725304e71dddf5e60a6.webp", "barrel-14": "/images/barrels/78690751e0a8a9ea5570.webp", "barrel-15": "/images/barrels/d273ff99b7440d989036.webp", "barrel-16": "/images/barrels/1309306359618c9e9b1d.webp", "barrel-17": "/images/barrels/455e9b078fb29b8cab38.webp", "barrel-18": "/images/barrels/ec82620ed8a1b71dcf28.webp", "barrel-19": "/images/barrels/396066027e864bcfa0d5.webp", "barrel-20": "/images/barrels/88b118676322aefd5a8f.webp", "barrel-22": "/images/barrels/d82362c3668319d21778.webp", "barrel-23": "/images/barrels/2524ceab03d4cc31eb2f.webp", "barrel-28": "/images/barrels/0aa4ff64ed5c4b82423a.webp", "barrel-29": "/images/barrels/0161f43991cdb6d070d3.webp", "barrel-31": "/images/barrels/afb7c29a421b817da458.webp", "barrel-32": "/images/barrels/c18feddf2175d8ea25b5.webp"};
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
const seriesName=r=>wood(r)&&barrelSeries[r.photo]||heading(r);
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
const PUBLIC_SHEET='1pqvHF81qcw5HzJMYyjmCdRVf5O7JdRWuFIGtfWnXSfY';
const FEED='https://docs.google.com/spreadsheets/d/'+PUBLIC_SHEET+'/gviz/tq?gid=0&headers=1&range=A1%3AL1000';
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

async function load(){
 const frame=document.createElement('iframe');
 frame.hidden=true;frame.setAttribute('sandbox','allow-scripts');
 const online=new Promise((resolve,reject)=>{
  const finish=(data)=>{clearTimeout(timer);removeEventListener('message',receive);frame.remove();data?resolve(data):reject(Error('feed'))};
  const timer=setTimeout(()=>finish(null),8000);
  function receive(e){if(e.source===frame.contentWindow&&e.origin==='null')finish(e.data)}
  addEventListener('message',receive);
  frame.src='feed.html';document.body.append(frame)
 }).then(decodeTable).then(verified);
 const read=path=>fetch(path,{cache:'no-cache',credentials:'omit',signal:AbortSignal.timeout(9000)}).then(x=>x.json());
 const local=read('/dm-catalog.json').then(verified);
 const prices=read('/dm-packaging.json');
 const [live,backup,price]=await Promise.allSettled([online,local,prices]);
 const v=[live.value,backup.value].filter(Boolean).sort((a,b)=>b.time.localeCompare(a.time))[0];
 if(!v||!price.value)throw Error('Не удалось проверить каталог. Обновите страницу.');
 retail=price.value;
 const all=withPackaging(v.grid.map(([key,title,pack,group,year,price,state,buy,photo])=>({key,title,pack,group,year,price,state,buy,photo})));
 const rows=all.map(r=>({key:r.packCode?'pack-'+r.packCode:r.key,sku:r.key,label:optionText(r),group:r.group,title:r.title,price:r.price,state:r.state,year:r.year,pic:(pics[r.photo]||'').replace('/thumb/','/'),extra:!!r.retailDate}));
 if(new Set(rows.map(r=>r.key)).size!==rows.length)throw Error('Повторяются ключи в выгрузке. Проверьте связи в «Прорыве».');
 return {rows,online:v===live.value,time:v.time,version:v.version}
}
return {load}
})();
