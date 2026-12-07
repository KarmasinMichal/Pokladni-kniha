/* Osoby a subjekty – hlavní seznam pro pole Přijato od / Vyplaceno komu (rozbalovací seznam + záložka) */
(function OSOBY(){
'use strict';
const $=id=>document.getElementById(id);
const PK=()=>window.PK||{};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SUBJ=/SDH|Obec|Chasa|Divadlo|Fara|Lidl|Makro|Anthropic|Tesco|Kaufland|Albert|Penny|Billa|s\.\s?r\.\s?o|a\.\s?s\.|spolek|z\.\s?s\./i;
const cmp=(a,b)=>a.name.localeCompare(b.name,'cs');
const isOwner=()=>PK().role==='owner';
const uid=()=>'o_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function stored(){const s=PK().settings||{};return Array.isArray(s.people)?s.people.map(x=>Object.assign({},x)):null}
function seedFrom(){const names=new Set();(PK().entries||[]).forEach(e=>{if(e.party)names.add(String(e.party).trim())});const d=(PK().settings||{}).debts;if(Array.isArray(d))d.forEach(x=>{if(x&&x.party)names.add(String(x.party).trim())});return [...names].filter(Boolean).map(n=>({id:uid(),name:n,kind:SUBJ.test(n)?'subjekt':'osoba',note:''})).sort(cmp)}
const current=()=>stored()||seedFrom();
const counts=()=>{const c={};(PK().entries||[]).forEach(e=>{if(e.party)c[e.party]=(c[e.party]||0)+1});return c};
const save=l=>PK().saveSettings({people:l.sort(cmp)});
function toast(t){const el=$('toast');if(!el)return;el.textContent=t;el.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>el.classList.remove('on'),2600)}
let seeding=false;
async function ensureSeed(){const s=PK().settings;if(!s||Array.isArray(s.people)||!isOwner()||seeding||!(PK().entries||[]).length)return;seeding=true;try{await save(seedFrom())}catch(e){console.error(e)}seeding=false;refreshAll()}
/* rozbalovací seznam ve formuláři */
function fillSelect(keep){const sel=$('fParty');if(!sel||sel.tagName!=='SELECT')return;const cur=keep!==undefined?keep:(sel.value==='__new'?(sel.dataset.prev||''):sel.value);const l=current().sort(cmp);
  const os=l.filter(x=>x.kind!=='subjekt'),sb=l.filter(x=>x.kind==='subjekt');
  let h='<option value="">— vyberte —</option>';
  if(os.length)h+='<optgroup label="Osoby">'+os.map(x=>'<option>'+esc(x.name)+'</option>').join('')+'</optgroup>';
  if(sb.length)h+='<optgroup label="Subjekty">'+sb.map(x=>'<option>'+esc(x.name)+'</option>').join('')+'</optgroup>';
  if(cur&&!l.some(x=>x.name===cur))h+='<option value="'+esc(cur)+'">'+esc(cur)+' (není v seznamu)</option>';
  if(isOwner())h+='<option value="__new">+ Přidat novou osobu nebo subjekt…</option>';
  sel.innerHTML=h;sel.value=cur||'';sel.dataset.prev=sel.value}
window.pkSetParty=v=>fillSelect(v||'');
async function addPerson(name,kind,note){name=String(name||'').trim();if(!name)return null;const l=current();const ex=l.find(x=>x.name.toLowerCase()===name.toLowerCase());if(ex)return ex;const p={id:uid(),name,kind:kind||(SUBJ.test(name)?'subjekt':'osoba'),note:note||''};l.push(p);await save(l);return p}
function initSelect(){const sel=$('fParty');if(!sel||sel.tagName!=='SELECT'||sel.dataset.pk)return;sel.dataset.pk='1';fillSelect('');
  sel.addEventListener('change',async()=>{if(sel.value!=='__new'){sel.dataset.prev=sel.value;return}
    const n=window.prompt('Jméno osoby nebo název subjektu:');
    if(n&&n.trim()){try{const p=await addPerson(n,null,'');fillSelect(p?p.name:'');toast('Přidáno do seznamu Osoby a subjekty')}catch(e){console.error(e);fillSelect(sel.dataset.prev||'')}}else fillSelect(sel.dataset.prev||'')})}
/* záložka */
let sec=null,btn=null,editId=null;
function render(){if(!sec||sec.hidden)return;const own=isOwner(),l=current().sort(cmp),c=counts();
  const known=new Set(l.map(x=>x.name));const orphan=Object.keys(c).filter(n=>!known.has(n));
  const row=x=>{if(own&&editId===x.id)return '<tr><td><input id="osN" value="'+esc(x.name)+'"></td><td><select id="osK"><option value="osoba"'+(x.kind!=='subjekt'?' selected':'')+'>Osoba</option><option value="subjekt"'+(x.kind==='subjekt'?' selected':'')+'>Subjekt</option></select></td><td><input id="osP" value="'+esc(x.note||'')+'"></td><td class="n">'+(c[x.name]||0)+'</td><td class="act"><button class="btn primary" type="button" data-os-save="'+x.id+'">Uložit</button> <button class="btn" type="button" data-os-cancel="1">Zrušit</button></td></tr>';
    return '<tr><td><b>'+esc(x.name)+'</b></td><td>'+(x.kind==='subjekt'?'Subjekt':'Osoba')+'</td><td>'+esc(x.note||'')+'</td><td class="n">'+(c[x.name]||0)+'</td><td class="act owner-only"><button type="button" data-os-edit="'+x.id+'">Upravit</button><button type="button" class="del" data-os-del="'+x.id+'">Smazat</button></td></tr>'};
  sec.querySelector('#osBody').innerHTML=l.length?l.map(row).join(''):'<tr><td colspan="5" class="empty">Seznam je prázdný.</td></tr>';
  sec.querySelector('#osOrph').innerHTML=orphan.length?'<p class="note">V zápisech jsou i jména, která v seznamu nejsou: '+orphan.map(esc).join(', ')+'. '+(own?'<button class="btn" type="button" id="osAddOrph">Přidat je do seznamu</button>':'')+'</p>':'';
  sec.querySelector('#osCount').textContent='V seznamu je '+l.length+' položek.'}
function refreshAll(){if(document.activeElement!==$('fParty'))fillSelect();if(!editId)render();const a=document.activeElement;if(!(a&&a.matches&&a.matches('select[data-pty]')))enhanceRows(true)}
async function onClick(ev){const t=ev.target;
  if(t.closest('#osAdd')){const n=$('osNewN').value.trim();if(!n){$('osNewN').focus();return}if(current().some(x=>x.name.toLowerCase()===n.toLowerCase())){toast('Tato položka už v seznamu je');return}await addPerson(n,$('osNewK').value,$('osNewP').value.trim());$('osNewN').value='';$('osNewP').value='';toast('Přidáno');refreshAll();return}
  const ed=t.closest('[data-os-edit]');if(ed){editId=ed.dataset.osEdit;render();const i=$('osN');if(i)i.focus();return}
  if(t.closest('[data-os-cancel]')){editId=null;render();return}
  const sv=t.closest('[data-os-save]');if(sv){const l=current();const p=l.find(x=>x.id===sv.dataset.osSave);if(!p)return;const nn=$('osN').value.trim();if(!nn){$('osN').focus();return}
    if(nn!==p.name&&l.some(x=>x!==p&&x.name.toLowerCase()===nn.toLowerCase())){toast('Takové jméno už v seznamu je');return}
    const old=p.name;p.name=nn;p.kind=$('osK').value;p.note=$('osP').value.trim();sv.disabled=true;sv.textContent='Ukládám…';
    await save(l);let n=0;
    if(old!==nn){for(const e of (PK().entries||[]).filter(e=>e.party===old)){await PK().updateEntry(Object.assign({},e,{party:nn}));n++}}
    editId=null;toast(n?'Uloženo – jméno změněno i v '+n+' zápisech':'Uloženo');refreshAll();return}
  const dl=t.closest('[data-os-del]');if(dl){const l=current();const p=l.find(x=>x.id===dl.dataset.osDel);if(!p)return;const used=counts()[p.name]||0;
    if(used){toast('Nelze smazat – použito v '+used+' zápisech. Můžete ji jen přejmenovat.');return}
    if(dl.dataset.sure!=='1'){dl.dataset.sure='1';dl.textContent='Opravdu smazat?';setTimeout(()=>{dl.dataset.sure='';dl.textContent='Smazat'},4000);return}
    await save(l.filter(x=>x!==p));toast('Smazáno');refreshAll();return}
  if(t.closest('#osAddOrph')){const l=current();const known=new Set(l.map(x=>x.name));Object.keys(counts()).filter(n=>!known.has(n)).forEach(n=>l.push({id:uid(),name:n,kind:SUBJ.test(n)?'subjekt':'osoba',note:''}));await save(l);toast('Doplněno');refreshAll()}}
function initTab(){const nav=$('mainTabs'),extra=$('extraTabs');if(!nav||!extra||$('tabPeople'))return;
  const st=document.createElement('style');
  st.textContent='#tabPeople table{width:100%;border-collapse:collapse}#tabPeople th,#tabPeople td{padding:8px 6px;border-bottom:1px solid var(--line);text-align:left;vertical-align:middle}#tabPeople td.n,#tabPeople th.n{text-align:right}#tabPeople td input,#tabPeople td select{width:100%;box-sizing:border-box}#tabPeople .act{white-space:nowrap;text-align:right}.os-add{display:grid;grid-template-columns:2fr 1fr 2fr auto;gap:8px;align-items:end;margin:10px 0 16px}.os-add>*{grid-column:auto!important;min-width:0}@media(max-width:640px){.os-add{grid-template-columns:1fr}}#rows td.pty{white-space:nowrap;min-width:130px;padding-left:2px;padding-right:2px}.pty-sel{font:inherit;color:inherit;background:transparent;border:1px solid transparent;border-radius:6px;padding:3px 0;width:100%;min-width:125px;font-size:.95em;cursor:pointer}.pty-sel:hover,.pty-sel:focus{border-color:var(--line);background:#fff}';
  document.head.appendChild(st);
  btn=document.createElement('button');btn.type='button';btn.setAttribute('role','tab');btn.dataset.t='people';btn.setAttribute('aria-selected','false');btn.textContent='Osoby a subjekty';nav.appendChild(btn);
  sec=document.createElement('section');sec.id='tabPeople';sec.className='panel xt';sec.hidden=true;
  sec.innerHTML='<h2>Osoby a subjekty</h2><p class="note" style="margin-top:0">Hlavní seznam pro pole „Přijato od“ a „Vyplaceno komu“ v pokladní knize. Změna jména se propíše do všech zápisů. Položku použitou v zápisech nelze smazat. <span id="osCount"></span></p>'+
    '<div class="os-add owner-only"><div class="f"><label for="osNewN">Jméno / název</label><input id="osNewN" placeholder="např. Jan Novák nebo Obec Vlkov"></div><div class="f"><label for="osNewK">Typ</label><select id="osNewK"><option value="osoba">Osoba</option><option value="subjekt">Subjekt</option></select></div><div class="f"><label for="osNewP">Poznámka</label><input id="osNewP" placeholder="nepovinné (funkce, IČO…)"></div><button class="btn primary" type="button" id="osAdd">Přidat</button></div>'+
    '<div style="overflow-x:auto"><table><thead><tr><th>Jméno / název</th><th>Typ</th><th>Poznámka</th><th class="n">Zápisů</th><th class="owner-only"></th></tr></thead><tbody id="osBody"></tbody></table></div><div id="osOrph"></div>';
  extra.appendChild(sec);
  sec.addEventListener('click',ev=>{onClick(ev).catch(e=>{console.error(e);toast('Uložení se nepovedlo');render()})});
  const otherIds=['tabLaws','tabTax','tabAssets','tabReg','tabCheck','tabDebts','tabForms'];
  btn.addEventListener('click',()=>{document.body.dataset.tab='people';nav.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===btn?'true':'false'));otherIds.forEach(id=>{const el=$(id);if(el)el.hidden=true});sec.hidden=false;editId=null;render()});
  nav.addEventListener('click',ev=>{const t=ev.target.closest('button');if(t&&t!==btn){sec.hidden=true;btn.setAttribute('aria-selected','false')}});}

