// Eén pakketkaart, gebruikt op de startpagina en onderaan de pakketpagina.
window.WINKEL.kaart = function (p) {
  var N = window.WINKEL, a = p.afbeeldingen[0], v = N.voordeel(p);
  return '<article class="card' + (p.aanrader ? ' card-aanrader' : '') + '"><div class="art" data-beeld>' + N.beeld(a, true, true) +
    (a && a.illustratie ? '<span class="label">Illustratie</span>' : '') + '</div>' +
    '<div class="info"><p class="soort">' + N.esc(p.soort) + (p.aanrader ? '<span class="aanrader">Onze aanrader</span>' : '') + '</p><h3><a href="' + N.link(p) + '">' + N.esc(p.naam) + '</a></h3><p>' + N.esc(p.kort) + '</p>' +
    (p.verschil.length ? '<dl class="verschil">' + p.verschil.map(function (r) { return '<div><dt>' + N.esc(r[0]) + '</dt><dd>' + N.esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' : '') +
    '<div class="buy"><span class="price">' + N.eur(p.centen, true) + '</span>' +
    '<button class="btn" type="button" data-in-mandje="' + N.esc(p.id) + '" aria-label="Kies ' + N.esc(p.naam) + '">Kies pakket</button></div>' +
    '<p class="per-maand">' + N.perMaand(p) + (v ? '<br><span class="voordeel">' + v + '</span>' : '') + '</p></div></article>';
};
