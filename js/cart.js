// Winkelmandje. Data staat alleen in dit scherm (localStorage), er is nog geen server.
(function () {
  var KEY = 'nocta-cart';
  var cart = {};
  try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { cart = {}; }

  var products = {};
  document.querySelectorAll('.card').forEach(function (card) {
    products[card.dataset.id] = { name: card.dataset.name, price: Number(card.dataset.price) };
  });

  var $ = function (id) { return document.getElementById(id); };
  var panel = $('cart'), lines = $('cart-lines'), empty = $('cart-empty');
  var note = $('checkout-note');

  function eur(n) { return '€ ' + n.toFixed(2).replace('.', ','); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }

  function render() {
    var count = 0, total = 0;
    lines.innerHTML = '';
    Object.keys(cart).forEach(function (id) {
      var p = products[id];
      if (!p) { delete cart[id]; return; }
      var q = cart[id];
      count += q; total += q * p.price;
      var row = document.createElement('div');
      row.className = 'cart-line';
      row.innerHTML =
        '<div><div class="name"></div><div class="sub"></div></div>' +
        '<div class="qty"><button type="button" aria-label="Minder">−</button><span></span>' +
        '<button type="button" aria-label="Meer">+</button></div>';
      row.querySelector('.name').textContent = p.name;
      row.querySelector('.sub').textContent = eur(q * p.price);
      row.querySelector('span').textContent = q;
      var btns = row.querySelectorAll('button');
      btns[0].addEventListener('click', function () { change(id, -1); });
      btns[1].addEventListener('click', function () { change(id, 1); });
      lines.appendChild(row);
    });
    $('cart-count').textContent = count;
    $('cart-total').textContent = eur(total);
    empty.hidden = count > 0;
    save();
  }

  function change(id, d) {
    cart[id] = (cart[id] || 0) + d;
    if (cart[id] <= 0) delete cart[id];
    render();
  }
  function open() { note.hidden = true; panel.hidden = false; }
  function close() { panel.hidden = true; }

  document.querySelectorAll('.card .add').forEach(function (b) {
    b.addEventListener('click', function () {
      change(b.closest('.card').dataset.id, 1);
      open();
    });
  });
  $('cart-open').addEventListener('click', open);
  $('cart-close').addEventListener('click', close);
  $('cart-close-bg').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  // TODO: hier komt later de koppeling met een betaaldienst (Mollie/Stripe).
  $('checkout').addEventListener('click', function () { note.hidden = false; });

  render();
})();
