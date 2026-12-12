/* Tiskové sestavy – všechny tiskové výstupy aplikace na jednom místě, s výběrem období */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MONTHS=['leden','únor','březen','duben','květen','červen','červenec','srpen','září','říjen','listopad','prosinec'];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const toast=t=>{const el=$('toast');if(!el)return;el.textContent=t;el.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>el.classList.remove('on'),2200)};

const ITEMS=[
  {grp:'Za zvolené období (měsíc nebo celý rok)',list:[
    {id:'book',t:'Pokladní kniha',d:'Všechny příjmy a výdaje za období se zůstatky, součty a podpisy pokladníka a starosty.'},
    {id:'rcpt',t:'Pokladní doklady',d:'Příjmové a výdajové pokladní doklady za období, každý na vlastní stránce A5, k podpisu.'}
  ]},
  {grp:'Za celý zvolený rok',list:[
    {id:'f:pv',t:'Přehled o příjmech a výdajích',d:'Výkaz podle vyhlášky č. 325/2015 Sb., příloha k daňovému přiznání.'},
    {id:'f:mz',t:'Přehled o majetku a závazcích',d:'Výkaz k přiznání a do sbírky listin; hotovost, majetek a závazky k začátku a konci roku.'},
    {id:'f:km',t:'Inventurní soupis majetku',d:'Kniha majetku k inventuře k 31. 12. s podpisy inventarizační komise.'},
    {id:'f:zp',t:'Kniha pohledávek a závazků',d:'Půjčky, dluhy a zálohy s jejich stavem.'},
    {id:'f:tax',t:'Podklad pro daňové přiznání (DPPO)',d:'Vyplněné řádky přiznání k dani z příjmů právnických osob.'},
    {id:'dp',t:'Daňové přiznání – formulář',d:'Přiznání k dani z příjmů právnických osob v rozložení tiskopisu 25 5404.'}
  ]},
  {grp:'Bez období',list:[
    {id:'f:rev',t:'Zápis o kontrole pokladní hotovosti',d:'Stav pokladny podle knihy ke dni tisku, k podpisu revizorem.'},
    {id:'doc:smernice',t:'Vnitřní směrnice o vedení účetnictví',d:'Platná pravidla vedení účetnictví a podpisové vzory.'},
    {id:'doc:navod',t:'Návod k aplikaci',d:'Co aplikace umí a jak ji používat.'}
  ]}
];

let busy=false;
function years(){
  const ys=new Set([String(new Date().getFullYear())]);
  ((window.PK&&PK.entries)||[]).forEach(e=>{if(e.date)ys.add(e.date.slice(0,4))});
  return [...ys].sort().reverse();
}
function periodKey(){const y=$('tsYear').value,m=$('tsMonth').value;return m?y+'-'+m:y}
function periodLabel(){const y=$('tsYear').value,m=$('tsMonth').value;return m?MONTHS[+m-1]+' '+y:'rok '+y}
function countInfo(){
  const p=periodKey();
  const E=((window.PK&&PK.entries)||[]).filter(e=>(e.date||'').startsWith(p));
  const inc=E.filter(e=>e.type==='in').length;
  $('tsInfo').textContent='Období: '+periodLabel()+' – '+E.length+' zápisů ('+inc+' příjmů, '+(E.length-inc)+' výdajů).';
}
async function waitIdle(btn,maxMs){
  const t0=Date.now();await sleep(150);
  while(btn.disabled&&Date.now()-t0<maxMs)await sleep(250);
}
function pressView(v){const b=document.querySelector('#viewTabs button[data-v="'+v+'"]');if(b)b.click()}
function setSel(id,val){const s=$(id);if(!s)return false;if(![...s.options].some(o=>o.value===val))return false;s.value=val;s.dispatchEvent(new Event('change',{bubbles:true}));return true}
async function runBook(kind){
  const per=periodKey(), sel=$('period');
  if(!sel||![...sel.options].some(o=>o.value===per)){toast('Za '+periodLabel()+' nejsou v knize žádné zápisy.');return}
  const btn=kind==='book'?$('pdfBtn'):$('rcptAllBtn');
  if(!btn){toast('Tisk teď není dostupný.');return}
  const prev={period:sel.value,cat:$('catFilter')?$('catFilter').value:'all',view:(document.querySelector('#viewTabs button[aria-pressed="true"]')||{}).dataset};
  pressView('all');setSel('catFilter','all');setSel('period',per);
  btn.click();
  await waitIdle(btn,90000);
  setSel('period',prev.period);setSel('catFilter',prev.cat);if(prev.view&&prev.view.v)pressView(prev.view.v);
}
function goTab(t){const b=document.querySelector('#mainTabs button[data-t="'+t+'"]');if(b)b.click();return !!b}
async function runForm(key){
  const y=$('tsYear').value;
  if(!goTab('forms')){toast('Formuláře nejsou dostupné.');return}
  await sleep(400);
  if(key!=='rev'&&!setSel('formYearSel',y)){backHome();toast('Pro rok '+y+' formulář nejde vytvořit.');return}
  await sleep(400);
  const b=document.querySelector('[data-form="'+key+'"][data-mode="download"]');
  if(!b){backHome();toast('Formulář se nepodařilo najít.');return}
  b.click();await sleep(300);backHome();
  await waitIdle(b,90000);
}
async function runTax(){
  const y=$('tsYear').value;
  if(!goTab('tax')){toast('Daňové přiznání není dostupné.');return}
  await sleep(400);
  if(!setSel('taxYearSel',y)){backHome();toast('Pro rok '+y+' přiznání nejde vytvořit.');return}
  await sleep(500);
  const b=$('dpPdf');
  if(!b){backHome();toast('Tlačítko PDF se nepodařilo najít.');return}
  b.click();await sleep(300);backHome();
  await waitIdle(b,90000);
}
function runDoc(id){const b=document.querySelector('[data-dkpdf="'+id+'"]');if(b)b.click();else toast('Dokument není dostupný.')}
let backHome=()=>{};

