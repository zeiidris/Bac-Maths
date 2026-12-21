'use strict';
const $=id=>document.getElementById(id);
const paths={
library:'M4 4v16m5-16v16m5-15 5 15M2 7h4m1 10h4',
bookmark:'M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1Z',
help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 5 2.3Q12 12.5 12 14m0 3h.01',
moon:'M21 14A9.5 9.5 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
layers:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
calendar:'M3 7q0-2 2-2h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2ZM7 3v4m10-4v4M3 10h18',
search:'M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 1 1 15 0M16 16l5 5',
down:'m6 9 6 6 6-6',sort:'M12 4v16m-6-6 6 6 6-6',up:'M12 20V4m-6 6 6-6 6 6',prev:'m15 5-7 7 7 7',next:'m9 5 7 7-7 7',
file:'M14 2H6q-2 0-2 2v16q0 2 2 2h12q2 0 2-2V8Zm0 0v6h6M8 12h8m-8 4h6',
check:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M8 12l3 3 5-6',
external:'M14 3h7v7m0-7L10 14m0-9H5q-2 0-2 2v12q0 2 2 2h12q2 0 2-2v-5',
download:'M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4',close:'M5 5l14 14M5 19 19 5',
globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
pen:'m3 21 4-12 9-3 2 2-3 9ZM3 21l8-8m3-9 2-2 6 6-2 2ZM13 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
flask:'M9 3h6m-5 0v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10',
leaf:'M20 3Q1 5 5 17q16 6 15-14ZM3 21 15 9',
code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
columns:'m12 3 10 5H2zM5 11v7m5-7v7m4-7v7m5-7v7M2 21h20'
};
const svg=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[n]+'"/></svg>';
const icon=n=>'<i>'+svg(n)+'</i>';
document.querySelectorAll('[data-i]').forEach(i=>i.innerHTML=svg(i.dataset.i));
const key='bacotheque-'+document.documentElement.dataset.section;
function read(s,d){try{return JSON.parse(localStorage.getItem(key+s))??d}catch{return d}}
function save(s,v){try{localStorage.setItem(key+s,JSON.stringify(v))}catch{}}
function theme(d){document.documentElement.classList.toggle('dark',d);$('night').innerHTML=icon(d?'sun':'moon');save('theme',d)}
theme(read('theme',false)); $('night').onclick=()=>theme(!document.documentElement.classList.contains('dark'));
const favorites=new Set(read('fav',[])), byID=new Map(data.map(d=>[d.id,d])), years=[...new Set(data.map(d=>d.y))];
const subjects=new Map(data.map(d=>[d.m,d.name]));
const papers=data.filter(d=>d.s).length,corrections=new Set(data.map(d=>d.c).filter(Boolean)).size;
$('stats').innerHTML=[['calendar',years.at(-1)+' – '+years[0]],['file',papers+' sujets'],['check',corrections+' corrigés PDF']].map(([i,t])=>'<span>'+icon(i)+t+'</span>').join('');
$('coverage').textContent=papers+' sujets et '+corrections+' corrigés PDF sont disponibles dans cette section. '+data.filter(d=>d.c&&!d.s).length+' corrigés sont conservés sans énoncé séparé.';
years.forEach(y=>$('year').add(new Option(y,y)));
[...subjects].sort((a,b)=>a[1].localeCompare(b[1],'fr')).forEach(([k,n])=>$('subject').add(new Option(n,k)));
const sessions={'':'Toutes',principale:'Principale',controle:'Contrôle',pratique:'Pratique'};
let session=location.hash==='#pratique'?'pratique':'',only=false,starred=false,asc=false;

