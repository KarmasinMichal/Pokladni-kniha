/* Grafy – záložka s odkazy na grafy. Grafy kreslí open source knihovna Chart.js (licence MIT), načítá se až při otevření grafu.
   Nový graf = nová položka v seznamu CHARTS (série: popisek, barva, kategorie, typ). Kliknutí na sloupec ukáže pod grafem
   tabulku dokladů (funkce docsTable), která je společná pro všechny grafy. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MON=['led','úno','bře','dub','kvě','čvn','čvc','srp','zář','říj','lis','pro'];
const MONF=['leden','únor','březen','duben','květen','červen','červenec','srpen','září','říjen','listopad','prosinec'];
const CDN='https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js';
let libP=null;
function loadLib(){
  if(window.Chart)return Promise.resolve();
  if(libP)return libP;
  libP=new Promise((ok,ko)=>{const s=document.createElement('script');s.src=CDN;s.onload=ok;s.onerror=()=>{libP=null;ko(new Error('lib'))};document.head.appendChild(s)});
  return libP;
}
const money=v=>(window.PK&&window.PK.money)?window.PK.money(v):String(v);
const czd=d=>(window.PK&&window.PK.czDate)?window.PK.czDate(d):d;

/* Společná tabulka dokladů pro všechny grafy.
   docsTable(prvek, {title:'nadpis', rows:[zápisy z pokladní knihy], empty:'text, když nejsou žádné zápisy'}) */
function docsTable(el,o){
  const rows=(o.rows||[]).slice().sort((x,y)=>(x.date||'').localeCompare(y.date||'')||(x.doc||'').localeCompare(y.doc||''));
  let inc=0,out=0;
  const body=rows.map(e=>{
    const a=+e.amount||0;
    if(e.type==='in')inc+=a;else out+=a;
    return '<tr'+(e.kasirka?' class="kas"':'')+'><td class="nw">'+esc(czd(e.date))+'</td><td class="nw">'+esc(e.doc)+'</td><td>'+esc(e.text)+'</td><td>'+esc(e.cat||'')+'</td><td>'+esc(e.party||'')+'</td>'+
      '<td class="n in">'+(e.type==='in'?esc(money(a)):'')+'</td><td class="n out">'+(e.type==='out'?esc(money(a)):'')+'</td></tr>';
  }).join('');
  el.innerHTML='<h3>'+esc(o.title||'Zápisy')+'</h3>'+(rows.length
    ?'<div class="gr-tw"><table class="gr-tbl"><thead><tr><th>Datum</th><th>Doklad</th><th>Text</th><th>Kategorie</th><th>Přijato od / Vyplaceno komu</th><th class="n">Příjem</th><th class="n">Výdaj</th></tr></thead><tbody>'+body+
      '</tbody><tfoot><tr><td colspan="5">Celkem ('+rows.length+' zápisů)</td><td class="n in">'+(inc?esc(money(inc)):'')+'</td><td class="n out">'+(out?esc(money(out)):'')+'</td></tr></tfoot></table></div>'
    :'<p class="note">'+esc(o.empty||'Žádné zápisy.')+'</p>');
}

/* Seznam grafů – další graf se přidá jako další položka.
   series: v pořadí, v jakém se kreslí sloupce; type 'in' = příjmy, 'out' = výdaje; cats = kategorie, které se sčítají. */
const CHARTS=[
  {id:'pivo-trzby',title:'Pivo a občerstvení vs. tržby',
   desc:'Výdaje na kategorie Pivo a Nákupy občerstvení proti příjmům z kategorií Tržba klubovna a Tržba akce, po měsících.',
   series:[
     {label:'Tržba klubovna + Tržba akce (příjmy)',color:'#2f7d5b',cats:['Tržba klubovna','Tržba akce'],type:'in'},
     {label:'Pivo + Nákupy občerstvení (výdaje)',color:'#b5483a',cats:['Pivo','Nákupy občerstvení'],type:'out'}],
   diffLabel:'Rozdíl (tržby − výdaje)',diffText:'tržby pokrývají'},
  {id:'prijem-vydaj',title:'Celkové příjmy vs. výdaje',
   desc:'Všechny zápisy v pokladní knize: součet příjmů proti součtu výdajů, po měsících.',
   series:[
     {label:'Příjmy celkem',color:'#2f7d5b',cats:null,only:true,type:'in'},
     {label:'Výdaje celkem',color:'#b5483a',cats:null,only:true,type:'out'}],
   diffLabel:'Rozdíl (příjmy − výdaje)',diffText:'příjmy pokrývají'}
];
/* Patří zápis do série? cats:null = všechny kategorie (i bez kategorie); only:true = jen zápisy typu série */
const hit=(e,s)=>(!s.cats||s.cats.includes(e.cat))&&(!s.only||e.type===s.type);
let cur=null,chart=null,year='all',noKas=false,sel=null;

