/* Podklady SH ČMS – sekce v záložce Dokumenty a samostatná záložka EET. Zobrazit = text přímo v aplikaci, Stáhnout originál = soubor ze složky podklady/ */
(function(){
const ul=a=>'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
const ol=a=>'<ol>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ol>';
const tb=(h,rows)=>'<div class="dk-tw"><table class="dk-t"><thead><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';

const D=[
{id:'eetsum',tab:'eet',title:'Shrnutí: EET 2027 a náš sbor',desc:'Co se od 1. 1. 2027 eviduje a co ne, jak je na tom SDH Vlkov a co sledovat. Shrnutí z metodiky SH ČMS a odpovědi Finanční správy.',file:null,html:
'<h3>Hlavní body</h3>'+ul([
'<b>Zákon č. 180/2026 Sb.</b>, o evidenci tržeb, platí od <b>1. 1. 2027</b> pro všechny obory najednou. Týká se i spolků, ale jen tržeb z <b>podnikání</b>.',
'<b>Nikdy se neevidují</b> příjmy z hlavní činnosti: členské příspěvky (i placené kartou), dary, dotace, startovné, veřejné sbírky.',
'<b>Akce sboru</b> (ples, pouť, Dětský den, Masopust, soutěže) nejsou soustavné a souvisí s posláním sboru – nejsou podnikání, tedy <b>mimo EET</b>, i když jsou ziskové.',
'<b>Občerstvení pro účastníky vlastních akcí</b> (závodníci, rozhodčí, diváci) v rámci hlavní činnosti se neeviduje – potvrdila Finanční správa (GFŘ). Odpověď ale není závazný výklad.',
'<b>Pravidelný bufet nebo hospoda</b> (vícekrát za rok, za účelem zisku) je podnikání – „spíše ano“. Platí ale výjimka pro <b>drobnou vedlejší podnikatelskou činnost</b> spolku.',
'Hranici „drobné“ činnosti stanoví metodický pokyn Finanční správy (na eet.gov.cz). GFŘ slíbilo, že <b>nebude nižší než 300 000 Kč ročně</b> jako u staré EET.',
'Do limitu se počítají jen <b>kontaktní platby</b>: hotovost, karta, QR kód u stánku. Převod na účet za fakturu se nepočítá.'
])+
'<h3>Rozhodování ve 3 krocích</h3>'+ol([
'<b>Je to podnikání?</b> (soustavně a za účelem zisku) Ne → bez EET.',
'<b>Je to jen drobná vedlejší činnost spolku?</b> Ano → výjimka, bez EET.',
'<b>Jde o kontaktní platbu?</b> Ano a výjimka neplatí → evidovat.'
])+
'<h3>SDH Vlkov</h3>'+ul([
'Tržby z akcí (pouť, Dětský den, Masopust, ples, divadlo) – hlavní činnost, mimo EET.',
'Klubovna – prodej o víkendech, sbor má živnostenský list. Může být posouzena jako podnikání. Roční tržby klubovny v roce 2026 jsou přibližně <b>389 670 Kč</b> (268 349 Kč vložených do pokladny a 121 323 Kč zaplacených z kasírky klubovny přímo dodavatelům), tedy <b>nad</b> avizovanou hranicí 300 000 Kč. Pokud se klubovna posoudí jako podnikání a ne jako hlavní činnost, bude se od roku 2027 evidovat.',

'Hranice je překročena: <b>hlídat roční součet tržeb klubovny</b>, zjistit u OSH nebo Finanční správy, zda klubovna spadá pod hlavní činnost, a po zveřejnění metodického pokynu GFŘ znovu posoudit.',
'V popisu tržeb klubovny uvádět účel (trénink mládeže a mužů, občerstvení diváků, schůze členů) – podporuje to, že jde o hlavní činnost.'
])+
'<h3>Kdyby sbor evidovat musel</h3>'+ol([
'Oznámit evidenční jednotky (provozovny) přes daňovou informační schránku (MOJE daně / DIS+).',
'Před první tržbou získat certifikát (k dispozici od listopadu 2026) a chránit ho.',
'Tržby odesílat průběžně; při výpadku spojení bezodkladně po odstranění příčiny, nejpozději do 48 hodin. Storna se evidují jako záporné tržby.'
])+
ul(['Stačí státní aplikace zdarma v mobilu nebo tabletu, pokladna není nutná.','Účtenka se tiskne jen na přání zákazníka.'])+
'<p class="note">Shrnutí aktualizováno 12. 12. 2026 z Metodiky SH ČMS (6. 11. 2026) a odpovědi GFŘ. Před rozhodnutím ověřit aktuální stav na eet.gov.cz.</p>'},

{id:'eetprez',tab:'eet',title:'EET 2027 – podklad pro výroční schůzi SDH Vlkov',desc:'Shrnutí EET pro náš sbor, stav pokladny 2026, scénáře pro rok 2027, doporučení a návrh usnesení (PDF, 4 strany, prosinec 2026).',file:'EET 2027 - podklad pro vyrocni schuzi SDH Vlkov.pdf',html:
'<p>Čtyřstránkový podklad pro výroční schůzi (stav knihy k 12. 12. 2026). Celý dokument, včetně grafů, si stáhněte tlačítkem Stáhnout originál.</p>'+ul([
'Od 1. 1. 2027 platí nová evidence tržeb, týká se jen tržeb z podnikání. Příspěvky, dary, tržby z akcí a občerstvení na vlastních akcích se neevidují.',
'Sporná je jen <b>klubovna</b>: v roce 2026 vynesla přibližně <b>389 670 Kč</b> (268 349 Kč vložených do pokladny a 121 323 Kč zaplacených přímo z kasírky), tedy <b>130 %</b> avizované hranice drobné činnosti 300 000 Kč.',
'Při stejném provozu hranici překročíme a klubovnu budeme muset evidovat, pokud se neprokáže, že jde o hlavní činnost sboru. I bez srpnových žlutých plateb bychom byli na 364 300 Kč.',
'Důležité je správné zařazení tržeb: pouť (98 894 Kč vložených do pokladny) se vede jako tržba z akce, ale část plateb z kasírky v srpnu s ní souvisí (pivo na pouť 45 187 Kč se hradilo z půjčky a ze zálohy V-046).',
'Doporučení: zjistit u OSH a Finanční správy, zda klubovna spadá pod hlavní činnost, a připravit evidenci (daňová schránka, certifikát, aplikace v mobilu, školení obsluhy).'
])+'<p class="note">Shrnutí pro diskusi, ne právní ani daňové poradenství. Hranici stanoví až metodický pokyn Finanční správy, který k 12. 12. 2026 zatím nevyšel.</p>'},

{id:'eetmet',tab:'eet',title:'Metodika SH ČMS pro EET 2027',desc:'Kdy sbor od 1. 1. 2027 eviduje tržby a kdy ne: hlavní a vedlejší činnost, drobná činnost, přehled příjmů (ekonomický úsek SH ČMS, 6. 11. 2026).',file:'Metodika SH ČMS pro EET _2027.pdf',html:
'<p>Nová podoba elektronické evidence tržeb (EET 2.0) nabývá účinnosti 1. ledna 2027. Pro neziskové organizace platí:</p>'+ul([
'EET se vztahuje i na podnikající neziskové subjekty (veřejně prospěšné poplatníky), patří sem i pobočné spolky SH ČMS – SDH, OSH, KSH.',
'Tyto subjekty nikdy neevidují příjmy z hlavní (nepodnikatelské) činnosti – členské příspěvky, dary, dotace, výnosy z veřejných sbírek.',
'Hlavní činnost (veřejně prospěšná) nesmí být podnikání.',
'Vedlejší hospodářská činnost je možná jen na podporu hlavní činnosti nebo pro hospodárné využití majetku.',
'Pro EET je klíčové dělení na podnikatelskou a nepodnikatelskou činnost. Evidují se jen příjmy z podnikání.'
])+
'<h3>Co je podnikání</h3><p>Podle § 420 odst. 1 občanského zákoníku: kdo samostatně vykonává na vlastní účet a odpovědnost výdělečnou činnost živnostenským nebo obdobným způsobem se záměrem činit tak soustavně za účelem dosažení zisku. Pokud činnost nese jen některé znaky, o podnikání nejde.</p>'+ul([
'Akce, ze které spolek inkasuje příjmy (vstupné, prodej) a která souvisí s jeho posláním a není soustavná, není podnikáním ani při zisku – např. výroční ples, sportovní soutěž, dětské akce.',
'Činnost soustavná a za účelem zisku je podnikáním, i když zisk jde do hlavní činnosti – např. provozování hospody, opakované práce za úplatu (úklid komunikace, řezání stromů).',
'Do EET se tedy SDH/OSH/KSH v mnoha případech vůbec nezapojí.'
])+
'<h3>Základní shrnutí</h3>'+ul([
'Účtenky nemusí být tištěné; data lze odesílat aplikací v mobilu, stát poskytne software zdarma.',
'Není nutné stálé online připojení. Evidence je průběžná; při překročení mezní doby odezvy se údaje odešlou bezodkladně po odstranění příčiny, nejpozději do 48 hodin. Dodatečné odesílání není volitelná alternativa.',
'Prodej zboží a služeb ve vedlejší podnikatelské činnosti podléhá od 1. 1. 2027 EET u kontaktních plateb (hotovost, karta, QR kód), pokud objem překročí hranici drobného podnikání. Pevná hranice v zákoně není, posuzuje se individuálně.',
'Do tržeb z drobné činnosti se počítají jen tržby placené způsobem, který podléhá evidenci. Běžný vzdálený převod za fakturu zpravidla kontaktní platbou není; QR platba u stánku ano.',
'Příjmy z hlavní činnosti (příspěvky, dotace, startovné) evidenci nepodléhají vůbec.',
'Prodej občerstvení na vlastních akcích, kde jde hlavně o zajištění stravy účastníků (hlavní činnost), není předmětem EET – nezáleží na tom, zda je ziskový.'
])+
'<h3>Rozdělení příjmů</h3>'+ul([
'Bufet / kantýna (hospodářská činnost): hotovost a karty podléhají evidenci; platba fakturou na účet ne.',
'Členské příspěvky: bez ohledu na způsob platby nepodléhají EET.',
'Dotace a sponzorské dary: kompletně mimo EET.'
])+
'<h3>Technika EET 2.0</h3>'+tb(['Oblast','Pravidla od 2027','Dopad na SDH'],[
['Zařízení','Státní aplikace zdarma pro mobil nebo tablet (předpoklad začátek prosince 2026)','Stačí chytrý telefon obsluhy bufetu, pokladna není nutná'],
['Připojení','Není vyžadováno stálé online připojení','Vhodné pro místa se slabým signálem'],
['Účtenky','Tisk nepovinný, jen na vyžádání','Úspora papíru a tiskáren']
])+
'<h3>Přehled příjmů spolku</h3>'+tb(['Příjem / činnost','EET','Poznámka'],[
['Členské příspěvky','Ne','Nejde o příjem z podnikání'],
['Dary','Ne','Pokud nejde o úplatu za plnění'],
['Dotace','Ne',''],
['Hlavní spolková činnost','Ne','Zákon míří na tržby z podnikání'],
['Vstupné na ples, zábavu, setkání','Spíše ne','Pokud nejde o podnikání'],
['Občerstvení na plese nebo akci','Spíše ne','Pokud je součástí hlavní činnosti'],
['Prodej triček, odznaků, suvenýrů','Záleží','Drobná vedlejší činnost může být vyloučena'],
['Pravidelný bufet / stánek (vícekrát za rok)','Spíše ano','Pokud jde o běžné podnikání, ne drobnou činnost'],
['Pronájem prostor za úplatu','Záleží','Podle povahy příjmu'],
['Reklama / sponzoring za protiplnění','Spíše ano','Reklamní služba jako podnikání'],
['Jednorázový benefiční prodej','Spíše ne / záleží','']
])+
'<h3>Tři klíčové otázky</h3>'+ol(['Je to podnikání? Pokud ne, bez EET. Pokud ano – otázka 2.','Je to jen drobná vedlejší podnikatelská činnost veřejně prospěšného poplatníka? Pokud ano, zákon ji vyjímá. Pokud ne – otázka 3.','Jde o evidovanou kontaktní tržbu? Pokud ano a neplatí výjimka, pak EET ano.'])+
'<h3>Pokud spolek evidovat musí</h3>'+ol([
'Před získáním certifikátu oznámit přes daňovou informační schránku údaje o evidenčních jednotkách (při splnění § 15 odst. 1 všech).',
'Před první evidovanou tržbou získat certifikáty a chránit je před zneužitím (§ 14).',
'Zajistit průběžné odesílání, postup při překročení mezní doby odezvy a evidenci storen jako záporných tržeb (§ 8, § 16, § 20).'
])+
'<p class="note">Zákon č. 180/2026 Sb. ze dne 9. září 2026, účinnost od 1. 1. 2027. Vydal ekonomický úsek SH ČMS, Praha 6. 11. 2026.</p>'},

{id:'eetfu',tab:'eet',title:'EET 2027 – odpověď Finanční správy',desc:'Občerstvení pro účastníky vlastních akcí v rámci hlavní činnosti se neeviduje; hranice drobné činnosti nebude nižší než 300 000 Kč ročně (GFŘ, listopad 2026).',file:'EET 2027 - 2 část - Odpověď na dotaz FÚ.pdf',html:
'<p>Finanční správa vydá metodiku pro EET 2.0 s parametry pro posuzování drobné vedlejší podnikatelské činnosti. Hranice nebude nižší než u EET 1.0, tj. <b>max. 300 000 Kč příjmů z této činnosti ročně</b>.</p>'+
'<h3>Dotaz</h3><p>Spolek při pořádání sportovních, kulturních a mládežnických akcí (hlavní činnost podle stanov) poskytuje občerstvení kvůli zajištění stravy pro účastníky (závodníci, rozhodčí i diváci). Musí tyto příjmy evidovat v EET?</p>'+
'<h3>Odpověď Generálního finančního ředitelství</h3>'+ul([
'Podle zákona č. 180/2026 Sb. je evidovanou tržbou tržba, která zakládá tzv. rozhodný příjem z podnikání (§ 7). Podnikáním se rozumí soustavná výdělečná činnost vlastním jménem, na vlastní odpovědnost a za účelem zisku.',
'U spolků (veřejně prospěšných poplatníků) nesmí být hlavní činnost podnikatelská. <b>Pokud spolek občerstvení provozuje v rámci hlavní činnosti, povinnost evidovat tržby nevzniká.</b>',
'U tržeb z vedlejší podnikatelské činnosti vznikne povinnost evidovat jen tehdy, nesplní-li se podmínky výjimky podle § 12 odst. 1 písm. a) – drobná vedlejší podnikatelská činnost. Parametry stanoví metodický pokyn zveřejněný na eet.gov.cz.',
'Odpověď vychází z informací v dotazu a není závazným výkladem ani právním poradenstvím.'
])+'<p class="note">Klientská podpora FSČR, projekt EET 2.0, GFŘ, Lazarská 15/7, Praha 1, tel. 953 109 109, eet.gov.cz. Dotaz přijat 6. 11. 2026.</p>'},

{id:'poplatky',title:'Osvobození od správních poplatků u spolků',desc:'Ověření podpisu, kopie, výpisy a konverze na úřadech a Czech POINTu jsou pro sbor zdarma, pokud souvisí s jeho činností (zákon č. 634/2004 Sb.).',file:'Osvobození od správních poplatků u spolků.pdf',html:
'<p>Podle zákona č. 634/2004 Sb., o správních poplatcích, jsou od poplatku podle <b>položky 3 písm. a), položky 4 a položky 5</b> osvobozeny mj. <b>spolky a pobočné spolky</b> založené k obecně prospěšným činnostem (mj. ochrana mládeže, ochrana života a zdraví, kultura, tělovýchova a sport, vzdělávání, <b>požární ochrana</b>), pokud úkon souvisí s činností, pro kterou byly založeny.</p>'+ul([
'Osvobození lze uplatnit u správních úřadů – typicky Czech POINT, městský nebo obecní úřad.',
'U notáře se při běžném úkonu platí notářská odměna podle tarifu, ne správní poplatek – osvobození se na ni zpravidla nevztahuje. Pokud notář poskytuje službu jako kontaktní místo veřejné správy, posuzuje se zvlášť.'
])+
'<h3>Položka 3 písm. a)</h3><p>Vydání stejnopisu, opisu, kopie, fotokopie nebo výpisu z úředních spisů, rejstříků, registrů, evidencí, listin apod., případně sdělení o negativním nálezu.</p>'+
'<h3>Položka 4</h3>'+ul(['a) Ověření stejnopisu, opisu, kopie nebo výpisu (vidimace).','b) Autorizovaná konverze dokumentů do elektronické podoby.','c) Autorizovaná konverze dokumentů do listinné podoby.'])+
'<h3>Položka 5</h3>'+ul(['a) Ověření podpisu nebo otisku razítka (legalizace).','d) Ověření úředního podpisu nebo razítka pro použití v zahraničí.'])+
'<p class="note">Vydal ekonomický úsek SH ČMS.</p>'},

{id:'poplmf',title:'Osvobození od správního poplatku – stanovisko MF',desc:'Stanovisko Ministerstva financí SP/06/2017 k osvobození spolků od správních poplatků.',file:'SP_06_2017 - Osvobození od správního poplatku - Spolky _ Ministerstvo financí ČR.pdf',html:
'<h3>Otázka</h3><p>Položky 3, 4 a 5 sazebníku osvobozují mimo jiné občanská sdružení. Od 1. 1. 2014 se sdružení změnila na spolky. Jak je to s osvobozením spolků, když o nich zákon nemluví?</p>'+
'<h3>Odpověď</h3><p>Sazebník přiznává osvobození mj. občanským sdružením založeným k obecně prospěšným činnostem (včetně požární ochrany), souvisí-li úkon s jejich činností. Protože se občanská sdružení od 1. 1. 2014 považují za spolky, zastává Ministerstvo financí stejný názor jako Ministerstvo vnitra: <b>osvobození od poplatku za vydání stejnopisu, kopie, výpisu, vidimaci a legalizaci lze spolkům přiznat</b>.</p>'+
'<p>Zákonem č. 279/2019 Sb. bylo s účinností od 21. 11. 2019 osvobození pro fondy, spolky a pobočné spolky do sazebníku výslovně doplněno.</p>'+
'<p class="note">Ministerstvo financí, odbor Správní činnosti, 14. 9. 2017.</p>'},

{id:'tombola',title:'Pořádání tombol',desc:'Pravidla tomboly podle zákona č. 186/2016 Sb.: herní jistina do a nad 200 000 Kč, výhry, ohlášení obci, daň z výher.',file:'Základní informace k pořádání tombol.docx',html:
'<p>Pro tombolu platí zákon č. 186/2016 Sb., o hazardních hrách (§ 61–63). Zásadní je, zda <b>herní jistina</b> (počet vydaných tiketů × cena tiketu) <b>nepřekročí 200 000 Kč</b> (§ 62 odst. 2).</p>'+
'<h3>1. Platí vždy</h3>'+ul([
'Tombola musí být v souvislosti s kulturní, sportovní nebo jinou společenskou akcí; slosují se jen prodané tikety (§ 61 odst. 1).',
'Tikety jen spolu se vstupenkou nebo po dobu akce; je-li vstupenka tiketem bez uvedeného vkladu, seznámit účastníka s výší vkladu (§ 61 odst. 2).',
'Slosování i výdej výher jen po dobu akce (§ 61 odst. 3).',
'Výhrou mohou být jen hmotné věci nebo služby, <b>ne peníze</b> (§ 10 odst. 2).',
'Výhrou nesmí být mj. <b>alkoholický nápoj, tabákové výrobky, léčiva, cenné papíry</b> (§ 10 odst. 6). Hodnota výhry podle zákona o oceňování majetku (§ 10 odst. 7).',
'Zákaz nepeněžních vkladů (§ 7 odst. 4) a další obecné zákazy (§ 7 odst. 2).'
])+
'<h3>2. Herní jistina do 200 000 Kč</h3><p>Nepoužije se (§ 61 odst. 4): ohlášení obci (§ 105–108), notář (§ 63), výherní podíl 40–80 % a pravděpodobnost 1:200 (§ 62 odst. 1 a 3), zákaz účasti osob pod 18 let (§ 7 odst. 1) a některé další zákazy, herní plán (§ 8). Pořád ale platí pravidla z bodu 1.</p>'+
'<h3>3. Herní jistina nad 200 000 Kč</h3>'+ul([
'Provozovat ji smí jen ČR nebo právnická osoba se sídlem v ČR/EU/EHP (§ 6 odst. 2).',
'Ohlásit obecnímu úřadu obce, kde se koná, <b>nejméně 30 dní předem</b> (§ 105, § 106); ohlášení obsahuje popis hry, místo, dobu, odpovědnou osobu, herní plán a údaje o notáři (§ 107). Obec rozhodne do 15 dnů (§ 108).',
'Úhrnná cena výher 40–80 % herní jistiny, pravděpodobnost výhry nejméně 1:200 (§ 62).',
'Slosování veřejné za účasti notáře; zápis uchovat 5 let a opis poslat obci do 20 dnů (§ 63).'
])+
'<h3>4. Daň</h3><p>Výhra z tomboly je pro výherce ostatní příjem (§ 10 odst. 1 písm. h) zákona o daních z příjmů), zvláštní sazba 15 % srážkou (§ 36 odst. 2 písm. i), § 38d). <b>Výhra do 50 000 Kč je osvobozena</b> (§ 10 odst. 3).</p>'+
'<p>Zákon nevyžaduje uvést tombolu na plakátu; doporučuje se to kvůli transparentnosti.</p>'},

{id:'karta',title:'Výdaj zaplacený soukromou kartou',desc:'Jak doložit a proplatit z pokladny výdaj, který člen zaplatil vlastní kartou.',file:'Soukromou kartou lze uhradit výdaj SDH a SDH jej pak může proplatit z pokladny.docx',html:
'<p>Soukromou kartou lze uhradit výdaj SDH a SDH jej pak může proplatit z pokladny (případně převodem). Způsob původní úhrady nebrání tomu, aby šlo o náklad SDH.</p><h3>Je potřeba</h3>'+ul([
'aby výdaj skutečně souvisel s činností SDH a byl prokazatelný (daňově uznatelné náklady – § 24 zákona o daních z příjmů);',
'doložit účtenku či fakturu a vyhotovit doklad o vyúčtování/proplacení osobě, která platila; účetní doklad musí obsahovat obsah případu, účastníky, částku, data a odpovědné osoby (§ 11 zákona o účetnictví);',
'u faktury má být jako příjemce plnění uveden SDH (§ 29 zákona o DPH); do 10 000 Kč stačí zjednodušený daňový doklad (§ 30 zákona o DPH).'
])+
'<p>Hotovostní proplacení téže osobě nesmí za jeden den přesáhnout 270 000 Kč (§ 4 zákona o omezení plateb v hotovosti).</p>'+
'<h3>Prakticky</h3><p>K účtence nebo faktuře přiložte vyúčtování: kdo výdaj zaplatil soukromou kartou, účel, datum a částku (pokud to není na výdajovém pokladním dokladu). Pokladní doklad pak zachytí proplacení této osobě.</p>'},

{id:'prez',title:'Právní předpisy a účetní zásady SH ČMS',desc:'Prezentace: jednoduché účetnictví, náležitosti dokladů, účetní knihy, archivace, daňové povinnosti.',file:'prezentace_SH_CMS.pptm',html:
'<h3>Právní předpisy</h3><p>SH ČMS je spolek a řídí se zákonem č. 89/2012 Sb. (občanský zákoník). Vnitřní předpisy: Stanovy a Organizační řád SH ČMS.</p>'+
'<h3>Účetnictví</h3><p>Řídí se zákonem č. 563/1991 Sb. Sbory jsou právnické osoby, tedy účetní jednotky. Od 1. 1. 2016 mohou pobočné spolky vést <b>jednoduché účetnictví</b>, pokud:</p>'+ul(['nejsou plátcem DPH,','celkové příjmy za poslední uzavřené účetní období nepřesáhnou 3 mil. Kč,','hodnota majetku nepřesáhne 3 mil. Kč.'])+
'<h3>Jednoduché účetnictví (§ 13b)</h3>'+ul(['Účetním obdobím je kalendářní rok.','Vede se od vzniku do zániku, za jednotku jako celek.','Musí být správné, úplné, průkazné, srozumitelné, přehledné a trvalé.'])+
'<h3>Náležitosti účetního dokladu</h3>'+ol(['označení dokladu,','obsah účetního případu a jeho účastníci,','peněžní částka (případně jednotková cena a množství),','datum vyhotovení a datum uskutečnění případu, pokud se liší,','podpis osoby odpovědné za účetní případ a za zaúčtování; u výdajového dokladu i podpis osoby, která hotovost přijala.'])+
'<h3>Účetní knihy</h3>'+ul(['finanční deník,','kniha pohledávek a závazků,','pomocné knihy (zásoby, majetek, mzdy) – jen pokud je potřeba.'])+
'<h3>Úschova písemností</h3>'+tb(['Písemnost','Doba'],[['Účetní závěrka a výroční zpráva','10 let'],['Účetní doklady, knihy, inventurní soupisy, karty majetku','5 let'],['Mzdové listy a podklady pro důchodové pojištění','45 let'],['Doklady o čerpání dotací','zpravidla 10 let']])+
'<h3>Vedení jednoduchého účetnictví</h3>'+ol(['otevření účetních knih','účtování','uzavření účetních knih','výsledek hospodaření k 31. 12.','Výkaz o majetku a závazcích a Výkaz o příjmech a výdajích'])+
'<h3>Daňové povinnosti</h3>'+ul(['daň z příjmů','daň silniční','daň z nemovitých věcí','pořádání tombol','veřejné provozování hudebních děl'])+
'<p class="note">Metodický pokyn a další materiály: www.dh.cz</p>'},

{id:'auth',title:'Přihlášení do Evidence SDH přes Authenticator',desc:'Návod, jak se do evidencesdh.cz přihlašovat přes aplikaci Authenticator místo SMS.',file:'Authenticator_a_pristup_do_Evidence_SDH.pdf',html:
'<p>Do www.evidencesdh.cz se lze místo placených SMS přihlašovat přes Google Authenticator. SH ČMS to nic nestojí.</p>'+ol([
'V mobilu si z Obchodu Play nebo App Store stáhněte aplikaci <b>Authenticator</b>.',
'Přihlaste se do evidencesdh.cz jako obvykle přes SMS.',
'Otevřete kartu člena se svým jménem, dole v části <b>Systémový přístup</b> klikněte na <b>Nastavit Google Authenticator</b>. Zobrazí se QR kód.',
'V aplikaci Authenticator přidejte účet „+“ naskenováním QR kódu z obrazovky počítače.',
'Při dalším přihlášení vyplňte jméno a heslo, v poli <b>Typ autentizace</b> zvolte Google Authenticator a opište 6místný kód z aplikace. Kód se mění každých 30 sekund.'
])}
];

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const item=d=>'<div class="dk-item panel" style="margin:0"><h3>'+esc(d.title)+'</h3><p>'+esc(d.desc)+'</p><div class="actions" style="margin:0"><button class="btn primary" type="button" data-pkshow="'+d.id+'">Zobrazit</button>'+
  (d.file?'<a class="btn" href="podklady/'+encodeURIComponent(d.file)+'" download="'+esc(d.file)+'">Stáhnout originál</a>':'')+
  '</div><div class="dk-doc" id="pkv-'+d.id+'" hidden></div></div>';
function toggle(ev){
  const b=ev.target.closest('[data-pkshow]');if(!b)return;
  const d=D.find(x=>x.id===b.dataset.pkshow), v=document.getElementById('pkv-'+d.id);
  if(v.hidden){v.innerHTML=d.html;v.hidden=false;b.textContent='Skrýt'}else{v.hidden=true;b.textContent='Zobrazit'}
}

/* ---------- sekce Podklady SH ČMS v záložce Dokumenty ---------- */
function addDocs(){
  const sec=document.getElementById('tabDocs');
  if(!sec)return false;
  if(document.getElementById('dkPodklady'))return true;
  const w=document.createElement('div');
  w.id='dkPodklady';w.style.marginTop='22px';
  w.innerHTML='<h2>Podklady SH ČMS</h2><p class="note" style="margin-top:0">Metodiky a informace od SH ČMS a úřadů. Zobrazit otevře text přímo tady, Stáhnout originál uloží původní soubor. Podklady k EET jsou v záložce EET.</p><div class="dk-list">'+
    D.filter(d=>d.tab!=='eet').map(item).join('')+'</div>';
  w.addEventListener('click',toggle);
  sec.appendChild(w);
  return true;
}

/* ---------- samostatná záložka EET ---------- */
const LIMIT=300000;
function eetStat(){
  const P=window.PK;if(!P||!P.entries||!P.money)return null;
  const y=String(new Date().getFullYear());let k=0,a=0;
  P.entries.forEach(e=>{if(e.type!=='in'||String(e.date||'').slice(0,4)!==y)return;const v=Number(e.amount)||0;if(e.cat==='Tržba klubovna')k+=v;else if(e.cat==='Tržba akce')a+=v;});
  return {y,k,a,m:P.money};
}
function eetUpdate(){
  const el=document.getElementById('eetStat');if(!el)return;
  const s=eetStat();if(!s){el.innerHTML='<p class="note">Načítám data pokladní knihy…</p>';return}
  const pct=Math.min(100,Math.round(s.k/LIMIT*100));
  const col=pct>=90?'#b3261e':pct>=75?'#b26a00':'#2e7d32';
  el.innerHTML='<p style="margin:0 0 6px"><b>Tržby klubovny v roce '+s.y+': '+s.m(s.k)+'</b> z orientační hranice drobné činnosti '+s.m(LIMIT)+' ('+pct+' %).</p>'+
    '<div style="height:10px;border-radius:5px;background:var(--line);overflow:hidden"><div style="height:100%;width:'+pct+'%;background:'+col+'"></div></div>'+
    '<p class="note" style="margin:6px 0 0">Tržby z akcí v roce '+s.y+': '+s.m(s.a)+' – hlavní činnost, do hranice se nepočítají. Hranici 300 000 Kč avizovala Finanční správa jako minimum; přesnou stanoví metodický pokyn na eet.gov.cz.</p>';
}
function addEetTab(){
  const nav=document.getElementById('mainTabs'), extra=document.getElementById('extraTabs');
  if(!nav||!extra)return false;
  if(document.getElementById('tabEet'))return true;
  const st=document.createElement('style');
  st.textContent='body.basic #tabEet{display:none!important}';
  document.head.appendChild(st);
  const b=document.createElement('button');
  b.type='button';b.setAttribute('role','tab');b.dataset.t='eet';b.setAttribute('aria-selected','false');b.textContent='EET';
  nav.appendChild(b);
  const sum=D.find(d=>d.id==='eetsum');
  const sec=document.createElement('section');sec.id='tabEet';sec.className='panel xt';sec.hidden=true;
  sec.innerHTML='<h2>EET 2.0 od 1. 1. 2027</h2><p class="note" style="margin-top:0">Elektronická evidence tržeb a co znamená pro náš sbor. Podle metodiky SH ČMS a odpovědi Finanční správy.</p>'+
    '<div class="dk-item panel" id="eetStat" style="margin:0 0 14px"></div>'+
    '<div class="dk-doc" style="border-top:0;padding-top:0;margin-top:0">'+sum.html+'</div>'+
    '<h2 style="margin-top:22px">Dokumenty k EET</h2><div class="dk-list">'+D.filter(d=>d.tab==='eet'&&d.id!=='eetsum').map(item).join('')+'</div>';
  sec.addEventListener('click',toggle);
  extra.appendChild(sec);
  const otherIds=['tabLaws','tabTax','tabAssets','tabReg','tabCheck','tabDebts','tabForms','tabDocs'];
  b.addEventListener('click',()=>{
    document.body.dataset.tab='eet';
    nav.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b?'true':'false'));
    otherIds.forEach(id=>{const el=document.getElementById(id);if(el)el.hidden=true});
    sec.hidden=false;eetUpdate();
  });
  nav.addEventListener('click',ev=>{
    const t=ev.target.closest('button');
    if(t&&t!==b){sec.hidden=true;b.setAttribute('aria-selected','false')}
  });
  eetUpdate();
  return true;
}
/* ---------- zvýraznění zápisů doplněných z kasírky (pole kasirka:true) ---------- */
function markKas(){
  const P=window.PK;if(!P||!P.entries)return;
  const ids=new Set(P.entries.filter(e=>e.kasirka).map(e=>e.id));
  document.querySelectorAll('#rows tr').forEach(tr=>{const b=tr.querySelector('[data-edit],[data-rcpt]');const id=b&&(b.dataset.edit||b.dataset.rcpt);tr.classList.toggle('pk-kas',!!id&&ids.has(id))});
  const t=document.getElementById('bookTable');
  if(t&&ids.size&&!document.getElementById('kasLegend')){const l=document.createElement('div');l.id='kasLegend';l.innerHTML='<i></i>Žlutě jsou zápisy zaplacené z kasírky klubovny (výdaj a k němu příjem z kasírky – stav pokladny se nemění).';const w=t.parentElement;w.parentElement.insertBefore(l,w)}
}
function kasInit(){
  const rows=document.getElementById('rows');if(!rows)return false;
  if(rows.dataset.kas)return true;rows.dataset.kas='1';
  const st=document.createElement('style');
  st.textContent='#rows tr.pk-kas>td{background:#fff3b0!important}#kasLegend{margin:6px 0 8px;font-size:13px;color:var(--muted)}#kasLegend i{display:inline-block;width:12px;height:12px;background:#fff3b0;border:1px solid #e0c95a;border-radius:2px;vertical-align:-1px;margin-right:6px}';
  document.head.appendChild(st);
  new MutationObserver(markKas).observe(rows,{childList:true});
  markKas();return true;
}
/* ---------- rámeček Výsledek hospodaření (příjmy − výdaje za zobrazené období) ---------- */
const numOf=el=>{if(!el)return null;const t=el.textContent.replace(/\s|\u00a0/g,'').replace('Kč','').replace(',','.');const v=parseFloat(t);return isNaN(v)?null:v};
const shown=el=>{const b=el&&el.closest('.sum');return !!(b&&!b.hidden&&getComputedStyle(b).display!=='none')};
function updRes(){
  const box=document.getElementById('sResBox');if(!box||!window.PK||!window.PK.money)return;
  const iEl=document.getElementById('sIn'),oEl=document.getElementById('sOut');
  const ok=shown(iEl)&&shown(oEl);
  if(box.hidden!==!ok)box.hidden=!ok;
  if(!ok)return;
  const r=Math.round(((numOf(iEl)||0)-(numOf(oEl)||0))*100)/100;
  const txt=(r>0?'+':'')+window.PK.money(r), sub=r>0?'v plusu':r<0?'v mínusu':'vyrovnané', col=r>0?'var(--inc)':r<0?'var(--exp)':'inherit';
  const v=document.getElementById('sRes'),s2=document.getElementById('sResSub');
  if(v.textContent!==txt)v.textContent=txt;
  if(v.style.color!==col)v.style.color=col;
  if(s2.textContent!==sub)s2.textContent=sub;
}
function resInit(){
  const end=document.getElementById('sEnd');if(!end)return false;
  if(document.getElementById('sResBox'))return true;
  const sums=end.closest('.sums');
  const box=document.createElement('div');box.className='sum';box.id='sResBox';
  box.title='Příjmy minus výdaje za zobrazené období';
  box.innerHTML='<div class="lbl">Výsledek hospodaření</div><div class="v" id="sRes"></div><div class="lbl" id="sResSub" style="margin-top:2px"></div>';
  sums.appendChild(box);
  ['sIn','sOut'].forEach(id=>{const el=document.getElementById(id);if(el)new MutationObserver(updRes).observe(el,{childList:true,characterData:true,subtree:true})});
  new MutationObserver(updRes).observe(sums,{attributes:true,subtree:true,attributeFilter:['hidden','class','style']});
  updRes();return true;
}
let n=0;const iv=setInterval(()=>{const a=addDocs(),e=addEetTab(),k=kasInit(),r=resInit();eetUpdate();markKas();updRes();if((a&&e&&k&&r&&eetStat())||++n>40)clearInterval(iv)},500);
})();
