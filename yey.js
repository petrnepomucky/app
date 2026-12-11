/* YeY aplikace – společný seznam aplikací a horní lišta v každém nástroji.
   Nové aplikace stačí přidat do YEY_APPS (rozcestník index.html je čte odsud). */
(function () {
  'use strict';
  if (window.__yey) return; window.__yey = true;

  var A = window.YEY_APPS = [
    /* Dokumenty a PDF */
    {id:'ocr',        name:'PDF – OCR',          short:'OCR',           cat:'doc',  icon:'scan',    tone:'gold',
     desc:'Rozpozná text z fotek, skenů a PDF a uloží ho do jednoho prohledávatelného PDF. Volitelně začerní osobní údaje.'},
    {id:'redigovani', name:'Redigování',          short:'Redigování',   cat:'doc',  icon:'redact',  tone:'dark',
     desc:'Bezpečné začernění osobních a citlivých údajů v PDF a skenech. Výsledné PDF je „vypálené“ – text pod začerněním fyzicky neexistuje.'},
    {id:'porovnani',  name:'Porovnání',           short:'Porovnání',    cat:'doc',  icon:'compare', tone:'dark',
     desc:'Porovná dvě verze dokumentu (Word, PDF, Excel, foto…) a vyznačí vložený, smazaný a změněný text. Změny lze přijmout nebo odmítnout.'},
    {id:'sig',        name:'Podpis',              short:'Podpis',       cat:'doc',  icon:'sign',    tone:'grey',
     desc:'Vložení naskenovaného podpisu a textového popisku do PDF, JPG nebo PNG – myší nebo dotykem, s odstraněním bílého pozadí.'},
    {id:'text',       name:'Text z obrazovky',    short:'Text',         cat:'doc',  icon:'textsel', tone:'dark',
     desc:'Označíš rámeček kdekoli na obrazovce nebo ve vloženém výřezu a rozpoznaný text se hned zkopíruje do schránky.'},
    {id:'tisk',       name:'Hromadný tisk',       short:'Tisk',         cat:'doc',  icon:'print',   tone:'grey',
     desc:'Přílohy, celý e-mail z Outlooku nebo ZIP spojí do jednoho PDF a vytiskne je jedním potvrzením.'},
    {id:'komprimace', name:'Komprimace ZIP',      short:'ZIP',          cat:'sec',  icon:'zip',     tone:'dark',
     desc:'Zabalí soubory i celé složky do ZIP archivu s heslem pro bezpečné odeslání e-mailem; obsah archivu lze skrýt.'},
    /* Stavba a výkresy */
    {id:'rozpocet',   name:'Rozpočet stavby',     short:'Rozpočet',     cat:'build',icon:'calc',    tone:'gold', dock:true, ext:true,
     desc:'Rozpočet stavby po položkách – co firma dělá sama a co subdodavatelsky, ve více jazycích.'},
    {id:'vykresy',    name:'CAD výkresy',         short:'Výkresy',      cat:'build',icon:'dwg',     tone:'dark',
     desc:'Výkresy DWG a DXF bez AutoCADu – přiblížení, hladiny, měření vzdáleností a ploch, poznámky a export do PDF.'},
    {id:'ifc',        name:'3D modely IFC',       short:'3D model',     cat:'build',icon:'cube',    tone:'gold',
     desc:'Prohlížení BIM modelů IFC a OBJ: strom budova → podlaží → prvky a jejich vlastnosti, měření vzdáleností a rozměrů, zakreslování značek.'},
    {id:'cad-ifc',    name:'CAD → IFC',           short:'CAD→IFC',      cat:'build',icon:'convert', tone:'dark',
     desc:'Z půdorysu DXF udělá BIM model IFC 4 se stěnami, okny, dveřmi a místnostmi, s výkazem výměr do Excelu.'},
    {id:'plany',      name:'Plány podlaží',       short:'Plány',        cat:'build',icon:'floor',   tone:'grey',
     desc:'Z výkresu DWG/DXF připraví plán ke sdílení – vektorové PDF s titulkem nebo interaktivní HTML s hladinami a měřením.'},
    {id:'skladani',   name:'Skládání skenů',      short:'Skládání',     cat:'build',icon:'tiles',   tone:'dark',
     desc:'Velký výkres naskenovaný po částech A3/A4 složí zpět do jednoho PDF – díly narovná a naváže podle čar výkresu.'},
    /* Kancelář */
    {id:'yey',        name:'YeY Kancelář',        short:'Kancelář',     cat:'office',icon:'yey',    tone:'yey', dock:true, url:'https://yey.cz/yey.html', ext:true,
     desc:'Nabídky, faktury, kontakty a ceník pro řemeslníky.'},
    {id:'audit',      name:'Audit faktur',        short:'Audit',        cat:'office',icon:'invoice',tone:'dark', dock:true, ext:true,
     desc:'Vytěžování dokladů projektu do databáze SQLite a kontrola faktur.'},
    /* Zabezpečení */
    {id:'stego',      name:'Pixel Trezor',        short:'Pixel Trezor', cat:'sec',  icon:'lock',    tone:'dark', dock:true, ext:true,
     desc:'Zabalí soubory a ukryje je do pixelů obyčejně vypadajícího PNG – volitelně zašifrované heslem.'},
    {id:'obraz',      name:'Obraz Trezor',        short:'Obraz Trezor', cat:'sec',  icon:'art',     tone:'gold', ext:true,
     desc:'Ze souborů vytvoří originální abstraktní obraz, který je v sobě nese; přetažením zpět se soubory vybalí.'},
    /* Hry */
    {id:'2048',            name:'2048',                short:'2048',      cat:'game', icon:'g2048',  tone:'gold',
     desc:'Logická hra – spojuj stejné dlaždice až k 2048. Šipky / WASD nebo tažení prstem.'},
    {id:'had',             name:'Had',                 short:'Had',       cat:'game', icon:'snake',  tone:'dark',
     desc:'Klasický had z mobilů. Šipky / WASD nebo dotyk.'},
    {id:'bordel',          name:'Přetlak',             short:'Přetlak',   cat:'game', icon:'bin',    tone:'grey',
     desc:'Chytej odpad padající z pater do popelnice, dupáním ho zhušťuj a včas vysypávej.'},
    {id:'popelar',         name:'Popelář: jízda',      short:'Popelář',   cat:'game', icon:'run',    tone:'gold',
     desc:'3D běh po skutečných pražských ulicích – přeskakuj popelnice, uhýbej tramvajím, sbírej odpad. Online žebříček.'},
    {id:'popelar-lcd',     name:'Popelář LCD',         short:'LCD',       cat:'game', icon:'lcd',    tone:'dark',
     desc:'Retro LCD hra ve stylu 90. let – popelář chytá odpad ze čtyř oken.'},
    {id:'popelar-vesnice', name:'Vesnice roste',       short:'Vesnice',   cat:'game', icon:'town',   tone:'gold',
     desc:'Arkáda jako flipper – posílej vůz na druh odpadu, kterého je nejvíc; obec s každou úrovní roste.'},
    {id:'dispecink',       name:'Dispečink svozu',     short:'Dispečink', cat:'game', icon:'radar',  tone:'dark',
     desc:'Náročná simulace dispečinku svozu odpadu – trasy 11 vozů, 22 obvodů, uzavírky a poruchy.'}
  ];
  A.forEach(function (a) { if (!a.url) a.url = '/' + a.id + '.html'; });

  window.YEY_CATS = [
    {id:'doc',    name:'Dokumenty a PDF'},
    {id:'build',  name:'Stavba a výkresy'},
    {id:'office', name:'Kancelář'},
    {id:'sec',    name:'Zabezpečení a archivy'},
    {id:'game',   name:'Hry na oddech'}
  ];

  /* ---------- horní lišta v nástroji ---------- */
  var root = document.documentElement;
  var here = root.getAttribute('data-app');
  if (!here) return;                                   // rozcestník
  var me = A.filter(function (a) { return a.id === here; })[0];
  root.setAttribute('data-kind', me && me.cat === 'game' ? 'game' : 'tool');

  function nav() {
    if (window.self !== window.top) return;            // ne v náhledech
    if (document.getElementById('yey-nav')) return;
    var cat = me ? me.cat : 'doc';
    var same = A.filter(function (a) { return a.cat === cat && !/^https?:/.test(a.url); });
    var el = document.createElement('nav');
    el.id = 'yey-nav';
    el.setAttribute('aria-label', 'Aplikace YeY');
    el.innerHTML = '<div class="in"><a class="home" href="/" title="Všechny aplikace">' +
      '<span class="ym"><svg viewBox="0 0 24 24"><path d="M5 3.5l7 10 7-10M12 13.5v8"/></svg></span>Aplikace</a>' +
      same.map(function (a) {
        var on = a.id === here;
        return '<a href="' + a.url + '"' + (on ? ' class="on" aria-current="page"' : '') + '>' + a.name + '</a>';
      }).join('') + '</div>';
    document.body.insertBefore(el, document.body.firstChild);
    var on = el.querySelector('a.on');
    if (on && on.scrollIntoView) try { on.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) {}
  }
  if (document.body) nav(); else document.addEventListener('DOMContentLoaded', nav);
})();
