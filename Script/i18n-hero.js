/*
  Artify Studios · Traducciones de los controles nuevos del hero (en · fr · pt · zh · ja)
  - Se carga ANTES de i18n.js y suma sus textos a window.ARTIFY_I18N_EXTRA
    (i18n.js los mezcla con cada idioma sin pisar lo que ya exista).
*/
(function () {
  'use strict';
  var T = {
    'Pausar presentación':      { en: 'Pause slideshow',  fr: 'Mettre le diaporama en pause', pt: 'Pausar apresentação', zh: '暂停轮播',   ja: 'スライドショーを一時停止' },
    'Reanudar presentación':    { en: 'Resume slideshow', fr: 'Reprendre le diaporama',       pt: 'Retomar apresentação', zh: '继续轮播',   ja: 'スライドショーを再開' },
    'Ir a la diapositiva {0}':  { en: 'Go to slide {0}',  fr: 'Aller à la diapositive {0}',   pt: 'Ir para o slide {0}',  zh: '前往第 {0} 张', ja: 'スライド{0}へ移動' }
  };
  var X = window.ARTIFY_I18N_EXTRA = window.ARTIFY_I18N_EXTRA || {};
  ['en', 'fr', 'pt', 'zh', 'ja'].forEach(function (c) {
    var d = X[c] = X[c] || {};
    for (var k in T) { if (T.hasOwnProperty(k) && !d.hasOwnProperty(k)) { d[k] = T[k][c]; } }
  });
})();
