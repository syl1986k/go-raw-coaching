// Winkelmandje. Er past altijd één pakket in: een ander pakket kiezen vervangt het vorige.
// Bewaart alleen het id van het pakket in deze browser (localStorage).
(function () {
  var N = window.WINKEL, KEY = 'goraw-mandje';
  var gekozen = null, luisteraars = [];

  // Een oud of onbekend pakket wordt genegeerd.
  function lees() {
    gekozen = null;
    try { gekozen = N.product(localStorage.getItem(KEY)) || null; } catch (e) {}
  }
  function bewaar() {
    try { if (gekozen) localStorage.setItem(KEY, gekozen.id); else localStorage.removeItem(KEY); } catch (e) {}
  }

  var C = N.cart = {
    kies: function (id) {
      var p = N.product(id);
      if (!p) return;
      gekozen = p; bewaar(); meld();
    },
    leeg: function () { gekozen = null; bewaar(); meld(); },
    // Het gekozen pakket en het bedrag (in centen) van dit moment.
    overzicht: function () {
      var p = gekozen;
      return {
        regels: p ? [{ id: p.id, naam: p.naam + (p.type === 'coaching' ? ' coaching' : ''), per: N.perMaand(p), bedrag: p.centen }] : [],
        aantal: p ? 1 : 0, totaal: p ? p.centen : 0
      };
    },
    bijWijziging: function (f) { luisteraars.push(f); }
  };
  function meld() { teken(); luisteraars.forEach(function (f) { f(); }); }

  // Bedragenblok, gebruikt in het mandje, bij afrekenen en op de bevestiging.
  N.bedragen = function (o) {
    return '<dl class="bedragen"><div class="totaal"><dt>Totaal</dt><dd>' + N.eur(o.totaal) + '</dd></div></dl>';
  };

  // --- Het mandje zelf ---
  var paneel = document.createElement('dialog');
  paneel.id = 'cart'; paneel.className = 'cart';
  paneel.setAttribute('aria-labelledby', 'cart-titel');
  paneel.innerHTML =
    '<div class="cart-panel">' +
      '<div class="cart-head"><h2 id="cart-titel" tabindex="-1">Winkelmand</h2><button class="ghost" id="cart-close" type="button">Sluiten</button></div>' +
      '<div id="cart-lines"></div>' +
      '<div class="cart-foot" id="cart-foot"></div>' +
      '<p class="alleen-voorlezer" id="cart-status" role="status"></p>' +
    '</div>';
  document.body.appendChild(paneel);
  var $ = function (id) { return document.getElementById(id); };

  function teken() {
    var o = C.overzicht();
    if ($('cart-count')) {
      $('cart-count').textContent = o.aantal;
      $('cart-open').setAttribute('aria-label', 'Mandje (' + o.aantal + '), open winkelmand');
    }
    if (!o.aantal) {
      $('cart-lines').innerHTML = '<div class="cart-leeg"><p>Je mandje is nog leeg.</p><a class="ghost link" href="index.html#pakketten">Bekijk de pakketten</a></div>';
      $('cart-foot').innerHTML = '';
      return;
    }
    $('cart-lines').innerHTML = '<ul class="regels">' + o.regels.map(function (r) {
      var p = N.product(r.id), n = N.esc(r.naam);
      return '<li class="cart-line"><a class="mini" data-beeld href="' + N.link(p) + '" tabindex="-1" aria-hidden="true">' + N.beeld(p.afbeeldingen[0], true) + '</a>' +
        '<div class="cart-tekst"><a class="name" href="' + N.link(p) + '">' + n + '</a><span class="sub">' + N.eur(r.bedrag) + '</span>' +
        '<span class="sub per">' + r.per + '</span>' +
        '<button type="button" class="weg" data-weg aria-label="Verwijder ' + n + '">Verwijder</button></div></li>';
    }).join('') + '</ul>';
    $('cart-foot').innerHTML = N.bedragen(o) +
      (hier === 'afrekenen' ? '<button class="btn" type="button" data-sluit>Verder met afrekenen</button>' : '<a class="btn" href="afrekenen.html">Afrekenen</a>') +
      '<a class="ghost link" href="index.html#pakketten">Ander pakket kiezen</a>';
  }
  var hier = document.body.dataset.pagina;

  C.open = function () { if (!paneel.open) paneel.showModal(); document.documentElement.classList.add('op-slot'); };
  C.sluit = function () { paneel.close(); };
  paneel.addEventListener('close', function () { document.documentElement.classList.remove('op-slot'); });
  paneel.addEventListener('click', function (e) {
    if (e.target === paneel || e.target.closest('#cart-close, [data-sluit]')) return C.sluit();
    if (e.target.closest('a')) return C.sluit();
    if (!e.target.closest('[data-weg]')) return;
    C.leeg();
    $('cart-titel').focus();
    $('cart-status').textContent = 'Je mandje is leeg.';
  });
  if ($('cart-open')) $('cart-open').addEventListener('click', C.open);

  // Elke knop met data-in-mandje="pakket-id" op elke pagina.
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-in-mandje]');
    if (!b) return;
    C.kies(b.dataset.inMandje);
    C.open();
  });

  // Zelfde mandje in een ander tabblad, of terug met de terugknop.
  window.addEventListener('storage', function (e) { if (e.key === KEY || e.key === null) { lees(); meld(); } });
  window.addEventListener('pageshow', function (e) { if (e.persisted) { lees(); meld(); } });

  lees(); teken();
})();
