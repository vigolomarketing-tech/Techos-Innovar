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
      '<img decoding="async" src="' + g.src + '" alt="' + g.titulo + '"' + (i > 1 ? ' loading="lazy"' : '') + '><span class="cap-t">' + g.titulo + '</span><span class="go">' + WA + '</span></a>';
  }).join('');
  var cards = [].slice.call(flow.children), pos = [], cw = 0, ticking = false;
  function measure() { cw = cards[0].offsetWidth - 16; pos = cards.map(function (c) { return c.offsetLeft + c.offsetWidth / 2; }); coverflow(); }
  function coverflow() {
    ticking = false;
    var mid = flow.scrollLeft + flow.clientWidth / 2;
    for (var i = 0; i < cards.length; i++) {
      var d = (pos[i] - mid) / cw, a = Math.abs(d);
      if (a > 2.6) { if (cards[i]._h !== 1) { cards[i].style.transform = 'translateZ(0)'; cards[i]._h = 1; } continue; }
      cards[i]._h = 0;
      cards[i].style.transform = 'translateZ(0) perspective(900px) rotateY(' + (-d * 24).toFixed(1) + 'deg) scale(' + (1 - Math.min(a, 2) * 0.12).toFixed(3) + ')';
    }
  }
  flow.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(coverflow); } }, { passive: true });
  window.addEventListener('resize', measure);
  var step = function (n) { flow.scrollBy({ left: n * cw, behavior: 'smooth' }); };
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

  // inclinación del techo con el dedo o el mouse; pausa cuando no se ve
  var scene = $('#scene'), roof = $('#roof'), tilt = $('#tilt'), k = 1, raf = 0;
  function setT(rx, ry) { tilt.style.transform = 'translateY(-120px) scale(' + k + ') rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)'; }
  var fit = function () { k = Math.min(1.15, scene.clientWidth / 430, scene.clientHeight / 330).toFixed(3); setT(-18, 0); };
  fit(); addEventListener('resize', fit);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    scene.addEventListener('pointermove', function (e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var r = scene.getBoundingClientRect();
        setT((-18 + ((e.clientY - r.top) / r.height - 0.5) * -22).toFixed(1), (((e.clientX - r.left) / r.width - 0.5) * 40).toFixed(1));
      });
    }, { passive: true });
    scene.addEventListener('pointerleave', function () { setT(-18, 0); });
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { roof.classList.toggle('paused', !en[0].isIntersecting); }).observe(scene);
  }
  document.addEventListener('visibilitychange', function () { roof.classList.toggle('paused', document.hidden); });

  // loader
  var off = function () { $('#loader').classList.add('off'); measure(); };
  addEventListener('load', function () { setTimeout(off, 350); });
  setTimeout(off, 2500);
  measure();
  addEventListener('load', measure);
})();