/* přímá změna v seznamu zápisů */
function optionsHtml(cur){const l=current().sort(cmp);const os=l.filter(x=>x.kind!=='subjekt'),sb=l.filter(x=>x.kind==='subjekt');
  let h='<option value="">—</option>';
  if(os.length)h+='<optgroup label="Osoby">'+os.map(x=>'<option'+(x.name===cur?' selected':'')+'>'+esc(x.name)+'</option>').join('')+'</optgroup>';
  if(sb.length)h+='<optgroup label="Subjekty">'+sb.map(x=>'<option'+(x.name===cur?' selected':'')+'>'+esc(x.name)+'</option>').join('')+'</optgroup>';
  if(cur&&!l.some(x=>x.name===cur))h+='<option value="'+esc(cur)+'" selected>'+esc(cur)+' (není v seznamu)</option>';
  h+='<option value="__new">+ Přidat novou…</option>';return h}
let rowsBusy=false;
function enhanceRows(force){const tb=$('rows');if(!tb||!isOwner()||rowsBusy)return;
  tb.querySelectorAll('tr').forEach(tr=>{const td=tr.querySelector('td.pty');const ed=tr.querySelector('[data-edit]');if(!td||!ed)return;if(td.dataset.pk&&!force)return;
    const e=(PK().entries||[]).find(x=>x.id===ed.dataset.edit);if(!e)return;td.dataset.pk='1';
    td.innerHTML='<select class="pty-sel" data-pty="'+esc(e.id)+'" aria-label="Přijato od / Vyplaceno komu">'+optionsHtml(e.party||'')+'</select>'})}
