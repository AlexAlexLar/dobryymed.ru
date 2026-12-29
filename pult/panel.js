'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)],clone=structuredClone;
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ico=n=>'<svg class="icon" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+icons[n]+'</svg>';
function b(a,icon,label='',cl='btn',note='',more=''){
 return '<button type="button" data-a="'+esc(a)+'" class="'+cl+'" '+(note?'aria-label="'+esc(note)+'" title="'+esc(note)+'"':'')+' '+more+'>'+(icon?ico(icon):'')+label+'</button>'
}
const sq=(a,ic,n,cl='')=>b(a,ic,'','square '+cl,n);
const option=(v,t,x)=>'<option value="'+esc(v)+'" '+(String(v)===String(x)?'selected':'')+'>'+esc(t)+'</option>';
const options=(arr,v)=>arr.map(x=>Array.isArray(x)?option(x[0],x[1],v):option(x,x,v)).join('');
const dropdown=(id,list,val,name)=>'<label class="dropdown"><select aria-label="'+name+'" id="'+id+'">'+options(list,val)+'</select>'+ico('ChevronDown')+'</label>';
const money=n=>Number(n).toLocaleString('ru-RU')+' ₽', norm=s=>String(s).toLowerCase().replaceAll('ё','е').trim(), rnd=()=>crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
const plur=(n,forms)=>n+' '+forms[n%100>10&&n%100<15?2:n%10===1?0:n%10>1&&n%10<5?1:2],variants=n=>plur(n,['вариант','варианта','вариантов']);
const stat={live:'На витрине',draft:'Черновик',hidden:'Скрыто'},badge=s=>'<span class="tag '+s+'">'+stat[s]+'</span>';
const cats=[...new Set(PUBLIC.products.map(p=>p.group))], cat=x=>x==='Тара и изделия'?'Упаковка':x==='С пасеки'?'Продукты пасеки':x;
const order=[2,15,30,4,18,1,24,5,8,16,88,0,23,7,89,29,3,27,84,11];
const base={products:[...new Set([...order,...PUBLIC.products.keys()])].map(i=>PUBLIC.products[i]),docs:PUBLIC.docs,pages:PUBLIC.pages};
const find=(type,id)=>state[type].find(x=>x.id===id), drawer=$('#drawer'),popup=$('#popup');
let db,state,active='catalog',tab='all',q='',category='',sort='default',stock='',view='grid',displayCount=16,editor=null,section='basic',year='',dirty=false,original=null,mode='',toastTimer,photoIndex=0,album={},mediaGroup='',popupSel=[],editingReturn=null,version=0,filterFlag=false,subFilter='',storySearch='',lastClick=null,saving=false;
const resetData=()=>({...clone(base),history:[],added:[],queue:[],checked:null,dismissed:[],featured:[],orders:[]});
const urls=new Map(),originals=new Map();
function url(src,full=false){return src?.startsWith('local-')?(urls.get(src)||''):(full?src:PUBLIC.thumbs[src]||src)}
const img=(src,name='',cl='cover',full=false,eager=false)=>src&&url(src,full)?'<img decoding="async" loading="'+(eager?'eager':'lazy')+'" class="'+cl+'" src="'+esc(url(src,full))+'" alt="'+esc(name)+'">':'<span class="emptyimg '+cl+'">'+ico('ImagePlus')+'<span>Добавить фото</span></span>';
function connect(){return new Promise((resolve,reject)=>{const req=indexedDB.open('dobryymed-panel-live-v1',1);req.onupgradeneeded=()=>{req.result.createObjectStore('local')};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
function storage(kind,key,value){return new Promise((resolve,reject)=>{const tx=db.transaction('local',kind==='get'?'readonly':'readwrite'),s=tx.objectStore('local'),req=kind==='get'?s.get(key):kind==='put'?s.put(value,key):kind==='delete'?s.delete(key):s.clear();tx.oncomplete=()=>resolve(req.result);tx.onabort=()=>reject(tx.error);tx.onerror=()=>reject(tx.error)})}
async function persist(){
 if(!db){toast('Изменения доступны до перезагрузки страницы');return}
 const pending=changeList();state.unsentIds=pending.map(x=>x.p.id);state.unsent=!!(pending.length||types.some(t=>state[t].some(x=>x.status==='draft')));
 try{await storage('put','data',state)}catch{toast('Не удалось сохранить изменения. Проверьте свободное место.')}
}






function toast(t){const bar=$('#toast');clearTimeout(toastTimer);bar.textContent=t;bar.hidden=false;if(popup.open)popup.append(bar);else if(drawer.open)drawer.append(bar);else document.body.append(bar);toastTimer=setTimeout(()=>bar.hidden=true,3600)}
function closePop(){if(popup.open)popup.close();if(popup.contains($('#toast')))document.body.append($('#toast'));popup.innerHTML='';mode=''}
function show(title,html,foot='',cl='',key=''){
 mode=key;popup.className=cl;if(popup.contains($('#toast')))document.body.append($('#toast'));
 popup.innerHTML='<div class="dialogtop"><h2 id="popupTitle">'+esc(title)+'</h2>'+sq('cancel','X','Закрыть','ghost sm')+'</div><div class="modalbody stack">'+html+'</div>'+(foot?'<div class="bottomline">'+foot+'</div>':'');if(!popup.open)popup.showModal()
}
function confirmBox(title,text,action,ok='Подтвердить',danger=false){show(title,'<p>'+esc(text)+'</p>',b('cancel','','Отмена')+b(action,'',ok,'btn '+(danger?'red':'main')))}
const desc=t=>'<p class="muted">'+esc(t)+'</p>';
const info=(t,ic='Info')=>'<div class="note">'+ico(ic)+'<div>'+esc(t)+'</div></div>';
const titleline=(title,sub='',buttons='')=>'<div class="titleline"><div><h1>'+esc(title)+'</h1>'+(sub?desc(sub):'')+'</div><div class="actions">'+buttons+'</div></div>';
const navs={overview:['LayoutDashboard','Обзор'],catalog:['Package','Каталог'],check:['ListChecks','Проверки'],sync:['RefreshCw','Синхронизация'],harvest:['Wheat','Сборы мёда'],media:['Images','Медиатека'],docs:['NotebookText','Статьи и рецепты'],pages:['PanelsTopLeft','Страницы сайта'],history:['History','История'],settings:['Settings','Настройки']};
function navitem(n,mob=false){return b('nav:'+n,navs[n][0],'<span>'+navs[n][1]+'</span>'+(!mob&&n==='check'&&issues().length?'<span class="counter">'+issues().length+'</span>':''),(mob?'moblink':'navlink')+(active===n?' active':''),'',active===n?'aria-current="page"':'')}
function navbar(){
 const group=(title,keys)=>'<div class="navgroup"><div class="sectionName">'+title+'</div>'+keys.map(k=>navitem(k)).join('')+'</div>';
 const mark='<img src="/images/mark.webp" alt=""><span><b>Добрый мёд</b><small>Пасека Ларионовых</small></span>';
 $('#side').innerHTML=b('nav:catalog','',mark,'logo')+'<nav>'+group('Магазин',['overview','catalog','check','sync'])+group('Материалы',['harvest','media','docs','pages'])+'</nav><div class="footnav">'+navitem('history')+navitem('settings')+b('nav:sync','','<span class="row">'+ico('Database')+'Данные «Прорыва»</span><small>'+esc(feed.time.slice(0,16))+' МСК · '+(feed.online?'выгрузка':'копия')+'</small>','syncbox')+'</div>';
 $('#top').innerHTML='<div class="row grow desktopOnly"><span>Пульт управления</span>'+ico('ChevronRight')+'<b>'+navs[active][1]+'</b></div><div class="mobileOnly grow">'+b('nav:catalog','',mark,'logo')+'</div>'+b('review','','Опубликовать'+(changeList().length?' · '+changeList().length:''),'btn main publish')+''+b('showroom','Eye','Предпросмотр витрины','textbtn desktopOnly')+''+b('profile','','АЛ','avatar','Меню пульта');
 $('#mobile').innerHTML=['catalog','harvest','media','check'].map(n=>navitem(n,true)).join('')+b('menu','Menu','<span>Ещё</span>','moblink')
}
function selectPage(n,hash=true){if(!logged)return;
 if(!Object.hasOwn(navs,n))n='catalog';
 active=n;tab='all';category=stock=q=storySearch=mediaGroup=subFilter='';sort='default';displayCount=16;filterFlag=false;
 if(hash&&location.hash!=='#'+n)history.pushState(null,'','#'+n);
 closePop();render();window.scrollTo(0,0)
}
function render(){
 navbar();document.title=navs[active][1]+' · Добрый мёд';
 if(active==='catalog')return catalog();
 $('#main').innerHTML=({overview,check:checks,sync:syncPage,harvest:harvestPage,media:mediaPage,docs:docsPage,pages:pagesPage,history:historyPage,settings:settingsPage})[active]();
}
const search=(placeholder,val=q,id='search')=>'<label class="search">'+ico('Search')+'<input id="'+id+'" type="search" autocomplete="off" aria-label="'+esc(placeholder)+'" value="'+esc(val)+'" placeholder="'+esc(placeholder)+'"></label>';
const tabs=(pairs,val,action='tab')=>'<div class="tabs">'+pairs.map(([k,t,n])=>b(action+':'+k,'',t+(n==null?'':'<span>'+n+'</span>'),val===k?'on':'','','aria-pressed="'+(val===k)+'"')).join('')+'</div>';
function catalog(){
 let a=state.products;
 const counts=[['all','Все товары',a.length],['live','На витрине',a.filter(x=>x.status==='live'&&x.vars.length).length],['draft','Черновики',a.filter(x=>x.status==='draft').length],['hidden','Скрытые',a.filter(x=>x.status==='hidden').length],['missing','Без фото',a.filter(x=>!x.imgs.length).length]];
 $('#main').innerHTML=titleline('Каталог товаров',plur(a.length,['карточка','карточки','карточек'])+' · '+variants(a.reduce((n,x)=>n+x.vars.length,0)),b('new','Plus','Добавить товар','btn main','Добавить товар'))+tabs(counts,tab)+
 '<div class="toolbar">'+search('Поиск по названию, фасовке или году')+dropdown('cat',[['','Все категории'],...cats.map(c=>[c,cat(c)])],category,'Категория')+
 b('filters','SlidersHorizontal','<span>Фильтры</span>'+(stock||sort!=='default'?' •':''),'btn filterbtn'+(stock||sort!=='default'?' greenbg':''),'Фильтры и сортировка')+
 '<div class="segment">'+['grid','list'].map((v,i)=>b('view:'+v,i?'List':'LayoutGrid','',view===v?'on':'',i?'Списком':'Плиткой','aria-pressed="'+(view===v)+'"')).join('')+'</div></div><div id="cards"></div>';
 draw();$('.tabs .on')?.scrollIntoView({block:'nearest',inline:'nearest'})
}
function price(p){const prices=p.vars.map(x=>x.price).filter(x=>x>0);return prices.length?(new Set(prices).size>1?'от ':'')+money(Math.min(...prices)):'Нет цены'}
function match(p,query){return norm(query).split(/\s+/).every(x=>norm([p.title,p.heading||'',p.group,p.type,...(p.vars||[]).flatMap(v=>[v.title,v.label,v.year])].join(' ')).includes(x))}
function card(p,n){
 const title=esc(p.title),id=p.id, pic=img(p.imgs[0],p.title,'cover',false,n<8);
 return '<article class="product '+(p.group==='Тара и изделия'?'package':'')+'">'+pic+
 '<div class="cardbody"><div class="meta"><span class="mini">'+esc(cat(p.group))+'</span><small>'+variants(p.vars.length)+'</small></div><h3>'+b('edit:'+id,'',title,'stretched')+'</h3><div class="bottom"><span class="money">'+price(p)+'</span>'+(p.status==='live'&&!p.vars.length?'<span class="tag warn">Нет цены</span>':badge(p.status))+'</div></div>'+
 sq('actions:'+id,'Ellipsis','Действия с товаром «'+p.title+'»','kebab sm')+'</article>'
}
const empty=(name,txt,action='',ic='Search')=>'<section class="paper empty">'+ico(ic)+'<h3>'+esc(name)+'</h3>'+desc(txt)+action+'</section>';
function draw(){
 let a=state.products.filter(p=>(tab==='all'||p.status===tab&&(tab!=='live'||p.vars.length)||(tab==='missing'&&!p.imgs.length))&&(!category||p.group===category)&&match(p,q)&&(!stock||p.vars.some(v=>stock==='extra'?v.extra:v.state===stock)))
 if(sort==='abc')a.sort((a,b)=>a.title.localeCompare(b.title,'ru'))
 if(sort==='variants')a.sort((a,b)=>b.vars.length-a.vars.length)
 if(sort==='price')a.sort((a,b)=>(Math.min(...a.vars.map(v=>v.price))-Math.min(...b.vars.map(v=>v.price))))
 $('#cards').innerHTML=(stock||sort!=='default'||q||category?'<div class="filters between"><small>Найдено '+a.length+'</small>'+b('clear','X','Сбросить','textbtn small')+'</div>':'')+(a.length?'<div class="grid '+view+'">'+a.slice(0,displayCount).map(card).join('')+'</div>'+(displayCount<a.length?b('more','ChevronDown','Показать ещё','btn more')+'<p class="results">Показано '+displayCount+' из '+a.length+'</p>':''):empty(tab==='draft'?'Черновиков пока нет':tab==='hidden'?'Нет скрытых товаров':'Ничего не найдено',tab==='draft'?'Создайте карточку и сохраните её как черновик.':'Измените условия поиска или откройте весь каталог.',tab==='draft'?b('new','Plus','Добавить товар','btn main','Добавить товар'):b('clear','','Все товары')))
}
function actions(id){const p=find('products',id);show(p.title,'<div class="actionlist">'+[['edit','Pencil','Редактировать'],['photo','ImagePlus','Изменить фотографии'],['preview','Eye','Предпросмотр'],['copy','CopyPlus','Дублировать в черновик'],[p.status==='live'?'hide':'publish',p.status==='live'?'EyeOff':'Eye',p.status==='live'?'Скрыть с витрины':'Подготовить к показу'],['timeline','History','История карточки']].map(([a,i,t])=>b(a+':'+id,i,t,'navlink')).join('')+'</div>','','compact')}
const kind=p=>p.vars?'products':p.type==='Страница'?'pages':'docs';
const labels={area:'Место сбора',period:'Период сбора',plants:'Медоносы',taste:'Вкус',scent:'Аромат',shade:'Цвет',body:'Консистенция',crystal:'Кристаллизация',finish:'Послевкусие',ingredients:'Состав',format:'Форма',storage:'Хранение',pairing:'С чем попробовать',notes:'Особенности сбора'};
function field(n,v,k,type='text',more=''){
 const attrs=' data-bind="'+esc(k)+'" '+more;
 return '<label class="field"><span>'+esc(n)+'</span>'+(Array.isArray(type)?'<select'+attrs+'>'+options(type,v)+'</select>':type==='area'?'<textarea rows="4" '+attrs+'>'+esc(v)+'</textarea>':'<input type="'+type+'" value="'+esc(v)+'"'+attrs+'>')+'</label>'
}
const choose=(name,id,values,v)=>'<label class="field"><span>'+name+'</span><select id="'+id+'">'+options(values,v)+'</select></label>';
function openEdit(p=null,s='basic',focusYear=''){
 closePop();editor=clone(p||{id:rnd(),title:'',group:'Мёд',desc:'',imgs:[],vars:[],stories:{},article:'',status:'draft'});original=find(kind(editor),editor.id)||null;dirty=false;section=s;
 if(editor.vars)year=String(focusYear||Object.keys(editor.stories).sort().at(-1)||editor.vars.find(x=>x.year)?.year||'Без года')
 editingReturn=document.activeElement;drawEditor();if(!drawer.open)drawer.showModal()
}
function endEdit(){if(drawer.contains($('#toast')))document.body.append($('#toast'));drawer.close();drawer.innerHTML='';editor=null;dirty=false;version++;editingReturn?.focus({preventScroll:true})}
function leave(){if(dirty)confirmBox('Закрыть без сохранения?','Изменения в открытом редакторе будут потеряны.','discard','Закрыть','1');else endEdit()}
function drawEditor(keep=false){
 if(drawer.contains($("#toast")))document.body.append($("#toast"));
 const p=editor, product=!!p.vars, page=kind(p)==='pages', top=keep?$('.editbody')?.scrollTop||0:0;
 const states=[['basic',product?'Карточка':'Текст'],['photos','Фото',p.imgs.length]];
 if(product)states.push(['vars','Варианты',p.vars.length],['harvest','Сборы'])
 const foot=(original?b('revision','History','','square','История изменений'):'')+(page?'':p.status==='live'&&original?b('hideEdit','EyeOff','Скрыть','btn hideEdit'):original?.status==='hidden'?'':b('draft','','В черновики','btn'))+b('save','Check',p.status==='live'&&original?'Сохранить':'На витрину','btn main');
 drawer.innerHTML='<div class="panelhead"><div class="between"><div class="row">'+sq('leave','X','Закрыть редактор','ghost sm')+'<span class="small muted">'+(product?'Товар':p.type)+'</span>'+badge(p.status)+'</div>'+b('preview','Eye','Предпросмотр','btn sm')+'</div><h2 id="editorTitle">'+esc(p.title||(product?'Новый товар':'Новый материал'))+'</h2>'+tabs(states,section,'section')+'</div><div class="editbody stack">'+(section==='basic'?basicEditor():section==='photos'?photosEditor():section==='vars'?variantsEditor():storyEditor())+'</div><div class="editorfoot"><small>До публикации на устройстве</small><div class="actions">'+foot+'</div></div>';
 $('.editbody').scrollTop=top
}
function basicEditor(){
 const p=editor, prod=!!p.vars, page=kind(p)==='pages';
 const photo='<div class="imgline">'+img(p.imgs[0],p.title,'previewpic')+'<div class="stack"><div><h3>'+(p.imgs.length?'Обложка':'Нет обложки')+'</h3>'+desc(p.imgs.length?'В галерее '+p.imgs.length+' фото':'Добавьте снимок для витрины')+'</div><div class="actions wrap">'+b('section:photos','Images','Галерея','btn sm')+b('upload:edit','ImagePlus','Загрузить','btn sm')+'</div></div></div>';
 const intro=page?field('Заголовок на странице',p.heading,'heading'):field(prod?'Название на сайте':'Заголовок',p.title,'title','text','maxlength="155" placeholder="Введите название"');
 if(!prod)return intro+(!page&&!original?.path?field('Тип материала',p.type,'type',['Статья','Рецепт','Справочник']):'')+photo+'<div class="row">'+b('heading','Heading2','Заголовок','btn sm')+b('bullet','List','Список','btn sm')+'</div>'+field(page?'Вступительный текст':'Содержание',p.desc,'desc','area','class="long"')+desc('Пустая строка отделяет абзацы. Строка с ## станет подзаголовком.');
 return photo+intro+desc('Категория определяется по строке «Прорыва» · '+cat(p.group))+field('Короткое описание',p.desc,'desc','area','placeholder="Что важно знать покупателю?"')+
 '<div class="frame between"><div><h3>'+variants(p.vars.length)+' · '+price(p)+'</h3><small>Фасовки, наличие и цены</small></div>'+b('section:vars','ChevronRight','Варианты','btn sm')+'</div>'+
 field('Связанная статья',p.article,'article',[['','Не выбрана'],...state.docs.map(d=>[d.id,d.title])])+'<label class="row"><input type="checkbox" data-bind="featured" '+(p.featured?'checked':'')+'>Рекомендовать на главной странице</label>'
}
function photosEditor(){
 const p=editor;
 return '<div class="stack" id="dropzone"><div class="row wrap">'+b('upload:edit','UploadCloud','Загрузить фото','btn main')+b('library','Images','Из медиатеки')+'</div>'+desc('Первое фото станет обложкой. Меняйте порядок стрелками или перетаскивайте снимки.')+
 (p.imgs.length?'<div class="photogrid">'+p.imgs.map((s,i)=>'<div class="photobox" draggable="true" data-index="'+i+'">'+b('zoom:'+i,'',img(s,'Посмотреть фото '+(i+1)),'zoom')+'<div class="between">'+b('cover:'+i,i===0?'Check':'Pin',i===0?'Обложка':'Главное','textbtn small')+sq('crop:'+i,'Crop','Кадрировать','sm ghost')+sq('left:'+i,'ChevronLeft','Переместить влево','sm ghost')+sq('right:'+i,'ChevronRight','Переместить вправо','sm ghost')+sq('remove:'+i,'Trash2','Убрать фото','sm ghost danger')+'</div></div>').join('')+'</div>':empty('Добавьте фотографии','Выберите файлы с устройства или перетащите их сюда.',b('upload:edit','Plus','Выбрать файлы'),'ImagePlus'))+'</div>'+info('Загруженные фотографии сохраняются локально. Удаление из карточки сохраняет снимок в медиатеке.')
}
function movePhoto(i,j){
 const pics=editor.imgs;if(j>=pics.length)j=0;if(j<0)j=pics.length-1;pics.splice(j,0,pics.splice(i,1)[0]);dirty=true;drawEditor(true)
}
function variantsEditor(){
 const p=editor;
 return info('Цены и наличие берутся из «Прорыва». Выберите свободную строку выгрузки. Строки с пометкой «Прайс» взяты из прайса упаковки.','Database')+'<div class="between"><h3>'+variants(p.vars.length)+'</h3>'+b('addvar','Plus','Привязать строку','btn sm')+'</div>'+
 (p.vars.length?'<div class="grouped">'+p.vars.map((x,i)=>'<div class="vline"><div class="grow"><strong>'+esc(x.label)+'</strong><small>'+esc(x.title)+'<br>'+(x.extra?'Прайс':'Прорыв')+'</small></div><div class="tr"><strong class="money">'+money(x.price)+'</strong><small>'+esc(x.state)+'</small></div>'+(!baseline.products.some(q=>q.keys.includes(x.key))?sq('delvar:'+i,'Trash2','Убрать вариант','sm ghost danger'):'')+'</div>').join('')+'</div>':desc('Свяжите карточку со строкой «Прорыва» с розничной ценой.'))
}
function storyEditor(){
 const p=editor,years=[...new Set([year,...Object.keys(p.stories),...p.vars.map(v=>String(v.year||'Без года'))])], fields=p.stories[year]||{};
 return '<div class="row">'+dropdown('year',years.map(y=>[y,y==='Без года'?y:'Сбор '+y]),year,'Год урожая')+b('newyear','Plus','Добавить год','btn sm')+'</div>'+desc('Характеристики относятся к выбранному сбору. Фасовки этого года будут использовать общее описание.')+
 '<div class="twocol">'+Object.entries(labels).map(([k,t])=>field(t,fields[k],'s.'+k,k==='notes'?'area':'text')).join('')+'</div>'+field('Подробная статья о сборе',fields.article,'s.article',[['','По умолчанию из карточки'],...state.docs.map(d=>[d.id,d.title])])
}










function linkRow(x){editor.group=x.group;editor.vars.push(x);editor.keys=[...new Set([...keysOf(editor),x.key])];if(!editor.imgs.length&&x.pic)editor.imgs.push(x.pic);year=String(x.year||'Без года');dirty=true}
function logChange(t,id,before,after,label){
 state.history.unshift({type:t,id,before:clone(before||null),after:clone(after||null),label,time:Date.now()});state.history.length=Math.min(30,state.history.length)
}
function commitEdit(target){
 const p=editor,t=kind(p);p.title=p.title.trim();
 if(!p.title){section='basic';drawEditor();return toast('Укажите название')}
 if(target==='live'&&p.vars&&!p.vars.some(v=>v.price>0)){section='vars';drawEditor();return toast('Добавьте вариант с положительной ценой')}
 if(target==='live'&&!p.vars&&!p.desc.trim()){section='basic';drawEditor();return toast('Заполните текст')}
 if(target==='live'&&!baseline.products.some(x=>x.id===p.id)&&p.vars&&!p.imgs.length){section='photos';drawEditor();return toast('Добавьте обложку для новой карточки')}
 if(target==='live'&&t==='pages'&&!p.heading.trim())return toast('Укажите заголовок');
 if(target==='live'&&((t==='pages'&&['home','about'].includes(p.id))||t==='products'&&original?.imgs.length)&&!p.imgs.length)return toast('Выберите обложку');
 if(t==='products')bindRows([p]);
 p.status=target;
 const pos=state[t].findIndex(a=>a.id===p.id)
 logChange(t,p.id,original,p,target==='draft'?'Сохранён черновик':target==='hidden'?'Подготовлено скрытие':original?.status==='live'?'Сохранены изменения':'Подготовлена публикация');
 if(pos>=0)state[t][pos]=clone(p);else state[t].unshift(clone(p))
 state.queue=state.queue.filter(x=>!p.vars?.some(v=>v.key===x.key))
 const isNew=!original;closePop();endEdit();persist()
 if(isNew||active==='catalog'){
  const a={products:'catalog',pages:'pages',docs:'docs'}[t];
  if(active!==a)selectPage(a);
  if(isNew||!['all','missing',target].includes(tab)){q=category=stock='';sort='default';tab=target==='live'?'all':target;displayCount=16;window.scrollTo(0,0)}
 }
 render();toast(target==='draft'?'Черновик сохранён':'Сохранено на устройстве. Для отправки на сайт нажмите «Опубликовать».')
}
function restore(i){
 const h=state.history[i],a=state[h.type],j=a.findIndex(r=>r.id===h.id),prev=j<0?null:a[j];
 if(h.before?.status==='draft'&&baseline[h.type].some(p=>p.id===h.id)){a[j]={...prev,status:'hidden'}}
 else if(h.before){if(j>=0)a.splice(j,1,clone(h.before));else a.unshift(clone(h.before))}else if(j>=0){if(baseline[h.type].some(p=>p.id===h.id))a[j]={...prev,status:'hidden'};else a.splice(j,1)}
 logChange(h.type,h.id,prev,h.before,'Отменено изменение');closePop();if(editor)endEdit();persist();render();toast('Версия восстановлена')
}
function bodyText(s){return s.split(/\n+/).filter(Boolean).map(t=>t.startsWith('## ')?'<h3>'+esc(t.slice(3))+'</h3>':'<p>'+esc(t)+'</p>').join('')}
let focusItem=null,chosen=0,photoPos=0;
function preview(p,idx=0,imgPos=0,inDemo=false){
 fromDemo=inDemo;
 focusItem=p;chosen=idx;photoPos=imgPos;
 const v=p.vars?.[idx],details=p.stories?.[v?.year||'Без года']||{},story=Object.entries(labels).filter(([k])=>details[k]),article=find('docs',details.article||p.article),slider=p.imgs.length>1;
 const more=p.id==='home'?state.products.filter(x=>x.featured&&x.status==='live'):[];
 show('Предпросмотр','<div class="customer stack">'+(p.imgs.length?'<div class="bigphoto">'+img(p.imgs[imgPos],p.title,'cover',true)+(slider?sq('slide:-1','ChevronLeft','Предыдущее фото')+sq('slide:1','ChevronRight','Следующее фото')+'<span class="tag">'+(imgPos+1)+' / '+p.imgs.length+'</span>':'')+'</div>':'')+
 '<div class="between"><span class="mini">'+esc(cat(p.group||p.type))+'</span><small>Предпросмотр витрины</small></div><h2 class="display">'+esc(p.heading||p.title||'Без названия')+'</h2>'+
 (v?choose('Выберите вариант','option',p.vars.map((v,i)=>[i,v.label+' · '+money(v.price)]),idx)+'<div class="between"><h2>'+money(v.price)+'</h2><span class="tag '+(v.state==='В наличии'?'live':'warn')+'">'+esc(v.state)+'</span></div>':'')+
 (p.vars&&!v?info('Вариант пока не добавлен'):'')+bodyText(p.desc)+
 (story.length?'<details class="frame" open><summary>Подробнее о сборе '+esc(v?.year||'')+'</summary>'+story.map(([k,t])=>'<p><strong>'+t+'</strong> · '+esc(details[k])+'</p>').join('')+'</details>':'')+
 (article?'<details class="frame"><summary>'+esc(article.title)+'</summary>'+bodyText(article.desc)+'</details>':'')+
 (more.length?'<h3>Рекомендуем</h3>'+more.map(x=>'<p>'+esc(x.title)+' · '+price(x)+'</p>').join(''):'')+'</div>',b(inDemo?'backToDemo':'cancel','ArrowLeft',inDemo?'К витрине':editor?'К редактированию':'Закрыть','btn main'),'preview','preview')
}
function issues(){
 const rows=[];
 for(const p of state.products){
  if(!p.imgs.length)rows.push([p,'photo','Нет фотографии','Загрузите обложку или выберите фото из медиатеки.'])
  if(!p.vars.length)rows.push([p,'price','Нет фасовки и цены','Для публикации добавьте вариант с ценой.'])
  const sets={};
  for(let v of p.vars){
   const m=v.label.match(/^(\d+(?:[.,]\d+)?)\s*(кг|г)(.*)$/u)
   if(!m)continue;
   (sets[m[3]]??=[]).push([parseFloat(m[1].replace(',','.'))*(m[2]==='кг'?1000:1),v])
  }
  for(let set of Object.values(sets)){
   set.sort((a,b)=>a[0]-b[0]);
   for(let i=1;i<set.length;i++){
    const [n,x]=set[i-1],[m,y]=set[i];
    if(m>n&&x.price>y.price)rows.push([p,'price','Проверьте цены',x.label+' — '+money(x.price)+', '+y.label+' — '+money(y.price)+'. Большая фасовка дешевле.'])
   }
  }
 }
 return rows
}
const line=(a,x,name,info,icon='',label='')=>'<button class="linecard" data-a="'+esc(a)+'">'+(icon?ico(icon):img(x?.imgs?.[0],'','thumb'))+'<span class="grow"><strong>'+esc(name)+'</strong><small>'+esc(info)+'</small></span>'+label+ico('ChevronRight')+'</button>';
const curTime=ts=>new Date(ts).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
function overview(){
 const a=state.products,ii=issues(),drafts=a.filter(p=>p.status==='draft').length;
 return titleline('Обзор','Пасека Ларионовых · управление сайтом',b('new','Plus','Добавить товар','btn main','Добавить товар'))+
 '<div class="grid stats">'+[['nav:catalog','Package','Карточки',a.length],['nav:sync','Boxes','Варианты',a.reduce((n,p)=>n+p.vars.length,0)],['only:draft','FilePenLine','Черновики',drafts],['nav:check','ListChecks','Проверки',ii.length]].map(([action,ic,t,n])=>b(action,ic,'<span>'+t+'</span><strong>'+n+'</strong>','paper tile')).join('')+'</div>'+
 '<div class="twocol"><section class="stack"><h2>Требуют внимания</h2>'+issueLines(ii.sort((a,b)=>b[1].localeCompare(a[1])).slice(0,4))+b('nav:check','','Все проверки','btn')+'</section><section class="stack"><h2>Быстрые действия</h2>'+line('nav:sync',null,'Сверка с «Прорывом»','Привязать новую позицию к карточке','FolderSync')+line('only:missing',null,'Добавить фотографии','Открыть товары без обложки','ImagePlus')+line('nav:harvest',null,'Заполнить описание сбора','Вкус, аромат и место сбора','Wheat')+line('newdoc',null,'Написать статью','Подготовить материал для публикации','NotebookText')+'</section></div>'
}
const issueLines=a=>a.map(([p,t,head,text])=>line((t==='photo'?'photo:':'variants:')+p.id,p,p.title+' · '+head,text,t==='price'?'CircleAlert':'ImageOff')).join('');
function checks(){
 const rows=issues(),sorted=rows.filter(x=>tab==='all'||x[1]===tab).sort((a,b)=>b[1].localeCompare(a[1]));
 return titleline('Проверки','Подсказки для ручной проверки. Учёт и цены не меняются.')+tabs([['all','Все',rows.length],['price','Цены',rows.filter(x=>x[1]==='price').length],['photo','Без фото',rows.filter(x=>x[1]==='photo').length]],tab)+'<div class="lines">'+(issueLines(sorted)||empty('Всё в порядке','Для этого фильтра замечаний нет.','','CheckCheck'))+'</div>'
}













function linkPopup(key){
 const x=queueRows().find(q=>q.key===key),match=state.products.find(p=>norm(p.title)===norm(x.title));
 show(x.title,info('Выгрузка · '+x.label+' · '+money(x.price))+
 choose('Связать с карточкой','rowLink',[['','Выберите товар'],...state.products.filter(p=>p.group===x.group).sort((a,b)=>a.title.localeCompare(b.title,'ru')).map(p=>[p.id,p.title])],match?.id||'')+b('join:'+key,'Link2','Добавить к выбранному товару','btn main')+b('createFrom:'+key,'PackagePlus','Создать новую карточку')+b('skip:'+key,'EyeOff','Пропустить','textbtn'))
}
function harvestPage(){
 return titleline('Сборы мёда','Заполните характеристики отдельно для каждого года урожая.')+'<div class="toolbar">'+search('Найти сорт, продукт или год',storySearch,'storySearch')+'</div><div id="harvestRows" class="lines">'+storyRows()+'</div>'
}
function storyRows(){
 const rows=state.products.filter(p=>['Мёд','Крем-мёд','Сотовый мёд','С пасеки'].includes(p.group)&&match(p,storySearch));
 return rows.map(p=>line('story:'+p.id,p,p.title,[...new Set([...Object.keys(p.stories),...p.vars.map(v=>v.year||'Без года')])].join(' · '),'',bstatus(p))).join('')||empty('Совпадений нет','Попробуйте другое название.')
}
function bstatus(p){return Object.values(p.stories).some(v=>Object.values(v).some(Boolean))?'<span class="tag live">Есть описание</span>':'<span class="tag">Заполнить</span>'}
function docsPage(){
 const arr=state.docs.filter(d=>tab==='all'||tab===d.type||(tab==='draft'&&d.status==='draft'));
 return titleline('Статьи и рецепты','Редактор материалов пасеки',b('newdoc','Plus','Создать','btn main'))+
 tabs([['all','Все',state.docs.length],['Статья','Статьи'],['Рецепт','Рецепты'],['Справочник','Справочник'],['draft','Черновики']],tab)+
 '<div class="grid docs">'+arr.map(p=>'<article class="doc">'+img(p.imgs[0],p.title)+'<div class="cardbody"><span class="mini">'+p.type+'</span><h3>'+b('doc:'+p.id,'',esc(p.title),'stretched')+'</h3><div class="bottom">'+badge(p.status)+ico('Pencil')+'</div></div></article>').join('')+'</div>'+(!arr.length?empty('Пока пусто','Здесь появятся ваши материалы.',b('newdoc','Plus','Создать')):'')
}
function pagesPage(){return titleline('Страницы сайта','Заголовки, вступительные тексты и фото основных разделов.')+'<div class="lines">'+state.pages.map((p,i)=>line('page:'+p.id,p,p.title,p.heading,['House','Images','Contact','ShoppingBag'][i],badge(p.status))).join('')+'</div>'}
function historyLines(id){
 return state.history.map((h,i)=>!id||h.id===id?line('historyItem:'+i,h.after||h.before,(h.after||h.before).title,h.label+' · '+curTime(h.time),'History'):'').join('')||empty('Нет изменений','После сохранения здесь появятся версии, к которым можно вернуться.','','History')
}
function historyPage(){return titleline('История','Последние 30 изменений в этом браузере.')+'<div class="lines">'+historyLines()+'</div>'}

function allMedia(){
 const map=new Map();
 const add=(url,label,group)=>{if(!map.has(url))map.set(url,{url,label,group})}
 for(let x of state.added)add(x.url,x.label,'Мои')
 for(let p of [...base.products,...state.products])for(let s of p.imgs)add(s,p.title,'Товары')
 for(let x of PUBLIC.gallery)add(x.url,x.label,'Пасека')
 for(let p of [...base.docs,...base.pages,...state.docs,...state.pages])for(let s of p.imgs)add(s,p.title,'Материалы')
 album=Object.fromEntries([...map.values()].map((x,i)=>[i,x]))
 return Object.entries(album).filter(([i,x])=>!mediaGroup||mediaGroup===x.group)
}
function mediaTiles(select){
 const a=allMedia();return a.length?'<div class="mediagrid">'+a.map(([i,x])=>b((select?'pick:':'viewPhoto:')+i,'',img(x.url,x.label)+'<span>'+esc(x.label)+'</span>'+(popupSel.includes(x.url)?ico('Check'):''),'mediaitem '+(popupSel.includes(x.url)?'chosen':''),x.label)).join('')+'</div>':empty('Загрузите первое фото','Снимки с устройства появятся здесь.',b('upload:'+(select?'edit':'media'),'ImagePlus','Загрузить'),'ImagePlus')
}
const mediaCats=()=>tabs([['','Все'],['Товары','Товары'],['Пасека','Пасека'],['Материалы','Материалы'],['Мои','Мои фото']],mediaGroup,'mediatab')
function mediaPage(){popupSel=[];return titleline('Медиатека','Изображения витрины и семейный фотоальбом.',b('upload:media','UploadCloud','Загрузить','btn main'))+mediaCats()+'<div class="mediawrap">'+mediaTiles(false)+'</div>'}
function library(){
 const scroll=popup.open?$('.modalbody').scrollTop:0;
 show('Выберите фотографии',mediaCats()+mediaTiles(true),b('cancel','','Отмена')+b('applypics','Check','Добавить · '+popupSel.length,'btn main'),'large','library');$('.modalbody').scrollTop=scroll
}
// Браузер может вернуть PNG при запросе WebP. Подпись файла и расширение должны совпадать.
async function encodePhoto(canvas,quality){
 const encode=(c,type)=>new Promise(resolve=>c.toBlob(resolve,type,quality));
 const webp=await encode(canvas,'image/webp');
 if(webp?.type==='image/webp')return webp;
 const flat=document.createElement('canvas');
 flat.width=canvas.width;flat.height=canvas.height;
 const ctx=flat.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,flat.width,flat.height);
 ctx.drawImage(canvas,0,0);
 const jpeg=await encode(flat,'image/jpeg');
 if(jpeg?.type!=='image/jpeg')throw Error('Не удалось обработать фото');
 return jpeg
}
async function optimize(file){
 if(!/^image\/(jpeg|png|webp|avif)$/.test(file.type)||file.size>25000000)throw Error('Используйте JPG, PNG, AVIF или WebP до 25 МБ')
 const src=await createImageBitmap(file,{imageOrientation:'from-image'});const scale=Math.min(1,1800/Math.max(src.width,src.height));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(src.width*scale));c.height=Math.max(1,Math.round(src.height*scale));c.getContext('2d').drawImage(src,0,0,c.width,c.height);src.close();
 return encodePhoto(c,.87)
}
let uploadTo='edit'
async function receive(files){
 if(saving||!files.length)return;
 saving=true;const target=editor,dest=uploadTo,stamp=version;let count=0,errors=0;
 try{
  for(const file of files){
   if(stamp!==version&&dest==='edit')break
   try{
    let blob=await optimize(file),id='local-'+rnd();if(db)await storage('put',id,{blob,raw:file});
    urls.set(id,URL.createObjectURL(blob));originals.set(id,file);
    state.added.unshift({url:id,label:file.name});count++;
    if(dest==='edit'&&target&&editor===target){target.imgs.push(id);dirty=true}
   }catch(e){console.warn(e.name,e.message);errors++}
  }
  if(count){await persist();if(editor===target&&target&&dest==='edit'){section='photos';drawEditor()}else if(active==='media'){mediaGroup='Мои';render()}}
  toast('Добавлено фото — '+count+(errors?'. Не загружено — '+errors+'. Нужны JPG, PNG, AVIF или WebP до 25 МБ.':''))
 }finally{saving=false;$('#files').value=''}
}



async function act(action){
 if(!logged||publishing)return;
 if(checking&&action!=='logout')return toast('Дождитесь окончания сверки');
 const [a,id]=action.split(':'),p=find('products',id),i=Number(id);
 switch(a){
 case 'nav':selectPage(id);break;
 case 'profile':show('Пульт управления',info('AlexAlexLar · dobryymed.ru')+line('showroom',null,'Предпросмотр витрины','С учётом сохранённых изменений','Eye')+line('settingsLink',null,'Настройки','Локальные данные и доступ','Settings')+linkGuide+linkStore+b('logout','ArrowLeft','Выйти'));break;
 case 'logout':publisher.forget();location.reload();break;
 case 'review':review();break;
 case 'verifyRelease':{
  try{
   const r=await fetch('/pult-data/live.json?check='+Date.now(),{cache:'no-store',credentials:'omit'});
   const data=await r.json();toast(data.rev===edition.rev?'На сайте опубликована эта версия.':'На сайте пока другая версия. Повторите проверку позже.')
  }catch{toast('Не удалось проверить сайт. Повторите позже.')}
  break;
 }
 case 'inspect':preview(types.map(t=>find(t,id)).find(Boolean));break;
 case 'commit':await sendChanges();break;
 case 'settingsLink':selectPage('settings');break;
 case 'menu':show('Пульт управления','<div class="actionlist">'+b('showroom','Eye','Предпросмотр витрины','navlink active')+Object.keys(navs).map(n=>navitem(n)).join('')+'</div><a class="btn" href="https://dobryymed.ru/" target="_blank" rel="noopener">Открыть сайт'+ico('ArrowUpRight')+'</a>','','compact');break;
 case 'help':help();break;
 case 'cancel':closePop();break;
 case 'tab':tab=id;displayCount=16;render();break;
 case 'only':selectPage('catalog');tab=id;render();break;
 case 'view':view=state.view=id;catalog();persist();break;
 case 'clear':q=category=stock='';sort='default';tab='all';displayCount=16;render();break;
 case 'filters':show('Фильтры и сортировка',choose('Карточки','statusfilter',[['all','Все товары'],['live','На витрине'],['draft','Черновики'],['hidden','Скрытые'],['missing','Без фото']],tab)+choose('Показывать','stock',[['','Все варианты'],'В наличии','Уточнить наличие',['extra','Из прайса упаковки']],stock)+choose('Порядок товаров','sort',[['default','По умолчанию'],['abc','По алфавиту'],['variants','Сначала больше вариантов'],['price','Сначала дешевле']],sort),b('resetfilters','','Сбросить')+b('applyfilters','Check','Показать','btn main'));break;
 case 'applyfilters':case 'resetfilters':tab=a==='applyfilters'?$('#statusfilter').value:'all';stock=a==='applyfilters'?$('#stock').value:'';sort=a==='applyfilters'?$('#sort').value:'default';closePop();displayCount=16;render();break;
 case 'extra':selectPage('catalog');stock='extra';render();break;
 case 'more':displayCount+=16;draw();break;
 case 'actions':actions(id);break;
 case 'new':openEdit();break;
 case 'edit':case 'photo':case 'variants':case 'story':openEdit(p,({photo:'photos',variants:'vars',story:'harvest'})[a]);break;
 case 'copy':openEdit({...clone(p),id:rnd(),title:p.title+' — копия',status:'draft',featured:false,vars:[],keys:[],hints:{},missing:[]});dirty=true;toast('Копия без складских привязок. Привяжите строку выгрузки.');break;
 case 'doc':openEdit(find('docs',id));break;
 case 'page':openEdit(find('pages',id));break;
 case 'newdoc':openEdit({id:rnd(),title:'',type:'Статья',imgs:[],desc:'',status:'draft'});break;
 case 'heading':case 'bullet':{const ta=$('textarea.long');const add=(ta.selectionStart?'\n\n':'')+(a==='heading'?'## ':'– ');ta.setRangeText(add,ta.selectionStart,ta.selectionStart,'end');ta.focus();editor.desc=ta.value;dirty=true;break}
 case 'publish':openEdit(p);commitEdit('live');break;
 case 'hide':openEdit(p);commitEdit('hidden');break;
 case 'save':case 'draft':case 'hideEdit':if(saving)return toast('Подождите окончания загрузки');commitEdit(a==='save'?'live':a==='draft'?'draft':'hidden');break;
 case 'leave':leave();break;
 case 'discard':closePop();endEdit();break;
 case 'section':section=id;drawEditor();$('.panelhead .on')?.scrollIntoView({block:'nearest',inline:'nearest'});break;
 case 'showroom':showroom();break;
 case 'showPages':show('Страницы и статьи',state.pages.concat(state.docs).filter(d=>d.status==='live').map(d=>line('readDemo:'+d.id,d,d.title,d.type,d.vars?'Package':'BookOpen')).join(''),b('backToDemo','ArrowLeft','К витрине'));break;
 case 'readDemo':preview(find('pages',id)||find('docs',id),0,0,true);break;
 case 'demoItem':showroomTop=$('.modalbody').scrollTop;preview(p,0,0,true);break;
 case 'backToDemo':showroom(false);break;
 case 'preview':preview(id?p:editor);break;
 case 'slide':{const n=focusItem.imgs.length;photoPos=(photoPos+i+n)%n;const box=$('.bigphoto');box.querySelector('img').src=url(focusItem.imgs[photoPos],true);box.querySelector('.tag').textContent=(photoPos+1)+' / '+n;break}
 case 'crop':cropForm(i);break;
 case 'doCrop':await saveCrop(i);break;
 case 'remove':editor.imgs.splice(i,1);dirty=true;drawEditor(true);break;
 case 'left':case 'right':case 'cover':movePhoto(i,a==='cover'?0:i+(a==='left'?-1:1));break;
 case 'zoom':case 'viewPhoto':{
  let s=a==='zoom'?editor.imgs[i]:album[i].url;const custom=s.startsWith('local-');
  show(a==='zoom'?'Фото '+(i+1):album[i].label,img(s,'Снимок','zoomed',true),a==='zoom'?b('setMain:'+i,'Pin','Сделать обложкой','btn main'):(custom?b('removeMedia:'+i,'Trash2','Удалить из медиатеки','btn danger'):'')+b('cancel','','Закрыть'),'large');break}
 case 'setMain':closePop();movePhoto(i,0);break;
 case 'removeMedia':{let s=album[i].url;if([...state.products,...state.pages,...state.docs].some(p=>p.imgs.includes(s)))return toast('Сначала уберите фото из карточек и материалов');confirmBox('Удалить загруженное фото?','Снимок и связанные с ним версии исчезнут из истории в этом браузере.','deleteFile:'+i,'Удалить',true);break}
 case 'deleteFile':{let s=album[i].url;state.added=state.added.filter(x=>x.url!==s);state.history=state.history.filter(h=>!h.before?.imgs.includes(s)&&!h.after?.imgs.includes(s));if(db)await storage('delete',s);URL.revokeObjectURL(urls.get(s));urls.delete(s);originals.delete(s);await persist();closePop();render();toast('Фото удалено');break}
 case 'library':mediaGroup='';popupSel=[];library();break;
 case 'mediatab':mediaGroup=id;if(mode==='library')library();else render();break;
 case 'pick':{let s=album[i].url;if(editor.imgs.includes(s))return toast('Фото уже есть в карточке');popupSel=popupSel.includes(s)?popupSel.filter(x=>x!==s):popupSel.concat(s);library();break}
 case 'applypics':if(!popupSel.length)return toast('Выберите хотя бы один снимок');editor.imgs.push(...popupSel);dirty=true;closePop();drawEditor();popupSel=[];break;
 case 'upload':if(saving)return;uploadTo=id;if(mode==='library')closePop();$('#files').click();break;
 case 'addvar':addVariantForm(false);break;
 case 'submitVar':readVariant(false);break;
 case 'delvar':editor.keys=editor.keys.filter(k=>k!==editor.vars[i].key);editor.vars.splice(i,1);dirty=true;drawEditor(true);break;
 case 'newyear':show('Добавить сбор',field('Год сбора','','nextYear','number','placeholder="2027"')+desc('Год сохраняется в описании. Добавьте вариант того же года для показа в предпросмотре.'),b('cancel','','Отмена')+b('addyear','Plus','Добавить','btn main'));break;
 case 'addyear':{let y=$('[data-bind="nextYear"]').value;if(!/^20\d\d$/.test(y))return toast('Укажите год, например 2027');year=y;editor.stories[year]??={};dirty=true;closePop();drawEditor();break}
 case 'revision':case 'timeline':show('История карточки',historyLines(id||editor.id));break;
 case 'historyItem':{const h=state.history[i];show('Отменить изменение?',info(h.label+' · '+curTime(h.time))+'<h3>'+esc((h.after||h.before).title)+'</h3>'+desc((h.before?'Будет восстановлена версия перед выбранным изменением.':'Новая карточка будет снята с витрины после публикации.')+(dirty?' Несохранённые изменения будут потеряны.':'')),b('cancel','','Отмена')+b('restore:'+i,'Undo2','Подтвердить','btn main'));break}
 case 'restore':restore(i);break;


 case 'link':linkPopup(id);break;
 case 'skip':state.dismissed.push(id);persist();closePop();render();break;
 case 'unskip':state.dismissed=[];persist();render();break;
 case 'createFrom':case 'join':{const x=queueRows().find(r=>r.key===id),target=find('products',$('#rowLink').value);if(a==='join'&&!target)return toast('Выберите карточку');if(a==='join'&&target.vars.some(v=>norm(v.label)===norm(x.label)))return toast('Такой вариант уже есть');openEdit(a==='join'?target:null,a==='join'?'vars':'basic');if(a==='createFrom')editor.title=x.title;linkRow(x);drawEditor();break}
 case 'recheck':await recheck();break;
 case 'reset':confirmBox('Очистить данные этого браузера?','Исчезнут ваши черновики, загруженные фото и история на этом устройстве. Рабочий магазин останется без изменений.','resetNow','Сбросить',true);break;
 case 'resetNow':if(saving)return toast('Дождитесь загрузки');await storage('clear');publisher.forget();location.reload();break;
 }
}
document.addEventListener('click',e=>{const target=e.target.closest('[data-a]');if(target)act(target.dataset.a).catch(e=>{console.error(e);toast('Не удалось выполнить действие. Повторите попытку.')})})
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.matches('.cropRange'))paintCrop();
 if(t.id==='search'){q=t.value;displayCount=16;draw()}
 if(t.id==='customerSearch'){customerSearch=t.value;$('#customerItems').innerHTML=customerItems()}
 if(t.id==='storySearch'){storySearch=t.value;$('#harvestRows').innerHTML=storyRows()}
 if(editor&&drawer.contains(t)&&t.dataset.bind){
  dirty=true;const k=t.dataset.bind, val=t.type==='checkbox'?t.checked:t.value
  if(k.startsWith('s.')){editor.stories[year]??={};editor.stories[year][k.slice(2)]=val}
  else editor[k]=val;
  if(k==='title')$('#editorTitle').textContent=val||'Без названия'
 }
})
document.addEventListener('change',e=>{const t=e.target;if(t.id==='cat'){category=t.value;displayCount=16;draw()}if(t.id==='year'){year=t.value;drawEditor()}if(t.id==='option'){const v=focusItem.vars[t.value],same=focusItem.vars.every(row=>row.pic===v.pic);preview(focusItem,Number(t.value),same?photoPos:Math.max(0,focusItem.imgs.indexOf(v.pic)),fromDemo)}if(t.id==='files')receive([...t.files])})
for(const modal of [popup,drawer]){
 modal.addEventListener('cancel',e=>{e.preventDefault();if(publishing)return;modal===drawer?leave():closePop()})
 modal.addEventListener('click',e=>{if(publishing||e.target!==modal)return;const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal===drawer?leave():closePop()})
}
let dragFrom=null;
drawer.addEventListener('dragstart',e=>{const item=e.target.closest('[data-index]');if(item)dragFrom=+item.dataset.index})
drawer.addEventListener('dragover',e=>{if(editor&&section==='photos')e.preventDefault()})
drawer.addEventListener('dragend',()=>dragFrom=null)
drawer.addEventListener('drop',e=>{e.preventDefault();if(!editor||section!=='photos')return;const item=e.target.closest('[data-index]');if(e.dataTransfer.files.length){uploadTo='edit';receive([...e.dataTransfer.files])}else if(item&&dragFrom!==null)movePhoto(dragFrom,+item.dataset.index);dragFrom=null})
window.addEventListener('popstate',()=>{if(publishing||!logged)return;if(drawer.open){history.pushState(null,'','#'+active);if(popup.open)closePop();else leave()}else selectPage(location.hash.slice(1),false)})
window.addEventListener('beforeunload',e=>{if(dirty||publishing){e.preventDefault();e.returnValue=''}})

