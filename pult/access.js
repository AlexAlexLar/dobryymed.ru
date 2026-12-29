'use strict';
// Ключ существует лишь в замыкании текущей вкладки.
const publisher=(()=>{
 const owner='AlexAlexLar',repo='/repos/'+owner+'/dobryymed.ru',path='pult-data/live.json';
 let token='',head='',tree='';
 const bytes=s=>new TextEncoder().encode(s);
 function encode(arr){
  let s='';for(let i=0;i<arr.length;i+=16384)s+=String.fromCharCode(...arr.subarray(i,i+16384));
  return btoa(s)
 }
 const stale='В GitHub уже есть новые изменения. Публикация остановлена. Обновите страницу для сверки версий.';
 async function api(endpoint,method='GET',body){
  if(!token)throw Error('Сначала войдите в пульт.');
  let r;
  try{
   r=await fetch('https://api.github.com'+(endpoint==='/user'?'':repo)+endpoint,{
    credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(60000),
    method,headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json',...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined
   })
  }catch{throw Error('Нет ответа от GitHub. Проверьте сеть и историю публикаций перед повтором.')}
  if(!r.ok)throw Error(([409,422].includes(r.status)&&method==='PATCH')?stale:
    r.status===401?'Ключ недействителен или истёк. Создайте новый ключ.':
    [403,404].includes(r.status)?'Нет доступа к сайту. Проверьте владельца, выбор репозитория и Contents → Read and write.':
    'GitHub не принял запрос ('+r.status+'). Проверьте историю изменений.');
  return await r.json()
 }
 const ref=async()=>(await api('/git/ref/heads/main')).object.sha;
 const blob=async content=>(await api('/git/blobs','POST',{encoding:'base64',content})).sha;
 function forget(){token=head=tree=''}
 async function login(value){
  forget();
  if(!/^github_pat_[A-Za-z0-9_]{40,255}$/.test(value))throw Error('Нужен отдельный fine-grained ключ владельца сайта. Откройте инструкцию ниже.');
  token=value;
  try{
   if((await api('/user')).login.toLowerCase()!==owner.toLowerCase())throw Error('Войдите с ключом владельца AlexAlexLar.');
   head=await ref();
   const [base,file]=await Promise.all([api('/git/commits/'+head),api('/contents/'+path+'?ref='+head)]);
   tree=base.tree.sha;
   if(file.encoding!=='base64'||!file.content)throw Error('Не удалось прочитать редакцию каталога.');
   const content=file.content.replace(/\s/g,'');
   const data=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(content),c=>c.charCodeAt(0))));
   if(data.schema!==1||!data.rev||!data.products||!data.pages||!data.docs)throw Error('Обновите пульт до последней версии.');
   // Проверка прав на запись повторяет существующий объект, без коммита или изменения ветки.
   if(await blob(content)!==file.sha)throw Error('Не удалось подтвердить права публикации.');
   return data
  }catch(e){forget();throw e}
 }
 async function publish(data,images,progress){
  if(await ref()!==head)throw Error(stale);
  const files=[],add=(path,sha)=>files.push({path,mode:'100644',type:'blob',sha});
  const payload=bytes(JSON.stringify(data)+'\n');
  if(payload.length>950000)throw Error('Превышен размер данных пульта. Обратитесь к администратору.');
  for(const [url,file] of images){
   const ext=/^\/images\/pult\/[a-f0-9-]+\.(webp|jpg)$/.exec(url)?.[1];
   if(!ext||file.type!==(ext==='jpg'?'image/jpeg':'image/webp'))throw Error('Недопустимый формат фотографии.');
   progress('Загрузка фото '+(files.length+1)+' из '+images.size);
   add(url.slice(1),await blob(encode(new Uint8Array(await file.arrayBuffer()))))
  }
  progress('Сохранение изменений в GitHub…');
  add(path,await blob(encode(payload)));
  const next=await api('/git/trees','POST',{base_tree:tree,tree:files});
  const commit=await api('/git/commits','POST',{message:'Пульт · обновление материалов сайта',parents:[head],tree:next.sha});
  const updated=await api('/git/refs/heads/main','PATCH',{sha:commit.sha,force:false});
  if(updated.object?.sha!==commit.sha||await ref()!==commit.sha)throw Error('Сверьте историю GitHub. Подтвердить версию не удалось.');
  head=commit.sha;tree=next.sha;
  return head
 }
 window.addEventListener('pagehide',forget);
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 return Object.freeze({login,publish,forget})
})();
