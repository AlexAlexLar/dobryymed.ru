'use strict';
// Копируем только открытые строки витрины. Время цен определяет источник.
const {createHash}=require('node:crypto');
const {setTimeout:pause}=require('node:timers/promises');
const repo='AlexAlexLar/dobryymed.ru';
const base='https://api.github.com/repos/'+repo;
const file='/contents/dm-catalog.json';
const site='https://dobryymed.ru/dm-catalog.json';
const sheet='https://docs.google.com/spreadsheets/d/1pqvHF81qcw5HzJMYyjmCdRVf5O7JdRWuFIGtfWnXSfY/gviz/tq?gid=0&headers=1&range=A1%3AL1000&tqx=out:json;responseHandler:dmBackup';
const maxAge=27*3600000;
const check=(ok,message)=>{if(!ok)throw new Error(message)};
const digest=grid=>createHash('sha256').update(JSON.stringify(grid)).digest('hex').slice(0,16);
const ms=v=>Date.parse(v.time.replace(' ','T')+'+03:00');
const same=(a,b)=>a.time===b.time&&a.version===b.version;
const text=(s,n)=>typeof s==='string'&&s.length<=n&&!/[\x00-\x1f\x7f]/u.test(s);

function verify(obj,now=Date.now()){
 const {grid,time,version}=obj||{};
 check(typeof time==='string'&&/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(time),'Дата');
 const t=ms(obj);
 check(Number.isFinite(t)&&new Date(t+10800000).toISOString().slice(0,19).replace('T',' ')===time&&t<=now+300000,'Часы');
 check(Array.isArray(grid)&&grid.length>0&&grid.length<1000,'Количество');
 const ids=new Set();
 for(const r of grid){
  check(Array.isArray(r)&&r.length===9,'Формат');
  const [id,title,pack,group,year,price,state,buy,photo]=r;
  check(typeof id==='string'&&/^dm-[0-9a-f]{16}$/.test(id)&&!ids.has(id),'Ключ');
  ids.add(id);
  check(text(title,300)&&title.trim()&&text(pack,200)&&text(group,120)&&group.trim()&&
   text(photo,150)&&/^[A-Za-z0-9_-]*$/.test(photo),'Описание');
  check(year===''||(Number.isInteger(year)&&year>=1900&&year<=2200),'Год');
  check(Number.isFinite(price)&&price>0&&Number.isSafeInteger(Math.round(price*100))&&
   Math.abs(Math.round(price*100)-price*100)<0.000001,'Цена');
  check(['В наличии','Наполнение под заказ','Уточнить наличие'].includes(state)&&
   buy===(state==='Уточнить наличие'?'НЕТ':'ДА'),'Наличие');
 }
 check(version===digest(grid),'Контрольная сумма');
 return {grid,time,version};
}

function parse(body,now){
 // GViz оборачивает JSON в callback. Ответ не выполняется как код.
 const match=/^(?:\/\*O_o\*\/\s*)?dmBackup\(\s*(\{[\s\S]*\})\s*\);?$/.exec(body.trim());
 check(match,'Обёртка Google');
 const data=JSON.parse(match[1]);
 check(data.status==='ok'&&!data.errors?.length&&!data.warnings?.length,'Ответ Google');
 const {cols,rows}=data.table;
 check(cols.length===12&&Array.isArray(rows)&&cols[10].label==='Строк '+rows.length,'Заголовок и количество');
 const time=/^Обновлено (.+)$/.exec(cols[9].label)?.[1];
 const version=/^Версия ([0-9a-f]{16})$/.exec(cols[11].label)?.[1];
 const grid=rows.map(({c})=>Array.from({length:9},(_,i)=>c[i]?.v??''));
 return verify({grid,time,version},now);
}

function compare(current,next,now=Date.now()){
 check(now-ms(next)<=maxAge,'Снимок старше 27 часов');
 check(next.time>=current.time,'Получена более старая версия');
 check(next.time!==current.time||next.version===current.version,'Конфликт одного времени');
 return !same(current,next);
}

async function request(url,options={}){
 const res=await fetch(url,{redirect:'error',credentials:'omit',signal:AbortSignal.timeout(20000),...options});
 check(res.ok,'HTTP '+res.status+' '+new URL(url).hostname);
 const chunks=[];let n=0;
 for await(const buf of res.body){
  n+=buf.length;check(n<=3*1024*1024,'Размер ответа');chunks.push(buf)
 }
 return Buffer.concat(chunks).toString('utf8');
}
async function github(path,method='GET',body){
 const headers={Accept:'application/vnd.github+json',Authorization:'Bearer '+process.env.GH_TOKEN};
 if(body)headers['Content-Type']='application/json';
 const raw=await request(base+path,{method,headers,body:body?JSON.stringify(body):undefined});
 return JSON.parse(raw);
}
async function source(){
 return parse(await request(sheet,{headers:{'Cache-Control':'no-cache'}}));
}
async function current(){
 const result=await github(file+'?ref=main');
 check(result.encoding==='base64'&&/^[a-f0-9]{40}$/.test(result.sha),'Файл GitHub');
 return {sha:result.sha,value:verify(JSON.parse(Buffer.from(result.content,'base64').toString('utf8')))};
}
async function onSite(want){
 try{
  const actual=verify(JSON.parse(await request(site+'?check='+Date.now(),{headers:{'Cache-Control':'no-cache'}})));
  return same(actual,want)||actual.time>want.time;
 }catch{return false}
}
async function publish(){
 check(process.env.GITHUB_ACTIONS==='true'&&process.env.GITHUB_REPOSITORY===repo&&
   process.env.GITHUB_REF==='refs/heads/main'&&process.env.GH_TOKEN,'Только GitHub Actions основной ветки');
 let [previous,fresh]=await Promise.all([current(),source()]);
 const changed=compare(previous.value,fresh);
 if(changed){
  const payload=Buffer.from(JSON.stringify(fresh)+'\n').toString('base64');
  // CAS одного файла, без подмены дерева сайта или материалов пульта.
  await github(file,'PUT',{branch:'main',sha:previous.sha,content:payload,message:'Каталог · резерв от '+fresh.time+' МСК · '+fresh.grid.length+' строк'});
  const stored=await current();
  check(same(stored.value,fresh),'Конфликт при повторной сверке');
 }
 console.log(changed?'Обновлено':'Уже записано',fresh.time,fresh.version,fresh.grid.length);
 if(!await onSite(fresh)){
  // Коммит автоматического токена сам по себе не запускает сборку Pages.
  await github('/pages/builds','POST');
  for(let i=0;i<24;i++){
   await pause(12000);
   if(await onSite(fresh)){console.log('Проверено на сайте');return}
  }
  throw Error('Pages не подтвердил публикацию. Проверка повторится по расписанию.');
 }
 console.log('На сайте актуальный резерв');
}
module.exports={verify,parse,compare,source,publish};
if(require.main===module){
 (async()=>{
  if(process.argv[2]==='--publish')return publish();
  const v=await source();check(Date.now()-ms(v)<=maxAge,'Резерв просрочен');
  console.log('Проверено без изменений',v.time,v.version,v.grid.length);
 })().catch(err=>{
  console.error('Резерв каталога:',err instanceof SyntaxError?'Ошибка JSON':err.message.slice(0,160));
  process.exitCode=1;
 });
}
