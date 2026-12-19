// De vaste onderdelen van elke pagina: bovenbalk, voet en winkelmandje.
// Ook kleine hulpjes die andere bestanden gebruiken (window.WINKEL).
(function () {
  var N = window.WINKEL = {};
  var inst = window.INSTELLINGEN, lijst = window.PRODUCTEN;

  function getal(v, anders) {
    var n = typeof v === 'number' ? v : parseFloat(String(v).replace(',', '.'));
    return isFinite(n) && n >= 0 ? n : anders;
  }
  N.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; });
  };
  // Bedragen worden intern in centen gerekend, dan kloppen de optellingen altijd.
  N.eur = function (centen, kort) {
    var heel = kort && centen % 100 === 0;
    return '€ ' + (centen / 100).toLocaleString('nl-NL', { minimumFractionDigits: heel ? 0 : 2, maximumFractionDigits: 2 });
  };

  // Een typefout in producten.js of instellingen.js: zeg het duidelijk.
  if (!Array.isArray(lijst) || !inst) {
    var fout = document.createElement('p');
    fout.className = 'typefout';
    fout.textContent = 'Er zit een typefout in js/' + (inst ? 'producten.js' : 'instellingen.js') +
      '. Kijk of er een aanhalingsteken of komma mist, of vraag Claude om het te herstellen.';
    document.body.prepend(fout);
  }
  inst = inst || {}; lijst = Array.isArray(lijst) ? lijst : [];

  N.producten = lijst.filter(function (p) { return p && p.id; }).map(function (p) {
    return {
      id: String(p.id), naam: p.naam || p.id, type: p.type || 'coaching', soort: p.soort || '', kort: p.kort || '',
      aanrader: p.aanrader === true, verschil: p.verschil || [],
      uitleg: p.uitleg || [], specificaties: p.specificaties || [], afbeeldingen: p.afbeeldingen || [],
      maanden: Math.max(1, Math.round(getal(p.maanden, 1))),
      centen: Math.round(getal(p.prijs, 0) * 100)
    };
  });
  // Alleen de coachingspakketten. Een later ander soort product komt hier niet vanzelf tussen.
  N.pakketten = N.producten.filter(function (p) { return p.type === 'coaching'; });
  N.product = function (id) { return N.producten.filter(function (p) { return p.id === id; })[0]; };
  N.link = function (p) { return 'product.html?id=' + encodeURIComponent(p.id); };
  N.inhoud = window.INHOUD || [];
  // Prijs per maand en het verschil met losse maanden, allebei uitgerekend uit producten.js.
  N.perMaand = function (p) { if (p.type !== 'coaching') return ''; return 'Eén keer betalen' + (p.maanden > 1 ? ', komt neer op ' + N.eur(Math.round(p.centen / p.maanden), true) + ' per maand' : ''); };
  N.voordeel = function (p) {
    if (p.type !== 'coaching') return '';
    var los = N.pakketten.filter(function (x) { return x.maanden === 1; })[0];
    var v = los && p.maanden > 1 ? los.centen * p.maanden - p.centen : 0;
    return v > 0 ? N.eur(v, true) + ' minder dan ' + p.maanden + ' losse maanden' : '';
  };

  // Afbeelding van een product als HTML. "klein" is voor overzichten en het mandje.
  N.beeld = function (a, klein, lui) {
    if (!a) return '<span class="geen-beeld">Nog geen foto</span>';
    var pad = 'afbeeldingen/producten/';
    var bestand = klein && a.illustratie ? a.bestand.replace(/\.webp$/, '-klein.webp') : a.bestand;
    return '<img class="' + (a.illustratie ? 'illustratie' : 'foto') + '" src="' + N.esc(pad + bestand) + '" alt="' +
      N.esc((a.illustratie ? 'Illustratie: ' : '') + (a.omschrijving || '')) + '" width="1400" height="1400"' + (lui ? ' loading="lazy"' : '') + '>';
  };
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t.tagName !== 'IMG' || !t.closest('[data-beeld]')) return;
    var s = document.createElement('span');
    s.className = 'geen-beeld';
    s.textContent = 'Foto niet gevonden: ' + decodeURI(t.getAttribute('src'));
    t.replaceWith(s);
  }, true);

  // --- Bovenbalk ---
  var hier = document.body.dataset.pagina || '';
  function nav(url, naam, pagina) {
    return '<a href="' + url + '"' + (pagina && pagina === hier ? ' aria-current="page"' : '') + '>' + naam + '</a>';
  }
  var kop = document.querySelector('[data-kop]');
  if (kop) kop.innerHTML =
    '<a href="index.html" class="logo" aria-label="GO RAW Coaching, naar de startpagina"><span class="logo-naam">GO RAW</span><span class="logo-sub">Coaching</span></a>' +
    '<nav id="menu" aria-label="Hoofdmenu">' +
      nav('index.html#larry', 'Coach Larry (AI)') +
      nav('index.html#pakketten', 'Pakketten') +
      nav('index.html#werkwijze', 'Zo werkt het') +
      nav('index.html#vragen', 'Vragen') +
      nav('contact.html', 'Contact', 'contact') +
      '<button class="ghost" id="anim-toggle" type="button">Animatie: aan</button>' +
    '</nav>' +
    '<div class="top-knoppen">' +
      '<button class="ghost strong" id="cart-open" type="button" aria-haspopup="dialog">Mandje (<span id="cart-count">0</span>)</button>' +
      '<button class="ghost strong" id="menu-knop" type="button" aria-expanded="false" aria-controls="menu">Menu</button>' +
    '</div>';

  // --- Voet ---
  var voet = document.querySelector('[data-voet]');
  if (voet) voet.innerHTML =
    '<div class="voet-boven">' +
      '<div><span class="logo"><span class="logo-naam">GO RAW</span><span class="logo-sub">Coaching</span></span><p>Training en voeding op maat.</p></div>' +
      '<nav aria-label="Pakketten"><h2>Pakketten</h2>' + N.pakketten.map(function (p) { return '<a href="' + N.link(p) + '">' + N.esc(p.naam) + '</a>'; }).join('') + '</nav>' +
      '<nav aria-label="Informatie"><h2>Informatie</h2>' + nav('index.html#vragen', 'Veelgestelde vragen') + nav('starten-en-stoppen.html', 'Starten en stoppen', 'starten') + nav('contact.html', 'Contact', 'contact') + nav('privacy.html', 'Privacy', 'privacy') + nav('voorwaarden.html', 'Algemene voorwaarden', 'voorwaarden') + '<a href="https://darkform.nl">Darkform, onze blog</a></nav>' +
      '<div><h2>Gegevens</h2><p><span data-vul="naam"></span><br><span data-vul="email"></span><br>KvK <span data-vul="kvk"></span></p></div>' +
    '</div>' +
    '<p class="voet-noot">Dit is een proefwinkel. Je kunt hier nog niets echt kopen. Larry is een AI-coach, geen mens en geen arts. Coaching is geen medisch advies. Heb je klachten of een blessure, overleg dan eerst met je huisarts of fysiotherapeut.</p>';

  // --- Bedrijfsgegevens en afspraken invullen op plekken met data-vul="..." ---
  var gegevens = Object.assign({}, inst.bedrijf, inst.afspraken);
  document.querySelectorAll('[data-vul]').forEach(function (el) {
    var k = el.dataset.vul, v = String(gegevens[k] || '[' + k.toUpperCase() + ']');
    if (k === 'email' && v.indexOf('@') > 0) {
      var a = document.createElement('a');
      a.href = 'mailto:' + v; a.textContent = v; el.replaceChildren(a);
    } else el.textContent = v;
  });

  // --- Menu op telefoon ---
  var knop = document.getElementById('menu-knop');
  if (knop) {
    var zet = function (open) {
      kop.classList.toggle('menu-open', open);
      knop.setAttribute('aria-expanded', String(open));
      knop.textContent = open ? 'Sluit' : 'Menu';
    };
    knop.addEventListener('click', function () { zet(!kop.classList.contains('menu-open')); });
    document.getElementById('menu').addEventListener('click', function (e) { if (e.target.closest('a')) zet(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && kop.classList.contains('menu-open')) { zet(false); knop.focus(); }
    });
    document.addEventListener('click', function (e) { if (!kop.contains(e.target)) zet(false); });
  }
})();
