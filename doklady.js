/* Pokladní doklady – ke každému zápisu automaticky příjmový / výdajový pokladní doklad (PDF, A5).
   Vyplní se vše z pokladní knihy, kolonky „Přijal“ a „Vydal“ zůstávají prázdné k podpisu. */
(function(){
'use strict';
const $=id=>document.getElementById(id);

/* ---------- částka slovy ---------- */
const U=['','jedna','dva','tři','čtyři','pět','šest','sedm','osm','devět','deset','jedenáct','dvanáct','třináct','čtrnáct','patnáct','šestnáct','sedmnáct','osmnáct','devatenáct'];
const T=['','','dvacet','třicet','čtyřicet','padesát','šedesát','sedmdesát','osmdesát','devadesát'];
const H=['','sto','dvěstě','třista','čtyřista','pětset','šestset','sedmset','osmset','devětset'];
function grp(n,g){ // g: 'f' = koruny (jedna, dvě), 'm' = tisíce/miliony (jeden, dva)
  const h=Math.floor(n/100), r=n%100; const p=[];
  if(H[h])p.push(H[h]);
  const unit=x=>x===1?(g==='f'?'jedna':'jeden'):x===2?(g==='f'&&n===2?'dvě':'dva'):U[x];
  if(r<20){if(r)p.push(unit(r));} else {p.push(T[Math.floor(r/10)]);if(r%10)p.push(unit(r%10));}
  return p.join(' ');
}
function slovy(v){
  v=Math.round((+v||0)*100)/100;
  let n=Math.floor(v); const hal=Math.round((v-n)*100);
  const out=[];
  if(n===0)out.push('nula');
  const mil=Math.floor(n/1e6)%1000, tis=Math.floor(n/1000)%1000, kor=n%1000;
  if(mil)out.push(mil===1?'jeden':grp(mil,'m'),mil===1?'milion':mil>=2&&mil<=4?'miliony':'milionů');
  if(tis)out.push(tis===1?'jeden':grp(tis,'m'),tis>=2&&tis<=4?'tisíce':'tisíc');
  if(kor)out.push(grp(kor,'f'));
  const kc=n===1?'koruna':(n>=2&&n<=4)?'koruny':'korun';
  return out.join(' ')+' '+kc+(hal?' '+hal+' haléřů':'');
}

/* ---------- pdfMake ---------- */
let lib=null;
function loadScript(src){return new Promise((ok,ko)=>{const sc=document.createElement('script');const fail=()=>{sc.remove();ko(new Error('nelze načíst knihovnu PDF z '+src.split('/')[2]))};const tm=setTimeout(fail,20000);sc.src=src;sc.onload=()=>{clearTimeout(tm);ok()};sc.onerror=()=>{clearTimeout(tm);fail()};document.head.appendChild(sc)})}
function loadPdf(){
  if(window.pdfMake&&window.pdfMake.vfs)return Promise.resolve();
  if(lib)return lib;
  const C1='https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.10/',C2='https://cdn.jsdelivr.net/npm/pdfmake@0.2.10/build/';
  const ld=f=>loadScript(C1+f).catch(()=>loadScript(C2+f));
  lib=(window.pdfMake?Promise.resolve():ld('pdfmake.min.js'))
    .then(()=>window.pdfMake.vfs?null:ld('vfs_fonts.js'))
    .catch(e=>{lib=null;throw e});
  return lib;
}

/* ---------- obsah dokladu ---------- */
function receipt(e,s,first){
  const PK=window.PK, isIn=e.type==='in';
  const m=v=>PK.money(v).replace(/\u202F/g,'\u00A0');
  const L=t=>({text:t,color:'#444',fontSize:9,margin:[0,2,0,2]});
  const V=(t,o)=>Object.assign({text:t==null||t===''?'—':String(t),margin:[0,2,0,2]},o||{});
  const party=String(e.party||'').trim();
  const rows=[
    [L('Datum vystavení a platby'),V(PK.czDate(e.date))],
    [L(isIn?'Přijato od':'Vyplaceno komu'),party?V(party):{text:' ',margin:[0,9,0,9]}],
    [L(isIn?'Přijato (Kč)':'Vyplaceno (Kč)'),V(m(e.amount),{bold:true,fontSize:13})],
    [L('Slovy'),V(slovy(e.amount),{italics:true})],
    [L('Účel platby'),V(e.text)],
    [L('Kategorie'),V(e.cat)]
  ];
  if(e.supplier&&e.supplier.name)rows.splice(2,0,[L('Dodavatel'),V(e.supplier.name+(e.supplier.ico?', IČO '+e.supplier.ico:'')+(e.supplier.addr?', '+e.supplier.addr:''),{fontSize:9})]);
  if(e.files&&e.files.length)rows.push([L('Přílohy'),V(e.files.map(f=>f.name).join(', '),{fontSize:9})]);
  rows.push([L('Pokladník'),V(s.keeper)]);
  const sig=t=>({stack:[
    {text:t,fontSize:9,color:'#444'},
    {canvas:[{type:'rect',x:0,y:4,w:160,h:42,lineWidth:0.6,lineColor:'#777'}]},
    {text:'podpis a datum',fontSize:7,color:'#777',margin:[0,2,0,0]}
  ]});
  const firm=[s.ico?'IČO: '+s.ico:'',s.address||''].filter(Boolean).join('\n');
  return [
    {columns:[
      {width:'*',stack:[{text:s.firm||'',bold:true,fontSize:11},{text:firm,fontSize:9,color:'#333',margin:[0,2,0,0]}]},
      {width:'auto',alignment:'right',stack:[
        {text:isIn?'PŘÍJMOVÝ POKLADNÍ DOKLAD':'VÝDAJOVÝ POKLADNÍ DOKLAD',bold:true,fontSize:13},
        {text:['č. ',{text:e.doc||'',bold:true}],fontSize:12,margin:[0,3,0,0]}
      ]}
    ],pageBreak:first?undefined:'before'},
    {canvas:[{type:'line',x1:0,y1:6,x2:535,y2:6,lineWidth:1.4}],margin:[0,0,0,8]},
    {table:{widths:[112,'*'],body:rows},
     layout:{hLineWidth:i=>i===0?0:0.5,vLineWidth:()=>0,hLineColor:()=>'#BBB',paddingLeft:()=>4,paddingRight:()=>4}},
    {columns:[sig('Přijal'),sig('Vydal'),sig('Schválil (starosta)')],columnGap:27,margin:[0,12,0,0],unbreakable:true},
    {text:'Zaúčtováno v pokladní knize. Podpis osoby odpovědné za zaúčtování je společný pro doklady daného období a je na podepsané pokladní knize (§ 11 odst. 1 písm. f) zákona č. 563/1991 Sb.).',fontSize:7,color:'#555',margin:[0,8,0,0]}
  ];
}
function docDef(list){
  const s=window.PK.settings||{};
  return {pageSize:'A4',pageOrientation:'portrait',pageMargins:[30,40,30,40],defaultStyle:{fontSize:11},
    info:{title:list.length===1?'Pokladní doklad '+(list[0].doc||''):'Pokladní doklady'},
    content:list.flatMap((e,i)=>receipt(e,s,i===0))};
}
const isTouch=()=>window.matchMedia&&window.matchMedia('(pointer:coarse)').matches;
const toast=t=>{const el=$('toast');if(!el)return;el.textContent=t;el.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>el.classList.remove('on'),1800)};
/* tablet / mobil: PDF se připraví a otevře se až dalším klepnutím (prohlížeč jinak okno zablokuje) */
function showReady(file,name){
  const old=document.getElementById('pkReady');if(old)old.remove();
  const url=URL.createObjectURL(file);
  const o=document.createElement('div');o.id='pkReady';
  o.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px';
  const bs='display:block;width:100%;box-sizing:border-box;margin:8px 0;padding:14px;border-radius:10px;border:1px solid #ccc;background:#fff;color:#222;font-size:17px;text-align:center;text-decoration:none;cursor:pointer;';
  let can=false;try{can=!!(navigator.canShare&&navigator.canShare({files:[file]}))}catch(_){}
  o.innerHTML='<div style="background:#fff;border-radius:14px;padding:18px;max-width:360px;width:100%;box-shadow:0 8px 30px rgba(0,0,0,.3)">'+
    '<div style="font-weight:600;font-size:18px;margin-bottom:4px">Dokument je připravený</div>'+
    '<div style="color:#666;font-size:14px;margin-bottom:8px">'+window.PK.esc(name)+'</div>'+
    '<a data-r="open" href="'+url+'" target="_blank" rel="noopener" style="'+bs+'background:#b71c1c;color:#fff;border-color:#b71c1c">Otevřít</a>'+
    '<a data-r="dl" href="'+url+'" download="'+window.PK.esc(name)+'" style="'+bs+'">Stáhnout PDF</a>'+
    (isTouch()?'':'<button type="button" data-r="print" style="'+bs+'">Tisknout</button>')+
    (can?'<button type="button" data-r="share" style="'+bs+'">Sdílet / tisknout</button>':'')+
    '<button type="button" data-r="close" style="'+bs+'border:none;background:none;color:#666">Zavřít</button></div>';
  const close=()=>{o.remove();setTimeout(()=>URL.revokeObjectURL(url),120000)};
  o.addEventListener('click',async ev=>{const t=ev.target.closest('[data-r]');if(ev.target===o){close();return}if(!t)return;const r=t.dataset.r;
    if(r==='close'){close();return}
    if(r==='print'){ev.preventDefault();const f=document.createElement('iframe');f.style.cssText='position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0';f.src=url;f.onload=()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){window.open(url,'_blank')}};document.body.appendChild(f);setTimeout(()=>f.remove(),600000);close();return}
    if(r==='share'){ev.preventDefault();try{await navigator.share({files:[file],title:'Pokladní doklad'})}catch(e){}close();return}
    setTimeout(close,800)});
  document.body.appendChild(o);
}
window.pkPdfReady=showReady;
async function make(list,name,btn){
  if(!list.length){toast('Žádné zápisy k vytištění');return}
  let lbl;if(btn){btn.disabled=true;lbl=btn.textContent;btn.textContent='Připravuji…'}
  try{
    await loadPdf();
    const blob=await new Promise(ok=>pdfMake.createPdf(docDef(list)).getBlob(ok));
    const file=new File([blob],name,{type:'application/pdf'});
    showReady(file,name);
  }catch(e){console.error(e);toast('Doklad se nepodařilo vytvořit: '+(e&&e.message?e.message:String(e)))}
  finally{if(btn){btn.disabled=false;btn.textContent=lbl}}
}
const fname=d=>String(d||'doklad').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'');
const byId=id=>(window.PK.entries||[]).find(x=>x.id===id);

