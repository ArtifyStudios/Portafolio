/*
  Artify Studios · Diseño Visual Digital
  Comportamiento compartido por la página principal y la de proyectos:
  enlaces configurables, header, categorías, aparición al hacer scroll,
  contadores y formulario de contacto.
*/
(function () {
  'use strict';

  /* ======================================================================
     ENLACES DE TU SITIO
     Cambia aquí las direcciones. Se aplican a TODOS los enlaces de la web
     (header, botones y footer) que tengan data-link.
       projects    → página de proyectos de diseño
       basics      → página de Artify Basics
       development → página de Artify Development
       home        → página principal de diseño (la usan las páginas de proyectos)
       categories  → una página por categoría de proyectos
     Si dejas basics o development vacíos (''), el enlace queda como esté en el HTML.
     ====================================================================== */
  var LINKS = {
    projects: 'proyectos-diseno.html',
    basics: 'cursos.html',
    development: 'artify-development.html',
    home: 'diseño_visual.html',
    // una página por categoría de proyectos
    categories: {
      brand: 'proyectos-identidad.html',
      video: 'proyectos-video.html',
      ads: 'proyectos-publicidad.html',
      web: 'proyectos-web.html',
      posters: 'proyectos-posters.html',
      flyers: 'proyectos-folletos.html',
      games: 'proyectos-videojuegos.html'
    }
  };

  /* ======================================================================
     ENLACE "VER PROYECTO COMPLETO" DE CADA PROYECTO
     Pon aquí la dirección donde se ve el proyecto completo (Behance, Instagram,
     una página tuya…). Clave = categoría-número (el número es el de la tarjeta).
     Si dejas una vacía (''), el botón "Ver proyecto completo" no aparece.
     ====================================================================== */
  var PROJECT_LINKS = {
    'brand-1': '', 'brand-2': '', 'brand-3': '', 'brand-4': '', 'brand-5': '', 'brand-6': '',
    'video-1': '', 'video-2': '', 'video-3': '', 'video-4': '', 'video-5': '', 'video-6': '',
    'ads-1': '', 'ads-2': '', 'ads-3': '', 'ads-4': '', 'ads-5': '', 'ads-6': '',
    'web-1': '', 'web-2': '', 'web-3': '', 'web-4': '', 'web-5': '', 'web-6': '',
    'posters-1': '', 'posters-2': '', 'posters-3': '', 'posters-4': '', 'posters-5': '', 'posters-6': '',
    'flyers-1': '', 'flyers-2': '', 'flyers-3': '', 'flyers-4': '', 'flyers-5': '', 'flyers-6': '',
    'games-1': '', 'games-2': '', 'games-3': '', 'games-4': '', 'games-5': '', 'games-6': ''
  };

  var root = document.documentElement;
  var PAGE = document.body.getAttribute('data-page') || 'home';
  root.classList.add('js');

  /* ---------- aplicar enlaces ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-link]'), function (a) {
    a.setAttribute('data-anchor', a.getAttribute('href'));
    var url = LINKS[a.getAttribute('data-link')];
    if (url) { a.setAttribute('href', url + (a.getAttribute('data-hash') || '')); }
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-cat-link]'), function (a) {
    var url = LINKS.categories[a.getAttribute('data-cat-link')];
    if (url) { a.setAttribute('href', url + (a.getAttribute('data-hash') || '')); }
  });
  // en las páginas de proyectos, los anclajes del inicio apuntan a la página principal
  if (PAGE !== 'home') {
    Array.prototype.forEach.call(document.querySelectorAll('[data-home]'), function (a) {
      a.setAttribute('href', LINKS.home + a.getAttribute('data-home'));
    });
  }

  /* ---------- header: se estrecha al hacer scroll ---------- */
  var nav = document.querySelector('.nav-modern');
  function onScroll() { if (nav) { nav.classList.toggle('is-scrolled', window.scrollY > 50); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- menú móvil: se cierra al elegir una opción ---------- */
  var collapse = document.getElementById('navbarNav');
  Array.prototype.forEach.call(document.querySelectorAll('.nav-modern .nav-link, .nav-modern .nav-cta'), function (a) {
    a.addEventListener('click', function () {
      if (window.innerWidth < 992 && collapse && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(collapse, { toggle: false }).hide();
      }
    });
  });

  /* ---------- scroll suave a las secciones de esta página ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('a[href^="#"]'), function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) { return; }
      var t = document.querySelector(id);
      if (!t) { return; }
      e.preventDefault();
      var top = t.getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
  // "Inicio" / logo en la página principal
  Array.prototype.forEach.call(document.querySelectorAll('a[href="#home"]'), function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  });

  /* ---------- enlace activo del header ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-modern .nav-link'));
  if (PAGE === 'projects' || PAGE === 'category') {
    navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-link') === 'projects'); });
  } else {
    var secIds = ['about'];
    var setActive = function () {
      var y = window.scrollY + window.innerHeight * 0.35, cur = null;
      secIds.forEach(function (id) {
        var s = document.getElementById(id);
        if (s && s.offsetTop <= y) { cur = id; }
      });
      var contact = document.getElementById('contact');
      if (contact && contact.offsetTop <= y) { cur = null; }
      navLinks.forEach(function (a) {
        var anchor = a.getAttribute('data-anchor') || a.getAttribute('href');
        a.classList.toggle('active', !!cur && anchor === '#' + cur);
      });
    };
    window.addEventListener('scroll', setActive, { passive: true });
    setActive();
  }

  /* ---------- categorías de la página de proyectos ---------- */
  var filters = document.querySelectorAll('.filter');
  var cats = document.querySelectorAll('.cat-block');
  function showCat(f, scroll) {
    Array.prototype.forEach.call(filters, function (b) { b.classList.toggle('active', b.getAttribute('data-filter') === f); });
    Array.prototype.forEach.call(cats, function (c) {
      var show = f === 'all' || c.getAttribute('data-cat') === f;
      c.classList.toggle('is-hidden', !show);
      Array.prototype.forEach.call(c.querySelectorAll('.proj'), function (p) {
        p.classList.remove('pop');
        if (show) { void p.offsetWidth; p.classList.add('pop'); }
      });
      if (show) { Array.prototype.forEach.call(c.querySelectorAll('.rv'), function (r) { r.classList.add('in'); }); }
    });
    if (scroll) {
      var first = document.querySelector('.projects-page');
      if (first) { window.scrollTo({ top: first.getBoundingClientRect().top + window.pageYOffset - 150, behavior: 'smooth' }); }
    }
  }
  if (filters.length && cats.length) {
    Array.prototype.forEach.call(filters, function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        showCat(f, true);
        try { history.replaceState(null, '', f === 'all' ? location.pathname : '#' + f); } catch (e) {}
      });
    });
    var fromHash = function () {
      var h = (location.hash || '').replace('#', '');
      var ok = false;
      Array.prototype.forEach.call(filters, function (b) { if (b.getAttribute('data-filter') === h) { ok = true; } });
      showCat(ok ? h : 'all', ok);
    };
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }


  /* ---------- ventana de más información (páginas de categoría) ---------- */
  var modal = document.getElementById('projModal');
  if (modal) {
    var pmClose = document.getElementById('pmClose');
    var pmCover = document.getElementById('pmCover');
    var pmFull = document.getElementById('pmFull');
    var lastFocus = null, currentCard = null;

    var fillModal = function (card) {
      document.getElementById('pmCat').textContent = card.querySelector('.proj-cat').textContent;
      document.getElementById('pmTitle').textContent = card.querySelector('h3').textContent;
      document.getElementById('pmDesc').textContent = card.querySelector('.proj-over p').textContent;
    };
    var openProject = function (card, fromHash) {
      if (!card) { return; }
      currentCard = card;
      var cover = card.querySelector('.proj-cover');
      var clone = cover.cloneNode(true);
      var over = clone.querySelector('.proj-over');
      if (over) { over.parentNode.removeChild(over); }
      var g = (cover.className.match(/\bg\d\b/) || [''])[0];
      pmCover.className = 'pm-cover ' + g;
      pmCover.innerHTML = clone.innerHTML;
      fillModal(card);
      var url = PROJECT_LINKS[card.getAttribute('data-project')];
      if (url) { pmFull.setAttribute('href', url); pmFull.hidden = false; } else { pmFull.hidden = true; }
      lastFocus = document.activeElement;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('pm-open');
      setTimeout(function () { pmClose.focus(); }, 60);
      if (!fromHash && card.id) { try { history.replaceState(null, '', '#' + card.id); } catch (e) {} }
    };
    var closeProject = function () {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('pm-open');
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
      if (lastFocus && lastFocus.focus) { lastFocus.focus(); }
    };
    var fromHashModal = function () {
      var h = (location.hash || '').replace('#', '');
      if (/^proyecto-\d+$/.test(h)) { openProject(document.getElementById(h), true); }
    };

    Array.prototype.forEach.call(document.querySelectorAll('.proj-more'), function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        openProject(a.closest('.proj'), false);
      });
    });
    // si cambia el idioma con la ventana abierta, se actualiza el texto
    document.addEventListener('artify:langchange', function () { if (currentCard && modal.classList.contains('open')) { fillModal(currentCard); } });
    pmClose.addEventListener('click', closeProject);
    modal.addEventListener('click', function (e) { if (e.target === modal) { closeProject(); } });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('open')) { closeProject(); }
    });
    window.addEventListener('hashchange', fromHashModal);
    // al entrar con #proyecto-N se espera a que termine el esqueleto de carga y el idioma
    if (root.hasAttribute('data-sk')) { document.addEventListener('artify:ready', fromHashModal, { once: true }); }
    else { fromHashModal(); }
  }

  /* ---------- aparición al hacer scroll ---------- */
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    Array.prototype.forEach.call(rv, function (el, i) {
      el.style.transitionDelay = ((i % 4) * 70) + 'ms';
      io.observe(el);
    });
  } else {
    Array.prototype.forEach.call(rv, function (el) { el.classList.add('in'); });
  }

  /* ---------- contadores (si la página los tiene) ---------- */
  var counters = document.querySelectorAll('[data-count]');
  function runCounter(el) {
    var end = parseInt(el.getAttribute('data-count'), 10) || 0;
    var pre = el.getAttribute('data-prefix') || '';
    var t0 = null, dur = 1400;
    function step(ts) {
      if (t0 === null) { t0 = ts; }
      var p = Math.min((ts - t0) / dur, 1);
      el.textContent = pre + Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) { requestAnimationFrame(step); }
    }
    requestAnimationFrame(step);
  }
  if (counters.length && 'IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { runCounter(en.target); co.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    Array.prototype.forEach.call(counters, function (el) { co.observe(el); });
  }

  /* ---------- contacto: entrada animada y envío real con Netlify Forms ---------- */
  (function () {
    var sec = document.getElementById('contact');
    var form = sec && sec.querySelector('.ct-form');
    if (!form) { return; }
    var T = function (s) { return window.ArtifyI18n ? window.ArtifyI18n.t(s) : s; };
    var done = sec.querySelector('.ct-done'), err = form.querySelector('.ct-err');
    var btn = form.querySelector('.ct-send'), btnTxt = btn.querySelector('.ct-send-txt');

    if ('IntersectionObserver' in window) {
      sec.classList.add('ct-ready');
      var cio = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { sec.classList.add('ct-in'); cio.disconnect(); }
      }, { threshold: 0.2 });
      cio.observe(sec);
    }
    function fail(msg, field) {
      err.textContent = T(msg); err.hidden = false;
      if (field) { field.classList.add('is-bad'); field.focus(); }
    }
    form.addEventListener('input', function (ev) { if (ev.target.classList) { ev.target.classList.remove('is-bad'); } err.hidden = true; });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('#name'), email = form.querySelector('#email'), msg = form.querySelector('#message');
      if (!name.value.trim()) { return fail('Escribe tu nombre.', name); }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { return fail('Escribe un email válido.', email); }
      if (msg.value.trim().length < 10) { return fail('Cuéntame un poco sobre tu proyecto.', msg); }
      btn.disabled = true; btn.classList.add('is-busy'); btnTxt.textContent = T('Enviando…');
      fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() })
        .then(function (r) { if (!r.ok) { throw new Error(r.status); } form.reset(); form.hidden = true; done.hidden = false; done.focus(); })
        .catch(function () { fail('No se pudo enviar. Revisa tu conexión o escríbeme por WhatsApp.'); })
        .then(function () { btn.disabled = false; btn.classList.remove('is-busy'); btnTxt.textContent = T('Enviar Mensaje'); });
    });
    sec.querySelector('.ct-again').addEventListener('click', function () {
      done.hidden = true; form.hidden = false; form.querySelector('#name').focus();
    });
  })();
})();
