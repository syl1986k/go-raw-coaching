// Pakketpagina: toont het pakket uit de link (product.html?id=...).
(function () {
  var N = window.WINKEL, plek = document.getElementById('product');
  var p = N.product(new URLSearchParams(location.search).get('id'));

  var anderen = N.pakketten.filter(function (x) { return x !== p; }).slice(0, 3);
  document.getElementById('anderen').innerHTML = anderen.map(N.kaart).join('');
  document.getElementById('anderen-blok').hidden = !anderen.length;

  if (!p) {
    document.title = 'Pakket niet gevonden | GO RAW Coaching';
    plek.innerHTML = '<div class="melding-blok"><h1>Dit pakket bestaat niet</h1><p>De link klopt niet meer. Kies hieronder een ander pakket.</p></div>';
    return;
  }
  document.title = p.naam + ' coaching | GO RAW Coaching';
  document.querySelector('meta[name="description"]').content = p.kort;

  // Eerst het beeld van het pakket zelf, daarna wat er in elk pakket zit.
  var foto = p.afbeeldingen.concat(N.inhoud.map(function (d) { return d.afbeelding; }).filter(Boolean));
  var v = N.voordeel(p);
  plek.innerHTML =
    '<div class="galerij"><div class="groot" data-beeld id="groot"></div>' +
      (foto.length > 1 ? '<div class="duimen" role="group" aria-label="Kies een afbeelding">' + foto.map(function (a, i) {
        return '<button type="button" data-beeld data-nr="' + i + '" aria-label="Afbeelding ' + (i + 1) + ': ' + N.esc(a.omschrijving) + '">' + N.beeld(a, true) + '</button>';
      }).join('') + '</div>' : '') + '</div>' +
    '<div class="koop"><p class="eyebrow">' + N.esc(p.soort) + (p.aanrader ? ' <span class="aanrader">Onze aanrader</span>' : '') + '</p><h1>' + N.esc(p.naam) + '</h1><p class="lead">' + N.esc(p.kort) + '</p>' +
      '<p class="price">' + N.eur(p.centen, true) + '</p>' +
      '<p class="per-maand">' + N.perMaand(p) + (v ? '<br><span class="voordeel">' + v + '</span>' : '') + '</p>' +
      '<div class="koop-rij"><button class="btn" type="button" data-in-mandje="' + N.esc(p.id) + '">Kies dit pakket</button></div>' +
      '<p class="muted small">Je coach is Larry. <a href="index.html#larry">Larry is een AI, geen mens</a>. Lees ook hoe <a href="starten-en-stoppen.html">starten en stoppen</a> werkt.</p>' +
      '<div class="uitleg">' + p.uitleg.map(function (t) { return '<p>' + N.esc(t) + '</p>'; }).join('') + '</div>' +
      (p.specificaties.length ? '<h2>Dit krijg je</h2><dl class="specs">' + p.specificaties.map(function (s) { return '<div><dt>' + N.esc(s[0]) + '</dt><dd>' + N.esc(s[1]) + '</dd></div>'; }).join('') + '</dl>' : '') +
    '</div>';

  function toon(i) {
    document.getElementById('groot').innerHTML = N.beeld(foto[i]) + (foto[i] && foto[i].illustratie ? '<span class="label">Illustratie</span>' : '');
    plek.querySelectorAll('[data-nr]').forEach(function (b) { b.setAttribute('aria-pressed', String(Number(b.dataset.nr) === i)); });
  }
  plek.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.nr) toon(Number(b.dataset.nr));
  });
  toon(0);
})();
