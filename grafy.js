/* Grafy – záložka s odkazy na grafy. Grafy kreslí open source knihovna Chart.js (licence MIT), načítá se až při otevření grafu. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MON=['led','úno','bře','dub','kvě','čvn','čvc','srp','zář','říj','lis','pro'];
const CDN='https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js';
let libP=null;
function loadLib(){
  if(window.Chart)return Promise.resolve();
  if(libP)return libP;
  libP=new Promise((ok,ko)=>{const s=document.createElement('script');s.src=CDN;s.onload=ok;s.onerror=()=>{libP=null;ko(new Error('lib'))};document.head.appendChild(s)});
  return libP;
}
const money=v=>(window.PK&&window.PK.money)?window.PK.money(v):String(v);

/* Seznam grafů – další graf se přidá jako další položka. */
const CHARTS=[
  {id:'pivo-trzby',title:'Pivo a občerstvení vs. tržby',
   desc:'Výdaje na kategorie Pivo a Nákupy občerstvení proti příjmům z kategorií Tržba klubovna a Tržba akce, po měsících.',
   A:['Pivo','Nákupy občerstvení'],B:['Tržba klubovna','Tržba akce'],
   la:'Pivo + Nákupy občerstvení (výdaje)',lb:'Tržba klubovna + Tržba akce (příjmy)'}
];
let cur=null,chart=null,year='all',noKas=false;

function monthKeys(sel){
  if(year!=='all')return Array.from({length:12},(_,i)=>year+'-'+String(i+1).padStart(2,'0'));
  const ks=sel.map(e=>e.date.slice(0,7)).sort();
  if(!ks.length)return [];
  const out=[];let [y,m]=ks[0].split('-').map(Number);const [ly,lm]=ks[ks.length-1].split('-').map(Number);
  while(y<ly||(y===ly&&m<=lm)){out.push(y+'-'+String(m).padStart(2,'0'));m++;if(m>12){m=1;y++}}
  return out;
}
const label=k=>year==='all'?MON[+k.slice(5)-1]+' '+k.slice(2,4):MON[+k.slice(5)-1];

async function draw(){
  if(!cur)return;
  const all=(window.PK&&window.PK.entries)||[];
  const yrs=[...new Set(all.map(e=>(e.date||'').slice(0,4)).filter(Boolean))].sort().reverse();
  if(year!=='all'&&!yrs.includes(year))year='all';
  $('grYear').innerHTML='<option value="all">Celé období</option>'+yrs.map(y=>'<option'+(y===year?' selected':'')+'>'+y+'</option>').join('');
  $('grYear').value=year;
  const sel=all.filter(e=>e.date&&!(noKas&&e.kasirka)&&(year==='all'||e.date.startsWith(year)));
  const keys=monthKeys(sel),a={},b={};
  sel.forEach(e=>{
    const k=e.date.slice(0,7),amt=+e.amount||0;
    if(cur.A.includes(e.cat))a[k]=(a[k]||0)+(e.type==='out'?amt:-amt);
    if(cur.B.includes(e.cat))b[k]=(b[k]||0)+(e.type==='in'?amt:-amt);
  });
  const A=keys.map(k=>Math.round((a[k]||0)*100)/100),B=keys.map(k=>Math.round((b[k]||0)*100)/100);
  const ta=A.reduce((s,v)=>s+v,0),tb=B.reduce((s,v)=>s+v,0),diff=tb-ta;
  $('grSum').innerHTML=
    '<div class="gr-tile"><div class="l">'+esc(cur.la)+'</div><div class="v out">'+esc(money(ta))+'</div></div>'+
    '<div class="gr-tile"><div class="l">'+esc(cur.lb)+'</div><div class="v in">'+esc(money(tb))+'</div></div>'+
    '<div class="gr-tile"><div class="l">Rozdíl (tržby − výdaje)</div><div class="v '+(diff>=0?'in':'out')+'">'+(diff>0?'+':'')+esc(money(diff))+'</div>'+(ta>0?'<div class="s">tržby pokrývají '+Math.round(tb/ta*100)+' % výdajů</div>':'')+'</div>';
  $('grNote').textContent='';
  try{await loadLib()}catch(e){$('grNote').textContent='Knihovnu Chart.js se nepodařilo načíst (je potřeba připojení k internetu).';return}
  if(chart){chart.destroy();chart=null}
  const cs=getComputedStyle(document.body);
  Chart.defaults.color=cs.color;Chart.defaults.font.family=cs.fontFamily;
  chart=new Chart($('grCanvas'),{type:'bar',
    data:{labels:keys.map(label),datasets:[
      {label:cur.lb,data:B,backgroundColor:'#2f7d5b',borderRadius:3},
      {label:cur.la,data:A,backgroundColor:'#b5483a',borderRadius:3}]},
    options:{responsive:true,maintainAspectRatio:false,interaction:{mode:'index',intersect:false},
      plugins:{legend:{position:'bottom'},tooltip:{callbacks:{label:c=>c.dataset.label+': '+money(c.parsed.y)}}},
      scales:{y:{beginAtZero:true,grid:{color:'rgba(128,128,128,.25)'},ticks:{callback:v=>Number(v).toLocaleString('cs-CZ')+' Kč'}},x:{grid:{display:false}}}}});
}

