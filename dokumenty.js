/* Dokumenty – záložka se Směrnicí o vedení účetnictví a Návodem k aplikaci (zobrazení + PDF) */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- obsah: Vnitřní směrnice ---------- */
const SMERNICE={
  id:'smernice',
  title:'Vnitřní směrnice o vedení účetnictví',
  sub:'SH ČMS – Sbor dobrovolných hasičů Vlkov',
  desc:'Kdo vede účetnictví, kdo podepisuje doklady, oběh dokladů, pokladna, knihy, daně, inventarizace a archivace.',
  file:'smernice-o-vedeni-ucetnictvi-SDH-Vlkov.pdf',
  blocks:[
    {h:'Čl. 1 Úvodní ustanovení'},
    {p:'Tato směrnice určuje, jak SH ČMS – Sbor dobrovolných hasičů Vlkov vede účetnictví, kdo za ně odpovídá a kdo podepisuje účetní doklady.'},
    {ol:[
      'Směrnice vychází ze zákona č. 563/1991 Sb., o účetnictví, z vyhlášky č. 325/2015 Sb. pro jednotky vedoucí jednoduché účetnictví, ze zákona č. 586/1992 Sb., o daních z příjmů, a ze stanov SH ČMS.',
      'Směrnice je závazná pro všechny členy sboru, kteří přijímají nebo vydávají peníze sboru, schvalují výdaje nebo vedou účetní záznamy.',
      'Co tato směrnice neupravuje, řídí se uvedenými předpisy a stanovami SH ČMS.'
    ]},
    {h:'Čl. 2 Účetní jednotka a způsob vedení účetnictví'},
    {p:'Sbor vede jednoduché účetnictví podle § 1f a § 13b zákona o účetnictví, protože splňuje všechny podmínky: není plátcem DPH, jeho příjmy za poslední uzavřený rok nepřesáhly 3 000 000 Kč a hodnota majetku nepřesahuje 3 000 000 Kč.'},
    {table:{head:['Údaj','Hodnota'],rows:[
      ['Název','SH ČMS – Sbor dobrovolných hasičů Vlkov'],
      ['Právní forma','pobočný spolek'],
      ['IČO','65758048'],
      ['Sídlo','Vlkov č. p. 104, 594 53 Vlkov'],
      ['Spolkový rejstřík','L 31552, Městský soud v Praze'],
      ['Účetní období','kalendářní rok'],
      ['Měna','Kč']
    ]}},
    {ol:[
      'Sbor nemá bankovní účet. Peněžní prostředky drží výhradně v hotovosti v pokladně.',
      'Účetní knihy se vedou v elektronické podobě v aplikaci Pokladní kniha SDH Vlkov, nebo ručně v listinné knize. Způsob vedení určuje výbor; do rozhodnutí výboru je platná ručně vedená kniha.',
      'Pokud sbor přestane splňovat podmínky jednoduchého účetnictví, přejde od 1. ledna následujícího roku na podvojné účetnictví a tuto směrnici upraví.'
    ]},
    {h:'Čl. 3 Odpovědné osoby a podpisové oprávnění'},
    {p:'Účetnictví vede pokladník; každý účetní případ schvaluje starosta a každý doklad podepisují dvě strany platby.'},
    {table:{head:['Funkce','Odpovídá za','Podepisuje'],rows:[
      ['Pokladník','vedení pokladny a účetních knih, vystavení dokladů, zaúčtování','na dokladu „Přijal“ (u příjmu) nebo „Vydal“ (u výdaje); pokladní knihu jako „Pokladník – zaúčtoval“'],
      ['Starosta','účetní případ (schválení příjmu nebo výdaje)','na dokladu „Schválil“; pokladní knihu jako „Starosta – schválil“'],
      ['Druhá strana platby','převzetí nebo předání peněz','na dokladu druhou kolonku „Přijal“ nebo „Vydal“'],
      ['Revizor','kontrola pokladny a účetnictví','zápis o kontrole pokladní hotovosti']
    ]}},
    {ol:[
      'Podpis osoby odpovědné za zaúčtování je podle § 11 odst. 1 písm. f) zákona o účetnictví společný pro všechny doklady daného období. Pokladník jej připojí podpisem vytištěné pokladní knihy za období.',
      'V nepřítomnosti starosty schvaluje účetní případy 1. náměstek starosty.',
      'Pokladník nesmí sám sobě schvalovat výdaje; výdaj vyplacený pokladníkovi schvaluje starosta.',
      'Revizor nesmí být členem výboru ani vést účetnictví sboru.'
    ]},
    {sub:'Podpisové vzory'},
    {table:{head:['Funkce','Jméno','Podpis','Datum'],sign:true,rows:[
      ['Starosta','Jan Míčka','',''],
      ['1. náměstek starosty','Jindřich Michal','',''],
      ['Pokladník','Michal Karmasín','',''],
      ['Revizor','','','']
    ]}},
    {p:'Při změně osoby ve funkci se podpisový vzor doplní do 30 dnů.'},
    {h:'Čl. 4 Účetní doklady, číslování a oběh'},
    {p:'Každý pohyb peněz v pokladně musí mít pokladní doklad, a to v den, kdy se peníze přijmou nebo vydají.'},
    {p:'Náležitosti dokladu (§ 11 odst. 1 zákona o účetnictví): číslo dokladu; obsah a účastníci (účel platby, sbor, od koho byly peníze přijaty nebo komu vyplaceny); částka číslem a slovy; datum vystavení a platby; podpisy Přijal, Vydal a Schválil.'},
    {p:'Číselné řady – každý rok začínají znovu od 001:'},
    {table:{head:['Druh dokladu','Číslo','Příklad'],rows:[
      ['Příjmový pokladní doklad','P-pořadové číslo/rok','P-001/2027'],
      ['Výdajový pokladní doklad','V-pořadové číslo/rok','V-001/2027'],
      ['Inventární číslo majetku','M-pořadové číslo/rok','M-001/2027']
    ]}},
    {p:'Číslo se nesmí vynechat ani použít dvakrát. Zkažený doklad se nevyhazuje, ale přeškrtne a označí „STORNO“ a založí se.'},
    {sub:'Oběh dokladu'},
    {ol:[
      'Pokladník vystaví příjmový nebo výdajový doklad (v aplikaci tlačítkem Pokladní doklad, nebo na tiskopis).',
      'Peníze předá nebo převezme a doklad podepíše on i druhá strana platby (Přijal / Vydal).',
      'U výdaje připojí účtenku nebo fakturu dodavatele, u tržby souhrn tržby z akce (kdo prodával, kdo peníze předal a převzal).',
      'Starosta doklad schválí podpisem „Schválil“, nejpozději do 30 dnů.',
      'Pokladník zapíše doklad do pokladní knihy nejpozději do 7 dnů od platby.',
      'Doklad se založí chronologicky podle čísla do šanonu za příslušný rok.'
    ]},
    {h:'Čl. 5 Pokladna, zálohy a limity'},
    {p:'Za hotovost v pokladně odpovídá pokladník a stav podle knihy se musí vždy shodovat se skutečnou hotovostí.'},
    {ol:[
      'Hotovost se uchovává v uzamčené pokladně v klubovně sboru; klíč má pokladník a druhý klíč starosta.',
      'Zálohu na nákup lze vydat jen se souhlasem starosty, na výdajový doklad v kategorii Zálohy.',
      'Záloha se vyúčtuje do 14 dnů po nákupu: doklady za utracené peníze se zapíší jako výdaje, nevyčerpaný zbytek se vrátí příjmovým dokladem v kategorii Zálohy.',
      'Půjčky a jejich splátky se vedou v knize závazků a pohledávek, ne jako běžný příjem nebo výdaj.',
      'Jedna platba v hotovosti nesmí přesáhnout 270 000 Kč (zákon č. 254/2004 Sb., o omezení plateb v hotovosti). Vyšší částku sbor zaplatí jinak než hotově.',
      'Revizor kontroluje pokladní hotovost nejméně dvakrát ročně a vždy k 31. 12.; o kontrole sepíše zápis se stavem podle knihy a skutečným stavem.',
      'Zjištěný rozdíl se zapíše do zápisu, vysvětlí a vyrovná dokladem; o schodku, který nejde vysvětlit, rozhodne výbor.'
    ]},
    {h:'Čl. 6 Účetní knihy, zaúčtování a opravy'},
    {p:'Sbor vede tři účetní knihy podle § 13b zákona o účetnictví a vyhlášky č. 325/2015 Sb. a každý zápis v nich musí vycházet z účetního dokladu.'},
    {table:{head:['Kniha','Co obsahuje','Kdo ji vede'],rows:[
      ['Peněžní deník (pokladní kniha)','všechny příjmy a výdaje hotovosti chronologicky, s číslem dokladu, kategorií a zůstatkem; členění na hlavní a hospodářskou činnost','pokladník'],
      ['Kniha pohledávek a závazků','půjčky, dluhy, nezaplacené faktury, vydané a přijaté zálohy s propojením na pokladní zápisy','pokladník'],
      ['Kniha majetku','majetek pořízený z kategorií Vybavení klubovna a Vybavení hasiči, s inventárním číslem','pokladník']
    ]}},
    {ol:[
      'Zápis se provede nejpozději do 7 dnů od platby, v pořadí podle data.',
      'Na konci každého čtvrtletí a k 31. 12. pokladník pokladní knihu za období vytiskne. Pokladník ji podepíše jako „Pokladník – zaúčtoval“ a starosta jako „Starosta – schválil“; připojí se datum a razítko sboru.',
      'Oprava zápisu se provede tak, aby bylo vždy vidět, kdo a kdy ji provedl a jaký byl původní obsah (§ 35 zákona o účetnictví). V ručně vedené knize se chybný údaj přeškrtne tak, aby zůstal čitelný, vedle se napíše správný údaj, datum a podpis.',
      'Zápis se nemaže. Chybný doklad se zruší novým (stornovacím) dokladem s odkazem na původní číslo.',
      'Dokud elektronická kniha nezaznamenává historii oprav, je platnou účetní knihou ručně vedená kniha a aplikace slouží jako pomůcka.'
    ]},
    {h:'Čl. 7 Hlavní a hospodářská činnost, daně'},
    {p:'Sbor je veřejně prospěšný poplatník (§ 17a zákona o daních z příjmů) a příjmy i výdaje třídí podle kategorií tak, aby šly oddělit zdaňované příjmy od ostatních (§ 18a odst. 4).'},
    {table:{head:['Kategorie','Činnost','Daňové zařazení'],rows:[
      ['Tržba klubovna, Tržba akce, Pivo, Nákupy občerstvení','hospodářská (občerstvení, prodej nápojů)','zdaňuje se; výdaje jsou daňové'],
      ['Vybavení klubovna, Vybavení hasiči, Poplatky','hlavní','mimo předmět daně, jsou-li výdaje vyšší než příjmy (§ 18a odst. 1 písm. a)'],
      ['Dotace','hlavní','není předmětem daně (§ 18a odst. 1 písm. b); výdaje z dotace jsou nedaňové'],
      ['Členské příspěvky','hlavní','osvobozené (§ 19 odst. 1 písm. a)'],
      ['Dary','hlavní','osvobozené (§ 19b)'],
      ['Zálohy','—','průběžná položka, do příjmů a výdajů se nepočítá']
    ]}},
    {ol:[
      'Výdaj zaplacený z dotace se zapisuje do kategorie Dotace.',
      'Sbor podává přiznání k dani z příjmů právnických osob vždy, když má zdanitelné příjmy z hospodářské činnosti, i když daň vyjde nulová. Přiznání podává elektronicky do 4 měsíců po konci roku a připojí přehled o příjmech a výdajích a přehled o majetku a závazcích.',
      'Uplatní-li sbor snížení základu daně podle § 20 odst. 7, použije ušetřenou daň v následujícím roce na hlavní činnost a výbor to doloží usnesením.',
      'Pokladník hlídá limit pro registraci k DPH (obrat 2 000 000 Kč za kalendářní rok) a limit jednoduchého účetnictví (3 000 000 Kč) a jejich překročení hned oznámí výboru.'
    ]},
    {h:'Čl. 8 Majetek a inventarizace'},
    {p:'Věc s pořizovací cenou nad 80 000 Kč a dobou použití delší než 1 rok je dlouhodobý hmotný majetek; levnější vybavení je drobný majetek v operativní evidenci.'},
    {ol:[
      'Každá věc zapsaná do knihy majetku dostane inventární číslo M-pořadové číslo/rok a odkaz na výdajový doklad, kterým byla pořízena.',
      'Spotřební materiál (palivo, oleje, čisticí prostředky) a služby se do knihy majetku nezapisují.',
      'Vyřazení majetku (zničení, ztráta, prodej) schvaluje výbor; o vyřazení se sepíše zápis.',
      'K 31. 12. každého roku proběhne inventarizace majetku, závazků, pohledávek a pokladní hotovosti (§ 29 a 30 zákona o účetnictví).',
      'Inventarizaci provádí inventarizační komise jmenovaná výborem: předseda a nejméně jeden člen; pokladník nesmí být jejím předsedou.',
      'Komise porovná skutečný stav se stavem v knihách, výsledek zapíše do inventurního soupisu a soupis podepíše. Zjištěné rozdíly projedná výbor.'
    ]},
    {h:'Čl. 9 Přehledy, sbírka listin a archivace'},
    {p:'Po skončení roku pokladník sestaví oba přehledy podle § 13b odst. 3 zákona o účetnictví a všechny záznamy se uchovávají po dobu uvedenou v tabulce.'},
    {ol:[
      'Přehled o příjmech a výdajích a přehled o majetku a závazcích (podle příloh vyhlášky č. 325/2015 Sb.) se sestaví nejpozději do 6 měsíců po konci roku.',
      'Přehledy podepisuje starosta a pokladník; projedná je výbor a předloží valné hromadě spolu se zprávou revizora.',
      'Přehled o majetku a závazcích se uloží do sbírky listin spolkového rejstříku nejpozději do 12 měsíců po konci roku (§ 21a). Přehled o příjmech a výdajích se zveřejňovat nemusí.'
    ]},
    {table:{head:['Záznam','Doba úschovy po konci roku'],rows:[
      ['Přehled o příjmech a výdajích, přehled o majetku a závazcích','10 let'],
      ['Pokladní doklady a přílohy (účtenky, faktury)','5 let'],
      ['Pokladní kniha, kniha pohledávek a závazků, kniha majetku','5 let'],
      ['Inventurní soupisy, zápisy o kontrole pokladny','5 let'],
      ['Daňová přiznání a doklady k nim','do uplynutí lhůty pro stanovení daně, nejméně 5 let']
    ]}},
    {p:'Záznamy se ukládají v listinné podobě u pokladníka nebo v klubovně sboru. Elektronická data aplikace se zálohují každý den automaticky; skartaci po uplynutí lhůty schvaluje výbor.'},
    {h:'Čl. 10 Závěrečná ustanovení'},
    {p:'Směrnici schvaluje výbor sboru a nabývá účinnosti dnem schválení.'},
    {ol:[
      'Změny směrnice schvaluje výbor. Pokladník ji upraví vždy, když se změní zákon nebo způsob vedení účetnictví, nejpozději k 1. lednu následujícího roku.',
      'Směrnice se uloží k účetnictví sboru a kopii obdrží starosta, pokladník a revizor.',
      'Směrnice nahrazuje všechny dřívější vnitřní předpisy sboru o vedení účetnictví a pokladny.'
    ]},
    {p:'Schváleno usnesením výboru č. ________ ze dne ________.'},
    {table:{head:['Funkce','Jméno','Podpis'],sign:true,rows:[
      ['Starosta','Jan Míčka',''],
      ['Pokladník','Michal Karmasín','']
    ]}}
  ]
};

