/*
  Artify Studios · Decoración navideña del index
  - Se activa sola cada diciembre (del 1 al 31) según la fecha del visitante.
    El 1 de enero la página vuelve a verse normal, sin tocar nada.
  - Para probarla fuera de diciembre:  index.html?navidad=1   (y  ?navidad=0  para apagarla).
  - Todo el diseño vive en style/navidad.css y solo se aplica con la clase html.xmas.
  Debe cargarse en el <head>, ANTES de i18n.js.
*/
(function () {
  'use strict';
  var root = document.documentElement;
  var now = new Date();
  var on = now.getMonth() === 11;                       // 11 = diciembre
  try {
    var q = new URLSearchParams(location.search).get('navidad');
    if (q === '1') { on = true; } else if (q === '0') { on = false; }
  } catch (e) {}
  if (!on) { return; }
  root.classList.add('xmas');

  // traducciones del mensaje (no pisan las existentes)
  var X = window.ARTIFY_I18N_EXTRA = window.ARTIFY_I18N_EXTRA || {};
  var K = ['Felices fiestas', 'Artify Studios te desea una feliz Navidad y un próspero año nuevo.', 'Cerrar mensaje'];
  var T = {
    en: ['Happy holidays', 'Artify Studios wishes you a Merry Christmas and a prosperous new year.', 'Close message'],
    fr: ['Joyeuses fêtes', 'Artify Studios vous souhaite un joyeux Noël et une prospère nouvelle année.', 'Fermer le message'],
    pt: ['Boas festas', 'A Artify Studios deseja um Feliz Natal e um próspero ano novo.', 'Fechar mensagem'],
    zh: ['节日快乐', 'Artify Studios 祝您圣诞快乐，新年兴旺。', '关闭消息'],
    ja: ['楽しいホリデーを', 'Artify Studios より、メリークリスマスと素晴らしい新年をお祈りします。', 'メッセージを閉じる']
  };
  for (var c in T) {
    if (!T.hasOwnProperty(c)) { continue; }
    X[c] = X[c] || {};
    for (var i = 0; i < K.length; i++) { if (!X[c].hasOwnProperty(K[i])) { X[c][K[i]] = T[c][i]; } }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var body = document.body;

    // ---- Luces en el borde superior
    var lights = document.createElement('div');
    lights.className = 'xm-lights';
    lights.setAttribute('aria-hidden', 'true');
    lights.innerHTML = '<i class="xm-a"></i><i class="xm-b"></i>';
    body.appendChild(lights);

    // ---- Nieve
    var cv = !still ? document.createElement('canvas') : null;
    var ctx = cv && cv.getContext ? cv.getContext('2d') : null;
    if (cv && ctx) {
      cv.className = 'xm-snow';
      cv.setAttribute('aria-hidden', 'true');
      body.appendChild(cv);
      var W = 0, H = 0, dpr = 1, flakes = [];
      function make(initial) {
        var r = Math.random() * 2.4 + .8;
        return { x: Math.random() * W, y: initial ? Math.random() * H : -10, r: r, v: r * .22 + .25, ph: Math.random() * 6.28, sw: Math.random() * .6 + .2, o: Math.random() * .5 + .35 };
      }
      function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = window.innerWidth; H = window.innerHeight;
        cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
        cv.style.width = W + 'px'; cv.style.height = H + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var n = Math.max(30, Math.min(110, Math.round(W / 14)));
        while (flakes.length < n) { flakes.push(make(true)); }
        flakes.length = n;
      }
      resize();
      window.addEventListener('resize', resize);
      var raf = 0, t0 = performance.now();
      function frame(now) {
        raf = 0;
        var dt = Math.min(40, now - t0) / 16.7; t0 = now;
        ctx.clearRect(0, 0, W, H);
        for (var k = 0; k < flakes.length; k++) {
          var f = flakes[k];
          f.y += f.v * dt;
          f.ph += .012 * dt;
          f.x += Math.sin(f.ph) * f.sw * dt;
          if (f.y > H + 10) { flakes[k] = f = make(false); }
          if (f.x < -10) { f.x = W + 10; } else if (f.x > W + 10) { f.x = -10; }
          ctx.beginPath();
          ctx.fillStyle = 'rgba(255,255,255,' + f.o + ')';
          ctx.arc(f.x, f.y, f.r, 0, 6.2832);
          ctx.fill();
        }
        if (!document.hidden) { raf = requestAnimationFrame(frame); }
      }
      function run() { if (!raf) { t0 = performance.now(); raf = requestAnimationFrame(frame); } }
      document.addEventListener('visibilitychange', function () { if (!document.hidden) { run(); } });
      run();
    }

    // ---- Mensaje de felicitación (una vez por visita, se puede cerrar)
    var seen = false;
    try { seen = sessionStorage.getItem('artify-xmas-toast') === '1'; } catch (e) {}
    if (!seen) {
      var toast = document.createElement('div');
      toast.className = 'xm-toast';
      toast.setAttribute('role', 'status');
      toast.innerHTML =
        '<span class="xm-toast__ico" aria-hidden="true">🎄</span>' +
        '<div class="xm-toast__txt"><strong>Felices fiestas</strong><span>Artify Studios te desea una feliz Navidad y un próspero año nuevo.</span></div>' +
        '<button type="button" class="xm-toast__x" aria-label="Cerrar mensaje"><i class="bi bi-x-lg" aria-hidden="true"></i></button>';
      body.appendChild(toast);
      function close() {
        toast.classList.remove('is-in');
        try { sessionStorage.setItem('artify-xmas-toast', '1'); } catch (e) {}
        setTimeout(function () { if (toast.parentNode) { toast.parentNode.removeChild(toast); } }, 500);
      }
      toast.querySelector('.xm-toast__x').addEventListener('click', close);
      setTimeout(function () { toast.classList.add('is-in'); }, 1800);
      setTimeout(close, 18000);
    }
  });
})();