/* ---------- napojení na stránku ---------- */
function init(){
  if(!window.PK||!$('rows'))return;
  const st=document.createElement('style');
  st.textContent='.pk-rc button{color:var(--ink)!important}body.basic .pk-rc,body.basic #rcptAllBtn{display:none!important}';
  document.head.appendChild(st);
  // tlačítko u každého zápisu
  const tb=$('rows');
  const addChips=()=>{
    tb.querySelectorAll('tr').forEach(tr=>{
      const ed=tr.querySelector('[data-edit]'); if(!ed||tr.querySelector('.pk-rc'))return;
      const td=tr.children[2]; if(!td)return;
      const sp=document.createElement('span');sp.className='att pk-rc';
      sp.innerHTML='<button type="button" data-rcpt="'+window.PK.esc(ed.dataset.edit)+'" title="Otevřít pokladní doklad">🧾 Pokladní doklad</button>';
      td.appendChild(sp);
    });
  };
  new MutationObserver(addChips).observe(tb,{childList:true});
  addChips();
  tb.addEventListener('click',ev=>{
    const b=ev.target.closest('[data-rcpt]'); if(!b)return;
    ev.stopPropagation();
    const e=byId(b.dataset.rcpt); if(!e)return;
    make([e],'pokladni-doklad-'+fname(e.doc)+'.pdf',null);
  },true);
  // hromadně: všechny právě zobrazené zápisy
  const pdfBtn=$('pdfBtn');
  if(pdfBtn&&!$('rcptAllBtn')){
    const b=document.createElement('button');b.className='btn';b.id='rcptAllBtn';b.type='button';b.textContent='Pokladní doklady';
    b.title='Všechny zobrazené zápisy jako pokladní doklady (PDF)';
    pdfBtn.after(b);
    b.onclick=()=>{
      const ids=[...tb.querySelectorAll('[data-edit]')].map(x=>x.dataset.edit).reverse();
      const list=ids.map(byId).filter(Boolean);
      const per=$('period')?$('period').value:'vse';
      make(list,'pokladni-doklady-'+fname(per)+'.pdf',b);
    };
  }
}
window.PKslovy=slovy;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