let cropImg;
async function cropForm(i){
 const src=editor.imgs[i],image=new Image();image.src=url(src,true);await image.decode();cropImg=image;
 show('Кадрирование','<canvas width="1100" height="1100" id="cut" aria-label="Предпросмотр обрезки"></canvas>'+[['Масштаб',100,300,100],['По горизонтали',0,100,50],['По вертикали',0,100,50]].map(([label,min,max,n])=>'<label class="between">'+label+'<input type="range" class="cropRange" min="'+min+'" max="'+max+'" value="'+n+'"></label>').join('')+desc('В карточке появится квадратная копия. Исходное фото останется в медиатеке.'),b('cancel','','Отмена')+b('doCrop:'+i,'Check','Применить','btn main'));paintCrop()
}
function paintCrop(){
 const canvas=$('#cut'),[zoom,x,y]=$$('.cropRange').map(e=>e.value/100),w=cropImg.naturalWidth,h=cropImg.naturalHeight,s=Math.min(w,h)/zoom;
 canvas.width=canvas.height=Math.max(1,Math.min(1400,Math.round(s)));canvas.getContext('2d').drawImage(cropImg,(w-s)*x,(h-s)*y,s,s,0,0,canvas.width,canvas.height)
}
async function saveCrop(i){
 const blob=await encodePhoto($('#cut'),.9),id='local-'+rnd();
 if(db)await storage('put',id,{blob,raw:blob});urls.set(id,URL.createObjectURL(blob));state.added.unshift({url:id,label:(editor.title||'Фото')+' · фрагмент'});editor.imgs[i]=id;dirty=true;closePop();drawEditor(true);await persist()
}
let customerSearch='',showroomTop=0,fromDemo=false;
function customerItems(){
 const a=state.products.filter(p=>p.status==='live'&&p.vars.length&&match(p,customerSearch)).sort((a,b)=>Number(!!b.featured)-Number(!!a.featured))
 return a.map(p=>'<article class="doc">'+img(p.imgs[0],p.title)+'<div class="cardbody"><span class="mini">'+(p.featured?'Рекомендуем':esc(cat(p.group)))+'</span><h3>'+b('demoItem:'+p.id,'',esc(p.title),'stretched')+'</h3><div class="bottom"><strong class="money">'+price(p)+'</strong>'+ico('ChevronRight')+'</div></div></article>').join('')||desc('Нет подходящих карточек.')
}
function showroom(fresh=true){
 if(fresh){customerSearch='';showroomTop=0}
 const home=find('pages','home');
 show('Предпросмотр витрины',info('Предпросмотр с учётом местных изменений. Черновики и скрытые карточки исключены.','Eye')+
 (home?.status==='live'?'<div class="between"><h2 class="display">'+esc(home.heading)+'</h2>'+b('showPages','PanelsTopLeft','Страницы','btn sm')+'</div>':b('showPages','PanelsTopLeft','Страницы','btn sm'))+
 search('Поиск по витрине',customerSearch,'customerSearch')+'<div id="customerItems" class="grid">'+customerItems()+'</div>','','shopfront','shopfront')
 $('.modalbody').scrollTop=showroomTop
}
let edition, feed, baseline, publishing=false, logged=false, checking=false;
const types=['products','docs','pages'];
const keysOf=p=>p.keys||p.vars?.map(v=>v.key)||[];
const editFields={products:['title','group','imgs','desc','stories','article','featured','keys'],pages:['heading','desc','imgs'],docs:['title','type','desc','imgs']};
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function bindRows(products){
 const rows=new Map(feed.rows.map(r=>[r.key,r]));
 for(const p of products){
  p.keys=[...new Set(keysOf(p))];
  p.vars=p.keys.map(k=>rows.get(k)).filter(Boolean);
  p.missing=p.keys.filter(k=>!rows.has(k))
 }
}
function hydrateBase(){
 baseline=resetData();
 for(const t of types)for(const [id,value] of Object.entries(edition[t])){
  let p=baseline[t].find(x=>x.id===id);
  if(!p){
   p={id,title:'',desc:'',imgs:[],...(t==='products'?{vars:[],stories:{},article:''}:{})};
   baseline[t].unshift(p)
  }
  Object.assign(p,clone(value),{status:value.hidden?'hidden':'live'})
 }
 bindRows(baseline.products);
 baseline.rev=edition.rev
}
function changeList(){
 const changed=[];
 for(const t of types){
  for(const p of state[t]){
   if(p.status==='draft')continue;
   const prev=baseline[t].find(x=>x.id===p.id);
   if(p.status==='hidden'&&(!prev||prev.status==='hidden'))continue;
   const fields=editFields[t].filter(k=>!eq(p[k],prev?.[k]));
   if(!prev||prev.status!==p.status||fields.length)changed.push({t,p,prev,fields})
  }
 }
 return changed
}
function applyFeed(){
 bindRows(state.products);bindRows(baseline.products);
 for(const h of state.history)if(h.type==='products')bindRows([h.before,h.after].filter(Boolean))
}
async function begin(data){
 edition=data;
 feed=await inventory.load();
 hydrateBase();
 db=await connect();
 const saved=await storage('get','data');
 if(saved&&saved.rev!==edition.rev&&saved.unsentIds?.length){
  $('#loginNotice').textContent='Сайт обновился на другом устройстве. В этом браузере остались правки. Сохраните местные тексты перед загрузкой новой версии.';
  $('#conflict')?.remove();
  const box=document.createElement('div');box.id='conflict';box.className='stack';
  const review=document.createElement('textarea');review.readOnly=true;review.rows=7;
  review.value=JSON.stringify(types.flatMap(t=>saved[t].filter(x=>x.status==='draft'||saved.unsentIds?.includes(x.id)).map(({vars,hints,...item})=>item)),null,2);
  const reset=document.createElement('button');reset.className='btn';reset.textContent='Загрузить сайт и оставить только черновики';
  reset.onclick=async()=>{
   if(!confirm('Сбросить изменения опубликованных карточек на этом устройстве? Черновики и локальная медиатека останутся.'))return;
   const fresh=clone(baseline);fresh.added=saved.added;
   for(const t of types)for(const p of saved[t])if(p.status==='draft'&&!fresh[t].some(x=>x.id===p.id))fresh[t].push(p);
   await storage('put','data',fresh);location.reload()
  };
  box.append(review,reset);$('#loginNotice').after(box);publisher.forget();return
 }
 state=saved?.rev===edition.rev?saved:clone(baseline);
 if(saved&&saved.rev!==edition.rev){
  state.added=saved.added;
  for(const t of types)state[t].push(...saved[t].filter(p=>p.status==='draft'&&!state[t].some(x=>x.id===p.id)))
 }
 for(const x of state.added){
  const obj=await storage('get',x.url);
  if(obj){urls.set(x.url,URL.createObjectURL(obj.blob));originals.set(x.url,obj.raw)}
 }
 applyFeed();view=state.view||'grid';logged=true;
 $('#gate').hidden=true;$('#shell').hidden=false;$('#mobile').hidden=false;
 selectPage(location.hash.slice(1)||'catalog',false)
}
function loginUI(){
 const login=$('#login'),key=$('#key'),note=$('#loginNotice');
 if(window.top!==window.self||location.origin!=='https://dobryymed.ru'){
  note.textContent='Откройте пульт напрямую на https://dobryymed.ru/pult/';key.disabled=login.disabled=true;return
 }
 login.onclick=async()=>{
  if(login.disabled)return;
  login.disabled=true;key.disabled=true;note.textContent='Проверяем права на сайт…';
  try{
   const attempt=publisher.login(key.value.trim());key.value='';
   const data=await attempt;note.textContent='Сверяем с выгрузкой «Прорыва»…';
   await begin(data)
  }catch(e){publisher.forget();note.textContent=e.message||'Ошибка входа. Обновите страницу.'}
  finally{login.disabled=key.disabled=false}
 };
 key.addEventListener('keydown',e=>{if(e.key==='Enter')login.click()})
}
const linkGuide='<a class="liveanchor" href="help.html" target="_blank" rel="noopener noreferrer">Инструкция для владельца</a>';
const linkStore='<a class="btn" href="/" target="_blank" rel="noopener noreferrer">Открыть сайт ↗</a>';
function review(){
 const changes=changeList();
 if(!changes.length)return show('Публикация',info('Сохранённых изменений для публикации нет. Черновики остаются в этом браузере.')+linkStore+linkGuide);
 const labels={title:'название',heading:'заголовок',imgs:'фотографии',group:'категория',desc:'текст',article:'статья',stories:'сборы',featured:'рекомендация',keys:'фасовки',type:'раздел'};
 show('Проверить изменения',info('Эти изменения увидят покупатели. Цены, остатки и черновики в публикацию не входят.')+
 changes.map(({t,p,prev,fields})=>line('inspect:'+p.id,p,p.heading||p.title,p.status==='hidden'?'Скрыть с сайта':!prev?'Добавить':(prev.status==='hidden'?'Вернуть на сайт · ':'')+fields.map(k=>labels[k]).join(', '))).join('')+
 desc('Для проверки нажмите на строку. Публикация создаст новую версию в GitHub.'),b('cancel','','Назад')+b('commit','Check','Опубликовать на сайте','btn main'))
}
async function sendChanges(){
 if(publishing||saving||checking)return toast('Дождитесь окончания операции.');
 const changes=changeList();
 if(!changes.length)return review();
 publishing=true;
 const progress=msg=>{$('.modalbody').textContent=msg};
 show('Публикация',desc('Проверяем данные…'));
 try{
  const next=clone(edition),images=new Map(),replace=new Map();
  next.rev=rnd();
  for(const {t,p,prev,fields} of changes){
   const rec=next[t][p.id]??={};
   if(p.status==='hidden'){rec.hidden=true;continue}
   delete rec.hidden;
   if(t==='products'&&(!p.vars.length||p.vars.some(v=>v.group!==p.group)))throw Error('Проверьте варианты и категорию «'+p.title+'».');
   if(t==='products'&&(!prev||fields.includes('keys'))&&(!feed.online||Date.now()-Date.parse(feed.time.replace(' ','T')+'+03:00')>27*3600000))throw Error('Для привязки новых фасовок нужна свежая выгрузка. Нажмите «Сверить» в синхронизации.');
   if(t==='docs'&&!prev)rec.path=({'Статья':'/articles/','Рецепт':'/recipes/','Справочник':'/guide/'})[p.type]+'?publication='+encodeURIComponent(p.id);
   for(const k of fields){
    if(k!=='imgs'){rec[k]=clone(p[k]);continue}
    rec.imgs=[];
    for(const src of p.imgs){
     if(src.startsWith('local-')&&!replace.has(src)){
      const obj=await storage('get',src);
      if(!obj?.blob)throw Error('Не найдено фото «'+p.title+'». Загрузите снимок повторно.');
      const path='/images/pult/'+rnd()+(obj.blob.type==='image/jpeg'?'.jpg':'.webp');images.set(path,obj.blob);replace.set(src,path)
     }
     const path=replace.get(src)||src;
     if(!/^\/images\/[\w./-]+\.(?:webp|jpe?g|png|avif)$/i.test(path)||path.includes('..'))throw Error('Проверьте фото «'+p.title+'».');
     rec.imgs.push(path)
    }
   }
  }
  const seen=new Set();
  for(const rec of Object.values(next.products))for(const key of rec.keys){
   if(seen.has(key))throw Error('Одна фасовка связана с двумя карточками. Проверьте раздел синхронизации.');
   seen.add(key)
  }
  if(/github_pat_[A-Za-z0-9_]{20,}|gh[pousr]_[A-Za-z0-9]{30,}/.test(JSON.stringify(next)))throw Error('В тексте замечен ключ доступа. Уберите его из материала.');
  const sha=await publisher.publish(next,images,progress);
  edition=next;hydrateBase();
  for(const t of types){
   const drafts=state[t].filter(p=>p.status==='draft');
   state[t]=clone(baseline[t]).concat(drafts)
  }
  state.rev=next.rev;
  await persist();render();
  show('Версия отправлена в GitHub',info('Сохранено изменений — '+changes.length+'. GitHub Pages обновляет сайт. Проверьте результат через несколько минут.','Check')+
   '<a class="liveanchor" href="https://github.com/AlexAlexLar/dobryymed.ru/commit/'+esc(sha)+'" target="_blank" rel="noopener noreferrer">Версия '+esc(sha.slice(0,7))+'</a>'+b('verifyRelease','RefreshCw','Проверить публикацию')+linkStore,b('cancel','','Готово','btn main'))
 }catch(e){show('Публикация не подтверждена',info(e.message)+desc('Местные изменения сохранены. Перед повтором проверьте последнюю версию в GitHub.')+linkGuide,b('cancel','','Закрыть','btn main'))}
 finally{publishing=false}
}
function queueRows(){
 const done=new Set(state.products.flatMap(keysOf));
 return feed.rows.filter(x=>!done.has(x.key)&&!state.dismissed.includes(x.key))
}
function syncPage(){
 const rows=queueRows(),extras=feed.rows.filter(x=>x.extra).length;
 const lost=state.products.flatMap(p=>p.missing.map(k=>[p,p.hints?.[k]||k]));
 return titleline('Синхронизация',feed.time+' МСК · '+(feed.online?'Выгрузка «Прорыва»':'Резервная копия'),b('recheck','RefreshCw',checking?'Сверяем…':'Сверить','btn main'))+
 '<div class="stack">'+info('Сначала включите товар и задайте розничную цену в «Прорыве». После выгрузки свяжите новую строку с карточкой. Кнопка сверки перечитывает опубликованные данные.','Database')+
 '<div class="twocol">'+line('nav:catalog',null,'Прорыв',variants(feed.rows.length-extras),'Database')+line('extra',null,'Прайс упаковки',variants(extras),'ClipboardList')+'</div>'+
 '<h2>Новые строки · '+rows.length+'</h2>'+
 (rows.map(r=>line('link:'+r.key,null,r.title,r.label+' · '+money(r.price),'PackagePlus')).join('')||desc('Нет новых строк для привязки.'))+
 (state.dismissed.length?b('unskip','RotateCcw','Вернуть пропущенные строки','btn'):'')+
 '<h2>Нет в выгрузке · '+lost.length+'</h2>'+desc('Покупатели не видят эти варианты. Проверьте связи, цену и включение в «Прорыве».')+
 lost.map(([p,title])=>line('variants:'+p.id,p,p.title,title)).join('')+'</div>'
}
function addVariantForm(){
 const choices=queueRows().filter(v=>!editor.keys?.includes(v.key)&&!editor.vars.some(x=>x.key===v.key)&&(!editor.vars.length||v.group===editor.group));
 if(!choices.length)return show('Варианты',info('Свободных строк нет. Добавьте товар в «Прорыв» и сверьте выгрузку в «Синхронизации».'));
 show('Привязать строку',choose('Строка выгрузки','newlink',choices.map(x=>[x.key,x.title+' · '+x.label+' · '+money(x.price)]),choices[0].key),b('submitVar','Link2','Добавить','btn main'))
}
function readVariant(){
 const v=queueRows().find(x=>x.key===$('#newlink').value);if(!v)return;
 linkRow(v);closePop();drawEditor()
}
function help(){show('Как устроен пульт',info('Нажмите «Сохранить», чтобы подготовить правки в этом браузере. Для отправки на сайт нажмите «Опубликовать» в верхней части экрана.')+linkGuide+linkStore)}
function settingsPage(){return titleline('Настройки','Пасека Ларионовых · AlexAlexLar')+'<div class="stack">'+info('Ключ хранится в памяти вкладки до выхода или перезагрузки. Черновики сохраняются на этом устройстве.')+linkGuide+linkStore+line('logout',null,'Выйти из пульта','Завершить сеанс на этом устройстве','ArrowLeft')+line('reset',null,'Очистить местные данные','Удалятся черновики, локальные фото и история этого браузера','Trash2')+'</div>'}
async function recheck(){
 if(checking)return;
 checking=true;render();
 try{feed=await inventory.load();applyFeed();await persist();toast(feed.online?'Сверка завершена':'Доступна только резервная копия')}
 catch(e){toast(e.message)}
 finally{checking=false;render()}
}
loginUI();