/* ---------- obsah: Návod k aplikaci ---------- */
const NAVOD={
  id:'navod',
  title:'Pokladní kniha – návod k aplikaci',
  sub:'Co aplikace dělá a jak používat všechny funkce',
  desc:'Přihlášení, zápisy, pokladní doklady, tisk, zálohy a všechny záložky krok za krokem.',
  file:'navod-pokladni-kniha-SDH-Vlkov.pdf',
  blocks:[
    {h:'1. K čemu aplikace slouží'},
    {p:'Pokladní kniha je webová aplikace, ve které sbor vede hotovostní pokladnu, z ní se automaticky počítají přehledy, daňové přiznání, kniha majetku a kontrola evidence. Běží v prohlížeči na počítači i na mobilu, nic se neinstaluje.'},
    {ul:[
      'Adresa: karmasinmichal.github.io/Pokladni-kniha',
      'Data se ukládají online (Google Firebase, server ve Frankfurtu) a jsou stejná na všech zařízeních.',
      'Každou noc se celá databáze automaticky zálohuje do soukromého úložiště.',
      'Dokud aplikace neukládá historii oprav zápisů (§ 35 zákona o účetnictví), slouží jako pomůcka a platná je ručně vedená kniha.'
    ]},
    {h:'2. Přihlášení a oprávnění'},
    {table:{head:['Účet','Jak se přihlásí','Co vidí a smí'],rows:[
      ['Správce (pokladník)','tlačítko „Správce: přihlásit přes Google“','vše: zapisuje, upravuje, maže, mění nastavení, tiskne'],
      ['SDH Vlkov (členové)','jméno a heslo sboru','jen pokladní knihu, bez záložek a bez tisku; nic nemění'],
      ['Jan Míčka (starosta)','jméno a heslo','všechny záložky, tisk a PDF; nic nemění']
    ]}},
    {p:'Tlačítko Odhlásit je vpravo nahoře v modrém pruhu. Hesla se mění ve Firebase, ne v aplikaci.'},
    {h:'3. Nový zápis'},
    {ol:[
      'Zvolte Příjem nebo Výdaj.',
      'Datum se předvyplní dnešním dnem. Číslo dokladu se doplní samo (P-045/2026, V-078/2026 …); přepsat ho jde, ale řada musí zůstat bez mezer.',
      'Napište popis, za co platba byla, a částku (např. 1250,50).',
      'Vyberte kategorii – podle ní se počítají daně a přehledy (viz kapitola 7).',
      'Vyplňte „Přijato od“ (u příjmu) nebo „Vyplaceno komu“ (u výdaje). Pole je nepovinné; když zůstane prázdné, kolonka na dokladu zůstane k ručnímu doplnění.',
      'Můžete přiložit fakturu nebo účtenku (PDF nebo fotka, nejvýš 5 MB, i víc souborů). Fotky se samy zmenší.',
      'Klikněte Zapsat.'
    ]},
    {p:'Úprava: u zápisu klikněte Upravit, změňte údaje a dejte Uložit změny (Zrušit úpravu vrátí formulář). Smazání: Smazat a potvrdit – smažou se i přílohy. Podle směrnice se ale zápisy nemají mazat, chyba se opraví stornovacím dokladem.'},
    {h:'4. Přehled pokladny'},
    {ul:[
      'Nahoře vpravo je aktuální stav pokladny.',
      'Období: celé období, jednotlivé roky nebo měsíce.',
      'Zobrazit: Příjmy + výdaje, Jen příjmy, Jen výdaje.',
      'Kategorie: zobrazí jen zápisy jedné kategorie; zůstatek se pak nepočítá, zobrazí se součty.',
      'Karty ukazují počáteční stav, příjmy, výdaje a konečný stav za zvolené období.',
      'V tabulce je nejnovější zápis nahoře, u každého datum, doklad, text, kategorie, přílohy a zůstatek po zápisu. Kliknutím na název přílohy se příloha otevře.'
    ]},
    {h:'5. Pokladní doklady'},
    {p:'Ke každému zápisu aplikace sama vytvoří pokladní doklad podle § 11 zákona o účetnictví.'},
    {ul:[
      'Tlačítko Pokladní doklad u zápisu otevře PDF ve formátu A5: příjmový nebo výdajový doklad s hlavičkou sboru, číslem, datem vystavení a platby, Přijato od / Vyplaceno komu, částkou číslem i slovy, účelem, kategorií, přílohami a pokladníkem.',
      'Kolonky Přijal, Vydal a Schválil (starosta) jsou prázdné k podpisu.',
      'Tlačítko Pokladní doklady vedle Uložit PDF vytvoří jedno PDF se všemi právě zobrazenými zápisy, každý na vlastní stránce.',
      'Doklad se vždy sestaví z aktuálních údajů zápisu – po úpravě zápisu stačí doklad otevřít a vytisknout znovu.'
    ]},
    {h:'6. Tisk, PDF a zálohy'},
    {ul:[
      'Vytisknout: vytiskne pokladní knihu za zvolené období s podpisy „Pokladník – zaúčtoval“, „Starosta – schválil“ a „Datum a razítko“. Na mobilu se místo tisku vytvoří PDF.',
      'Uložit PDF: stejná kniha jako soubor PDF; na mobilu ji lze rovnou sdílet.',
      'Nastavení a záloha (dole, jen správce): název sboru, IČO, adresa, pokladník a počáteční stav. Tyto údaje se tisknou na knihu, doklady a formuláře.',
      'Stáhnout zálohu uloží všechna data do souboru JSON, Načíst zálohu je obnoví (nahradí současné zápisy).',
      'Automatická záloha běží každou noc sama; když selže, přijde e-mail.'
    ]},
    {h:'7. Kategorie a daně'},
    {table:{head:['Kategorie','Kam se počítá'],rows:[
      ['Tržba klubovna, Tržba akce, Pivo, Nákupy občerstvení','hospodářská činnost – zdaňuje se'],
      ['Vybavení klubovna, Vybavení hasiči, Poplatky','hlavní činnost'],
      ['Dotace','není předmětem daně (ř. 101 přiznání)'],
      ['Členské příspěvky, Dary','osvobozené (ř. 110 přiznání)'],
      ['Zálohy','průběžná položka – vydání a vrácení zálohy se do příjmů a výdajů nepočítá']
    ]}},
    {p:'Zařazení kategorií může správce změnit v záložce Daňové přiznání.'},
    {h:'8. Záložky'},
    {table:{head:['Záložka','Co v ní najdete'],rows:[
      ['Zákony a předpisy','přehled předpisů pro sbor (spolek, účetnictví, daně, živnosti, hygiena, alkohol, akce a dotace, požární ochrana) s odkazy na úplná znění'],
      ['Daňové přiznání','přiznání k dani z příjmů právnických osob vyplněné z knihy, tisk/PDF, export XML pro podání přes EPO (Moje daně), zařazení kategorií, lhůta podání'],
      ['Majetek','kniha majetku z výdajů na vybavení, inventární čísla, rozlišení drobného a dlouhodobého majetku (nad 80 000 Kč); položky lze vyřadit nebo přidat'],
      ['Živnostenský list a výpis','živé údaje z ARES: živnosti, statutární orgán, odpovědný zástupce, odkaz na výpis ze spolkového rejstříku'],
      ['Kontrola evidence','automatická kontrola zápisů (chybějící kategorie, duplicitní čísla, zálohy, hotovostní limit, limity DPH a jednoduchého účetnictví) a kontrolní seznam povinností k odškrtnutí'],
      ['Závazky a pohledávky','kniha závazků a pohledávek propojená se zápisy, tisk knihy, smlouva o zápůjčce s potvrzením o vrácení'],
      ['Formuláře','Přehled o příjmech a výdajích, Přehled o majetku a závazcích, Inventurní soupis, Zápis o kontrole pokladní hotovosti, Podklad pro daňové přiznání, Kniha pohledávek – vše vyplněné, ke stažení jako PDF nebo k odeslání'],
      ['Dokumenty','tato vnitřní směrnice o vedení účetnictví a tento návod – zobrazení i PDF'],
      ['Tiskové sestavy','všechny tiskové výstupy na jednom místě: zvolíte rok a měsíc (nebo celý rok) a stáhnete pokladní knihu, pokladní doklady, oba přehledy, inventurní soupis, knihu pohledávek a závazků, daňové přiznání, zápis o kontrole pokladny, směrnici nebo návod']
    ]}},
    {h:'9. Postup na konci roku'},
    {ol:[
      'Zapsat všechny doklady za rok a zkontrolovat záložku Kontrola evidence (0 chyb).',
      'K 31. 12. provést inventarizaci: Formuláře → Inventurní soupis, revizor sepíše Zápis o kontrole pokladní hotovosti.',
      'Vytisknout pokladní knihu za rok a nechat ji podepsat pokladníkem a starostou.',
      'Stáhnout Přehled o příjmech a výdajích a Přehled o majetku a závazcích, nechat je podepsat.',
      'Daňové přiznání: Export XML pro EPO, načíst v Moje daně, přiložit oba přehledy a podat datovou schránkou sboru do 4 měsíců po konci roku.',
      'Přehled o majetku a závazcích uložit do sbírky listin do 12 měsíců po konci roku.',
      'Stáhnout si zálohu dat a uložit ji k účetnictví.'
    ]},
    {h:'10. Když něco nefunguje'},
    {ul:[
      'Po aktualizaci aplikace chybí nové tlačítko: stránku načtěte znovu (na mobilu ji zavřete a otevřete).',
      'Hláška o uložení online: zkontrolujte připojení k internetu a zápis zopakujte.',
      'Zapomenuté heslo sboru: heslo mění správce ve Firebase.',
      'Ztracená nebo poškozená data: obnovit lze ze zálohy (Načíst zálohu) nebo z automatické noční zálohy.'
    ]}
  ]
};