function pool(){
  const all=(window.PK&&window.PK.entries)||[];
  return all.filter(e=>e.date&&!(noKas&&e.kasirka)&&(year==='all'||e.date.startsWith(year)));
}
function monthKeys(list){
  if(year!=='all')return Array.from({length:12},(_,i)=>year+'-'+String(i+1).padStart(2,'0'));
  const ks=list.map(e=>e.date.slice(0,7)).sort();
  if(!ks.length)return [];
  const out=[];let [y,m]=ks[0].split('-').map(Number);const [ly,lm]=ks[ks.length-1].split('-').map(Number);
  while(y<ly||(y===ly&&m<=lm)){out.push(y+'-'+String(m).padStart(2,'0'));m++;if(m>12){m=1;y++}}
  return out;
}
const label=k=>year==='all'?MON[+k.slice(5)-1]+' '+k.slice(2,4):MON[+k.slice(5)-1];

function showSel(){
  const box=$('grDocs');
  if(!cur||!box)return;
  if(!sel){box.innerHTML='<p class="note">Kliknutím na sloupec grafu se zde zobrazí doklady za daný měsíc.</p>';return}
  const s=cur.series[sel.s],ym=sel.key.split('-');
  docsTable(box,{title:s.label+' – '+MONF[+ym[1]-1]+' '+ym[0],rows:pool().filter(e=>e.date.startsWith(sel.key)&&hit(e,s)),empty:'V tomto měsíci nejsou žádné zápisy.'});
}

