/*
  Artify Studios · Traducciones de los menús desplegables del header.
  Se suma a las traducciones existentes (no pisa las que ya estén en Script/lang/*.js).
  Debe cargarse ANTES de i18n.js.
*/
(function () {
  'use strict';
  var X = window.ARTIFY_I18N_EXTRA = window.ARTIFY_I18N_EXTRA || {};
  var T = {
    en: { 'Identidad de marca': 'Brand identity', 'Diseño gráfico': 'Graphic design', 'Motion graphics': 'Motion graphics', 'Diseño web y UI': 'Web & UI design', 'Modelado 3D': '3D Modeling', 'Animación': 'Animation', 'Efectos Visuales': 'Visual Effects', 'Renderizado': 'Rendering', 'Arquitectura 3D': '3D Architecture', 'Mostrar opciones': 'Show options' },
    fr: { 'Identidad de marca': 'Identité de marque', 'Diseño gráfico': 'Design graphique', 'Motion graphics': 'Motion design', 'Diseño web y UI': 'Design web et UI', 'Modelado 3D': 'Modélisation 3D', 'Animación': 'Animation', 'Efectos Visuales': 'Effets visuels', 'Renderizado': 'Rendu', 'Arquitectura 3D': 'Architecture 3D', 'Mostrar opciones': 'Afficher les options' },
    pt: { 'Identidad de marca': 'Identidade de marca', 'Diseño gráfico': 'Design gráfico', 'Motion graphics': 'Motion graphics', 'Diseño web y UI': 'Design web e UI', 'Modelado 3D': 'Modelagem 3D', 'Animación': 'Animação', 'Efectos Visuales': 'Efeitos visuais', 'Renderizado': 'Renderização', 'Arquitectura 3D': 'Arquitetura 3D', 'Mostrar opciones': 'Mostrar opções' },
    zh: { 'Identidad de marca': '品牌形象', 'Diseño gráfico': '平面设计', 'Motion graphics': '动态图形', 'Diseño web y UI': '网页与UI设计', 'Modelado 3D': '3D建模', 'Animación': '动画', 'Efectos Visuales': '视觉特效', 'Renderizado': '渲染', 'Arquitectura 3D': '3D建筑', 'Mostrar opciones': '显示选项' },
    ja: { 'Identidad de marca': 'ブランドアイデンティティ', 'Diseño gráfico': 'グラフィックデザイン', 'Motion graphics': 'モーショングラフィックス', 'Diseño web y UI': 'ウェブ・UIデザイン', 'Modelado 3D': '3Dモデリング', 'Animación': 'アニメーション', 'Efectos Visuales': 'ビジュアルエフェクト', 'Renderizado': 'レンダリング', 'Arquitectura 3D': '3D建築', 'Mostrar opciones': 'オプションを表示' }
  };
  for (var c in T) {
    if (!T.hasOwnProperty(c)) { continue; }
    X[c] = X[c] || {};
    for (var k in T[c]) { if (T[c].hasOwnProperty(k) && !X[c].hasOwnProperty(k)) { X[c][k] = T[c][k]; } }
  }
})();
