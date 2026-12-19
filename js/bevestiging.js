// Bevestiging van de proefbestelling (alleen pakket en bedrag).
(function () {
  var N = window.WINKEL, o = null;
  try { o = JSON.parse(sessionStorage.getItem('goraw-proefbestelling')); } catch (e) {}
  var ok = o && Array.isArray(o.regels) && o.regels.length;
  document.getElementById('gelukt').hidden = !ok;
  document.getElementById('niets').hidden = !!ok;
  if (!ok) return;
  document.getElementById('nummer').textContent = o.nummer;
  document.getElementById('overzicht').innerHTML = '<ul class="regels">' + o.regels.map(function (r) {
    return '<li class="cart-line"><div class="cart-tekst"><span class="name">' + N.esc(r.naam) + '</span><span class="sub">' + N.esc(r.per) + '</span></div><span>' + N.eur(r.bedrag) + '</span></li>';
  }).join('') + '</ul>' + N.bedragen(o);
})();
