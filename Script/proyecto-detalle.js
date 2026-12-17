/* =====================================================================
   Artify Studios · Detalle de proyecto
   ---------------------------------------------------------------------
   Este archivo hace dos cosas:
   1) En las páginas de categoría (proyectos-*.html): al dar clic en
      "Ver más información" (o en la tarjeta) lleva a
      proyecto-detalle.html?id=brand-1  en vez de abrir la ventana flotante.
   2) En proyecto-detalle.html: dibuja la página completa del proyecto.

   GALERÍA: las imágenes NO se ponen aquí, se ponen en proyecto-detalle.html
   (bloques <template data-gallery="brand-1"> al final del archivo).

   CÓMO PERSONALIZAR UN PROYECTO: agrega una entrada en OVERRIDES con el id
   del proyecto (brand-1, video-2, web-3, ...). Todo es opcional.
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- 1) Datos por categoría (valores por defecto) ---------- */
  var CATS = {
    brand: {
      name: 'Identidad de marca', icon: 'bi-vector-pen', symbol: 'art-brand', grad: 'g1', page: 'proyectos-identidad.html',
      desc: 'Identidad completa: logotipo, paleta y tipografía para que la marca se reconozca en cualquier formato.',
      software: ['Illustrator', 'Photoshop'],
      includes: ['Logotipo', 'Paleta de color', 'Tipografía', 'Manual de marca'],
      formats: 'Vectorial (AI, SVG, PDF) y PNG',
      points: ['Logotipo pensado para funcionar en tamaños grandes y pequeños', 'Paleta y tipografías definidas para mantener coherencia', 'Manual de marca con reglas de uso claras'],
      flow: [['bi-pencil-square', 'Brief e investigación'], ['bi-vector-pen', 'Bocetos y conceptos'], ['bi-palette', 'Diseño del sistema'], ['bi-box-seam', 'Manual y entrega']]
    },
    video: {
      name: 'Edición de video', icon: 'bi-film', symbol: 'art-video', grad: 'g2', page: 'proyectos-video.html',
      desc: 'Edición con ritmo, color y sonido cuidados para contar mejor cada historia.',
      software: ['Premiere Pro', 'After Effects'],
      includes: ['Edición y ritmo', 'Corrección de color', 'Motion graphics', 'Audio y mezcla'],
      formats: 'MP4 (H.264) en varias resoluciones',
      points: ['Ritmo de edición pensado para sostener la atención', 'Corrección y etalonaje de color coherente', 'Gráficos animados y mezcla de audio integrados'],
      flow: [['bi-collection-play', 'Material y guion'], ['bi-scissors', 'Montaje'], ['bi-palette', 'Color, motion y audio'], ['bi-box-seam', 'Exportación']]
    },
    ads: {
      name: 'Publicidad', icon: 'bi-megaphone', symbol: 'art-ads', grad: 'g3', page: 'proyectos-publicidad.html',
      desc: 'Piezas publicitarias con un concepto claro que comunican y se recuerdan.',
      software: ['Photoshop', 'Illustrator'],
      includes: ['Concepto creativo', 'Piezas para redes', 'Anuncios digitales', 'Versiones por formato'],
      formats: 'JPG/PNG optimizados por plataforma',
      points: ['Concepto creativo alineado con el objetivo de la campaña', 'Jerarquía visual que prioriza el mensaje', 'Adaptaciones para cada formato y plataforma'],
      flow: [['bi-bullseye', 'Objetivo y público'], ['bi-lightbulb', 'Concepto creativo'], ['bi-palette', 'Diseño de piezas'], ['bi-box-seam', 'Adaptación y entrega']]
    },
    web: {
      name: 'Diseño web', icon: 'bi-window-stack', symbol: 'art-web', grad: 'g4', page: 'proyectos-web.html',
      desc: 'Interfaces claras y atractivas, pensadas para verse bien en cualquier pantalla.',
      software: ['Figma', 'HTML/CSS/JS'],
      includes: ['Diseño de interfaz', 'Versión móvil', 'Prototipo', 'Desarrollo web'],
      formats: 'Sitio web responsive y archivos de diseño',
      points: ['Interfaz limpia con jerarquía y navegación claras', 'Diseño adaptable a móvil, tablet y escritorio', 'Prototipo y desarrollo cuidando la experiencia de usuario'],
      flow: [['bi-diagram-3', 'Estructura y wireframes'], ['bi-window-stack', 'Diseño de interfaz'], ['bi-code-slash', 'Desarrollo'], ['bi-rocket-takeoff', 'Pruebas y publicación']]
    },
    posters: {
      name: 'Pósters', icon: 'bi-file-earmark-image', symbol: 'art-poster', grad: 'g5', page: 'proyectos-posters.html',
      desc: 'Pósters con composición fuerte y personalidad propia.',
      software: ['Illustrator', 'Photoshop'],
      includes: ['Composición', 'Tipografía', 'Ilustración', 'Archivo para imprimir'],
      formats: 'PDF listo para imprimir y JPG',
      points: ['Composición que guía la mirada desde el primer vistazo', 'Tipografía e ilustración integradas en una sola idea', 'Archivo preparado para impresión'],
      flow: [['bi-search', 'Referencias'], ['bi-vector-pen', 'Bocetos'], ['bi-palette', 'Arte final'], ['bi-printer', 'Archivo de impresión']]
    },
    flyers: {
      name: 'Folletos', icon: 'bi-journal-text', symbol: 'art-flyer', grad: 'g6', page: 'proyectos-folletos.html',
      desc: 'Folletos ordenados y legibles que presentan la información con estilo.',
      software: ['Illustrator', 'Photoshop'],
      includes: ['Diseño frente y reverso', 'Textos y jerarquía', 'Archivo para imprimir', 'Versión digital'],
      formats: 'PDF para imprimir y versión digital',
      points: ['Jerarquía de textos pensada para leer rápido', 'Diseño por ambas caras con una sola línea visual', 'Entrega en versión impresa y digital'],
      flow: [['bi-list-check', 'Contenido'], ['bi-grid-1x2', 'Maquetación'], ['bi-palette', 'Diseño final'], ['bi-printer', 'Impresión y entrega']]
    },
    games: {
      name: 'Creación de videojuegos', icon: 'bi-controller', symbol: 'art-game', grad: 'g7', page: 'proyectos-videojuegos.html',
      desc: 'Juegos con arte propio, personajes, escenarios e interfaz pensados para jugar.',
      software: ['Unity', 'Blender'],
      includes: ['Concepto y arte', 'Personajes y escenarios', 'Interfaz (UI)', 'Jugabilidad'],
      formats: 'Build jugable y recursos del juego',
      points: ['Dirección de arte coherente en personajes y escenarios', 'Interfaz clara que no estorba la jugabilidad', 'Mecánicas probadas y ajustadas en juego'],
      flow: [['bi-lightbulb', 'Concepto'], ['bi-brush', 'Arte y recursos'], ['bi-joystick', 'Prototipo jugable'], ['bi-rocket-takeoff', 'Pulido y entrega']]
    }
  };

  /* ---------- 2) Cambios por proyecto (opcional) ----------
     Ejemplo (copia este bloque dentro de OVERRIDES y edítalo):
     'brand-1': {
        title: 'Café El Bosque',
        desc: 'Descripción larga del proyecto...',
        software: ['Illustrator', 'Photoshop'],
        includes: ['Logotipo', 'Manual de marca'],
        formats: 'PDF y SVG',
        points: ['Punto 1', 'Punto 2', 'Punto 3'],
        extra: [['Año', '2026'], ['Cliente', 'Café El Bosque']],   // filas extra en la ficha técnica
        date: '2026-09-12',          // fecha que sale bajo la galería (AAAA-MM-DD). Si falta, se usa la fila 'Fecha' de extra
        link: 'https://www.artstation.com/juancit0w',
        linkLabel: 'Ver en ArtStation'
     }
  ---------------------------------------------------------------- */
  var OVERRIDES = {
    'brand-1': {
      title: 'Café El Bosque',
      desc: 'Manual de marca para Café El Bosque, café de especialidad de Génova, Quindío. Define la identidad verbal (nombre, significado, tono y slogan) y la identidad visual: logotipo caligráfico con su retícula, paleta en café oscuro, beige y rojo vino tinto, tipografías y aplicaciones en empaque y uniformes.',
      includes: ['Fundamentos estratégicos', 'Identidad verbal', 'Logotipo y retícula', 'Paleta de color', 'Tipografía', 'Aplicaciones'],
      formats: 'Presentación Mini Manual de marca',
      points: [
        'Identidad verbal con tono cercano, sostenible, experto y sensorial',
        'Logotipo con retícula de construcción y reglas de uso',
        'Aplicaciones en empaque, delantal, camisa y vaso'
      ],
      extra: [['Paleta', 'Café oscuro, beige, rojo vino tinto y café claro'], ['Fecha', '12/09/2026']]
    },
    'brand-2': {
      title: 'INFUCIO',
      desc: 'Manual de marca para INFUCIO, una marca de café premium. Reúne el lenguaje corporativo (paletas, tipografías y estilo de imágenes) y los elementos de identidad: logotipo serif con isotipo de grano, dorado sobre negro, papelería y aplicaciones en mock-ups.',
      includes: ['Lenguaje corporativo', 'Paleta de color', 'Estilo tipográfico', 'Look & Feel', 'Papelería', 'Mock-ups'],
      formats: 'Presentación Mini Manual de marca',
      points: [
        'Paleta de marca dorada sobre negro, más seis tonos de servicios (de Vainilla a Expreso)',
        'Dos tipografías: DreamAvenue como primaria y Raleway como secundaria',
        'Aplicaciones en tarjetas, membrete, sobre, caja, vaso térmico, camisa, letrero y valla'
      ],
      extra: [['Paleta', 'Dorado, negro y tonos café'], ['Fecha', '01/04/2026']]
    },
    'brand-3': {
      title: 'LAESCO Entertainment & Resort',
      desc: 'Mini manual de marca para LAESCO Entertainment & Resort. Presenta el logotipo con su isotipo de cuernos en varias versiones (principal, solo isotipo, horizontal y vertical), las paletas principal y secundaria, la tipografía y aplicaciones en papelería, vasos, cuero grabado y fachada.',
      includes: ['Logotipo y versiones', 'Paleta principal y secundaria', 'Tipografía', 'Papelería', 'Mock-ups'],
      formats: 'Presentación Mini Manual de marca',
      points: [
        'Versiones en color, negativo, blanco y negro y solo contorno',
        'Paleta principal en rojos, blanco y negro, con secundarios ámbar, azul noche y bronce',
        'Aplicaciones en membrete, carpeta, tarjetas, vasos, individual de mesa y letrero'
      ],
      extra: [['Tipografías', 'Montserrat Bold y Montserrat Light'], ['Fecha', '14/11/2023']]
    }
  };

  function parse(id) {
    var m = /^([a-z]+)-(\d+)$/.exec(id || '');
    if (!m || !CATS[m[1]]) return null;
    var c = CATS[m[1]], o = OVERRIDES[id] || {};
    return {
      id: id, key: m[1], cat: c,
      title: o.title || ('Proyecto ' + m[2]),
      desc: o.desc || c.desc,
      software: o.software || c.software,
      includes: o.includes || c.includes,
      formats: o.formats || c.formats,
      points: o.points || c.points,
      extra: o.extra || [],
      date: parseDate(o.date, o.extra),
      link: o.link || '', linkLabel: o.linkLabel || 'Ver proyecto completo'
    };
  }


  /* ---------- Galería: las imágenes se escriben en proyecto-detalle.html ----------
     Busca <template data-gallery="brand-1"> con <img src alt> y devuelve la lista. */
  function getGallery(id) {
    var tpl = document.querySelector('template[data-gallery="' + id + '"]');
    if (!tpl) return [];
    var out = [];
    tpl.content.querySelectorAll('img').forEach(function (img) {
      var src = img.getAttribute('src');
      if (src) out.push({ src: src, alt: img.getAttribute('alt') || '' });
    });
    return out;
  }

  /* ---------- Portada: se escribe en proyecto-detalle.html (<template id="portadas">) ---------- */
  function getCover(id) {
    var tpl = document.getElementById('portadas');
    var img = tpl && tpl.content.querySelector('img[data-id="' + id + '"]');
    var src = img && (img.getAttribute('src') || '').trim();
    return src || 'img/Proyectos/' + id + '.webp';
  }

  /* Visor ampliado (lightbox) */
  function openLightbox(items, start) {
    var i = start, box = document.createElement('div');
    box.className = 'pd-lb';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Galería del proyecto');
    box.innerHTML =
      '<button type="button" class="pd-lb-close" aria-label="Cerrar"><i class="bi bi-x-lg"></i></button>' +
      '<button type="button" class="pd-lb-nav pd-lb-prev" aria-label="Anterior"><i class="bi bi-chevron-left"></i></button>' +
      '<figure class="pd-lb-fig"><img alt=""><figcaption></figcaption></figure>' +
      '<button type="button" class="pd-lb-nav pd-lb-next" aria-label="Siguiente"><i class="bi bi-chevron-right"></i></button>';
    document.body.appendChild(box);
    document.body.classList.add('pd-lb-open');
    var img = box.querySelector('img'), cap = box.querySelector('figcaption');

    function show(n) {
      i = (n + items.length) % items.length;
      img.src = items[i].src;
      img.alt = items[i].alt;
      cap.textContent = (items[i].alt ? items[i].alt + ' · ' : '') + (i + 1) + ' / ' + items.length;
    }
    function close() {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('pd-lb-open');
      box.remove();
    }
    function onKey(e) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(i - 1);
      else if (e.key === 'ArrowRight') show(i + 1);
    }
    box.addEventListener('click', function (e) {
      if (e.target.closest('.pd-lb-close') || e.target === box) close();
      else if (e.target.closest('.pd-lb-prev')) show(i - 1);
      else if (e.target.closest('.pd-lb-next')) show(i + 1);
    });
    document.addEventListener('keydown', onKey);
    if (items.length < 2) box.classList.add('pd-lb-single');
    show(i);
    box.querySelector('.pd-lb-close').focus();
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- Fecha y derechos de autor (bajo la galería) ----------
     La fecha sale de `date: 'AAAA-MM-DD'` en OVERRIDES; si no existe, se toma la fila
     ['Fecha', 'DD/MM/AAAA'] de `extra`. Sin ninguna de las dos, solo se muestran los derechos. */
  function parseDate(iso, extra) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) {
      var row = (extra || []).filter(function (r) { return r[0] === 'Fecha'; })[0];
      var d = row && /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(row[1]).trim());
      m = d && [0, d[3], d[2], d[1]];
    }
    if (!m) return null;
    var dt = new Date(+m[1], +m[2] - 1, +m[3]);
    return isNaN(dt) ? null : dt;
  }
  function fmtDate(dt) {
    var lang = (window.ArtifyI18n && window.ArtifyI18n.lang) || 'es';
    try { return new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long', year: 'numeric' }).format(dt); }
    catch (e) { return dt.toLocaleDateString(); }
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function creditsHtml(date) {
    var year = date ? date.getFullYear() : new Date().getFullYear();
    return '<section class="pd-credits" aria-label="Fecha y derechos de autor">' +
      (date ? '<p class="pd-credits-date"><time datetime="' + date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) + '" data-no-i18n>' + esc(fmtDate(date)) + '</time></p>' : '') +
      '<p class="pd-credits-copy">&copy; ' + year + ' Artify Studios. Obra protegida por las leyes de derechos de autor de Colombia.</p>' +
    '</section>';
  }

  /* ---------- 3) Páginas de categoría: ir a la página del proyecto ---------- */
  var isDetail = document.documentElement.getAttribute('data-detail') === '1';
  if (!isDetail) {
    document.addEventListener('click', function (e) {
      var card = e.target.closest && e.target.closest('.proj[data-project]');
      if (!card) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      location.href = 'proyecto-detalle.html?id=' + encodeURIComponent(card.getAttribute('data-project'));
    }, true);
    return;
  }

  /* ---------- 4) Página de detalle ---------- */
  function render() {
    var root = document.getElementById('pdRoot');
    var id = new URLSearchParams(location.search).get('id');
    var p = parse(id);

    if (!p) {
      root.innerHTML = '<div class="pd-wrap"><div class="pd-missing"><h1>Proyecto no encontrado</h1>' +
        '<p>Este proyecto no existe o el enlace está incompleto.</p>' +
        '<a class="btn-solid" href="proyectos-diseno.html">Ver todos los proyectos <i class="bi bi-arrow-right"></i></a></div></div>';
      return;
    }

    document.title = p.title + ' - ' + p.cat.name + ' - Artify Studios';

    var chips = p.software.map(function (s) { return '<span class="pd-chip">' + esc(s) + '</span>'; }).join('');
    var rows = [
      ['bi-tag', 'Categoría', esc(p.cat.name)],
      ['bi-tools', 'Software', '<div class="pd-chips">' + chips + '</div>'],
      ['bi-box-seam', 'Entregables', esc(p.includes.join(', '))],
      ['bi-file-earmark-richtext', 'Formatos', esc(p.formats)]
    ];
    p.extra.forEach(function (r) { rows.push(['bi-info-circle', esc(r[0]), esc(r[1])]); });

    var ficha = rows.map(function (r) {
      return '<li class="pd-row"><span class="pd-row-ico"><i class="bi ' + r[0] + '"></i></span>' +
        '<div><span class="pd-row-label">' + r[1] + '</span><div class="pd-row-val">' + r[2] + '</div></div></li>';
    }).join('');

    var points = p.points.map(function (t) {
      return '<li><i class="bi bi-check-circle-fill"></i><span>' + esc(t) + '</span></li>';
    }).join('');

    var flow = p.cat.flow.map(function (s) {
      return '<div class="pd-step"><span class="pd-step-ico"><i class="bi ' + s[0] + '"></i></span><h3>' + esc(s[1]) + '</h3></div>';
    }).join('');

    var gallery = getGallery(p.id);
    var galleryHtml = gallery.length
      ? '<section class="pd-gallery"><h2>Galería</h2><div class="pd-gal-grid">' +
          gallery.map(function (g, n) {
            return '<button type="button" class="pd-gal-item" data-i="' + n + '" aria-label="Ampliar imagen ' + (n + 1) + (g.alt ? ': ' + esc(g.alt) : '') + '">' +
              '<img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '" loading="lazy" onerror="this.closest(\'.pd-gal-item\').remove()">' +
              '</button>';
          }).join('') +
        '</div></section>'
      : '';

    var full = p.link
      ? '<a class="pd-btn pd-btn-solid" href="' + esc(p.link) + '" target="_blank" rel="noopener"><i class="bi bi-palette"></i> ' + esc(p.linkLabel) + '</a>'
      : '';

    root.innerHTML =
      '<div class="pd-wrap">' +
        '<nav class="pd-crumbs" aria-label="Ruta de navegación">' +
          '<a href="proyectos-diseno.html">Proyectos</a><span>/</span>' +
          '<a href="' + p.cat.page + '">' + esc(p.cat.name) + '</a><span>/</span>' +
          '<strong>' + esc(p.title) + '</strong>' +
        '</nav>' +
        '<span class="pd-badge">' + esc(p.cat.name) + '</span>' +
        '<h1 class="pd-title">' + esc(p.title) + '</h1>' +
        '<div class="pd-grid">' +
          '<div class="pd-main">' +
            '<div class="pd-media"><div class="proj-cover ' + p.cat.grad + '">' +
              '<svg viewBox="0 0 400 260" aria-hidden="true"><use href="#' + p.cat.symbol + '"/></svg>' +
              '<img class="proj-img" src="' + esc(getCover(p.id)) + '" alt="' + esc(p.title) + '" onerror="this.remove()">' +
            '</div></div>' +
            '<h2 class="pd-h2">Sobre este proyecto</h2>' +
            '<p class="pd-text">' + esc(p.desc) + '</p>' +
            '<h2 class="pd-h2">Qué incluye</h2>' +
            '<ul class="pd-includes">' + p.includes.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>' +
            '<h2 class="pd-h2">Puntos clave</h2>' +
            '<ul class="pd-points">' + points + '</ul>' +
          '</div>' +
          '<aside class="pd-side"><div class="pd-card">' +
            '<h2 class="pd-card-title">Ficha técnica</h2>' +
            '<ul class="pd-rows">' + ficha + '</ul>' +
            '<div class="pd-actions">' + full +
              '<a class="pd-btn pd-btn-ghost" href="diseño_visual.html#contact" data-home="#contact"><i class="bi bi-chat-dots"></i> Cotizar algo similar</a>' +
            '</div>' +
          '</div></aside>' +
        '</div>' +
        galleryHtml +
        creditsHtml(p.date) +
        '<section class="pd-flow"><h2>Flujo de trabajo</h2><div class="pd-steps">' + flow + '</div></section>' +
      '</div>';

    root.querySelectorAll('.pd-gal-item').forEach(function (b) {
      b.addEventListener('click', function () { openLightbox(gallery, +b.getAttribute('data-i')); });
    });
  }

  render();

  document.addEventListener('artify:langchange', function () {
    var p = parse(new URLSearchParams(location.search).get('id'));
    var t = p && p.date && document.querySelector('.pd-credits time');
    if (t) t.textContent = fmtDate(p.date);
  });
})();