async function onRowChange(ev){const s=ev.target.closest('select[data-pty]');if(!s)return;const e=(PK().entries||[]).find(x=>x.id===s.dataset.pty);if(!e)return;
  let val=s.value;
  if(val==='__new'){const n=window.prompt('Jméno osoby nebo název subjektu:');if(!n||!n.trim()){s.innerHTML=optionsHtml(e.party||'');return}const p=await addPerson(n,null,'');val=p?p.name:''}
  if(val===(e.party||''))return;s.disabled=true;rowsBusy=true;
  try{const n=Object.assign({},e);if(val)n.party=val;else delete n.party;await PK().updateEntry(n);toast(val?'Uloženo: '+val:'Údaj odebrán')}
  catch(x){console.error(x);toast('Uložení se nepovedlo')}
  rowsBusy=false;s.disabled=false;setTimeout(()=>enhanceRows(true),300)}
function initRows(){const tb=$('rows');if(!tb||tb.dataset.pkObs)return;tb.dataset.pkObs='1';
  new MutationObserver(()=>enhanceRows()).observe(tb,{childList:true});
  tb.addEventListener('change',ev=>{onRowChange(ev).catch(e=>console.error(e))});enhanceRows()}


/* hledání v zápisech */
const norm=s=>String(s==null?'':s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
let searchQ='';
function hay(e){const P=PK();return norm([e.text,e.doc,e.party,e.cat,e.supplier&&e.supplier.name,e.supplier&&e.supplier.ico,P.czDate?P.czDate(e.date):e.date,e.date,e.amount,P.money?P.money(e.amount):'',(e.files||[]).map(f=>f&&f.name).join(' ')].join(' '))}
function applySearch(){const tb=$('rows');if(!tb)return;const terms=norm(searchQ).split(/\s+/).filter(Boolean);let n=0,tot=0,inc=0,out=0;
  tb.querySelectorAll('tr').forEach(tr=>{const b=tr.querySelector('[data-edit],[data-rcpt],[data-pty]');if(!b)return;const id=b.dataset.edit||b.dataset.rcpt||b.dataset.pty;const e=(PK().entries||[]).find(x=>x.id===id);if(!e)return;tot++;
    const ok=!terms.length||terms.every(t=>hay(e).includes(t));tr.style.display=ok?'':'none';if(ok){n++;if(e.type==='in')inc+=e.amount;else out+=e.amount}});
  const info=$('pkSearchInfo');if(info){const m=PK().money||(x=>x);info.textContent=terms.length?('Nalezeno '+n+' z '+tot+' · příjmy '+m(inc)+' · výdaje '+m(out)):''}}
function initSearch(){if($('pkSearch'))return;const cf=$('catFilter');if(!cf)return;const box=cf.closest('.f')||cf.parentElement;
  const f=document.createElement('div');f.className='f pk-search';f.style.cssText='margin:0 0 16px;width:100%';f.innerHTML='<label for="pkSearch">Hledat v zápisech</label><input id="pkSearch" type="search" placeholder="např. makro, Míčka, pivo, 5000…" autocomplete="off" style="width:100%;box-sizing:border-box"><div id="pkSearchInfo" class="note" style="margin:4px 0 0;font-size:12px"></div>';box.parentElement.before(f);const inp=$('pkSearch');let tm=null;
  inp.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>{searchQ=inp.value;applySearch()},150)});
  inp.addEventListener('keydown',ev=>{if(ev.key==='Escape'){inp.value='';searchQ='';applySearch()}});
  const tb=$('rows');if(tb)new MutationObserver(()=>{if(searchQ)applySearch()}).observe(tb,{childList:true})}


