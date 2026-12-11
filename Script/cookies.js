/*
  Artify Studios · Preferencias de cookies
  ------------------------------------------------------------------
  Archivo autónomo (como chatbot.js): inyecta su propio CSS, el aviso
  inicial y el panel de preferencias. Se carga en todas las páginas con:
      <script src="Script/cookies.js" defer></script>

  CÓMO AÑADIR UNA HERRAMIENTA EN EL FUTURO (p. ej. Google Analytics)
  Escribe sus <script> con type="text/plain" y la categoría. No se
  ejecutan hasta que el visitante acepte esa categoría:

      <script type="text/plain" data-cookie-category="analytics"
              src="https://www.googletagmanager.com/gtag/js?id=G-XXXX"></script>
      <script type="text/plain" data-cookie-category="analytics">
          window.dataLayer = window.dataLayer || [];
          function gtag(){ dataLayer.push(arguments); }
          gtag('js', new Date()); gtag('config', 'G-XXXX');
      </script>

  Categorías: "functional" (vídeos, mapas, redes) y "analytics".
  Desde JS también puedes usar:
      ArtifyCookies.onConsent('analytics', function () { ... });
      ArtifyCookies.open();   // abre el panel
      ArtifyCookies.get();    // { functional: bool, analytics: bool } o null

  Cuando añadas una herramienta, actualiza los textos "Ahora mismo no
  usamos ninguna" de abajo y la página cookies.html. Si cambias las
  categorías, sube VERSION para que se vuelva a pedir el consentimiento.
  Cualquier enlace o botón con data-cookie-settings abre el panel, y tras
  elegir aparece un botón flotante abajo a la izquierda para volver a abrirlo.
*/
(function () {
  'use strict';
  if (window.ArtifyCookies) { return; }

  var KEY = 'artifyCookieConsent';
  var VERSION = 1;
  var OPTIONAL = ['functional', 'analytics'];
  var POLICY_URL = 'cookies.html';

  var TXT = {
    es: {
      bTitle: 'Tu privacidad',
      bText: 'Esta web solo usa lo necesario para funcionar. Si algún día añadimos analítica u otras herramientas, no se activarán sin tu permiso.',
      bPolicy: 'Política de cookies',
      custom: 'Personalizar',
      reject: 'Rechazar',
      rejectAll: 'Rechazar todo',
      acceptAll: 'Aceptar todo',
      save: 'Guardar mis preferencias',
      mTitle: 'Preferencias de cookies',
      close: 'Cerrar',
      intro: 'Aquí decides qué tipos de cookies y herramientas puede usar esta web. Puedes cambiar tu elección cuando quieras desde «Preferencias de cookies», en el pie de página.',
      more: 'Lo necesario se guarda siempre, porque sin ello la web no funciona. Las demás categorías solo se activan si las aceptas. Hoy no usamos ninguna cookie funcional ni analítica: si en el futuro las añadimos, te lo pediremos aquí primero.',
      showMore: 'Mostrar más',
      showLess: 'Mostrar menos',
      always: 'Siempre activas',
      fab: 'Preferencias de cookies',
      cats: {
        necessary: ['Necesarias', 'Permiten funciones básicas, como recordar tu idioma, tu elección en este panel o si ya cerraste un aviso. No identifican a nadie.'],
        functional: ['Funcionales', 'Permitirían funciones extra, como vídeos o mapas incrustados y botones para compartir en redes. Ahora mismo no usamos ninguna.'],
        analytics: ['Analíticas', 'Nos ayudarían a saber, de forma agregada, cuántas personas visitan la web y qué páginas consultan. Ahora mismo no usamos ninguna.']
      }
    },
    en: {
      bTitle: 'Your privacy',
      bText: 'This site only uses what it needs to work. If we ever add analytics or other tools, they won’t run without your permission.',
      bPolicy: 'Cookie policy',
      custom: 'Customize',
      reject: 'Reject',
      rejectAll: 'Reject all',
      acceptAll: 'Accept all',
      save: 'Save my preferences',
      mTitle: 'Cookie preferences',
      close: 'Close',
      intro: 'Here you choose which kinds of cookies and tools this site may use. You can change your choice at any time from “Cookie preferences” in the footer.',
      more: 'Necessary storage is always kept, because the site doesn’t work without it. The other categories only turn on if you accept them. We don’t use any functional or analytics cookies today: if we add them in the future, we’ll ask you here first.',
      showMore: 'Show more',
      showLess: 'Show less',
      always: 'Always active',
      fab: 'Cookie preferences',
      cats: {
        necessary: ['Necessary', 'Enable basic features, such as remembering your language, your choice in this panel or whether you closed a notice. They don’t identify anyone.'],
        functional: ['Functional', 'Would enable extra features, such as embedded videos or maps and social sharing buttons. We don’t use any right now.'],
        analytics: ['Analytics', 'Would help us know, in aggregate, how many people visit the site and which pages they view. We don’t use any right now.']
      }
    },
    fr: {
      bTitle: 'Votre vie privée',
      bText: 'Ce site n’utilise que le strict nécessaire pour fonctionner. Si un jour nous ajoutons des outils d’analyse ou autres, ils ne s’activeront pas sans votre accord.',
      bPolicy: 'Politique de cookies',
      custom: 'Personnaliser',
      reject: 'Refuser',
      rejectAll: 'Tout refuser',
      acceptAll: 'Tout accepter',
      save: 'Enregistrer mes préférences',
      mTitle: 'Préférences de cookies',
      close: 'Fermer',
      intro: 'Ici, vous choisissez les types de cookies et d’outils que ce site peut utiliser. Vous pouvez modifier votre choix à tout moment depuis « Préférences de cookies », en bas de page.',
      more: 'Le stockage nécessaire est toujours conservé, car le site ne fonctionne pas sans lui. Les autres catégories ne s’activent que si vous les acceptez. Nous n’utilisons aujourd’hui aucun cookie fonctionnel ni analytique : si nous en ajoutons un jour, nous vous le demanderons d’abord ici.',
      showMore: 'Afficher plus',
      showLess: 'Afficher moins',
      always: 'Toujours actifs',
      fab: 'Préférences de cookies',
      openLink: 'Ouvrir les préférences de cookies',
      cats: {
        necessary: ['Nécessaires', 'Permettent les fonctions de base, comme mémoriser votre langue, votre choix dans ce panneau ou si vous avez déjà fermé un avis. Ils n’identifient personne.'],
        functional: ['Fonctionnels', 'Permettraient des fonctions supplémentaires, comme des vidéos ou des cartes intégrées et des boutons de partage sur les réseaux. Nous n’en utilisons aucun pour le moment.'],
        analytics: ['Analytiques', 'Nous aideraient à savoir, de façon agrégée, combien de personnes visitent le site et quelles pages elles consultent. Nous n’en utilisons aucun pour le moment.']
      }
    },
    pt: {
      bTitle: 'Sua privacidade',
      bText: 'Este site usa apenas o necessário para funcionar. Se um dia adicionarmos análises ou outras ferramentas, elas não serão ativadas sem a sua permissão.',
      bPolicy: 'Política de cookies',
      custom: 'Personalizar',
      reject: 'Recusar',
      rejectAll: 'Recusar tudo',
      acceptAll: 'Aceitar tudo',
      save: 'Salvar minhas preferências',
      mTitle: 'Preferências de cookies',
      close: 'Fechar',
      intro: 'Aqui você decide quais tipos de cookies e ferramentas este site pode usar. Você pode mudar sua escolha quando quiser em “Preferências de cookies”, no rodapé.',
      more: 'O necessário é sempre mantido, porque sem isso o site não funciona. As outras categorias só são ativadas se você aceitar. Hoje não usamos nenhum cookie funcional nem analítico: se no futuro os adicionarmos, pediremos aqui primeiro.',
      showMore: 'Mostrar mais',
      showLess: 'Mostrar menos',
      always: 'Sempre ativos',
      fab: 'Preferências de cookies',
      openLink: 'Abrir preferências de cookies',
      cats: {
        necessary: ['Necessários', 'Permitem funções básicas, como lembrar seu idioma, sua escolha neste painel ou se você já fechou um aviso. Não identificam ninguém.'],
        functional: ['Funcionais', 'Permitiriam funções extras, como vídeos ou mapas incorporados e botões para compartilhar em redes sociais. No momento não usamos nenhum.'],
        analytics: ['Analíticos', 'Nos ajudariam a saber, de forma agregada, quantas pessoas visitam o site e quais páginas consultam. No momento não usamos nenhum.']
      }
    },
    zh: {
      bTitle: '你的隐私',
      bText: '本网站只使用运行所必需的内容。如果将来添加分析或其他工具，未经你的许可不会启用。',
      bPolicy: 'Cookie 政策',
      custom: '自定义',
      reject: '拒绝',
      rejectAll: '全部拒绝',
      acceptAll: '全部接受',
      save: '保存我的偏好',
      mTitle: 'Cookie 偏好设置',
      close: '关闭',
      intro: '你可以在这里决定本网站可以使用哪些类型的 Cookie 和工具。你可以随时通过页脚的“Cookie 偏好设置”更改选择。',
      more: '必要的存储始终保留，因为没有它网站无法运行。其他类别只有在你同意后才会启用。我们目前没有使用任何功能性或分析类 Cookie：如果将来添加，会先在这里征求你的同意。',
      showMore: '显示更多',
      showLess: '收起',
      always: '始终启用',
      fab: 'Cookie 偏好设置',
      openLink: '打开 Cookie 偏好设置',
      cats: {
        necessary: ['必要', '用于基本功能，例如记住你的语言、你在此面板中的选择，或你是否已关闭某个提示。它们不会识别任何人。'],
        functional: ['功能性', '可用于额外功能，例如嵌入的视频或地图以及社交分享按钮。目前我们没有使用任何此类 Cookie。'],
        analytics: ['分析', '可帮助我们以汇总方式了解有多少人访问网站以及浏览了哪些页面。目前我们没有使用任何此类 Cookie。']
      }
    },
    ja: {
      bTitle: 'プライバシーについて',
      bText: 'このサイトは動作に必要なものだけを使用しています。今後アクセス解析などのツールを追加する場合も、あなたの許可なく有効になることはありません。',
      bPolicy: 'Cookie ポリシー',
      custom: 'カスタマイズ',
      reject: '拒否',
      rejectAll: 'すべて拒否',
      acceptAll: 'すべて許可',
      save: '設定を保存',
      mTitle: 'Cookie 設定',
      close: '閉じる',
      intro: 'このサイトで使用できる Cookie やツールの種類をここで選べます。選択はフッターの「Cookie 設定」からいつでも変更できます。',
      more: '必要なデータは、サイトの動作に欠かせないため常に保存されます。その他のカテゴリーは、許可した場合にのみ有効になります。現在、機能性 Cookie や分析 Cookie は使用していません。今後追加する場合は、まずここで確認します。',
      showMore: 'もっと見る',
      showLess: '閉じる',
      always: '常に有効',
      fab: 'Cookie 設定',
      openLink: 'Cookie 設定を開く',
      cats: {
        necessary: ['必須', '言語設定、このパネルでの選択、お知らせを閉じたかどうかの記憶など、基本的な機能に使われます。個人を特定することはありません。'],
        functional: ['機能性', '埋め込み動画や地図、SNS 共有ボタンなどの追加機能に使われます。現在は使用していません。'],
        analytics: ['分析', 'サイトの訪問者数や閲覧されたページを集計して把握するために使われます。現在は使用していません。']
      }
    }
  };
  TXT.es.openLink = 'Abrir preferencias de cookies';
  TXT.en.openLink = 'Open cookie preferences';

  /* ---------- estado ---------- */
  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY));
      if (v && v.v === VERSION) { return v; }
    } catch (e) {}
    return null;
  }
  var state = read();
  var queue = { functional: [], analytics: [] };

  function allowed(cat) { return !!(state && state[cat]); }

  function runQueue() {
    OPTIONAL.forEach(function (cat) {
      if (!allowed(cat)) { return; }
      var fns = queue[cat];
      queue[cat] = [];
      fns.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } });
    });
  }

  // activa los <script type="text/plain" data-cookie-category="..."> permitidos, en orden
  var loadedAny = { functional: false, analytics: false };
  function activateScripts() {
    var list = document.querySelectorAll('script[type="text/plain"][data-cookie-category]');
    Array.prototype.forEach.call(list, function (old) {
      var cat = old.getAttribute('data-cookie-category');
      if (!allowed(cat) || old.hasAttribute('data-cookie-loaded')) { return; }
      var s = document.createElement('script');
      Array.prototype.forEach.call(old.attributes, function (a) {
        if (a.name !== 'type' && a.name !== 'data-cookie-category') { s.setAttribute(a.name, a.value); }
      });
      if (!old.src) { s.text = old.text; }
      else if (!old.hasAttribute('async')) { s.async = false; }
      old.setAttribute('data-cookie-loaded', '');
      old.parentNode.insertBefore(s, old.nextSibling);
      loadedAny[cat] = true;
    });
  }

  function apply() {
    activateScripts();
    runQueue();
  }

  function save(prefs) {
    var prev = state;
    state = { v: VERSION, functional: !!prefs.functional, analytics: !!prefs.analytics, date: new Date().toISOString() };
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    // si se retira un permiso de algo que ya se cargó, hay que recargar para detenerlo
    var revoked = prev && OPTIONAL.some(function (c) { return prev[c] && !state[c] && loadedAny[c]; });
    if (revoked) { location.reload(); return; }
    apply();
    try { document.dispatchEvent(new CustomEvent('artify:consent', { detail: { functional: state.functional, analytics: state.analytics } })); } catch (e) {}
  }

  /* ---------- API pública ---------- */
  window.ArtifyCookies = {
    get: function () { return state ? { functional: state.functional, analytics: state.analytics } : null; },
    onConsent: function (cat, fn) {
      if (allowed(cat)) { fn(); } else if (queue[cat]) { queue[cat].push(fn); }
    },
    open: function () { openModal(); }
  };

  /* ---------- interfaz ---------- */
  function lang() {
    var l = (window.ArtifyI18n && window.ArtifyI18n.lang) || document.documentElement.lang || 'es';
    l = String(l).toLowerCase().slice(0, 2);
    return TXT[l] ? l : 'es';
  }

  var CSS = '' +
    '.ack-root{--ack-accent:#c94a5a;--ack-accent-dark:#8f1d2c;--ack-line:rgba(255,255,255,.09);--ack-muted:rgba(229,231,235,.72);font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#f3f4f6}' +
    '.ack-root *{box-sizing:border-box}' +
    /* liquid glass: cristal translúcido, brillo especular arriba a la izquierda y bordes con luz */
    '.ack-glass{position:relative;background:radial-gradient(140% 90% at 12% 0%,rgba(255,255,255,.13) 0%,rgba(255,255,255,.04) 32%,rgba(255,255,255,0) 58%),linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,0) 30%),rgba(20,20,26,.6);-webkit-backdrop-filter:blur(26px) saturate(185%);backdrop-filter:blur(26px) saturate(185%);border:1px solid rgba(255,255,255,.14);box-shadow:inset 0 1px 1px rgba(255,255,255,.28),inset 0 0 0 1px rgba(255,255,255,.03),inset 0 -12px 32px rgba(0,0,0,.28),0 24px 60px rgba(0,0,0,.55)}' +
    '@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.ack-glass{background:#141418}}' +
    '.ack-glass::before{content:"";position:absolute;top:-1px;left:18%;right:18%;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),var(--ack-accent),transparent);opacity:.75;pointer-events:none}' +
    /* aviso */
    '.ack-banner{position:fixed;left:20px;bottom:20px;z-index:10050;width:min(420px,calc(100vw - 40px));padding:22px 22px 18px;border-radius:20px;opacity:0;transform:translateY(16px);transition:opacity .35s ease,transform .35s ease}' +
    '.ack-banner.is-in{opacity:1;transform:none}' +
    '.ack-banner h2{font-size:1rem;font-weight:700;margin:0 0 6px;color:#fff;display:flex;align-items:center;gap:8px}' +
    '.ack-banner h2 i{color:var(--ack-accent)}' +
    '.ack-banner p{font-size:.88rem;line-height:1.55;color:var(--ack-muted);margin:0 0 6px}' +
    '.ack-banner .ack-policy{font-size:.85rem;color:#fff;text-decoration:underline;text-decoration-color:var(--ack-accent);text-underline-offset:3px}' +
    '.ack-banner .ack-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}' +
    '.ack-banner .ack-actions .ack-btn{flex:1 1 auto}' +
    /* botones */
    '.ack-btn{appearance:none;font:inherit;font-size:.88rem;font-weight:600;padding:10px 16px;border-radius:999px;cursor:pointer;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);box-shadow:inset 0 1px 0 rgba(255,255,255,.12);color:#f3f4f6;transition:background .2s ease,border-color .2s ease,color .2s ease}' +
    '.ack-btn:hover{background:rgba(255,255,255,.09);border-color:rgba(255,255,255,.28)}' +
    '.ack-btn--primary{background:linear-gradient(135deg,rgba(143,29,44,.92),rgba(201,74,90,.85));border-color:rgba(255,113,130,.45);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 6px 18px rgba(143,29,44,.35)}' +
    '.ack-btn--primary:hover{background:var(--ack-accent);border-color:var(--ack-accent)}' +
    '.ack-root button:focus-visible,.ack-root a:focus-visible,.ack-switch input:focus-visible+span{outline:2px solid var(--ack-accent);outline-offset:3px}' +
    /* panel */
    '.ack-overlay{position:fixed;inset:0;z-index:10060;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(0,0,0,.32);opacity:0;visibility:hidden;transition:opacity .25s ease,visibility .25s}' +
    '.ack-overlay.is-open{opacity:1;visibility:visible}' +
    '.ack-modal{width:min(780px,100%);max-height:min(86vh,760px);display:flex;flex-direction:column;border-radius:22px;transform:translateY(14px) scale(.985);transition:transform .3s ease}' +
    '.ack-overlay.is-open .ack-modal{transform:none}' +
    '.ack-head{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 26px;border-bottom:1px solid var(--ack-line)}' +
    '.ack-head h2{margin:0;font-size:1.15rem;font-weight:700;color:#fff}' +
    '.ack-x{appearance:none;width:36px;height:36px;border-radius:50%;border:1px solid var(--ack-line);background:rgba(255,255,255,.04);color:#e5e7eb;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:1rem;flex-shrink:0}' +
    '.ack-x:hover{background:rgba(255,255,255,.1)}' +
    '.ack-body{overflow-y:auto;padding:20px 26px 8px;overscroll-behavior:contain}' +
    '.ack-body>p{font-size:.92rem;line-height:1.6;color:var(--ack-muted);margin:0 0 12px}' +
    '.ack-more{display:none}.ack-more.is-shown{display:block}' +
    '.ack-link{appearance:none;background:none;border:0;padding:0;font:inherit;color:var(--ack-accent);cursor:pointer;text-decoration:underline;text-underline-offset:3px}' +
    '.ack-cat{border-top:1px solid var(--ack-line);padding:14px 0}' +
    '.ack-cat-row{display:flex;align-items:center;justify-content:space-between;gap:14px}' +
    '.ack-cat-toggle{appearance:none;background:none;border:0;padding:4px 0;font:inherit;color:#fff;font-weight:600;font-size:.98rem;display:flex;align-items:center;gap:10px;cursor:pointer;text-align:left}' +
    '.ack-cat-toggle i{font-size:.8rem;color:var(--ack-muted);transition:transform .25s ease}' +
    '.ack-cat.is-open .ack-cat-toggle i{transform:rotate(90deg)}' +
    '.ack-cat-desc{font-size:.88rem;line-height:1.6;color:var(--ack-muted);margin:8px 0 2px 22px}' +
    '.ack-always{font-size:.82rem;font-weight:600;color:var(--ack-accent);white-space:nowrap}' +
    '.ack-switch{position:relative;display:inline-flex;flex-shrink:0;cursor:pointer}' +
    '.ack-switch input{position:absolute;opacity:0;width:100%;height:100%;margin:0;cursor:pointer}' +
    '.ack-switch span{width:44px;height:24px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.18);position:relative;transition:background .2s ease,border-color .2s ease}' +
    '.ack-switch span::after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#e5e7eb;transition:transform .2s ease}' +
    '.ack-switch input:checked+span{background:var(--ack-accent-dark);border-color:var(--ack-accent)}' +
    '.ack-switch input:checked+span::after{transform:translateX(20px);background:#fff}' +
    '.ack-head,.ack-foot{background:rgba(255,255,255,.025)}' +
    '.ack-foot{display:grid;grid-template-columns:1fr 1.25fr 1fr;gap:10px;padding:18px 26px 22px;border-top:1px solid var(--ack-line)}' +
    '.ack-foot .ack-btn{padding:12px 14px}' +
    'body.ack-lock{overflow:hidden}' +
    /* botón flotante para volver a abrir el panel */
    '.ack-fab{position:fixed;left:30px;bottom:30px;z-index:10040;width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;opacity:0;transform:translateY(10px) scale(.9);pointer-events:none}' +
    '.ack-fab{background:radial-gradient(130% 120% at 30% 15%,rgba(255,255,255,.22) 0%,rgba(255,255,255,.06) 40%,rgba(255,255,255,0) 65%),rgba(28,28,34,.42);-webkit-backdrop-filter:blur(14px) saturate(180%);backdrop-filter:blur(14px) saturate(180%);border:1px solid rgba(255,255,255,.18);box-shadow:inset 0 1px 1px rgba(255,255,255,.4),inset 0 -3px 8px rgba(0,0,0,.35),0 8px 24px rgba(0,0,0,.35);color:#fff;transition:transform .3s ease,box-shadow .3s ease,border-color .3s ease,opacity .3s ease,visibility .3s}' +
    '.ack-fab::after{content:"";position:absolute;inset:-1px;border-radius:inherit;background:radial-gradient(130% 120% at 30% 15%,rgba(255,255,255,.3) 0%,rgba(255,255,255,0) 55%),linear-gradient(135deg,rgba(143,29,44,.94),rgba(217,72,95,.88));opacity:0;transition:opacity .3s ease;pointer-events:none}' +
    '.ack-fab:hover,.ack-fab:focus-visible{border-color:rgba(255,113,130,.55);box-shadow:inset 0 1px 1px rgba(255,255,255,.45),inset 0 -3px 8px rgba(0,0,0,.25),0 10px 28px rgba(201,74,90,.45)}' +
    '.ack-fab:hover::after,.ack-fab:focus-visible::after{opacity:1}' +
    '.ack-fab svg{position:relative;z-index:1}' +
    '.ack-fab.is-in{opacity:1;transform:none;pointer-events:auto}' +
    '.ack-fab.is-in:hover{transform:translateY(-3px)}' +
    '.ack-fab svg{width:24px;height:24px}' +
    '.ack-fab-tip{z-index:2;position:absolute;left:calc(100% + 10px);top:50%;transform:translateY(-50%);white-space:nowrap;font-size:.8rem;font-weight:600;color:#fff;background:rgba(18,18,22,.92);border:1px solid var(--ack-line);padding:6px 10px;border-radius:8px;opacity:0;pointer-events:none;transition:opacity .2s ease}' +
    '.ack-fab:hover .ack-fab-tip,.ack-fab:focus-visible .ack-fab-tip{opacity:1}' +
    '@media (max-width:575.98px){' +
      '.ack-banner{left:12px;right:12px;bottom:12px;width:auto;padding:18px}' +
      '.ack-fab{left:20px;bottom:20px}.ack-fab-tip{display:none}' +
      '.ack-overlay{padding:10px;align-items:flex-end}' +
      '.ack-modal{max-height:92vh;border-radius:20px}' +
      '.ack-head,.ack-body{padding-left:18px;padding-right:18px}' +
      '.ack-foot{grid-template-columns:1fr;padding:14px 18px 18px}' +
      '.ack-foot .ack-btn--primary{order:-1}' +
    '}' +
    '@media (prefers-reduced-motion:reduce){.ack-banner,.ack-overlay,.ack-modal,.ack-switch span,.ack-switch span::after,.ack-cat-toggle i,.ack-fab,.ack-fab::after{transition:none}.ack-fab.is-in:hover{transform:none}}';

  var root, banner, overlay, fab, lastFocus = null, wasBannerOpen = false;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) { n.className = cls; }
    if (text != null) { n.textContent = text; }
    return n;
  }
  function btn(cls, text, fn) {
    var b = el('button', 'ack-btn' + (cls ? ' ' + cls : ''), text);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }

  function buildBanner(t) {
    banner = el('div', 'ack-banner ack-glass');
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', t.bTitle);
    var h = el('h2');
    var ic = el('i', 'bi bi-shield-check');
    ic.setAttribute('aria-hidden', 'true');
    h.appendChild(ic);
    h.appendChild(document.createTextNode(t.bTitle));
    var p = el('p', null, t.bText);
    var a = el('a', 'ack-policy', t.bPolicy);
    a.href = POLICY_URL;
    var actions = el('div', 'ack-actions');
    actions.appendChild(btn('', t.custom, function () { openModal(); }));
    actions.appendChild(btn('', t.reject, function () { save({ functional: false, analytics: false }); closeAll(); }));
    actions.appendChild(btn('ack-btn--primary', t.acceptAll, function () { save({ functional: true, analytics: true }); closeAll(); }));
    banner.appendChild(h);
    banner.appendChild(p);
    banner.appendChild(a);
    banner.appendChild(actions);
    root.appendChild(banner);
  }

  var COOKIE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M21 12.6A9 9 0 1 1 11.4 3a3.2 3.2 0 0 0 4.1 4 3.2 3.2 0 0 0 5.5 5.6Z"/>' +
    '<circle cx="8.5" cy="10" r=".9" fill="currentColor"/><circle cx="14.5" cy="15" r=".9" fill="currentColor"/>' +
    '<circle cx="9.5" cy="16" r=".9" fill="currentColor"/><circle cx="12" cy="11.5" r=".6" fill="currentColor"/></svg>';

  function buildFab(t) {
    fab = el('button', 'ack-fab');
    fab.type = 'button';
    fab.setAttribute('aria-label', t.fab);
    fab.innerHTML = COOKIE_SVG;
    fab.appendChild(el('span', 'ack-fab-tip', t.fab));
    fab.addEventListener('click', function () { openModal(); });
    root.appendChild(fab);
  }

  // el botón se ve cuando ya hay una elección y no están abiertos ni el aviso ni el panel
  function syncFab() {
    if (!fab) { return; }
    var show = !!state && !(banner && !banner.hidden) && !(overlay && overlay.classList.contains('is-open'));
    fab.classList.toggle('is-in', show);
    fab.tabIndex = show ? 0 : -1;
    fab.setAttribute('aria-hidden', show ? 'false' : 'true');
  }

  var switches = {};
  function buildModal(t) {
    overlay = el('div', 'ack-overlay');
    overlay.setAttribute('aria-hidden', 'true');
    var modal = el('div', 'ack-modal ack-glass');
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'ack-title');

    var head = el('div', 'ack-head');
    var title = el('h2', null, t.mTitle);
    title.id = 'ack-title';
    var x = el('button', 'ack-x');
    x.type = 'button';
    x.setAttribute('aria-label', t.close);
    x.innerHTML = '<i class="bi bi-x-lg" aria-hidden="true"></i>';
    x.addEventListener('click', closeModal);
    head.appendChild(title);
    head.appendChild(x);

    var body = el('div', 'ack-body');
    var intro = el('p', null, t.intro + ' ');
    var more = el('p', 'ack-more', t.more);
    more.id = 'ack-more';
    var mbtn = el('button', 'ack-link', t.showMore);
    mbtn.type = 'button';
    mbtn.setAttribute('aria-expanded', 'false');
    mbtn.setAttribute('aria-controls', 'ack-more');
    mbtn.addEventListener('click', function () {
      var on = !more.classList.contains('is-shown');
      more.classList.toggle('is-shown', on);
      mbtn.textContent = on ? t.showLess : t.showMore;
      mbtn.setAttribute('aria-expanded', on ? 'true' : 'false');
    });
    intro.appendChild(mbtn);
    body.appendChild(intro);
    body.appendChild(more);

    switches = {};
    ['necessary', 'functional', 'analytics'].forEach(function (cat) {
      var c = t.cats[cat];
      var box = el('div', 'ack-cat');
      var row = el('div', 'ack-cat-row');
      var tg = el('button', 'ack-cat-toggle');
      tg.type = 'button';
      tg.setAttribute('aria-expanded', 'false');
      tg.setAttribute('aria-controls', 'ack-desc-' + cat);
      tg.innerHTML = '<i class="bi bi-chevron-right" aria-hidden="true"></i>';
      tg.appendChild(document.createTextNode(c[0]));
      var desc = el('p', 'ack-cat-desc', c[1]);
      desc.id = 'ack-desc-' + cat;
      desc.hidden = true;
      tg.addEventListener('click', function () {
        var open = desc.hidden;
        desc.hidden = !open;
        box.classList.toggle('is-open', open);
        tg.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      row.appendChild(tg);
      if (cat === 'necessary') {
        row.appendChild(el('span', 'ack-always', t.always));
      } else {
        var sw = el('label', 'ack-switch');
        var inp = document.createElement('input');
        inp.type = 'checkbox';
        inp.setAttribute('role', 'switch');
        inp.setAttribute('aria-label', c[0]);
        sw.appendChild(inp);
        sw.appendChild(el('span'));
        row.appendChild(sw);
        switches[cat] = inp;
      }
      box.appendChild(row);
      box.appendChild(desc);
      body.appendChild(box);
    });

    var foot = el('div', 'ack-foot');
    foot.appendChild(btn('', t.rejectAll, function () { save({ functional: false, analytics: false }); closeAll(); }));
    foot.appendChild(btn('', t.save, function () {
      save({ functional: switches.functional.checked, analytics: switches.analytics.checked });
      closeAll();
    }));
    foot.appendChild(btn('ack-btn--primary', t.acceptAll, function () { save({ functional: true, analytics: true }); closeAll(); }));

    modal.appendChild(head);
    modal.appendChild(body);
    modal.appendChild(foot);
    overlay.appendChild(modal);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) { closeModal(); } });
    overlay.addEventListener('keydown', trapFocus);
    root.appendChild(overlay);
  }

  function focusables() {
    return Array.prototype.filter.call(
      overlay.querySelectorAll('button, a[href], input'),
      function (n) { return n.offsetParent !== null; }
    );
  }
  function trapFocus(e) {
    if (e.key === 'Escape') { return; }
    if (e.key !== 'Tab') { return; }
    var f = focusables();
    if (!f.length) { return; }
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function showBanner() {
    if (!banner) { return; }
    banner.hidden = false;
    requestAnimationFrame(function () { banner.classList.add('is-in'); });
    syncFab();
  }
  function hideBanner() {
    if (!banner) { return; }
    banner.classList.remove('is-in');
    banner.hidden = true;
    syncFab();
  }

  function openModal() {
    if (!overlay) { return; }
    switches.functional.checked = allowed('functional');
    switches.analytics.checked = allowed('analytics');
    wasBannerOpen = !!(banner && !banner.hidden);
    hideBanner();
    lastFocus = document.activeElement;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('ack-lock');
    syncFab();
    setTimeout(function () { var x = overlay.querySelector('.ack-x'); if (x) { x.focus(); } }, 60);
  }
  function closeModal() {
    if (!overlay || !overlay.classList.contains('is-open')) { return; }
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('ack-lock');
    syncFab();
    // si aún no ha elegido, vuelve el aviso
    if (!state && wasBannerOpen) { showBanner(); }
    if (lastFocus && lastFocus.focus) { lastFocus.focus(); }
  }
  function closeAll() {
    closeModal();
    hideBanner();
  }

  // traduce los enlaces «Preferencias de cookies» del pie y el botón de cookies.html
  var LINK_KEYS = { 'Preferencias de cookies': 'fab', 'Abrir preferencias de cookies': 'openLink' };
  function syncLinks(t) {
    var list = document.querySelectorAll('[data-cookie-settings]');
    Array.prototype.forEach.call(list, function (a) {
      if (a.closest && a.closest('.ack-root')) { return; }
      var src = a.getAttribute('data-cookie-label');
      if (src == null) {
        src = (a.textContent || '').replace(/\s+/g, ' ').trim();
        if (!LINK_KEYS[src] || a.children.length) { return; }
        a.setAttribute('data-cookie-label', src);
        a.setAttribute('data-no-i18n', '');
      }
      var txt = t[LINK_KEYS[src]];
      if (txt && a.textContent !== txt) { a.textContent = txt; }
    });
  }

  function build() {
    var wasOpen = overlay && overlay.classList.contains('is-open');
    if (root) { root.parentNode.removeChild(root); }
    banner = overlay = null;
    var t = TXT[lang()];
    root = el('div', 'ack-root');
    // el panel trae sus propios textos: que i18n.js no los toque
    root.setAttribute('data-no-i18n', '');
    root.setAttribute('translate', 'no');
    buildBanner(t);
    buildModal(t);
    buildFab(t);
    document.body.appendChild(root);
    banner.hidden = true;
    syncFab();
    syncLinks(t);
    if (wasOpen) { openModal(); }
    else if (!state) { setTimeout(showBanner, 600); }
  }

  function init() {
    var style = document.createElement('style');
    style.id = 'ack-style';
    style.textContent = CSS;
    document.head.appendChild(style);
    build();
    apply();

    // cualquier enlace o botón con data-cookie-settings abre el panel
    document.addEventListener('click', function (e) {
      var trg = e.target.closest && e.target.closest('[data-cookie-settings]');
      if (trg) { e.preventDefault(); openModal(); }
    });
    // Escape cierra el panel aunque el foco esté fuera de él
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay && overlay.classList.contains('is-open')) { closeModal(); }
    });
    // si cambia el idioma, se reconstruyen los textos
    document.addEventListener('artify:langchange', build);
  }

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); }
  else { init(); }
})();
