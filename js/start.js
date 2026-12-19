// Startpagina: pakketten en wat erin zit, gelezen uit producten.js.
(function () {
  var N = window.WINKEL;
  document.getElementById('kaarten').innerHTML = N.producten.map(function (p) {
    return N.kaart(p);
  }).join('');
  document.getElementById('details').innerHTML = N.inhoud.map(function (d) {
    return '<div class="detail"><span class="detail-beeld" data-beeld>' + N.beeld(d.afbeelding, false, true) + '</span>' +
      '<span class="detail-tekst"><strong>' + N.esc(d.naam) + '</strong>' + N.esc(d.tekst) + '</span></div>';
  }).join('');
  // Een link als index.html#pakketten werkt pas goed als de kaarten er staan.
  if (location.hash.length > 1) {
    var doel = document.getElementById(location.hash.slice(1));
    if (doel) doel.scrollIntoView({ behavior: 'instant' });
  }
})();