/* formulář Nový zápis jako rozbalovací lišta */
function setFormOpen(open){const h=$('formTitle');if(!h)return;const s=h.parentElement;s.classList.toggle('pk-col',!open);h.setAttribute('aria-expanded',open?'true':'false');try{localStorage.setItem('pkFormOpen',open?'1':'0')}catch(e){}}
function initFold(){const h=$('formTitle');if(!h||h.dataset.pkFold)return;h.dataset.pkFold='1';
  const st=document.createElement('style');
  st.textContent='.pk-col>:not(#formTitle){display:none!important}#formTitle{cursor:pointer;user-select:none;display:flex;align-items:center;gap:8px}#formTitle::after{content:"▾";font-size:.8em;color:var(--muted);transition:transform .15s}.pk-col #formTitle::after{transform:rotate(-90deg)}.pk-col #formTitle{margin-bottom:0}';
  document.head.appendChild(st);
  h.setAttribute('role','button');h.setAttribute('tabindex','0');h.title='Kliknutím rozbalíte nebo sbalíte';
  let open=false;try{open=localStorage.getItem('pkFormOpen')==='1'}catch(e){}
  setFormOpen(open);
  const tog=()=>setFormOpen(h.parentElement.classList.contains('pk-col'));
  h.addEventListener('click',tog);
  h.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();tog()}});
  document.addEventListener('click',ev=>{if(ev.target.closest('[data-edit]'))setTimeout(()=>{setFormOpen(true);h.scrollIntoView({behavior:'smooth',block:'start'})},50)},true);
  new MutationObserver(()=>{if(!/^Nový zápis/.test(h.textContent.trim()))setFormOpen(true)}).observe(h,{childList:true,characterData:true,subtree:true})}


