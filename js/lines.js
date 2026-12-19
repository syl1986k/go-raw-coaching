// Bewegende lijnen die de muis volgen (canvas op de achtergrond).
(function () {
  var c = document.getElementById('fx');
  if (!c) return;
  var ctx = c.getContext('2d');
  var toggle = document.getElementById('anim-toggle');
  var KEY = 'goraw-animatie', bewaard = null, loopt = false;
  try { bewaard = localStorage.getItem(KEY); } catch (e) {}
  // Wie op het apparaat "minder beweging" heeft aangezet, begint met stilstaande lijnen.
  var rustig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var on = bewaard ? bewaard === 'aan' : !rustig;
  var w = 0, h = 0, t = 0;
  var mx = 0, my = 0, tx = 0, ty = 0;

  var N = 36;      // aantal lijnen
  var STEP = 14;   // punt-afstand in px (kleiner = vloeiender, zwaarder)
  var R = 190;     // bereik van de muis in px

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = c.clientWidth; h = c.clientHeight;
    c.width = w * dpr; c.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  mx = tx = w / 2; my = ty = h / 2;

  window.addEventListener('resize', function () { resize(); if (!loopt) teken(); });
  window.addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; });
  window.addEventListener('touchmove', function (e) {
    if (e.touches[0]) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }
  }, { passive: true });

  function knop() {
    if (toggle) toggle.textContent = 'Animatie: ' + (on ? 'aan' : 'uit');
  }
  if (toggle) toggle.addEventListener('click', function () {
    on = !on;
    try { localStorage.setItem(KEY, on ? 'aan' : 'uit'); } catch (e) {}
    knop();
    if (on && !loopt) frame();
  });
  knop();

  // Staat de animatie uit, dan stopt het rekenwerk helemaal.
  function frame() {
    loopt = on;
    if (!on) return;
    t += 16;
    mx += (tx - mx) * 0.08;
    my += (ty - my) * 0.08;
    teken();
    requestAnimationFrame(frame);
  }

  function teken() {
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < N; i++) {
      var base = h * (0.03 + 0.94 * i / (N - 1));
      var pts = [];
      for (var x = 0; x <= w + STEP; x += STEP) {
        var dx = x - mx, dy = base - my;
        var f = Math.exp(-(dx * dx + dy * dy) / (2 * R * R));
        var y = base + Math.sin(x * 0.004 + t * 0.0006 + i * 0.4) * 12 - dy * f * 0.6;
        pts.push([x, y, f]);
      }
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(190,190,205,0.11)';
      for (var k = 0; k < pts.length; k++) {
        if (k) ctx.lineTo(pts[k][0], pts[k][1]); else ctx.moveTo(pts[k][0], pts[k][1]);
      }
      ctx.stroke();
      ctx.lineWidth = 1.5;
      for (var j = 1; j < pts.length; j++) {
        var g = pts[j][2];
        if (g < 0.06) continue;
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(212,255,58,' + (g * 0.85).toFixed(3) + ')';
        ctx.moveTo(pts[j - 1][0], pts[j - 1][1]);
        ctx.lineTo(pts[j][0], pts[j][1]);
        ctx.stroke();
      }
    }
  }
  teken();
  frame();
})();
