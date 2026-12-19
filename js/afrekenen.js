// Afrekenen als PROEFBESTELLING. Er wordt niets betaald of verstuurd.
// De ingevulde gegevens worden nergens bewaard: ze staan alleen in het formulier
// en verdwijnen zodra je naar de bevestiging gaat. De velden hebben daarom bewust geen "name".
// LATER: hier komt de koppeling met een betaaldienst (via een server, nooit met sleutels in dit bestand).
(function () {
  var N = window.WINKEL, form = document.getElementById('bestelform');
  var $ = function (id) { return document.getElementById(id); };

  function verplicht(tekst) { return function (v) { return v ? '' : tekst; }; }
  var regels = {
    voornaam: verplicht('Vul je voornaam in.'),
    achternaam: verplicht('Vul je achternaam in.'),
    email: function (v) {
      if (!v) return 'Vul je e-mailadres in.';
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Dit e-mailadres klopt niet. Voorbeeld: naam@voorbeeld.nl';
    },
    telefoon: function (v) {
      if (!v) return 'Vul je WhatsApp-nummer in.';
      var cijfers = v.replace(/\D/g, '').length;
      return /^[+\d\s()\-]+$/.test(v) && cijfers >= 9 && cijfers <= 15 ? '' : 'Dit nummer klopt niet. Voorbeeld: 06 12345678';
    },
    akkoord: function () { return $('akkoord').checked ? '' : 'Vink aan dat je weet dat dit een proefbestelling is.'; }
  };

  Object.keys(regels).forEach(function (id) {
    var veld = $(id), p = document.createElement('p');
    p.className = 'veldfout'; p.id = id + '-fout'; p.hidden = true;
    veld.closest('.veld').appendChild(p);
    veld.addEventListener('blur', function () { if (veld.value.trim() && veld.type !== 'checkbox') keur(id); });
    veld.addEventListener(veld.type === 'checkbox' ? 'change' : 'input', function () { if (veld.getAttribute('aria-invalid')) keur(id); });
  });

  function keur(id) {
    var veld = $(id), tekst = regels[id](veld.value.trim()), p = $(id + '-fout');
    p.textContent = tekst; p.hidden = !tekst;
    if (tekst) { veld.setAttribute('aria-invalid', 'true'); veld.setAttribute('aria-describedby', p.id); }
    else { veld.removeAttribute('aria-invalid'); veld.removeAttribute('aria-describedby'); }
    return tekst;
  }

  function overzicht() {
    var o = N.cart.overzicht();
    $('leeg').hidden = o.aantal > 0;
    $('afreken-inhoud').hidden = !o.aantal;
    $('overzicht').innerHTML = '<ul class="regels">' + o.regels.map(function (r) {
      return '<li class="cart-line"><span class="mini" data-beeld aria-hidden="true">' + N.beeld(N.product(r.id).afbeeldingen[0], true) + '</span>' +
        '<div class="cart-tekst"><span class="name">' + N.esc(r.naam) + '</span><span class="sub">' + N.esc(r.per) + '</span></div><span>' + N.eur(r.bedrag) + '</span></li>';
    }).join('') + '</ul>' + N.bedragen(o);
  }
  N.cart.bijWijziging(overzicht);
  overzicht();
  $('wijzig').addEventListener('click', N.cart.open);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var o = N.cart.overzicht();
    if (!o.aantal) return overzicht();
    var fout = Object.keys(regels).filter(keur), blok = $('foutblok');
    blok.hidden = !fout.length;
    if (fout.length) {
      blok.textContent = fout.length === 1 ? 'Eén veld klopt nog niet.' : fout.length + ' velden kloppen nog niet.';
      $(fout[0]).focus();
      return;
    }
    // Alleen het pakket en het bedrag gaan mee naar de bevestiging, geen persoonsgegevens.
    // sessionStorage verdwijnt zodra het tabblad sluit.
    o.nummer = 'PROEF-' + (1000 + Math.floor(Math.random() * 9000));
    try { sessionStorage.setItem('goraw-proefbestelling', JSON.stringify(o)); }
    catch (err) {
      blok.hidden = false;
      blok.textContent = 'Je browser blokkeert tijdelijke opslag, dus de bevestiging kan niet worden getoond. Probeer het buiten een privévenster.';
      return;
    }
    form.reset();
    N.cart.leeg();
    location.replace('bevestiging.html');
  });
})();