function init(){
  const nav=$('mainTabs'),extra=$('extraTabs');
  if(!nav||!extra||$('tabCharts')||!window.PK)return;
  const st=document.createElement('style');
  st.textContent='#tabCharts h3{font-family:Fraunces,Georgia,serif;font-weight:500;font-size:20px;margin:14px 0 8px}'+
    '#tabCharts .gr-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin-bottom:8px;background:var(--surface)}'+
    '#tabCharts .gr-row b{display:block}#tabCharts .gr-row span{color:var(--muted);font-size:13px}#tabCharts .gr-row .btn{white-space:nowrap}'+
    '#tabCharts .gr-ctl{display:flex;gap:14px;flex-wrap:wrap;align-items:flex-end;margin:8px 0 12px}#tabCharts .gr-ctl .f{min-width:150px;grid-column:auto}'+
    '#tabCharts .gr-ctl label.chk{display:inline-flex;gap:6px;align-items:center;font-size:14px;cursor:pointer}'+
    '#tabCharts .gr-ctl label.chk{white-space:nowrap;margin:0}#tabCharts .gr-ctl label.chk input{width:auto;flex:none;margin:0}body[data-tab="charts"] #kasLegend{display:none!important}'+
    '#tabCharts .gr-sum{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:14px}'+
    '#tabCharts .gr-tile{border:1px solid var(--line);border-radius:10px;padding:10px 12px;background:var(--surface)}'+
    '#tabCharts .gr-tile .l{font-size:12.5px;color:var(--muted)}#tabCharts .gr-tile .v{font-size:20px;font-weight:600;margin-top:2px}'+
    '#tabCharts .gr-tile .v.in{color:#2f7d5b}#tabCharts .gr-tile .v.out{color:#b5483a}#tabCharts .gr-tile .s{font-size:12.5px;color:var(--muted);margin-top:2px}'+
    '#tabCharts .gr-box{position:relative;height:380px}body.basic #tabCharts{display:none!important}';
  document.head.appendChild(st);
  const b=document.createElement('button');
  b.type='button';b.setAttribute('role','tab');b.dataset.t='charts';b.setAttribute('aria-selected','false');b.textContent='Grafy';
  nav.appendChild(b);
  const sec=document.createElement('section');
  sec.id='tabCharts';sec.className='panel xt';sec.hidden=true;
  sec.innerHTML='<h2>Grafy</h2>'+
    '<div id="grList"><p class="note" style="margin-top:0">Vyberte graf, který chcete zobrazit.</p>'+
    CHARTS.map(c=>'<div class="gr-row"><div><b>'+esc(c.title)+'</b><span>'+esc(c.desc)+'</span></div><button class="btn primary" type="button" data-gr="'+c.id+'">Otevřít</button></div>').join('')+'</div>'+
    '<div id="grView" hidden><button class="btn" type="button" id="grBack">← Všechny grafy</button><h3 id="grTitle"></h3>'+
    '<div class="gr-ctl"><div class="f"><label for="grYear">Období</label><select id="grYear"></select></div>'+
    '<label class="chk"><input type="checkbox" id="grNoKas"> Bez zápisů z kasírky (žluté)</label></div>'+
    '<div class="gr-sum" id="grSum"></div><div class="gr-box"><canvas id="grCanvas"></canvas></div><p class="note" id="grNote"></p></div>';
  extra.appendChild(sec);
  const show=()=>{
    document.body.dataset.tab='charts';
    nav.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b?'true':'false'));
    document.querySelectorAll('section[id^="tab"]').forEach(el=>{if(el!==sec)el.hidden=true});
    sec.hidden=false;
    if(cur)draw();
  };
  b.addEventListener('click',show);
  nav.addEventListener('click',ev=>{const t=ev.target.closest('button');if(t&&t!==b){sec.hidden=true;b.setAttribute('aria-selected','false')}});
  sec.addEventListener('click',ev=>{
    const o=ev.target.closest('[data-gr]');
    if(o){cur=CHARTS.find(c=>c.id===o.dataset.gr);if(!cur)return;$('grList').hidden=true;$('grView').hidden=false;$('grTitle').textContent=cur.title;draw();return}
    if(ev.target.closest('#grBack')){cur=null;if(chart){chart.destroy();chart=null}$('grView').hidden=true;$('grList').hidden=false}
  });
  sec.addEventListener('change',ev=>{
    if(ev.target.id==='grYear'){year=ev.target.value;draw()}
    if(ev.target.id==='grNoKas'){noKas=ev.target.checked;draw()}
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
