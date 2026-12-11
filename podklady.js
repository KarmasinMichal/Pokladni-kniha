/* Podklady SH ČMS – sekce v záložce Dokumenty s odkazy na soubory ve složce podklady/ */
(function(){
const D=[
  ['Metodika SH ČMS pro EET 2027','Metodika SH ČMS pro EET _2027.pdf','Kdy sbor od 1. 1. 2027 eviduje tržby a kdy ne: hlavní a vedlejší činnost, drobná činnost, přehled příjmů (ekonomický úsek SH ČMS, 6. 11. 2026).'],
  ['EET 2027 – odpověď Finanční správy','EET 2027 - 2 část - Odpověď na dotaz FÚ.pdf','Občerstvení pro účastníky vlastních akcí v rámci hlavní činnosti se neeviduje; hranice drobné činnosti nebude nižší než 300 000 Kč ročně (GFŘ, listopad 2026).'],
  ['Osvobození od správních poplatků u spolků','Osvobození od správních poplatků u spolků.pdf','Ověření podpisu, kopie, výpisy a konverze na úřadech a Czech POINTu jsou pro sbor zdarma, pokud souvisí s jeho činností (zákon č. 634/2004 Sb.).'],
  ['Osvobození od správního poplatku – stanovisko MF','SP_06_2017 - Osvobození od správního poplatku - Spolky _ Ministerstvo financí ČR.pdf','Stanovisko Ministerstva financí SP/06/2017 k osvobození spolků od správních poplatků.'],
  ['Pořádání tombol','Základní informace k pořádání tombol.docx','Pravidla tomboly podle zákona č. 186/2016 Sb.: herní jistina do a nad 200 000 Kč, výhry, ohlášení obci, daň z výher.'],
  ['Výdaj zaplacený soukromou kartou','Soukromou kartou lze uhradit výdaj SDH a SDH jej pak může proplatit z pokladny.docx','Jak doložit a proplatit z pokladny výdaj, který člen zaplatil vlastní kartou.'],
  ['Právní předpisy a účetní zásady SH ČMS','prezentace_SH_CMS.pptm','Prezentace: jednoduché účetnictví, náležitosti dokladů, účetní knihy, archivace, daňové povinnosti.'],
  ['Přihlášení do Evidence SDH přes Authenticator','Authenticator_a_pristup_do_Evidence_SDH.pdf','Návod, jak se do evidencesdh.cz přihlašovat přes aplikaci Authenticator místo SMS.']
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function add(){
  const sec=document.getElementById('tabDocs');
  if(!sec)return false;
  if(document.getElementById('dkPodklady'))return true;
  const w=document.createElement('div');
  w.id='dkPodklady';w.style.marginTop='22px';
  w.innerHTML='<h2>Podklady SH ČMS</h2><p class="note" style="margin-top:0">Metodiky a informace od SH ČMS a úřadů. Tlačítkem Otevřít se soubor otevře nebo stáhne.</p><div class="dk-list">'+
    D.map(d=>'<div class="dk-item panel" style="margin:0"><h3>'+esc(d[0])+'</h3><p>'+esc(d[2])+'</p><div class="actions" style="margin:0"><a class="btn primary" href="podklady/'+encodeURIComponent(d[1])+'" target="_blank" rel="noopener">Otevřít</a></div></div>').join('')+'</div>';
  sec.appendChild(w);
  return true;
}
let n=0;const iv=setInterval(()=>{if(add()||++n>40)clearInterval(iv)},500);
})();