async function draw(){
  if(!cur)return;
  const all=(window.PK&&window.PK.entries)||[];
  const yrs=[...new Set(all.map(e=>(e.date||'').slice(0,4)).filter(Boolean))].sort().reverse();
  if(year!=='all'&&!yrs.includes(year))year='all';
  $('grYear').innerHTML='<option value="all">Celé období</option>'+yrs.map(y=>'<option'+(y===year?' selected':'')+'>'+y+'</option>').join('');
  $('grYear').value=year;
  const list=pool(),keys=monthKeys(list);
  if(sel&&!keys.includes(sel.key))sel=null;
  const vals=cur.series.map(s=>{
    const m={};
    list.forEach(e=>{if(hit(e,s)){const k=e.date.slice(0,7),a=+e.amount||0;m[k]=(m[k]||0)+(e.type===s.type?a:-a)}});
    return keys.map(k=>Math.round((m[k]||0)*100)/100);
  });
  const tot=vals.map(v=>v.reduce((s,x)=>s+x,0));
  let html=cur.series.map((s,i)=>'<div class="gr-tile"><div class="l">'+esc(s.label)+'</div><div class="v" style="color:'+s.color+'">'+esc(money(tot[i]))+'</div></div>').join('');
  if(cur.series.length===2&&cur.diffLabel){
    const diff=tot[0]-tot[1];
    html+='<div class="gr-tile"><div class="l">'+esc(cur.diffLabel)+'</div><div class="v" style="color:'+(diff>=0?cur.series[0].color:cur.series[1].color)+'">'+(diff>0?'+':'')+esc(money(diff))+'</div>'+(tot[1]>0&&cur.diffText?'<div class="s">'+esc(cur.diffText)+' '+Math.round(tot[0]/tot[1]*100)+' % výdajů</div>':'')+'</div>';
  }
  $('grSum').innerHTML=html;
  $('grNote').textContent='';
  showSel();
  try{await loadLib()}catch(e){$('grNote').textContent='Knihovnu Chart.js se nepodařilo načíst (je potřeba připojení k internetu).';return}
  if(chart){chart.destroy();chart=null}
  const cs=getComputedStyle(document.body);
  Chart.defaults.color=cs.color;Chart.defaults.font.family=cs.fontFamily;
  chart=new Chart($('grCanvas'),{type:'bar',
    data:{labels:keys.map(label),datasets:cur.series.map((s,si)=>({label:s.label,data:vals[si],backgroundColor:s.color,borderRadius:3,borderWidth:2,
      borderColor:c=>(sel&&sel.s===c.datasetIndex&&keys[c.dataIndex]===sel.key)?cs.color:'transparent'}))},
    options:{responsive:true,maintainAspectRatio:false,interaction:{mode:'index',intersect:false},
      onClick:(ev,els,ch)=>{
        const hit=ch.getElementsAtEventForMode(ev.native||ev,'nearest',{intersect:true},true);
        if(!hit.length)return;
        sel={s:hit[0].datasetIndex,key:keys[hit[0].index]};
        ch.update('none');showSel();
        const box=$('grDocs');if(box&&box.scrollIntoView)box.scrollIntoView({behavior:'smooth',block:'nearest'});
      },
      onHover:(ev,els,ch)=>{
        const t=ev.native&&ev.native.target;
        if(t)t.style.cursor=ch.getElementsAtEventForMode(ev.native,'nearest',{intersect:true},false).length?'pointer':'default';
      },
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
    '#tabCharts .gr-ctl label.chk{display:inline-flex;gap:6px;align-items:center;font-size:14px;cursor:pointer;white-space:nowrap;margin:0}'+
    '#tabCharts .gr-ctl label.chk input{width:auto;flex:none;margin:0}body[data-tab="charts"] #kasLegend{display:none!important}'+
    '#tabCharts .gr-sum{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:14px}'+
    '#tabCharts .gr-tile{border:1px solid var(--line);border-radius:10px;padding:10px 12px;background:var(--surface)}'+
    '#tabCharts .gr-tile .l{font-size:12.5px;color:var(--muted)}#tabCharts .gr-tile .v{font-size:20px;font-weight:600;margin-top:2px}'+
    '#tabCharts .gr-tile .s{font-size:12.5px;color:var(--muted);margin-top:2px}'+
    '#tabCharts .gr-box{position:relative;height:380px}'+
    '#tabCharts .gr-tw{overflow-x:auto}#tabCharts .gr-tbl{width:100%;border-collapse:collapse;font-size:13.5px}'+
    '#tabCharts .gr-tbl th,#tabCharts .gr-tbl td{padding:7px 8px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}'+
    '#tabCharts .gr-tbl th{font-size:12px;color:var(--muted);font-weight:600}#tabCharts .gr-tbl .n{text-align:right;white-space:nowrap}#tabCharts .gr-tbl .nw{white-space:nowrap}'+
    '#tabCharts .gr-tbl td.in{color:#2f7d5b}#tabCharts .gr-tbl td.out{color:#b5483a}#tabCharts .gr-tbl tr.kas td{background:#fff3b0;color:#222}'+
    '#tabCharts .gr-tbl tfoot td{font-weight:600;border-top:2px solid var(--line);border-bottom:0}body.basic #tabCharts{display:none!important}';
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
    '<div class="gr-sum" id="grSum"></div><div class="gr-box"><canvas id="grCanvas"></canvas></div><p class="note" id="grNote"></p>'+
    '<div id="grDocs"></div></div>';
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
    if(o){cur=CHARTS.find(c=>c.id===o.dataset.gr);if(!cur)return;sel=null;$('grList').hidden=true;$('grView').hidden=false;$('grTitle').textContent=cur.title;draw();return}
    if(ev.target.closest('#grBack')){cur=null;sel=null;if(chart){chart.destroy();chart=null}$('grView').hidden=true;$('grList').hidden=false}
  });
  sec.addEventListener('change',ev=>{
    if(ev.target.id==='grYear'){year=ev.target.value;draw()}
    if(ev.target.id==='grNoKas'){noKas=ev.target.checked;draw()}
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
