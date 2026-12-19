// Eén pakketkaart, gebruikt op de startpagina en onderaan de pakketpagina.
window.WINKEL.kaart = function (p) {
  var N = window.WINKEL, a = p.afbeeldingen[0], v = N.voordeel(p);
  return '<article class="card"><div class="art" data-beeld>' + N.beeld(a, true, true) +
    (a && a.illustratie ? '<span class="label">Illustratie</span>' : '') + '</div>' +
    '<div class="info"><p class="soort">' + N.esc(p.soort) + '</p><h3><a href="' + N.link(p) + '">' + N.esc(p.naam) + '</a></h3><p>' + N.esc(p.kort) + '</p>' +
    '<div class="buy"><span class="price">' + N.eur(p.centen, true) + '</span>' +
    '<button class="btn" type="button" data-in-mandje="' + N.esc(p.id) + '" aria-label="Kies ' + N.esc(p.naam) + '">Kies pakket</button></div>' +
    '<p class="per-maand">' + N.perMaand(p) + (v ? '<br><span class="voordeel">' + v + '</span>' : '') + '</p></div></article>';
};