/* ---------- vývěsky na klubovnu ---------- */
const VYVESKY={"id":"vyvesky","title":"Povinné vývěsky na klubovnu","desc":"Co musí být vyvěšeno v klubovně (provozovně), kde se prodávají nápoje: označení provozovny, zákaz prodeje alkoholu mladistvým, zákaz kouření, ceník, reklamace a alergeny. PDF obsahuje vyplněné vývěsky k vytištění.","file":"vyvesky-klubovna-SDH-Vlkov.pdf","sub":"Klubovna – provozovna hostinské činnosti","posters":true,"blocks":[{"h":"1. Co a kam vyvěsit"},{"table":{"head":["Vývěska","Kam ji umístit","Předpis"],"rows":[["Označení provozovny (název, IČO, odpovědná osoba, provozní doba)","Trvale a zvenčí viditelně, u vstupu do klubovny","§ 17 odst. 7 a 8 zákona č. 455/1991 Sb. (živnostenský zákon)"],["ZÁKAZ PRODEJE ALKOHOLICKÝCH NÁPOJŮ OSOBÁM MLADŠÍM 18 LET","Zjevně viditelně u výčepu (místa prodeje); černá tiskací písmena na bílém, výška písmen nejméně 2 cm","§ 13 odst. 1 zákona č. 65/2017 Sb."],["Grafická značka „Kouření zakázáno“","U každého vstupu do vnitřních prostor klubovny","§ 8 a § 9 odst. 2 zákona č. 65/2017 Sb."],["Ceník nápojů a občerstvení (cena za uvedené množství)","U výčepu nebo jako nápojový lístek na stolech","§ 13 zákona č. 526/1990 Sb., o cenách"],["Reklamace a mimosoudní řešení sporů (ČOI)","Na viditelném místě v klubovně","§ 13 a § 14 zákona č. 634/1992 Sb., o ochraně spotřebitele"],["Informace o alergenech","U výčepu nebo v ceníku; obsluha je sdělí i na požádání","čl. 44 nařízení (EU) č. 1169/2011"]]}},{"h":"2. Vyplněné údaje"},{"ul":["Název a IČO: podle spolkového rejstříku a nastavení aplikace.","Osoba odpovědná za činnost provozovny: Zdeněk Musil (odpovědný zástupce pro hostinskou činnost podle živnostenského rejstříku). Pokud je pro klubovnu ohlášena jiná osoba, vývěsku opravte.","Provozní doba: pátek a sobota 18:00 – 22:00, ostatní dny zavřeno. Při změně vývěsku vyměňte.","Ceník: v PDF je tabulka s položkami, ceny doplňte podle aktuálního ceníku."]},{"h":"3. Další upozornění"},{"ul":["Zákaz kouření platí ve vnitřních prostorech každé provozovny stravovacích služeb, tedy i v klubovně, kde se prodávají nápoje. Při porušení musí obsluha kuřáka vyzvat, aby přestal nebo prostor opustil.","Pokud by se v klubovně prodávaly cigarety, e-cigarety nebo tabákové výrobky, je nutný ještě další nápis se zákazem prodeje těchto výrobků osobám mladším 18 let (§ 5 odst. 2 zákona č. 65/2017 Sb.).","Na akcích mimo klubovnu (stánek, pouť) musí být stánek označen také sídlem sboru.","Za chybějící nebo nesprávné označení provozovny hrozí pokuta, proto vývěsky po vytištění zkontrolujte a při změně odpovědné osoby nebo provozní doby je vyměňte."]}]};
function posterDef(d){
  const s=(window.PK&&PK.settings)||{};
  const firm=s.firm||'SH ČMS - Sbor dobrovolných hasičů Vlkov', ico=s.ico||'', adr=s.address||'';
  const OSOBA='Zdeněk Musil';
  const W=515, pb={text:'',pageBreak:'before'};
  const foot={text:firm+(ico?' · IČO '+ico:''),fontSize:9,color:'#555',alignment:'center',margin:[0,30,0,0]};
  const days=[['Pondělí','zavřeno'],['Úterý','zavřeno'],['Středa','zavřeno'],['Čtvrtek','zavřeno'],['Pátek','18:00 – 22:00'],['Sobota','18:00 – 22:00'],['Neděle','zavřeno']];
  const c=[];
  /* 1 – označení provozovny */
  c.push({text:'PROVOZOVNA',fontSize:30,bold:true,alignment:'center',margin:[0,10,0,6]});
  c.push({text:'hostinská činnost – klubovna',fontSize:14,alignment:'center',color:'#444',margin:[0,0,0,24]});
  c.push({text:firm,fontSize:24,bold:true,alignment:'center'});
  c.push({text:'IČO: '+ico,fontSize:20,alignment:'center',margin:[0,8,0,0]});
  if(adr)c.push({text:'Sídlo: '+adr,fontSize:14,alignment:'center',margin:[0,6,0,0]});
  c.push({canvas:[{type:'line',x1:60,y1:10,x2:W-60,y2:10,lineWidth:1}],margin:[0,14,0,14]});
  c.push({text:'Osoba odpovědná za činnost provozovny:',fontSize:14,alignment:'center'});
  c.push({text:OSOBA,fontSize:24,bold:true,alignment:'center',margin:[0,4,0,22]});
  c.push({text:'PROVOZNÍ DOBA',fontSize:18,bold:true,alignment:'center',margin:[0,0,0,8]});
  c.push({table:{widths:[140,'*'],body:days.map(x=>[{text:x[0],fontSize:15,margin:[6,8,0,8]},{text:x[1],fontSize:15,bold:x[1]!=='zavřeno',color:x[1]==='zavřeno'?'#666':'#000',margin:[10,8,0,8]}])},layout:{hLineColor:'#999',vLineColor:'#999'},margin:[50,0,50,0]});
  c.push(foot);
  /* 2 – zákaz prodeje alkoholu (černá tiskací písmena, min. 2 cm) */
  c.push({text:'ZÁKAZ PRODEJE ALKOHOLICKÝCH NÁPOJŮ OSOBÁM MLADŠÍM 18 LET',fontSize:82,bold:true,alignment:'center',color:'#000',lineHeight:1.05,pageBreak:'before',pageOrientation:'landscape',margin:[0,40,0,0]});
  /* 3 – kouření zakázáno */
  const cx=W/2, cy=190, R=170;
  c.push({text:'',pageBreak:'before',pageOrientation:'portrait'});
  c.push({canvas:[
    {type:'ellipse',x:cx,y:cy,r1:R,r2:R,color:'#ffffff',lineColor:'#D0021B',lineWidth:34},
    {type:'rect',x:cx-120,y:cy+8,w:190,h:34,color:'#111111'},
    {type:'rect',x:cx+72,y:cy+8,w:48,h:34,color:'#111111'},
    {type:'polyline',lineWidth:6,lineColor:'#111111',points:[{x:cx+95,y:cy},{x:cx+80,y:cy-30},{x:cx+105,y:cy-60},{x:cx+90,y:cy-95}]},
    {type:'line',x1:cx-R*0.72,y1:cy-R*0.72,x2:cx+R*0.72,y2:cy+R*0.72,lineWidth:34,lineColor:'#D0021B'}
  ],margin:[0,20,0,0]});
  c.push({text:'KOUŘENÍ ZAKÁZÁNO',fontSize:44,bold:true,alignment:'center',margin:[0,30,0,10]});
  c.push({text:'Ve vnitřních prostorech provozovny stravovacích služeb platí zákaz kouření a používání elektronických cigaret podle zákona č. 65/2017 Sb.',fontSize:12,alignment:'center',color:'#333',margin:[30,0,30,0]});
  c.push(foot);
  /* 4 – ceník */
  const items=['Pivo čepované','Pivo čepované','Nealkoholické nápoje','Minerální voda','Káva','Čaj','Víno','Lihoviny','Občerstvení','',''];
  c.push(pb);
  c.push({text:'CENÍK',fontSize:34,bold:true,alignment:'center',margin:[0,0,0,4]});
  c.push({text:firm,fontSize:12,alignment:'center',color:'#444',margin:[0,0,0,16]});
  c.push({table:{headerRows:1,widths:['*',90,90],body:[[{text:'Položka',bold:true,fillColor:'#E9EEEC'},{text:'Množství',bold:true,fillColor:'#E9EEEC'},{text:'Cena',bold:true,fillColor:'#E9EEEC'}]].concat(items.map(x=>[{text:x,fontSize:13,margin:[2,9,0,9]},{text:'',margin:[0,9,0,9]},{text:'Kč',alignment:'right',color:'#777',margin:[0,9,4,9]}]))},layout:{hLineColor:'#999',vLineColor:'#999'}});
  c.push({text:'Ceny jsou konečné. Alkoholické nápoje neprodáváme osobám mladším 18 let a osobám zjevně pod vlivem alkoholu.',fontSize:10,color:'#444',margin:[0,12,0,0]});
  c.push({text:'Platí od: ..................................',fontSize:11,margin:[0,14,0,0]});
  /* 5 – reklamace + ADR */
  c.push(pb);
  c.push({text:'REKLAMACE',fontSize:30,bold:true,alignment:'center',margin:[0,0,0,16]});
  c.push({ol:[
    'Vady nápojů a občerstvení reklamujte ihned u obsluhy, nejlépe před konzumací.',
    'Reklamaci můžete uplatnit také u osoby odpovědné za činnost provozovny: '+OSOBA+'.',
    'O uplatnění reklamace vám vydáme písemné potvrzení s datem, obsahem reklamace a požadovaným způsobem vyřízení.',
    'Reklamace bude vyřízena bez zbytečného odkladu, nejpozději do 30 dnů ode dne uplatnění. Oprávněnou reklamaci vyřešíme výměnou nebo vrácením peněz.',
    'Prodávající: '+firm+', IČO '+ico+(adr?', '+adr:'')+'.'
  ],fontSize:13,lineHeight:1.25,margin:[10,0,10,0]});
  c.push({text:'MIMOSOUDNÍ ŘEŠENÍ SPOTŘEBITELSKÝCH SPORŮ',fontSize:16,bold:true,alignment:'center',margin:[0,30,0,10]});
  c.push({text:'Pokud se nám spor nepodaří vyřešit dohodou, můžete podat návrh na mimosoudní řešení sporu u České obchodní inspekce:',fontSize:13,margin:[10,0,10,8]});
  c.push({text:'Česká obchodní inspekce – oddělení ADR\nwww.coi.cz · adr.coi.cz',fontSize:14,bold:true,alignment:'center'});
  c.push({text:'(§ 13 a § 14 zákona č. 634/1992 Sb., o ochraně spotřebitele)',fontSize:9,color:'#555',alignment:'center',margin:[0,10,0,0]});
  /* 6 – alergeny */
  const al=['Obiloviny obsahující lepek (pšenice, žito, ječmen, oves…) – obsahuje je i PIVO','Korýši','Vejce','Ryby','Arašídy (podzemnice olejná)','Sójové boby (sója)','Mléko','Skořápkové plody (ořechy)','Celer','Hořčice','Sezamová semena','Oxid siřičitý a siřičitany (nad 10 mg/kg nebo l) – obsahuje je např. VÍNO','Vlčí bob (lupina)','Měkkýši'];
  c.push(pb);
  c.push({text:'ALERGENY',fontSize:30,bold:true,alignment:'center',margin:[0,0,0,8]});
  c.push({text:'Informace o alergenech obsažených v nabízených nápojích a občerstvení vám na požádání sdělí obsluha.',fontSize:14,alignment:'center',margin:[20,0,20,16]});
  c.push({ol:al,fontSize:13,lineHeight:1.3,margin:[40,0,20,0]});
  c.push({text:'(čl. 44 nařízení Evropského parlamentu a Rady (EU) č. 1169/2011)',fontSize:9,color:'#555',alignment:'center',margin:[0,16,0,0]});
  c.push(foot);
  return {pageSize:'A4',pageMargins:[40,40,40,40],defaultStyle:{fontSize:12},info:{title:d.title},content:c};
}
function posterHtml(d){
  const s=(window.PK&&PK.settings)||{};
  const b='border:2px solid #222;border-radius:6px;padding:14px;margin:10px 0;text-align:center;background:#fff;color:#000';
  return '<h3>Náhled vývěsek</h3>'+
    '<div style="'+b+'"><div style="font-size:22px;font-weight:700">PROVOZOVNA</div><div style="font-size:18px;font-weight:700;margin-top:6px">'+esc(s.firm||'')+'</div><div>IČO: '+esc(s.ico||'')+'</div><div style="margin-top:6px">Osoba odpovědná za činnost provozovny: <b>Zdeněk Musil</b></div><div style="margin-top:6px">Provozní doba: <b>pátek a sobota 18:00 – 22:00</b>, jinak zavřeno</div></div>'+
    '<div style="'+b+';font-size:26px;font-weight:800;line-height:1.15">ZÁKAZ PRODEJE ALKOHOLICKÝCH NÁPOJŮ OSOBÁM MLADŠÍM 18 LET</div>'+
    '<div style="'+b+'"><svg viewBox="0 0 200 200" width="120" height="120"><circle cx="100" cy="100" r="85" fill="#fff" stroke="#D0021B" stroke-width="18"/><rect x="40" y="104" width="100" height="18" fill="#111"/><rect x="142" y="104" width="22" height="18" fill="#111"/><path d="M152 98 L145 82 L158 66 L150 48" stroke="#111" stroke-width="4" fill="none"/><line x1="40" y1="40" x2="160" y2="160" stroke="#D0021B" stroke-width="18"/></svg><div style="font-size:22px;font-weight:700">KOUŘENÍ ZAKÁZÁNO</div></div>'+
    '<p class="note">Další strany PDF: ceník (ceny doplňte), reklamace a mimosoudní řešení sporů (ČOI), alergeny. Vývěsky vytiskněte přes „Stáhnout PDF“.</p>';
}
const DOCS=[SMERNICE,NAVOD,VYVESKY];