/* mobilní zobrazení */
function initMobile(){if($('pkMobileCss'))return;const st=document.createElement('style');st.id='pkMobileCss';
  st.textContent='@media (max-width:700px){'+
  '.wrap{padding:10px 10px 40px!important}'+
  'header.top h1{font-size:26px;margin:0}header.top{gap:6px}'+
  '#mainTabs{flex-wrap:nowrap!important;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;gap:2px;margin-bottom:8px}#mainTabs::-webkit-scrollbar{display:none}'+
  '#mainTabs button{flex:0 0 auto;white-space:nowrap;padding:8px 10px!important;font-size:14px}'+
  '.authbar{display:flex!important;flex-wrap:wrap;align-items:center;gap:6px 10px;padding:8px 10px!important;font-size:13px;margin-bottom:10px!important}.authbar .btn,.authbar button{padding:4px 10px;font-size:13px}'+
  '.panel{padding:12px!important}'+
  '.toolbar{display:grid!important;grid-template-columns:1fr 1fr;gap:8px!important;align-items:end}.toolbar>*{min-width:0}.toolbar .tabs{grid-column:1/-1;order:-1}.toolbar .tabs .seg,.toolbar .tabs>div{width:100%}.toolbar .actions{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px;margin:0!important}.toolbar .actions button{flex:1 1 auto;padding:8px 6px;font-size:13px}'+
  '.toolbar>div:has(#catFilter){display:contents!important}.toolbar .pk-search{grid-column:1/-1;order:-2;margin:0!important}.toolbar .tabs .toggle{display:flex;width:100%}.toolbar .tabs .toggle button{flex:1 1 0;min-width:0;padding:7px 2px;font-size:12.5px;line-height:1.15;white-space:normal}.toolbar .f{grid-column:auto!important;min-width:0}.toolbar .f select{width:100%}.toolbar .tabs,.toolbar .pk-search{grid-column:1/-1!important}'+
  '.sums{gap:8px!important}.sums>*{padding:8px 10px!important}'+
  '.pk-search{margin-bottom:10px!important}'+
  '.tablebox{overflow:visible!important;padding:0!important}'+
  'table:has(#rows){display:block;min-width:0!important;width:100%}table:has(#rows) thead{display:none}table:has(#rows) tbody{display:block}'+
  '#rows tr{display:grid;grid-template-columns:auto 1fr auto;grid-template-areas:"date doc amt" "text text text" "pty pty bal" "act act act";gap:4px 10px;padding:10px 12px;border-bottom:1px solid var(--line)}'+
  '#rows td{display:block;padding:0!important;border:0!important;min-width:0!important;text-align:left}'+
  '#rows td:nth-child(1){grid-area:date;font-weight:600}#rows td:nth-child(2){grid-area:doc;color:var(--muted)}'+
  '#rows td:nth-child(3){grid-area:text}#rows td:nth-child(4){grid-area:pty}'+
  '#rows td:nth-child(5),#rows td:nth-child(6){grid-area:amt;text-align:right;font-weight:600;white-space:nowrap}'+
  '#rows td:nth-child(7){grid-area:bal;text-align:right;color:var(--muted);font-size:12px;white-space:nowrap;align-self:center}#rows td:nth-child(7)::before{content:"zůstatek "}'+
  '#rows td:nth-child(8){grid-area:act;text-align:right}#rows td:nth-child(8) button{margin-left:12px}'+
  '#rows td[colspan]{grid-column:1/-1}#rows .pty-sel{max-width:100%;min-width:0}'+
  '#tabPeople td,#tabPeople th{padding:6px 4px}'+
  '}';
  document.head.appendChild(st);
  const nav=$('mainTabs');if(nav)nav.addEventListener('click',ev=>{const b=ev.target.closest('button');if(b&&b.scrollIntoView)b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})})}

function start(){initTab();initSelect();initRows();initSearch();initFold();initMobile();ensureSeed();refreshAll()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
setInterval(()=>{if(!$('tabPeople'))initTab();initSelect();initRows();initSearch();ensureSeed();refreshAll()},4000);
})();