const normal=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const colors=[['#eae9ff','#5544b5'],['#dff5ef','#087962'],['#fff0d9','#ad6108'],['#e4efff','#255bc2'],['#ffe7ee','#bb3c6a'],['#f1e6fe','#8443bb']];
const badges={math:['∑',3],physique:['flask',0],svt:['leaf',1],info:['code',2],philo:['columns',0],arabe:['ض',1],his_geo:['globe',2],francais:['pen',3],anglais:['Aa',4],pensee:['book',5]};
function badge(d){
 const [symbol,n]=badges[d.m]||['book',d.name.length%6];
 return '<span class="badge" aria-hidden="true" style="--tint:'+colors[n][0]+';--ink:'+colors[n][1]+'">'+(paths[symbol]?icon(symbol):symbol)+'</span>';
}
function card(d){
 const details=[d.name,d.y,sessions[d.t],d.variant].filter(Boolean).join(' · ');
 const marked=favorites.has(d.id);
 const title=marked?'Retirer des favoris':'Ajouter aux favoris';
 const s=d.s?'<button class="subjectDoc" data-doc="s" aria-label="Sujet · '+details+'">'+icon('file')+(d.c?'Sujet':'Voir le sujet')+'</button>':'';
 const c=d.c?'<button class="correction" data-doc="c" title="'+(d.note||'Corrigé PDF')+'" aria-label="Corrigé · '+details+'">'+icon('check')+(d.s?'Corrigé':'Voir le corrigé')+'</button>':'';
 const download='Télécharger le '+(d.s?'sujet':'corrigé');
 const link='<a download href="'+(d.s||d.c)+'" title="'+download+'" aria-label="'+download+' · '+details+'">'+icon('download')+'</a>';
 const n=d.sPages||d.cPages;
 const meta=d.cStart&&d.cPages>1?'Sujet '+d.sPages+' p.<span class="long"></span>Corrigé p. '+d.cStart:d.s&&d.c?'Sujet '+d.sPages+' p.<span class="long"></span>Corrigé '+d.cPages+' p.':n+' page'+(n===1?'':'s')+'<span></span>'+(d.s?'PDF':'Corrigé seul');
 const info=[d.variant,d.topic,d.note?'Corrigé · '+d.note:''].filter(Boolean).join(' · ');
 return '<div class="exam" data-id="'+d.id+'">'+
  '<div class="card-top"><span class="session '+d.t+'">'+sessions[d.t]+'</span>'+
  '<button class="mark" aria-pressed="'+marked+'" title="'+title+'" aria-label="'+title+' · '+details+'">'+icon('bookmark')+'</button></div>'+
  '<h3>'+badge(d)+'<span>'+d.name+'</span></h3>'+(info?'<small>'+info+'</small>':'')+
  '<div class="meta">'+icon('file')+meta+'</div><div class="docs">'+s+c+link+'</div></div>';
}
function groups(items){
 const years=new Map();
 for(const item of items){
  if(!years.has(item.y))years.set(item.y,[]);
  years.get(item.y).push(item);
 }
 return [...years].map(([y,items])=>'<section class="year-group" aria-labelledby="year-'+y+'"><h2 id="year-'+y+'">'+y+'<span>'+items.length+' épreuve'+(items.length>1?'s':'')+'</span></h2><div class="cards">'+items.map(card).join('')+'</div></section>').join('');
}
function pressed(id,v){$(id).setAttribute('aria-pressed',v)}
function render(){
 const q=normal($('query').value).replace(/\b(?:epreuves?|sujets?|de|des|d|l|du|la|le|les|bac)\b/g,' ').replace(/\b(informatique|pratique)s\b/g,'$1').trim().split(/\s+/),subject=$('subject').value,year=$('year').value;
 const matches=data.filter(d=>(!starred||favorites.has(d.id))&&(!session||session===d.t)&&(!subject||d.m===subject)&&(!year||d.y==year)&&q.every(t=>normal([d.name,d.y,d.m,sessions[d.t],d.variant,d.variant.replaceAll(' ',''),d.topic,d.t==='pratique'?'tp info pratique séance':d.m==='info'?'théorie théorique':'',d.m==='math'?'maths':d.m==='his_geo'?'histoire geo hg':d.m==='physique'?'physique chimie':''].join(' ')).includes(t)));
 const filtered=only?matches.filter(d=>d.c&&d.s):matches;
 const excluded=only&&matches.length>0&&!filtered.length;
 if(asc)filtered.sort((a,b)=>a.y-b.y);
 $('favcount').textContent=favorites.size||'';
 pressed('all',!starred);pressed('fav',starred);pressed('only',only);
 $('sessions').innerHTML=Object.keys(sessions).filter(k=>!k||data.some(d=>d.t===k)).map(k=>'<button data-tab="'+k+'" aria-pressed="'+(session===k)+'">'+(k==='pratique'?'Info pratique':sessions[k])+'</button>').join('');
 $('sort').innerHTML='Année '+icon(asc?'up':'sort');
 $('count').textContent=filtered.length+(filtered.length===1?' épreuve':' épreuves');
 $('reset').hidden=!(subject||year||session||only||q[0]||asc);
 const emptyFav=starred&&!favorites.size;
 $('rows').innerHTML=groups(filtered)||'<div class="empty">'+icon(emptyFav?'bookmark':'search')+'<h3>'+(emptyFav?'Aucun favori pour le moment':'Aucune épreuve trouvée')+'</h3>'+(emptyFav?'Utilisez le marque-page pour garder une épreuve ici.':'Essayez une autre matière ou une autre année.')+'<br><button id="clear">'+(emptyFav?'Voir les épreuves':'Effacer les filtres')+'</button></div>';
 if(excluded){
  $('rows').innerHTML='<div class="empty">'+icon('file')+'<h3>Aucun corrigé PDF pour cette sélection</h3><button id="showAll">Voir '+(matches.length===1?'le sujet disponible':'les '+matches.length+' sujets disponibles')+'</button></div>';
  $('showAll').onclick=()=>{only=false;refresh()};
 }else if($('clear'))$('clear').onclick=()=>reset(emptyFav?false:starred);
}
function refresh(){
 const hash=session==='pratique'?'#pratique':'';
 if(location.hash!==hash){try{history.replaceState(null,'',location.pathname.split('/').pop()+hash)}catch{}}
 render();
}
function reset(showFav){starred=showFav;only=asc=false;session=$('subject').value=$('year').value=$('query').value='';refresh()}
$('all').onclick=()=>reset(false);$('fav').onclick=()=>reset(true);$('reset').onclick=()=>reset(starred);
$('only').onclick=()=>{only=!only;refresh()};$('sort').onclick=()=>{asc=!asc;refresh()};
$('query').oninput=$('year').onchange=refresh;
$('subject').onchange=()=>{
 if(session==='pratique'&&$('subject').value&&$('subject').value!=='info')session='';
 refresh();
};
function chooseSession(tab){
 session=tab;
 if(tab==='pratique'){
  if($('subject').value!=='info')$('subject').value='';
  if(!data.some(d=>d.t===tab&&d.y==$('year').value))$('year').value='';
  only=false;
  $('query').value='';
 }
 refresh();
}
$('sessions').onclick=e=>{const b=e.target.closest('button');if(b)chooseSession(b.dataset.tab)};
window.addEventListener('hashchange',()=>chooseSession(location.hash==='#pratique'?'pratique':''));
$('rows').onclick=e=>{
 const b=e.target.closest('button'),r=e.target.closest('[data-id]');if(!r||!b)return;
 const d=byID.get(r.dataset.id);
 if(b.classList.contains('mark')){if(favorites.has(d.id))favorites.delete(d.id);else favorites.add(d.id);save('fav',[...favorites]);
 if(starred){render();return}
 const marked=favorites.has(d.id);
 b.setAttribute('aria-pressed',marked);
 b.title=marked?'Retirer des favoris':'Ajouter aux favoris';
 b.setAttribute('aria-label',b.title+' · '+[d.name,d.y,sessions[d.t],d.variant].filter(Boolean).join(' · '));
 $('favcount').textContent=favorites.size||'';}
 else if(b.dataset.doc)view(d,b.dataset.doc);
};
function view(d,k){
 const type=k==='s'?'Sujet':'Corrigé',n=d[k+'Pages'];
 $('docTitle').textContent=d.name+' · '+d.y;
 $('docInfo').textContent=[sessions[d.t],d.variant,d.topic,k==='c'?d.note:''].filter(Boolean).join(' · ');
 $('switch').innerHTML=['s','c'].filter(i=>d[i]).map(i=>'<button data-kind="'+i+'" aria-pressed="'+(i===k)+'">'+(i==='s'?'Sujet':'Corrigé')+'</button>').join('');
 $('switch').onclick=e=>{if(e.target.dataset.kind)view(d,e.target.dataset.kind)};
 $('docSize').textContent=type+' · PDF · '+n+' page'+(n===1?'':'s');
 $('origin').href=d[k+'Source'];
 const at=k==='c'&&d.cStart?d.cStart:1;
 if(k==='c'&&d.cStart&&n>1)$('docSize').textContent='Corrigé de cette séance à partir de la page '+at+' sur '+n;
 $('download').href=d[k];
 $('open').href=d[k]+'#page='+at;
 $('pdf').src=d[k]+'#page='+at+'&view=FitH';
 if(!$('viewer').open)$('viewer').showModal();
}
$('viewer').onclose=()=>{$('pdf').src='about:blank'};
$('about').onclick=$('sources').onclick=()=>$('help').showModal();
document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.onclick=e=>{const r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()}});
document.addEventListener('keydown',e=>{if(e.key==='/'&&!document.querySelector('dialog[open]')&&document.activeElement!==$('query')){e.preventDefault();$('query').focus()}});
render();