/* ---------- HTML ---------- */
function html(d){
  const s=(window.PK&&PK.settings)||{};
  let o='<div class="dk-doc"><h2>'+esc(d.title)+'</h2><p class="dk-sub">'+esc(d.sub)+(s.ico?' · IČO '+esc(s.ico):'')+'</p>';
  d.blocks.forEach(b=>{
    if(b.h)o+='<h3>'+esc(b.h)+'</h3>';
    else if(b.sub)o+='<h4>'+esc(b.sub)+'</h4>';
    else if(b.p)o+='<p>'+esc(b.p)+'</p>';
    else if(b.ol)o+='<ol>'+b.ol.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>';
    else if(b.ul)o+='<ul>'+b.ul.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';
    else if(b.table)o+='<div class="dk-tw"><table class="dk-t'+(b.table.sign?' dk-sign':'')+'"><thead><tr>'+b.table.head.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+b.table.rows.map(r=>'<tr>'+r.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  });
  return o+(d.posters?posterHtml(d):'')+'</div>';
}

/* ---------- PDF ---------- */
let lib=null;
function loadScript(src){return new Promise((ok,ko)=>{const sc=document.createElement('script');sc.src=src;sc.onload=ok;sc.onerror=ko;document.head.appendChild(sc)})}
function loadPdf(){
  if(window.pdfMake&&window.pdfMake.vfs)return Promise.resolve();
  if(lib)return lib;
  lib=(window.pdfMake?Promise.resolve():loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.10/pdfmake.min.js'))
    .then(()=>window.pdfMake.vfs?null:loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.10/vfs_fonts.js'))
    .catch(e=>{lib=null;throw e});
  return lib;
}
function pdfDef(d){
  if(d.posters)return posterDef(d);
  const s=(window.PK&&PK.settings)||{};
  const content=[
    {text:d.title,fontSize:18,bold:true},
    {text:[d.sub,s.ico?'IČO '+s.ico:'',s.address||''].filter(Boolean).join(' · '),fontSize:9,color:'#444',margin:[0,3,0,0]},
    {canvas:[{type:'line',x1:0,y1:6,x2:515,y2:6,lineWidth:1.2}],margin:[0,0,0,10]}
  ];
  let hd=null;
  const add=n=>{if(hd){content.push({stack:[hd,n],unbreakable:true});hd=null}else content.push(n)};
  d.blocks.forEach(b=>{
    if(b.h){hd={text:b.h,fontSize:12.5,bold:true,margin:[0,12,0,5]};return}
    else if(b.sub)add({text:b.sub,bold:true,margin:[0,6,0,4]});
    else if(b.p)add({text:b.p,margin:[0,0,0,6]});
    else if(b.ol)add({ol:b.ol,margin:[0,0,0,6]});
    else if(b.ul)add({ul:b.ul,margin:[0,0,0,6]});
    else if(b.table){
      const n=b.table.head.length;
      const body=[b.table.head.map(x=>({text:x,bold:true,fillColor:'#E9EEEC',fontSize:9}))].concat(
        b.table.rows.map(r=>r.map(x=>({text:x,fontSize:9,margin:b.table.sign?[0,8,0,8]:[0,0,0,0]}))));
      add({table:{headerRows:1,dontBreakRows:true,widths:n===2?[170,'*']:Array(n).fill('*'),body},
        layout:{hLineWidth:()=>0.5,vLineWidth:()=>0.5,hLineColor:()=>'#999',vLineColor:()=>'#999',paddingTop:()=>3,paddingBottom:()=>3},margin:[0,0,0,8]});
    }
  });
  if(hd)content.push(hd);
  return {pageSize:'A4',pageMargins:[40,40,40,44],defaultStyle:{fontSize:10,lineHeight:1.2},
    info:{title:d.title},
    footer:(cp,pc)=>({columns:[{text:d.title,fontSize:7,color:'#777'},{text:'Strana '+cp+' / '+pc,alignment:'right',fontSize:7,color:'#777'}],margin:[40,14,40,0]}),
    content};
}
const isTouch=()=>window.matchMedia&&window.matchMedia('(pointer:coarse)').matches;
const toast=t=>{const el=$('toast');if(!el)return;el.textContent=t;el.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>el.classList.remove('on'),1800)};
async function makePdf(d,btn){
  const lbl=btn.textContent;btn.disabled=true;btn.textContent='Připravuji PDF…';
  try{
    await loadPdf();
    const blob=await new Promise(ok=>pdfMake.createPdf(pdfDef(d)).getBlob(ok));
    const file=new File([blob],d.file,{type:'application/pdf'}); if(window.pkPdfReady){window.pkPdfReady(file,d.file);return}
    if(isTouch()&&navigator.canShare&&navigator.canShare({files:[file]})){
      try{await navigator.share({files:[file],title:d.title});return}catch(e){if(e&&e.name==='AbortError')return}
    }
    const url=URL.createObjectURL(file);
    const w=isTouch()?null:window.open(url,'_blank');
    if(!w){const a=document.createElement('a');a.href=url;a.download=d.file;document.body.appendChild(a);a.click();a.remove()}
    setTimeout(()=>URL.revokeObjectURL(url),120000);
  }catch(e){console.error(e);toast('PDF se nepodařilo vytvořit, zkontrolujte připojení')}
  finally{btn.disabled=false;btn.textContent=lbl}
}

/* ---------- zdroje do záložky Zákony a předpisy ---------- */
const SOURCES=[["Zákony a vyhlášky (znění)",[["Zákon č. 563/1991 Sb., o účetnictví – část druhá (§ 11 účetní doklady, § 13b jednoduché účetnictví)","https://businesscenter.podnikatel.cz/pravo/zakony/ucto/f1396426/"],["Zákon č. 563/1991 Sb., o účetnictví – část desátá (§ 33 a násl. účetní záznamy, opravy)","https://www.mesec.cz/zakony/zakon-o-ucetnictvi/f1397102/"],["Vyhláška č. 325/2015 Sb. pro jednotky vedoucí jednoduché účetnictví","https://www.epravo.cz/top/zakony/sbirka-zakonu/sb/2015/325"],["Vyhláška č. 325/2015 Sb. – znění s komentářem","https://www.dauc.cz/predpisy/470/325-2015-sb"],["Zákon č. 180/2026 Sb., o evidenci tržeb (EET 2.0) – znění","https://www.easyfaktury.cz/eet/zakon/"],["e-Sbírka – oficiální Sbírka zákonů (závazné znění předpisů)","https://www.e-sbirka.cz/"]]],["Finanční správa a Ministerstvo financí",[["Veřejně prospěšný poplatník – předmět daně, snížení základu daně (§ 20 odst. 7)","https://financnisprava.gov.cz/cs/dane/dane/dan-z-prijmu/pravnicke-osoby/verejne-prospesny-poplatnik"],["Otázky a odpovědi k novele zákona o účetnictví (zveřejnění přehledu o majetku a závazcích)","https://financnisprava.gov.cz/cs/dane/dane/dan-z-prijmu/ucetnictvi/otazky-a-odpovedi-v-souvislosti-s-novelou-zakona-o-ucetnictvi-od-1-1-2016"],["MF – časté dotazy k nové účetní legislativě (účinnost nového zákona o účetnictví)","https://mf.gov.cz/cs/dane-a-ucetnictvi/ucetnictvi/nova-ucetni-legislativa-soukromeho-a-verejneho-sek/casto-kladene-dotazy-k-nove-ucetni-legislative/faq-k-ucetnictvi-soukromeho-a-verejneho-sektoru"],["Oficiální web EET 2.0","https://eet.gov.cz/"],["ARES – registr ekonomických subjektů (vyhledání dodavatelů)","https://ares.gov.cz/"]]],["Odborné výklady – účetnictví a daně spolků",[["Daň z příjmů u spolků – VPP (členské příspěvky, dotace)","https://www.dauc.cz/clanky/4392/dan-z-prijmu-u-spolku-vpp"],["Daňové přiznání k dani z příjmů veřejně prospěšného poplatníka","https://www.dauc.cz/clanky/4408/danove-priznani-k-dani-z-prijmu-verejne-prospesneho-poplatnika"],["Jednoduché účetnictví – účetní relikt? (náležitosti dokladů)","https://www.dauc.cz/clanky/5033/jednoduche-ucetnictvi-ucetni-relikt-1-cast"],["Jednoduché účetnictví (knihy, přehledy, úschova)","https://www.dauc.cz/clanky/5127/jednoduche-ucetnictvi"],["Jednoduché účetnictví – rekapitulace","https://www.dauc.cz/clanky/4535/jednoduche-ucetnictvi-rekapitulace"],["Opravy účetních záznamů (§ 35)","https://www.dauc.cz/clanky/16879/vyznamne-chyby-minulych-let-a-dopady-do-ucetnictvi-podnikatelu"],["Vnitropodnikové směrnice","https://www.dauc.cz/clanky/3256/vnitropodnikove-smernice"],["Účetnictví spolků, 2. část","https://www.dauc.cz/clanky/6445/ucetnictvi-spolku-2-cast"],["Jednoduché účetnictví vs. daňová evidence (podmínky jednoduchého účetnictví)","https://money.cz/novinky-a-tipy/ucetnictvi-2/jednoduche-ucetnictvi-vs-danova-evidence-jak-se-lisi-a-jak-je-vest-vzor/"],["Nový zákon o účetnictví a změnový zákon míří do Sněmovny (EY)","https://www.ey.com/cs_cz/technical/tax/tax-alerts/2025/12/novy-zakon-o-ucetnictvi-a-zmenovy-zakon-miri-do-poslanecke-snemovny"]]],["Odborné výklady – EET 2.0 a spolky",[["EET pro spolky a neziskovky: kdy evidovat tržby od roku 2027","https://www.nefedov.cz/otazky/eet-pro-spolky"],["Elektronická evidence tržeb 2027 – hranice drobné vedlejší činnosti","https://www.dh.cz/index.php/ekonomika/eet/3277-elektronicka-evidence-trzeb-2027-2-cast"],["Kompletní seznam výjimek z EET 2.0","https://eet-2-0.cz/blog/kompletni-seznam-vyjimek-z-eet-2-0"],["EET 2.0 pro spolky: kdy evidovat vstupné a občerstvení","https://skudlil.cz/blog/eet-2-0-pro-spolky"]]]];
function addSources(){const t=$('tabLaws');if(!t||$('lawSources'))return;const s=document.createElement('div');s.id='lawSources';s.className='law';s.innerHTML='<h3>Zdroje použité při kontrole aplikace (prosinec 2026)</h3><p class="note" style="margin-top:0">Z těchto stránek vychází kontrola pokladní knihy, dokladů, daňového přiznání, směrnice a posouzení EET. Závazné je vždy znění ve Sbírce zákonů (e-Sbírka); odborné články jsou výklad.</p>'+SOURCES.map(g=>'<h4>'+esc(g[0])+'</h4><ul>'+g[1].map(x=>'<li><a href="'+x[1]+'" target="_blank" rel="noopener">'+esc(x[0])+'</a></li>').join('')+'</ul>').join('');t.appendChild(s)}

/* ---------- EET 2.0 do záložky Zákony a předpisy ---------- */
function eetSum(){const P=window.PK;if(!P||!P.entries)return null;const y=String(new Date().getFullYear());let k=0,a=0;P.entries.forEach(e=>{if(e.type!=='in'||String(e.date||'').slice(0,4)!==y)return;if(e.cat==='Tržba klubovna')k+=e.amount;if(e.cat==='Tržba akce')a+=e.amount});return {y,k,a}}
function eetUpdate(){const el=$('eetKlub');if(!el)return;const s=eetSum();if(!s){el.textContent='(načítá se…)';return}const m=window.PK.money;el.textContent='V roce '+s.y+' má sbor tržby klubovny '+m(s.k)+' a tržby z jednorázových akcí '+m(s.a)+'.'}
function addEet(){const t=$('tabLaws');if(!t||$('lawEet'))return;const s=document.createElement('div');s.id='lawEet';s.className='law';
  s.innerHTML='<h3>Elektronická evidence tržeb – EET 2.0</h3>'+
  '<p><b>Předpis:</b> zákon č. 180/2026 Sb., o evidenci tržeb, ve Sbírce zákonů od 7. 10. 2026, účinný od <b>1. 1. 2027</b> (leden jako pilotní provoz).</p>'+
  '<h4>Koho a co se týká</h4><ul>'+
  '<li>Evidovat musí poplatníci daně z příjmů fyzických i právnických osob – tedy i spolek.</li>'+
  '<li>Evidují se platby při osobním kontaktu se zákazníkem v provozovně: hotovost, karta i QR platba. Prodej přes internet se neeviduje.</li>'+
  '<li>Účtenka se už povinně nevydává – jen když si o ni zákazník řekne. Odpadá i informační oznámení „podle zákona o evidenci tržeb…“.</li>'+
  '<li>Evidence probíhá online přes pokladnu, počítač nebo mobil; Finanční správa nabízí zdarma aplikaci MOJE eet.</li></ul>'+
  '<h4>Výjimka pro spolky (SDH)</h4><ul>'+
  '<li><b>§ 12 odst. 1 písm. a):</b> evidovanou tržbou nejsou tržby z <b>drobné vedlejší podnikatelské činnosti veřejně prospěšných poplatníků</b>. Sbor dobrovolných hasičů je veřejně prospěšný poplatník.</li>'+
  '<li>Podle Ministerstva financí pod EET nespadají běžné komunitní akce – ples, zábava, pouť, slavnost. Proto se v knize vedou zvlášť v kategorii <b>Tržba akce</b>.</li>'+
  '<li>Zákon neuvádí, do jaké částky je činnost „drobná“. Metodika Finanční správy zatím nevyšla. Aplikace proto porovnává tržby klubovny s <b>orientační hranicí 300 000 Kč ročně</b> – jde o předpoklad, ne o zákonnou částku.</li>'+
  '<li class="eetlive"><span id="eetKlub">(načítá se…)</span> Přehled je i v záložce Kontrola evidence.</li></ul>'+
  '<h4>Co dělat</h4><ol>'+
  '<li>Tržby klubovny zapisovat vždy do kategorie <b>Tržba klubovna</b>, tržby z plesů, zábav a poutí do <b>Tržba akce</b>.</li>'+
  '<li>Sledovat metodiku Finanční správy k drobné vedlejší činnosti (eet.gov.cz) a podle ní posoudit, zda výjimka platí.</li>'+
  '<li>Pokud by výjimka neplatila: v daňové informační schránce DIS+ (MOJE daně) se přihlásit k evidenci tržeb, oznámit klubovnu jako evidenční jednotku, vygenerovat certifikát a tržby evidovat – nejjednodušeji v aplikaci MOJE eet.</li></ol>'+
  '<p class="note">Odkazy: <a href="https://eet.gov.cz/" target="_blank" rel="noopener">eet.gov.cz</a> · <a href="https://www.e-sbirka.cz/" target="_blank" rel="noopener">e-Sbírka (zákon č. 180/2026 Sb.)</a> · <a href="https://mf.gov.cz/assets/attachments/2026-09-09_Brozura-EET-2-0-jednoduse-moderne-a-prehledne.pdf" target="_blank" rel="noopener">brožura MF „EET 2.0 jednoduše“</a>. Stav ke dni 12. 12. 2026.</p>';
  const src=$('lawSources');if(src)t.insertBefore(s,src);else t.appendChild(s);eetUpdate();
  const nav=$('mainTabs');if(nav)nav.addEventListener('click',ev=>{const b=ev.target.closest('button');if(b&&b.dataset.t==='laws')setTimeout(eetUpdate,50)});
  let n=0;const iv=setInterval(()=>{eetUpdate();if(++n>10||(window.PK&&window.PK.entries&&window.PK.entries.length))clearInterval(iv)},1500)}

/* ---------- záložka Dokumenty ---------- */
function init(){
  addSources();addEet();
  const nav=$('mainTabs'), extra=$('extraTabs');
  if(!nav||!extra||$('tabDocs'))return;
  const st=document.createElement('style');
  st.textContent='.dk-list{display:grid;gap:12px}.dk-item h3{margin:0 0 4px;font-family:Fraunces,Georgia,serif;font-weight:500;font-size:19px}.dk-item p{margin:0 0 10px;color:var(--muted)}'+
    '.dk-doc{margin-top:14px;border-top:1px solid var(--line);padding-top:14px}.dk-doc h2{font-family:Fraunces,Georgia,serif;font-weight:500;font-size:22px;margin:0}.dk-doc .dk-sub{color:var(--muted);margin:2px 0 10px}'+
    '.dk-doc h3{font-size:16px;margin:18px 0 6px}.dk-doc h4{font-size:14px;margin:12px 0 6px}.dk-doc p,.dk-doc li{line-height:1.55}.dk-doc ol,.dk-doc ul{padding-left:22px}'+
    '.dk-tw{overflow-x:auto;margin:8px 0 12px}.dk-t{min-width:0!important;width:100%;border-collapse:collapse;font-size:14px}.dk-t th,.dk-t td{border:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}.dk-sign td{height:34px}'+
    'body.basic #tabDocs{display:none!important}';
  document.head.appendChild(st);
  const b=document.createElement('button');
  b.type='button';b.setAttribute('role','tab');b.dataset.t='docs';b.setAttribute('aria-selected','false');b.textContent='Dokumenty';
  nav.appendChild(b);
  const sec=document.createElement('section');sec.id='tabDocs';sec.className='panel xt';sec.hidden=true;
  sec.innerHTML='<h2>Dokumenty sboru</h2><p class="note" style="margin-top:0">Vnitřní směrnice o vedení účetnictví, návod k této aplikaci a povinné vývěsky na klubovnu. Můžete si je přečíst tady nebo stáhnout jako PDF.</p><div class="dk-list">'+
    DOCS.map(d=>'<div class="dk-item panel" style="margin:0"><h3>'+esc(d.title)+'</h3><p>'+esc(d.desc)+'</p><div class="actions" style="margin:0"><button class="btn" type="button" data-dkshow="'+d.id+'">Zobrazit</button><button class="btn primary" type="button" data-dkpdf="'+d.id+'">Stáhnout PDF</button></div><div class="dk-view" id="dkv-'+d.id+'" hidden></div></div>').join('')+'</div>';
  extra.appendChild(sec);
  sec.addEventListener('click',ev=>{
    const sh=ev.target.closest('[data-dkshow]'), pf=ev.target.closest('[data-dkpdf]');
    if(sh){const d=DOCS.find(x=>x.id===sh.dataset.dkshow), v=$('dkv-'+d.id);
      if(v.hidden){v.innerHTML=html(d);v.hidden=false;sh.textContent='Skrýt'}else{v.hidden=true;sh.textContent='Zobrazit'}}
    if(pf){makePdf(DOCS.find(x=>x.id===pf.dataset.dkpdf),pf)}
  });
  const otherIds=['tabLaws','tabTax','tabAssets','tabReg','tabCheck','tabDebts','tabForms'];
  b.addEventListener('click',()=>{
    document.body.dataset.tab='docs';
    nav.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b?'true':'false'));
    otherIds.forEach(id=>{const el=$(id);if(el)el.hidden=true});
    sec.hidden=false;
  });
  nav.addEventListener('click',ev=>{
    const t=ev.target.closest('button');
    if(t&&t!==b){sec.hidden=true;b.setAttribute('aria-selected','false')}
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