function init(){
  const nav=$('mainTabs'), extra=$('extraTabs');
  if(!nav||!extra||$('tabPrint')||!window.PK)return;
  const st=document.createElement('style');
  st.textContent='#tabPrint .ts-per{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;margin-bottom:8px}#tabPrint .ts-per .f{min-width:150px;grid-column:auto}'+
    '#tabPrint h3{font-family:Fraunces,Georgia,serif;font-weight:500;font-size:18px;margin:20px 0 8px}'+
    '#tabPrint .ts-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin-bottom:8px;background:var(--surface)}'+
    '#tabPrint .ts-row b{display:block}#tabPrint .ts-row span{color:var(--muted);font-size:13px}#tabPrint .ts-row .btn{white-space:nowrap}'+
    'body.basic #tabPrint{display:none!important}';
  document.head.appendChild(st);
  const b=document.createElement('button');
  b.type='button';b.setAttribute('role','tab');b.dataset.t='print';b.setAttribute('aria-selected','false');b.textContent='Tiskové sestavy';
  nav.appendChild(b);
  const now=new Date(), curM=String(now.getMonth()+1).padStart(2,'0');
  const sec=document.createElement('section');sec.id='tabPrint';sec.className='panel xt';sec.hidden=true;
  sec.innerHTML='<h2>Tiskové sestavy</h2><p class="note" style="margin-top:0">Vyberte období a stáhněte, co potřebujete vytisknout. Sestavy za období berou zvolený měsíc, nebo celý rok; roční sestavy berou zvolený rok.</p>'+
    '<div class="ts-per"><div class="f"><label for="tsYear">Rok</label><select id="tsYear"></select></div>'+
    '<div class="f"><label for="tsMonth">Měsíc</label><select id="tsMonth"><option value="">celý rok</option>'+MONTHS.map((m,i)=>'<option value="'+String(i+1).padStart(2,'0')+'">'+m+'</option>').join('')+'</select></div></div>'+
    '<p class="note" id="tsInfo" style="margin:4px 0 0"></p>'+
    ITEMS.map(g=>'<h3>'+esc(g.grp)+'</h3>'+g.list.map(it=>'<div class="ts-row"><div><b>'+esc(it.t)+'</b><span>'+esc(it.d)+'</span></div><button class="btn primary" type="button" data-ts="'+it.id+'">Stáhnout PDF</button></div>').join('')).join('');
  extra.appendChild(sec);
  const fillYears=()=>{const s=$('tsYear'),cur=s.value||String(now.getFullYear());s.innerHTML=years().map(y=>'<option'+(y===cur?' selected':'')+'>'+y+'</option>').join('')};
  fillYears();$('tsMonth').value=curM;countInfo();
  $('tsYear').onchange=countInfo;$('tsMonth').onchange=countInfo;
  const otherIds=['tabLaws','tabTax','tabAssets','tabReg','tabCheck','tabDebts','tabForms','tabDocs'];
  const show=()=>{
    document.body.dataset.tab='print';
    nav.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b?'true':'false'));
    otherIds.forEach(id=>{const el=$(id);if(el)el.hidden=true});
    fillYears();countInfo();sec.hidden=false;
  };
  backHome=()=>b.click();
  b.addEventListener('click',show);
  nav.addEventListener('click',ev=>{const t=ev.target.closest('button');if(t&&t!==b){sec.hidden=true;b.setAttribute('aria-selected','false')}});
  sec.addEventListener('click',async ev=>{
    const btn=ev.target.closest('[data-ts]');if(!btn||busy)return;
    const id=btn.dataset.ts, lbl=btn.textContent;
    busy=true;btn.disabled=true;btn.textContent='Připravuji…';
    try{
      if(id==='book'||id==='rcpt')await runBook(id);
      else if(id==='dp')await runTax();
      else if(id.startsWith('f:'))await runForm(id.slice(2));
      else if(id.startsWith('doc:'))runDoc(id.slice(4));
    }catch(e){console.error(e);toast('Sestavu se nepodařilo vytvořit.')}
    finally{busy=false;btn.disabled=false;btn.textContent=lbl;if(sec.hidden)show()}
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* ---------- pořadí záložek: práce -> výstupy -> daně -> podklady -> kontrola ---------- */
(function(){const ORDER=['book','people','debts','assets','forms','print','charts','tax','docs','reg','laws','check'];
function sortTabs(){const m=document.getElementById('mainTabs');if(!m)return;const bs=[...m.children];const key=b=>{const i=ORDER.indexOf(b.dataset&&b.dataset.t);return i<0?99:i};const s=bs.slice().sort((a,b)=>key(a)-key(b));if(s.every((b,i)=>b===bs[i]))return;s.forEach(b=>m.appendChild(b))}
const m=document.getElementById('mainTabs');if(m)new MutationObserver(sortTabs).observe(m,{childList:true});sortTabs();document.addEventListener('DOMContentLoaded',sortTabs);window.addEventListener('load',sortTabs)})();
