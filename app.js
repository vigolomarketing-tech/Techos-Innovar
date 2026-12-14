(function () {
  var KEY = 'techosinnovar_cfg';
  var o = {};
  try { o = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  var C = JSON.parse(JSON.stringify(CONFIG));
  if (o.whatsapp) C.contacto.whatsapp = o.whatsapp;
  if (o.eslogan) C.negocio.eslogan = o.eslogan;
  if (o.servicios) C.servicios.forEach(function (s) { var m = o.servicios.find(function (x) { return x.id === s.id; }); if (m) { if (m.titulo) s.titulo = m.titulo; if (m.img) s.img = m.img; } });
  if (o.galeria && o.galeria.length) C.galeria = o.galeria;

  var $ = function (s) { return document.querySelector(s); };
  var wa = function (msg) { return 'https://wa.me/' + C.contacto.whatsapp + '?text=' + encodeURIComponent(msg); };
  var WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>';

  var ART = {
    galpon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"><path d="M4 26 32 10l28 16v28H4z"/><path d="M16 54V36h32v18M16 42h32M16 48h32"/></svg>',
    escalera: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"><path d="M6 56h14V44h14V32h14V20h10"/><path d="M6 56v-8M20 44v-8M34 32v-8M48 20v-8"/></svg>',
    zingueria: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"><path d="M6 18h44a8 8 0 0 1 8 8v4"/><path d="M6 18v8h44"/><path d="M58 30v18a4 4 0 0 1-4 4"/><path d="M50 26v26"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    regla: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 15 15 3l6 6L9 21z"/><path d="m7 11 2 2M10 8l2 2M13 5l2 2"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 3 3 5-6"/></svg>'
  };

  // textos y contacto
  $('#eslogan').textContent = C.negocio.eslogan;
  $('#zonaTxt').textContent = C.negocio.zona;
  $('#map').src = C.contacto.mapsEmbed;
  $('#mapsLink').href = C.contacto.mapsLink;
  $('#tel').href = 'tel:+' + C.contacto.whatsapp;
  $('#ig').href = C.contacto.instagram;
  $('#year').textContent = new Date().getFullYear();

  // cinta
  var items = C.cinta.map(function (t) { return '<span>' + t + '</span>'; }).join('');
  $('#cinta').innerHTML = items + items;

  // servicios
  $('#bento').innerHTML = C.servicios.map(function (s) {
    var msg = '¡Hola! Vi su web y quería pedir presupuesto para ' + s.msg + '.';
    var media = s.img ? '<img src="' + s.img + '" alt="' + s.titulo + '" loading="lazy">' : '<span class="art">' + ART[s.icono] + '</span>';
    return '<a class="tile ' + s.clase + (s.img ? '' : ' ico') + '" href="' + wa(msg) + '" target="_blank" rel="noopener" aria-label="Pedir presupuesto: ' + s.titulo + '">' +
      media + '<b>' + s.titulo + '</b><span class="go">' + WA + '</span></a>';
  }).join('');

  // trabajos
  var flow = $('#flow');
  flow.innerHTML = C.galeria.map(function (g, i) {
    var msg = '¡Hola! Vi en su web el trabajo "' + g.titulo + '" y quería pedir un presupuesto parecido.';
    return '<a class="card" href="' + wa(msg) + '" target="_blank" rel="noopener" aria-label="' + g.titulo + ': pedir presupuesto parecido">' +
      '<img src="' + g.src + '" alt="' + g.titulo + '"' + (i > 1 ? ' loading="lazy"' : '') + '><span class="cap-t">' + g.titulo + '</span><span class="go">' + WA + '</span></a>';
  }).join('');
  var cards = [].slice.call(flow.children);
  function coverflow() {
    var c = flow.getBoundingClientRect(), mid = c.left + c.width / 2;
    cards.forEach(function (el) {
      var r = el.getBoundingClientRect(), d = (r.left + r.width / 2 - mid) / r.width;
      var a = Math.min(Math.abs(d), 2);
      el.style.transform = 'rotateY(' + (-d * 28) + 'deg) scale(' + (1 - a * 0.13) + ')';
      el.style.opacity = 1 - a * 0.28;
      el.style.zIndex = 10 - Math.round(a * 3);
    });
  }
  flow.addEventListener('scroll', function () { requestAnimationFrame(coverflow); }, { passive: true });
  window.addEventListener('resize', coverflow);
  var step = function (n) { flow.scrollBy({ left: n * (cards[0].offsetWidth - 16), behavior: 'smooth' }); };
  $('#prev').onclick = function () { step(-1); };
  $('#next').onclick = function () { step(1); };

  // pasos
  $('#pasos').innerHTML = C.pasos.map(function (p, i) {
    return '<li><span class="dot">' + ART[p.icono] + '<span class="n">' + (i + 1) + '</span></span>' + p.texto + '</li>';
  }).join('');

  // botones de WhatsApp con mensaje precargado
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = wa(a.getAttribute('data-wa')); a.target = '_blank'; a.rel = 'noopener';
  });

  // inclinación del techo 3D con el dedo o el mouse
  var scene = $('#scene'), roof = $('#roof');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    scene.addEventListener('pointermove', function (e) {
      var r = scene.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      roof.style.setProperty('--rx', (-18 + y * -22) + 'deg');
      roof.style.setProperty('--ry', (x * 40) + 'deg');
    });
    scene.addEventListener('pointerleave', function () {
      roof.style.setProperty('--rx', '-18deg'); roof.style.setProperty('--ry', '0deg');
    });
  }
  var fit = function () { roof.style.setProperty('--k', Math.min(1.15, scene.clientWidth / 430, scene.clientHeight / 330)); };
  fit(); addEventListener('resize', fit);

  // loader
  var off = function () { $('#loader').classList.add('off'); coverflow(); };
  addEventListener('load', function () { setTimeout(off, 350); });
  setTimeout(off, 2500);
  coverflow();
})();
