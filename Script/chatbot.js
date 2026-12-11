/*  Artify Studios - Asistente virtual (chatbot de preguntas frecuentes)
 *  - Funciona 24/7 sin servidor ni costo: las respuestas estan en este archivo.
 *  - Para usarlo en cualquier pagina:  <script src="Script/chatbot.js" defer></script>
 *  - Habla 6 idiomas (es, en, fr, pt, zh, ja) y sigue el selector de idioma de la web
 *    (i18n.js): al cambiar de idioma, el chat cambia al instante.
 *  - Entiende preguntas escritas en cualquiera de los 6 idiomas, sin importar el idioma activo.
 *  - Para cambiar datos (contacto, precios, fechas) edita el bloque DATOS.
 *  - Para agregar respuestas, agrega un bloque I(...) en la lista de abajo con el texto
 *    en cada idioma. Si falta un idioma, se usa el ingles y si no, el espanol.
 */
(function () {
    "use strict";
    if (window.__artifyChat) { return; }
    window.__artifyChat = true;

    var LANGS = ["es", "en", "fr", "pt", "zh", "ja"];

    // ===================== DATOS (edita aqui) =====================
    var D = {
        email: "byartifycol@gmail.com",
        phone: "+57 3167051399",
        wa: "https://wa.link/50hize",
        autosavePremium: "$90.000 COP",
        uvsPrice: "$90.000 COP",
        uvsDate: { es: "15 de diciembre", en: "December 15", fr: "15 décembre", pt: "15 de dezembro", zh: "12月15日", ja: "12月15日" },
        wrapPrice: "$60.000 COP",
        discord: "https://discord.gg/XEbUJF7SHs",
        place: "Armenia, Quindío - Colombia"
    };
    var HOME = "index.html";   // pagina principal del sitio
    function dc(withDiscord, without) { return D.discord ? withDiscord : without; }

    // ===================== utilidades =====================
    function lang() {
        var l = (window.ArtifyI18n && window.ArtifyI18n.lang) || document.documentElement.lang || "es";
        l = String(l).toLowerCase().slice(0, 2);
        return LANGS.indexOf(l) >= 0 ? l : "es";
    }
    // elige el texto del idioma activo (si falta: ingles, luego espanol)
    function pick(o, L) { L = L || lang(); return o[L] != null ? o[L] : (o.en != null ? o.en : o.es); }

    var CJK = /[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff\uac00-\ud7af]/;
    // minusculas, sin tildes latinas, y con espacio entre letras latinas y chinas/japonesas
    function norm(s) {
        return String(s).toLowerCase()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC")
            .replace(/([\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff])([a-z0-9])/g, "$1 $2")
            .replace(/([a-z0-9])([\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff])/g, "$1 $2")
            .replace(/[^\p{L}\p{N}\p{M}]+/gu, " ").trim();
    }
    function nkey(k) { var star = k.charAt(k.length - 1) === "*"; return star ? norm(k.slice(0, -1)) + "*" : norm(k); }
    function has(tokens, full, key) {
        var p;
        if (CJK.test(key)) { return full.indexOf(key) >= 0; }           // chino/japones: sin espacios, se busca dentro del texto
        if (key.charAt(key.length - 1) === "*") {
            p = key.slice(0, -1);
            return tokens.some(function (t) { return t.indexOf(p) === 0; });
        }
        if (key.indexOf(" ") >= 0) { return full.indexOf(" " + key + " ") >= 0; }
        return tokens.indexOf(key) >= 0;
    }

    // ===================== etiquetas de botones =====================
    function view(name) {
        return { es: "Ver " + name, en: "See " + name, fr: "Voir " + name, pt: "Ver " + name, zh: "查看 " + name, ja: name + " を見る" };
    }
    var LB = {
        wa: { es: "WhatsApp" },
        discord: { es: "Discord" },
        mail: { es: "Correo", en: "Email", fr: "E-mail", pt: "E-mail", zh: "邮箱", ja: "メール" },
        form: { es: "Formulario de contacto", en: "Contact form", fr: "Formulaire de contact", pt: "Formulário de contato", zh: "联系表单", ja: "お問い合わせフォーム" },
        dev: view("Artify Development"),
        autosave: view("Autosave Pro"),
        uvs: view("UVS Suite"),
        wrap: view("Surface Wrap"),
        courses: view("Artify Basics"),
        projects: { es: "Ver proyectos", en: "See projects", fr: "Voir les projets", pt: "Ver projetos", zh: "查看项目", ja: "プロジェクトを見る" },
        about: { es: "Ver Sobre mí", en: "See About me", fr: "Voir À propos", pt: "Ver Sobre mim", zh: "查看“关于我”", ja: "「私について」を見る" },
        design: { es: "Ver diseño visual", en: "See visual design", fr: "Voir le design visuel", pt: "Ver design visual", zh: "查看视觉设计", ja: "ビジュアルデザインを見る" },
        more: { es: "Ver más", en: "See more", fr: "En savoir plus", pt: "Ver mais", zh: "了解更多", ja: "詳しく見る" }
    };
    // acciones = [etiqueta, enlace]
    var WA = ["wa", D.wa], MAIL = ["mail", "mailto:" + D.email], FORM = ["form", HOME + "#contact"], DISCORD = ["discord", D.discord];
    var DEV = ["dev", "artify-development.html"];
    var PROJ = ["projects", "proyectos.html"], ABOUT = ["about", HOME + "#about"];
    function helpActions() { var l = [WA]; if (D.discord) { l.push(DISCORD); } l.push(MAIL); return l; }

    // ===================== sugerencias (chips) =====================
    // Cada chip lleva directo a su respuesta, en cualquier idioma.
    var CH = {
        servicios: { es: "Servicios 3D", en: "3D services", fr: "Services 3D", pt: "Serviços 3D", zh: "3D 服务", ja: "3D サービス" },
        cotizar: { es: "Cotizar un proyecto", en: "Get a quote", fr: "Demander un devis", pt: "Pedir um orçamento", zh: "项目报价", ja: "見積もりを依頼" },
        development: { es: "Scripts y plugins", en: "Scripts and plugins", fr: "Scripts et plugins", pt: "Scripts e plugins", zh: "脚本和插件", ja: "スクリプトとプラグイン" },
        cursos: { es: "Cursos Artify Basics", en: "Artify Basics courses", fr: "Cours Artify Basics", pt: "Cursos Artify Basics", zh: "Artify Basics 课程", ja: "Artify Basics コース" },
        contacto: { es: "Contacto", en: "Contact", fr: "Contact", pt: "Contato", zh: "联系方式", ja: "お問い合わせ" },
        licencias: { es: "Licencias", en: "Licenses", fr: "Licences", pt: "Licenças", zh: "许可证", ja: "ライセンス" },
        notify: { es: "Avísame cuando salga", en: "Notify me", fr: "Prévenez-moi", pt: "Avise-me", zh: "上线通知", ja: "公開通知" },
        tiempos: { es: "Tiempos de entrega", en: "Delivery times", fr: "Délais de livraison", pt: "Prazos de entrega", zh: "交付时间", ja: "納期" },
        modelado: { es: "Modelado 3D", en: "3D modeling", fr: "Modélisation 3D", pt: "Modelagem 3D", zh: "三维建模", ja: "3D モデリング" },
        animacion: { es: "Animación", en: "Animation", fr: "Animation", pt: "Animação", zh: "动画", ja: "アニメーション" },
        render: { es: "Render de producto", en: "Product render", fr: "Rendu produit", pt: "Render de produto", zh: "产品渲染", ja: "製品レンダリング" },
        entornos: { es: "Entornos", en: "Environments", fr: "Environnements", pt: "Ambientes", zh: "环境", ja: "環境" },
        vfx: { es: "VFX" },
        autosave: { es: "Autosave Pro" },
        uvs: { es: "UVS Suite" },
        wrap: { es: "Surface Wrap" },
        reticula: { es: "Retícula Pro" }
    };
    var MAIN = ["servicios", "cotizar", "development", "cursos", "contacto"];

    // ===================== base de respuestas =====================
    // I(id, palabras fuertes, palabras debiles, acciones, chips, { es, en, fr, pt, zh, ja })
    // Las palabras clave pueden estar en cualquier idioma: el bot las entiende todas.
    var INTENTS = [];
    function I(id, strong, weak, a, s, t) { INTENTS.push({ id: id, strong: strong.map(nkey), weak: weak.map(nkey), a: a, s: s, t: t }); }

    var P = D.autosavePremium, U = D.uvsPrice, W = D.wrapPrice, UD = D.uvsDate;

    I("autosave",
        ["autosave", "autoguardado", "autoguardar", "guardado automatico", "autosave pro", "sauvegarde automatique", "salvamento automatico", "自动保存", "自動保存", "オートセーブ"],
        ["guardar", "save", "premium", "illustrator", "sauvegarder", "salvar", "保存"],
        [["autosave", "plugin-detalle.html?id=autosave-pro"]], ["licencias", "notify"], {
        es: "Artify Autosave Pro guarda copias numeradas de tu documento cada X minutos (de 1 a 1440) para que no pierdas progreso. Funciona en Photoshop e Illustrator.\n• Versión gratis: autoguardado, explorador y restauración de copias.\n• Premium (" + P + ", con licencia): miniaturas, limpieza automática de copias, tope de espacio, varios documentos a la vez y perfiles.\nEstá próximamente.",
        en: "Artify Autosave Pro saves numbered copies of your document every X minutes (1 to 1440) so you never lose progress. It works in Photoshop and Illustrator.\n• Free version: autosave, copy explorer and restore.\n• Premium (" + P + ", licensed): thumbnails, automatic cleanup, disk-space limit, several documents at once and profiles.\nComing soon.",
        fr: "Artify Autosave Pro enregistre des copies numérotées de votre document toutes les X minutes (de 1 à 1440) pour que vous ne perdiez jamais votre travail. Il fonctionne dans Photoshop et Illustrator.\n• Version gratuite : sauvegarde automatique, explorateur et restauration des copies.\n• Premium (" + P + ", avec licence) : miniatures, nettoyage automatique des copies, limite d’espace disque, plusieurs documents à la fois et profils.\nBientôt disponible.",
        pt: "O Artify Autosave Pro salva cópias numeradas do seu documento a cada X minutos (de 1 a 1440) para você não perder seu progresso. Funciona no Photoshop e no Illustrator.\n• Versão gratuita: salvamento automático, explorador e restauração de cópias.\n• Premium (" + P + ", com licença): miniaturas, limpeza automática de cópias, limite de espaço, vários documentos ao mesmo tempo e perfis.\nEm breve.",
        zh: "Artify Autosave Pro 每隔 X 分钟（1 到 1440 分钟）为你的文档保存一份带编号的副本，让你不会丢失进度。支持 Photoshop 和 Illustrator。\n• 免费版：自动保存、副本浏览器和副本恢复。\n• 高级版（" + P + "，需许可证）：缩略图、自动清理副本、空间上限、同时处理多个文档以及配置方案。\n即将推出。",
        ja: "Artify Autosave Pro は X 分ごと（1〜1440 分）にドキュメントの番号付きコピーを保存し、作業が失われるのを防ぎます。Photoshop と Illustrator に対応しています。\n• 無料版：自動保存、コピーのエクスプローラー、コピーの復元。\n• プレミアム版（" + P + "、ライセンス制）：サムネイル、コピーの自動整理、容量上限、複数ドキュメントの同時保存、プロファイル。\n近日公開。"
    });

    I("uvs",
        ["uvs", "uv suite", "uvs suite", "uv"],
        ["maya", "unwrap", "texel", "展开", "展開"],
        [["uvs", "plugin-detalle.html?id=uvs-suite"]], ["licencias", "notify"], {
        es: "Artify UVS Suite reúne todas las herramientas de UVs en una sola ventana dentro de Maya: 7 pestañas (Straighten, Layout, Cuts, Texel y más), interfaz en English, Español, Français y Português, y cada operación se deshace con un solo Ctrl+Z.\nPrecio: " + U + ". Disponible el " + UD.es + ".",
        en: "Artify UVS Suite puts all the UV tools you need in a single window inside Maya: 7 tabs (Straighten, Layout, Cuts, Texel and more), interface in English, Spanish, French and Portuguese, and every operation undoes with a single Ctrl+Z.\nPrice: " + U + ". Available on " + UD.en + ".",
        fr: "Artify UVS Suite réunit tous les outils d’UV dans une seule fenêtre de Maya : 7 onglets (Straighten, Layout, Cuts, Texel et plus), une interface en anglais, espagnol, français et portugais, et chaque opération s’annule d’un seul Ctrl+Z.\nPrix : " + U + ". Disponible le " + UD.fr + ".",
        pt: "O Artify UVS Suite reúne todas as ferramentas de UV em uma única janela dentro do Maya: 7 abas (Straighten, Layout, Cuts, Texel e mais), interface em inglês, espanhol, francês e português, e cada operação é desfeita com um único Ctrl+Z.\nPreço: " + U + ". Disponível em " + UD.pt + ".",
        zh: "Artify UVS Suite 把所有 UV 工具集中在 Maya 中的一个窗口里：7 个标签页（Straighten、Layout、Cuts、Texel 等），界面支持英语、西班牙语、法语和葡萄牙语，每个操作只需一次 Ctrl+Z 即可撤销。\n价格：" + U + "。" + UD.zh + " 上线。",
        ja: "Artify UVS Suite は、Maya 内のひとつのウィンドウに UV ツールをすべてまとめたプラグインです。7 つのタブ（Straighten、Layout、Cuts、Texel など）、英語・スペイン語・フランス語・ポルトガル語のインターフェースを備え、どの操作も Ctrl+Z 一回で元に戻せます。\n価格：" + U + "。" + UD.ja + " 発売。"
    });

    I("wrap",
        ["surface wrap", "wrap"],
        ["surface", "metahuman"],
        [["wrap", "plugin-detalle.html?id=surface-wrap"]], ["licencias"], {
        es: "Artify Surface Wrap es un plugin con licencia. Precio: " + W + ". Está próximamente: puedes dejar tu correo en el botón \"Avísame cuando salga\" de su ficha.",
        en: "Artify Surface Wrap is a licensed plugin. Price: " + W + ". It is coming soon: you can leave your email with the \"Notify me when it's out\" button on its page.",
        fr: "Artify Surface Wrap est un plugin sous licence. Prix : " + W + ". Il arrive bientôt : vous pouvez laisser votre e-mail avec le bouton « Prévenez-moi à sa sortie » sur sa fiche.",
        pt: "O Artify Surface Wrap é um plugin com licença. Preço: " + W + ". Chega em breve: você pode deixar seu e-mail no botão “Avise-me quando sair” na página dele.",
        zh: "Artify Surface Wrap 是一款需要许可证的插件。价格：" + W + "。即将推出：你可以在它的页面点击“上线时通知我”留下邮箱。",
        ja: "Artify Surface Wrap はライセンス制のプラグインです。価格：" + W + "。近日公開予定です。製品ページの「公開されたら通知する」ボタンからメールアドレスを登録できます。"
    });

    I("reticula",
        ["reticula", "reticulas", "grid", "grille", "grilles", "网格", "グリッド"],
        ["photoshop"],
        [DEV], ["development"], {
        es: "Artify Retícula Pro es un script para Photoshop que automatiza la creación de retículas y te ahorra el trabajo manual en cada proyecto. Mira su tarjeta en Artify Development para ver su disponibilidad y precio actuales.",
        en: "Artify Retícula Pro is a Photoshop script that automates grid creation and saves you manual work in every project. Check its card in Artify Development for current availability and price.",
        fr: "Artify Retícula Pro est un script pour Photoshop qui automatise la création de grilles et vous évite le travail manuel à chaque projet. Consultez sa fiche dans Artify Development pour sa disponibilité et son prix actuels.",
        pt: "O Artify Retícula Pro é um script para Photoshop que automatiza a criação de grids e poupa o trabalho manual em cada projeto. Veja o card dele no Artify Development para saber a disponibilidade e o preço atuais.",
        zh: "Artify Retícula Pro 是一款 Photoshop 脚本，可自动创建网格，让你在每个项目中省去手动操作。可用性和当前价格请查看 Artify Development 中它的卡片。",
        ja: "Artify Retícula Pro は、グリッド作成を自動化して毎回の手作業を省く Photoshop 用スクリプトです。現在の提供状況と価格は Artify Development のカードをご覧ください。"
    });

    I("licencias",
        ["licencia", "licencias", "license", "licenses", "licence", "licences", "licenca", "licencas", "activar", "activacion", "activer", "ativar", "许可证", "授权", "激活", "ライセンス", "認証"],
        ["codigo", "pc", "computador", "dispositivo", "code", "ordinateur", "电脑", "パソコン"],
        [DEV], ["development"], {
        es: "Los scripts con licencia (Autosave Pro Premium, UVS Suite y Surface Wrap) usan un código de 10 dígitos que solo se puede instalar en un PC a la vez, no en varios.",
        en: "Licensed scripts (Autosave Pro Premium, UVS Suite and Surface Wrap) use a 10-digit code that can only be installed on one PC at a time, not on several.",
        fr: "Les scripts sous licence (Autosave Pro Premium, UVS Suite et Surface Wrap) utilisent un code à 10 chiffres qui ne peut être installé que sur un seul PC à la fois, pas sur plusieurs.",
        pt: "Os scripts com licença (Autosave Pro Premium, UVS Suite e Surface Wrap) usam um código de 10 dígitos que só pode ser instalado em um PC por vez, não em vários.",
        zh: "需要许可证的脚本（Autosave Pro 高级版、UVS Suite 和 Surface Wrap）使用 10 位数字代码，同一时间只能安装在一台电脑上，不能多台使用。",
        ja: "ライセンス制のスクリプト（Autosave Pro プレミアム版、UVS Suite、Surface Wrap）は 10 桁のコードを使用し、同時に 1 台の PC にのみインストールできます。複数台では使えません。"
    });

    I("notify",
        ["avisame", "avisen", "notificame", "notify", "cuando sale", "cuando salga", "lanzamiento", "launch", "prevenez", "prevenir", "sortie", "avise", "aviseme", "lancamento", "通知", "上线", "发布", "発売", "リリース", "公開"],
        ["disponible", "available", "proximamente", "coming", "disponivel", "em breve", "bientot", "即将", "近日"],
        [DEV], ["development"], {
        es: "En la ficha de cada script de Artify Development pulsa \"Avísame cuando salga\", deja tu correo y marca la casilla de consentimiento. Te avisaremos por correo cuando esté disponible. UVS Suite sale el " + UD.es + ".",
        en: "On each script's page in Artify Development press \"Notify me when it's out\", leave your email and tick the consent box. We will email you when it is available. UVS Suite is released on " + UD.en + ".",
        fr: "Sur la fiche de chaque script d’Artify Development, cliquez sur « Prévenez-moi à sa sortie », laissez votre e-mail et cochez la case de consentement. Nous vous écrirons dès qu’il sera disponible. UVS Suite sort le " + UD.fr + ".",
        pt: "Na página de cada script do Artify Development, clique em “Avise-me quando sair”, deixe seu e-mail e marque a caixa de consentimento. Avisaremos por e-mail quando estiver disponível. O UVS Suite sai em " + UD.pt + ".",
        zh: "在 Artify Development 中每个脚本的页面上点击“上线时通知我”，留下邮箱并勾选同意框。上线后我们会通过邮件通知你。UVS Suite 将于 " + UD.zh + " 发布。",
        ja: "Artify Development の各スクリプトのページで「公開されたら通知する」を押し、メールアドレスを入力して同意のチェックを入れてください。公開されたらメールでお知らせします。UVS Suite は " + UD.ja + " 発売です。"
    });

    I("comprar",
        ["compr*", "pagar", "pago", "buy", "purchase", "adquirir", "acheter", "achat", "payer", "paiement", "pagamento", "购买", "买", "支付", "購入", "買", "支払"],
        ["metodos", "pse", "tarjeta", "nequi", "carte", "cartao"],
        [WA, DEV], ["licencias"], {
        es: "Los scripts marcados como \"Próximamente\" todavía no se pueden comprar: deja tu correo en \"Avísame cuando salga\" y te avisamos. Para dudas sobre la compra, escríbenos por WhatsApp.",
        en: "Scripts marked \"Coming soon\" cannot be purchased yet: leave your email with \"Notify me when it's out\" and we will let you know. For purchase questions, message us on WhatsApp.",
        fr: "Les scripts marqués « Bientôt disponible » ne peuvent pas encore être achetés : laissez votre e-mail avec « Prévenez-moi à sa sortie » et nous vous préviendrons. Pour toute question sur l’achat, écrivez-nous sur WhatsApp.",
        pt: "Os scripts marcados como “Em breve” ainda não podem ser comprados: deixe seu e-mail em “Avise-me quando sair” e avisaremos você. Para dúvidas sobre a compra, fale com a gente pelo WhatsApp.",
        zh: "标有“即将推出”的脚本暂时还不能购买：在“上线时通知我”中留下邮箱，我们会通知你。购买方面的问题请通过 WhatsApp 联系我们。",
        ja: "「近日公開」と表示されているスクリプトはまだ購入できません。「公開されたら通知する」からメールアドレスを登録していただければお知らせします。購入に関するご質問は WhatsApp でどうぞ。"
    });

    I("development",
        ["development", "script", "scripts", "plugin", "plugins", "herramientas", "tools", "outils", "ferramentas", "脚本", "插件", "スクリプト", "プラグイン"],
        ["precios scripts", "maya", "photoshop", "ツール", "工具"],
        [DEV], ["autosave", "uvs", "wrap", "reticula", "licencias"], {
        es: "Artify Development reúne scripts y plugins para artistas:\n• Artify Retícula Pro: script para Photoshop que automatiza retículas.\n• Artify Autosave Pro (Photoshop e Illustrator): guardado automático. Versión gratis limitada y Premium por " + P + ".\n• Artify UVS Suite (Maya): " + U + ", disponible el " + UD.es + ".\n• Artify Surface Wrap (plugin): " + W + ", próximamente.\n¿Quieres detalles de alguno?",
        en: "Artify Development gathers scripts and plugins for artists:\n• Artify Retícula Pro: Photoshop script that automates grids.\n• Artify Autosave Pro (Photoshop and Illustrator): autosave. Limited free version and Premium for " + P + ".\n• Artify UVS Suite (Maya): " + U + ", available on " + UD.en + ".\n• Artify Surface Wrap (plugin): " + W + ", coming soon.\nWant details on any of them?",
        fr: "Artify Development réunit des scripts et plugins pour artistes :\n• Artify Retícula Pro : script pour Photoshop qui automatise les grilles.\n• Artify Autosave Pro (Photoshop et Illustrator) : sauvegarde automatique. Version gratuite limitée et Premium à " + P + ".\n• Artify UVS Suite (Maya) : " + U + ", disponible le " + UD.fr + ".\n• Artify Surface Wrap (plugin) : " + W + ", bientôt disponible.\nVous voulez des détails sur l’un d’eux ?",
        pt: "O Artify Development reúne scripts e plugins para artistas:\n• Artify Retícula Pro: script para Photoshop que automatiza grids.\n• Artify Autosave Pro (Photoshop e Illustrator): salvamento automático. Versão gratuita limitada e Premium por " + P + ".\n• Artify UVS Suite (Maya): " + U + ", disponível em " + UD.pt + ".\n• Artify Surface Wrap (plugin): " + W + ", em breve.\nQuer detalhes de algum?",
        zh: "Artify Development 汇集了面向艺术家的脚本和插件：\n• Artify Retícula Pro：自动创建网格的 Photoshop 脚本。\n• Artify Autosave Pro（Photoshop 和 Illustrator）：自动保存。有功能受限的免费版，高级版售价 " + P + "。\n• Artify UVS Suite（Maya）：" + U + "，" + UD.zh + " 上线。\n• Artify Surface Wrap（插件）：" + W + "，即将推出。\n想了解哪一个的详情？",
        ja: "Artify Development ではアーティスト向けのスクリプトとプラグインを提供しています：\n• Artify Retícula Pro：グリッド作成を自動化する Photoshop 用スクリプト。\n• Artify Autosave Pro（Photoshop・Illustrator）：自動保存。機能限定の無料版と、" + P + " のプレミアム版があります。\n• Artify UVS Suite（Maya）：" + U + "、" + UD.ja + " 発売。\n• Artify Surface Wrap（プラグイン）：" + W + "、近日公開。\nどれか詳しく知りたいものはありますか？"
    });

    I("modelado",
        ["modelado", "modelar", "modeling", "modelling", "modelos", "personajes", "character*", "modelisation", "modeliser", "modelagem", "personnages", "personagens", "建模", "模型", "モデリング", "モデル", "キャラクター"],
        ["modelo", "3d", "objeto", "vehiculo", "objet", "vehicule", "veiculo", "角色", "乗り物"],
        [PROJ, WA], ["cotizar", "servicios"], {
        es: "Transformamos ideas en modelos tridimensionales cuidando cada detalle, desde objetos simples hasta escenarios complejos. Para cotizar, cuéntanos qué necesitas modelar y para qué lo usarás.",
        en: "We turn ideas into 3D models with attention to every detail, from simple objects to complex scenes. To get a quote, tell us what you need modeled and what it will be used for.",
        fr: "Nous transformons les idées en modèles 3D en soignant chaque détail, des objets simples aux scènes complexes. Pour un devis, dites-nous ce que vous voulez faire modéliser et à quoi il servira.",
        pt: "Transformamos ideias em modelos 3D cuidando de cada detalhe, de objetos simples a cenários complexos. Para um orçamento, conte o que você precisa modelar e para que vai usar.",
        zh: "我们把创意变成三维模型，从简单物体到复杂场景，用心处理每个细节。如需报价，请告诉我们你需要建模什么以及用途。",
        ja: "シンプルなオブジェクトから複雑なシーンまで、細部にこだわってアイデアを 3D モデルにします。お見積もりには、モデリングしたいものと用途を教えてください。"
    });

    I("animacion",
        ["animacion", "animar", "animation", "rigging", "rig", "animer", "animacao", "动画", "绑定", "アニメーション", "リグ", "リギング"],
        ["movimiento", "personaje", "mouvement", "movimento"],
        [WA], ["cotizar", "servicios"], {
        es: "Hacemos rigging profesional y animación con narrativa: damos movimiento y expresión a tus personajes para que cobren vida con fluidez, intención y emoción.",
        en: "We do professional rigging and story-driven animation: we give movement and expression to your characters so they come alive with fluidity, intent and emotion.",
        fr: "Nous réalisons du rigging professionnel et de l’animation narrative : nous donnons mouvement et expression à vos personnages pour qu’ils prennent vie avec fluidité, intention et émotion.",
        pt: "Fazemos rigging profissional e animação com narrativa: damos movimento e expressão aos seus personagens para que ganhem vida com fluidez, intenção e emoção.",
        zh: "我们提供专业绑定和富有叙事性的动画：为你的角色赋予动作和表情，让它们流畅、有意图、有情感地活起来。",
        ja: "プロのリギングと物語性のあるアニメーションを手がけています。キャラクターに動きと表情を与え、なめらかに、意図と感情をもって生き生きと動かします。"
    });

    I("render",
        ["render", "renders", "renderizado", "rendering", "render de producto", "rendu", "rendus", "渲染", "レンダリング", "レンダー"],
        ["producto", "product", "catalogo", "produit", "produto", "产品", "製品"],
        [WA], ["cotizar", "servicios"], {
        es: "Diseñamos renders de producto que destacan funcionalidad, forma y estilo, con acabados perfectos y listos para catálogos, lanzamientos y campañas.",
        en: "We create product renders that highlight function, form and style, with perfect finishes ready for catalogs, launches and campaigns.",
        fr: "Nous créons des rendus produit qui mettent en valeur la fonction, la forme et le style, avec des finitions impeccables, prêts pour catalogues, lancements et campagnes.",
        pt: "Criamos renders de produto que destacam função, forma e estilo, com acabamentos perfeitos e prontos para catálogos, lançamentos e campanhas.",
        zh: "我们制作突出功能、外形和风格的产品渲染图，细节精致，可直接用于产品目录、发布会和推广活动。",
        ja: "機能・形・スタイルを引き立てる製品レンダリングを制作します。仕上がりは美しく、カタログや製品発表、キャンペーンにそのまま使えます。"
    });

    I("entornos",
        ["entorno", "entornos", "arquitectura", "arquitectonico", "architecture", "environment*", "escenario*", "environnement*", "arquitetura", "ambiente*", "建筑", "环境", "场景", "建築", "環境", "背景"],
        ["fotorrealista", "visualizacion", "photorealiste", "fotorrealista", "写实", "フォトリアル"],
        [WA], ["cotizar", "servicios"], {
        es: "Generamos renders realistas e hiperrealistas en 3D de entornos y arquitectura, ideales para presentar, vender o visualizar un proyecto antes de construirlo, animarlo o iniciarlo.",
        en: "We produce realistic and hyper-realistic 3D renders of environments and architecture, ideal to present, sell or visualize a project before building, animating or starting it.",
        fr: "Nous produisons des rendus 3D réalistes et hyperréalistes d’environnements et d’architecture, idéaux pour présenter, vendre ou visualiser un projet avant de le construire, de l’animer ou de le lancer.",
        pt: "Geramos renders 3D realistas e hiper-realistas de ambientes e arquitetura, ideais para apresentar, vender ou visualizar um projeto antes de construí-lo, animá-lo ou iniciá-lo.",
        zh: "我们制作写实和超写实的环境与建筑三维渲染，非常适合在建造、制作动画或启动项目之前进行展示、销售或可视化。",
        ja: "環境や建築のリアル〜ハイパーリアルな 3D レンダリングを制作します。建設やアニメーション制作、プロジェクト開始前のプレゼン、販売、イメージ確認に最適です。"
    });

    I("vfx",
        ["vfx", "efectos", "visual effects", "simulacion", "simulaciones", "effets", "efeitos", "simulation", "simulacao", "特效", "视觉效果", "模拟", "エフェクト", "視覚効果", "シミュレーション"],
        ["cine", "audiovisual", "cinema", "电影", "映像"],
        [WA], ["cotizar", "servicios"], {
        es: "Combinamos creatividad y técnica para integrar efectos visuales y simulaciones que elevan cualquier pieza audiovisual a otro nivel.",
        en: "We combine creativity and technique to integrate visual effects and simulations that take any audiovisual piece to the next level.",
        fr: "Nous allions créativité et technique pour intégrer des effets visuels et des simulations qui font passer n’importe quelle pièce audiovisuelle à un autre niveau.",
        pt: "Combinamos criatividade e técnica para integrar efeitos visuais e simulações que levam qualquer peça audiovisual a outro nível.",
        zh: "我们结合创意与技术，加入视觉特效和模拟，让任何影音作品更上一层楼。",
        ja: "創造性と技術を組み合わせて視覚効果やシミュレーションを加え、あらゆる映像作品をワンランク上に引き上げます。"
    });

    I("servicios",
        ["servicios", "servicio", "services", "ofrecen", "ofreces", "prestations", "servicos", "servico", "proposez", "oferecem", "服务", "サービス"],
        ["hacen", "haces", "trabajos", "trabajan", "que hacen", "what do you do", "faites", "fazem", "做什么", "何をして"],
        [], ["modelado", "animacion", "render", "entornos", "vfx"], {
        es: "En Artify Studios hacemos:\n• Modelado 3D (personajes, entornos, productos y vehículos)\n• Animación y rigging\n• Render de producto\n• Entornos y arquitectura 3D\n• Efectos visuales (VFX)\n• Consultoría\n¿Sobre cuál quieres saber más?",
        en: "At Artify Studios we do:\n• 3D modeling (characters, environments, products and vehicles)\n• Animation and rigging\n• Product renders\n• Environments and 3D architecture\n• Visual effects (VFX)\n• Consulting\nWhich one would you like to know more about?",
        fr: "Chez Artify Studios, nous proposons :\n• Modélisation 3D (personnages, environnements, produits et véhicules)\n• Animation et rigging\n• Rendu produit\n• Environnements et architecture 3D\n• Effets visuels (VFX)\n• Conseil\nLequel vous intéresse ?",
        pt: "Na Artify Studios fazemos:\n• Modelagem 3D (personagens, ambientes, produtos e veículos)\n• Animação e rigging\n• Render de produto\n• Ambientes e arquitetura 3D\n• Efeitos visuais (VFX)\n• Consultoria\nSobre qual você quer saber mais?",
        zh: "Artify Studios 提供：\n• 三维建模（角色、环境、产品和交通工具）\n• 动画与绑定\n• 产品渲染\n• 环境与建筑三维\n• 视觉特效（VFX）\n• 咨询\n你想进一步了解哪一项？",
        ja: "Artify Studios のサービス：\n• 3D モデリング（キャラクター、環境、製品、乗り物）\n• アニメーションとリギング\n• 製品レンダリング\n• 環境・建築 3D\n• 視覚効果（VFX）\n• コンサルティング\nどれについて詳しく知りたいですか？"
    });

    I("cotizar",
        ["cotizar", "cotizacion", "presupuesto", "quote", "cuanto cuesta", "cuanto vale", "cuanto cobran", "tarifa*", "how much", "devis", "tarif*", "combien", "orcamento", "quanto custa", "quanto cobra", "报价", "多少钱", "見積", "料金", "いくら"],
        ["precio", "precios", "costo", "costos", "price", "valor", "cobran", "prix", "cout", "preco", "custo", "价格", "费用", "価格", "値段", "費用"],
        [WA, MAIL, FORM], ["tiempos", "contacto"], {
        es: "Con gusto te ayudamos con una cotización. El precio depende de cada proyecto, así que no puedo darte un valor aquí. Para cotizar, cuéntanos:\n1. Qué necesitas (modelo, animación, render, VFX…)\n2. Para qué se usará\n3. Referencias o ejemplos\n4. La fecha en que lo necesitas\nPuedes enviarlo por WhatsApp, correo o el formulario.",
        en: "We are happy to prepare a quote. The price depends on each project, so I can't give you a number here. To quote, tell us:\n1. What you need (model, animation, render, VFX…)\n2. What it will be used for\n3. References or examples\n4. The date you need it\nYou can send it by WhatsApp, email or the form.",
        fr: "Avec plaisir pour un devis. Le prix dépend de chaque projet, je ne peux donc pas vous donner de montant ici. Pour un devis, indiquez-nous :\n1. Ce dont vous avez besoin (modèle, animation, rendu, VFX…)\n2. À quoi il servira\n3. Des références ou des exemples\n4. La date à laquelle vous en avez besoin\nVous pouvez l’envoyer par WhatsApp, e-mail ou le formulaire.",
        pt: "Com prazer ajudamos com um orçamento. O preço depende de cada projeto, então não consigo dar um valor aqui. Para orçar, conte para a gente:\n1. O que você precisa (modelo, animação, render, VFX…)\n2. Para que será usado\n3. Referências ou exemplos\n4. A data em que você precisa\nVocê pode enviar por WhatsApp, e-mail ou pelo formulário.",
        zh: "很乐意为你报价。价格因项目而异，所以我无法在这里给出具体数字。报价请告诉我们：\n1. 你需要什么（模型、动画、渲染、VFX…）\n2. 用途\n3. 参考或示例\n4. 需要的日期\n可以通过 WhatsApp、邮件或联系表单发送。",
        ja: "お見積もりは喜んで承ります。料金はプロジェクトごとに異なるため、ここで金額をお伝えすることはできません。お見積もりには次の内容をお知らせください：\n1. 必要なもの（モデル、アニメーション、レンダリング、VFX など）\n2. 用途\n3. 参考資料や例\n4. 希望納期\nWhatsApp、メール、またはお問い合わせフォームからお送りください。"
    });

    I("tiempos",
        ["tiempos", "plazo", "plazos", "demora", "demoran", "tardan", "tarda", "entrega", "delivery", "how long", "delai", "delais", "livraison", "prazo", "prazos", "交付", "多久", "工期", "納期", "期間", "どのくらい"],
        ["cuanto tiempo", "urgente", "rapido", "urgent", "combien de temps", "quanto tempo", "急", "急ぎ"],
        [WA, FORM], ["cotizar"], {
        es: "El tiempo de entrega depende del tipo y la complejidad del proyecto. Cuéntanos qué necesitas y la fecha que tienes en mente, y te confirmamos si es posible.",
        en: "Delivery time depends on the type and complexity of the project. Tell us what you need and your target date, and we will confirm if it is possible.",
        fr: "Le délai de livraison dépend du type et de la complexité du projet. Dites-nous ce dont vous avez besoin et la date visée, et nous vous confirmerons si c’est possible.",
        pt: "O prazo de entrega depende do tipo e da complexidade do projeto. Conte o que você precisa e a data que tem em mente, e confirmamos se é possível.",
        zh: "交付时间取决于项目的类型和复杂程度。告诉我们你的需求和期望日期，我们会确认是否可行。",
        ja: "納期はプロジェクトの種類と複雑さによって異なります。必要な内容と希望の日付を教えていただければ、対応可能かご連絡します。"
    });

    I("software",
        ["software", "programas", "programa", "blender", "zbrush", "unreal", "substance", "photoshop", "logiciel", "logiciels", "programmes", "软件", "ソフト"],
        ["herramienta", "usan", "manejan", "utilisez", "usam", "使用", "使って"],
        [], ["servicios", "cotizar"], {
        es: "Trabajamos con Autodesk Maya, Blender, ZBrush, Substance Painter, Unreal Engine, DaVinci Resolve y Spark AR, y también con Photoshop, Illustrator, After Effects, Premiere Pro, Nuke y Unity, entre otros.",
        en: "We work with Autodesk Maya, Blender, ZBrush, Substance Painter, Unreal Engine, DaVinci Resolve and Spark AR, as well as Photoshop, Illustrator, After Effects, Premiere Pro, Nuke and Unity, among others.",
        fr: "Nous travaillons avec Autodesk Maya, Blender, ZBrush, Substance Painter, Unreal Engine, DaVinci Resolve et Spark AR, ainsi qu’avec Photoshop, Illustrator, After Effects, Premiere Pro, Nuke et Unity, entre autres.",
        pt: "Trabalhamos com Autodesk Maya, Blender, ZBrush, Substance Painter, Unreal Engine, DaVinci Resolve e Spark AR, além de Photoshop, Illustrator, After Effects, Premiere Pro, Nuke e Unity, entre outros.",
        zh: "我们使用 Autodesk Maya、Blender、ZBrush、Substance Painter、Unreal Engine、DaVinci Resolve 和 Spark AR，以及 Photoshop、Illustrator、After Effects、Premiere Pro、Nuke 和 Unity 等软件。",
        ja: "Autodesk Maya、Blender、ZBrush、Substance Painter、Unreal Engine、DaVinci Resolve、Spark AR のほか、Photoshop、Illustrator、After Effects、Premiere Pro、Nuke、Unity なども使用しています。"
    });

    // contacto: se arma con los datos de arriba
    var CT = {
        es: ["Puedes escribirnos por:", "Correo", "Ubicación", "También puedes usar el formulario de contacto de la página."],
        en: ["You can reach us through:", "Email", "Location", "You can also use the contact form on the page."],
        fr: ["Vous pouvez nous écrire via :", "E-mail", "Adresse", "Vous pouvez aussi utiliser le formulaire de contact de la page."],
        pt: ["Você pode falar com a gente por:", "E-mail", "Localização", "Você também pode usar o formulário de contato da página."],
        zh: ["你可以通过以下方式联系我们：", "邮箱", "所在地", "也可以使用页面上的联系表单。"],
        ja: ["お問い合わせ方法：", "メール", "所在地", "ページのお問い合わせフォームもご利用いただけます。"]
    };
    var CT_T = {};
    LANGS.forEach(function (L) {
        var c = CT[L], sep = (L === "zh" || L === "ja") ? "：" : (L === "fr" ? " : " : ": ");
        CT_T[L] = c[0] + "\n• WhatsApp" + sep + D.phone + (D.discord ? "\n• Discord" + sep + D.discord : "") + "\n• " + c[1] + sep + D.email + "\n• " + c[2] + sep + D.place + "\n" + c[3];
    });
    I("contacto",
        ["contacto", "contactar", "contact", "correo", "email", "telefono", "whatsapp", "numero", "ubicacion", "donde", "contacter", "contato", "contatar", "telephone", "telefone", "adresse", "联系", "电话", "邮箱", "邮件", "連絡", "問い合わせ", "電話", "メール"],
        ["escribir", "llamar", "direccion", "location", "phone", "onde", "在哪", "どこ"],
        ["@HELP", FORM], ["cotizar"], CT_T);

    I("humano",
        ["humano", "persona", "asesor", "agente", "human", "person", "hablar con", "humain", "personne", "pessoa", "atendente", "真人", "人工", "客服", "人間", "担当者", "スタッフ"],
        ["alguien", "someone", "quelqu un", "alguem", "有人", "誰か"],
        ["@HELP"], [], {
        es: "Claro, puedes hablar directamente con el equipo de Artify Studios" + dc(" por WhatsApp, Discord o correo.", " por WhatsApp o por correo."),
        en: "Of course, you can talk directly to the Artify Studios team" + dc(" on WhatsApp, Discord or by email.", " on WhatsApp or by email."),
        fr: "Bien sûr, vous pouvez parler directement avec l’équipe d’Artify Studios" + dc(" sur WhatsApp, Discord ou par e-mail.", " sur WhatsApp ou par e-mail."),
        pt: "Claro, você pode falar diretamente com a equipe da Artify Studios" + dc(" pelo WhatsApp, Discord ou e-mail.", " pelo WhatsApp ou e-mail."),
        zh: "当然，你可以通过 WhatsApp" + dc("、Discord", "") + " 或邮件直接联系 Artify Studios 团队。",
        ja: "もちろんです。Artify Studios のチームに WhatsApp" + dc("、Discord", "") + "、またはメールで直接ご連絡いただけます。"
    });

    I("bot",
        ["eres un bot", "eres un robot", "eres humano", "eres real", "eres una persona", "quien eres", "que eres", "are you a bot", "are you human", "are you real", "who are you", "tu es un bot", "es tu un robot", "qui es tu", "qui etes vous", "voce e um bot", "voce e humano", "quem e voce", "你是谁", "机器人", "あなたは誰", "ボット", "ロボット"],
        [],
        ["@HELP"], ["servicios", "cotizar"], {
        es: "Soy el asistente virtual de Artify Studios: un programa, no una persona. Puedo contarte sobre servicios, cotizaciones y scripts, y recordar de qué estamos hablando. Si prefieres hablar con una persona, el equipo te atiende por WhatsApp" + dc(" o Discord.", "."),
        en: "I'm Artify Studios' virtual assistant: a program, not a person. I can tell you about services, quotes and scripts, and remember what we are talking about. If you prefer a person, the team is available on WhatsApp" + dc(" or Discord.", "."),
        fr: "Je suis l’assistant virtuel d’Artify Studios : un programme, pas une personne. Je peux vous parler des services, des devis et des scripts, et me souvenir du sujet de notre conversation. Si vous préférez parler à une personne, l’équipe vous répond sur WhatsApp" + dc(" ou Discord.", "."),
        pt: "Sou o assistente virtual da Artify Studios: um programa, não uma pessoa. Posso falar sobre serviços, orçamentos e scripts, e lembrar do que estamos conversando. Se preferir falar com uma pessoa, a equipe atende pelo WhatsApp" + dc(" ou Discord.", "."),
        zh: "我是 Artify Studios 的虚拟助手：一个程序，不是真人。我可以介绍服务、报价和脚本，并记住我们正在聊的话题。如果你想和真人沟通，团队可以通过 WhatsApp" + dc(" 或 Discord", "") + " 为你服务。",
        ja: "Artify Studios のバーチャルアシスタントです。人ではなくプログラムです。サービス、お見積もり、スクリプトについてご案内でき、会話の流れも覚えています。担当者と話したい場合は、WhatsApp" + dc(" または Discord", "") + " でチームが対応します。"
    });

    I("estado",
        ["como estas", "como vas", "que tal", "como te va", "how are you", "comment ca va", "comment allez vous", "ca va", "tudo bem", "como vai", "你好吗", "お元気", "元気"],
        [],
        [], MAIN, {
        es: "¡Muy bien, gracias por preguntar! ¿Qué te gustaría saber de Artify Studios?",
        en: "Doing great, thanks for asking! What would you like to know about Artify Studios?",
        fr: "Très bien, merci de demander ! Que voulez-vous savoir sur Artify Studios ?",
        pt: "Muito bem, obrigado por perguntar! O que você gostaria de saber sobre a Artify Studios?",
        zh: "我很好，谢谢关心！你想了解 Artify Studios 的哪些内容？",
        ja: "元気です、ありがとうございます！Artify Studios について何を知りたいですか？"
    });

    I("quien",
        ["quien", "quienes", "juan", "esteban", "piedrahita", "who", "about", "quem", "谁", "誰"],
        ["artista", "estudio", "studio", "sobre mi", "artiste", "artist", "sobre mim", "艺术家", "アーティスト"],
        [ABOUT], ["servicios", "contacto"], {
        es: "Artify Studios es el estudio de Juan Esteban Piedrahita, artista 3D especializado en modelado, texturizado y animación. Está en Armenia, Quindío (Colombia) y toma proyectos freelance, colaboraciones y consultas.",
        en: "Artify Studios is the studio of Juan Esteban Piedrahita, a 3D artist specialized in modeling, texturing and animation. It is based in Armenia, Quindío (Colombia) and takes freelance projects, collaborations and inquiries.",
        fr: "Artify Studios est le studio de Juan Esteban Piedrahita, artiste 3D spécialisé en modélisation, texturing et animation. Il est basé à Armenia, Quindío (Colombie) et accepte des projets freelance, des collaborations et des demandes.",
        pt: "A Artify Studios é o estúdio de Juan Esteban Piedrahita, artista 3D especializado em modelagem, texturização e animação. Fica em Armenia, Quindío (Colômbia) e aceita projetos freelance, colaborações e consultas.",
        zh: "Artify Studios 是 Juan Esteban Piedrahita 的工作室，他是一名专注于建模、贴图和动画的三维艺术家。工作室位于哥伦比亚昆迪奥省亚美尼亚市，承接自由职业项目、合作和咨询。",
        ja: "Artify Studios は、モデリング・テクスチャリング・アニメーションを専門とする 3D アーティスト、Juan Esteban Piedrahita のスタジオです。コロンビアのキンディオ県アルメニアを拠点に、フリーランス案件、コラボレーション、ご相談を受け付けています。"
    });

    I("cv",
        ["cv", "curriculum", "certificado", "certificados", "resume", "hoja de vida", "experiencia", "certificat", "certificats", "curriculo", "简历", "证书", "履歴書", "証明書", "経歴"],
        ["certificate", "sony", "b2", "experience", "经验"],
        [ABOUT], ["contacto"], {
        es: "En la sección Sobre mí encuentras los botones para ver el CV, el Certificado B2 y el Certificado de Sony Pictures Animation.",
        en: "In the About me section you will find buttons to see the CV, the B2 Certificate and the Sony Pictures Animation Certificate.",
        fr: "Dans la section À propos, vous trouverez les boutons pour voir le CV, le certificat B2 et le certificat de Sony Pictures Animation.",
        pt: "Na seção Sobre mim você encontra os botões para ver o currículo, o Certificado B2 e o Certificado da Sony Pictures Animation.",
        zh: "在“关于我”部分，你可以找到查看简历、B2 证书和 Sony Pictures Animation 证书的按钮。",
        ja: "「私について」セクションに、履歴書、B2 証明書、Sony Pictures Animation の修了証を見るボタンがあります。"
    });

    I("proyectos",
        ["proyectos", "portafolio", "portfolio", "trabajos anteriores", "projects", "ejemplos", "projets", "projetos", "portfolio", "作品", "项目", "作品集", "プロジェクト", "ポートフォリオ"],
        ["muestras", "galeria", "formula", "f1", "exemples", "exemplos", "galerie"],
        [PROJ], ["cotizar"], {
        es: "Puedes ver el trabajo de Artify Studios en la sección Proyectos. Entre los destacados está la Formula One Signature Collection: 9 monoplazas y 1 entorno, modelados en Maya y Substance Painter.",
        en: "You can see Artify Studios' work in the Projects section. A featured one is the Formula One Signature Collection: 9 single-seaters and 1 environment, modeled in Maya and Substance Painter.",
        fr: "Vous pouvez voir le travail d’Artify Studios dans la section Projets. Parmi les projets phares : la Formula One Signature Collection, 9 monoplaces et 1 environnement, modélisés dans Maya et Substance Painter.",
        pt: "Você pode ver o trabalho da Artify Studios na seção Projetos. Entre os destaques está a Formula One Signature Collection: 9 monopostos e 1 ambiente, modelados no Maya e no Substance Painter.",
        zh: "你可以在“项目”部分查看 Artify Studios 的作品。其中的代表作是 Formula One Signature Collection：9 辆单座赛车和 1 个场景，使用 Maya 和 Substance Painter 制作。",
        ja: "Artify Studios の作品は「プロジェクト」セクションでご覧いただけます。注目作は Formula One Signature Collection で、9 台のフォーミュラカーと 1 つの環境を Maya と Substance Painter で制作しました。"
    });

    I("cursos",
        ["cursos", "curso", "basics", "aprender", "clases", "courses", "course", "learn", "cours", "formation", "apprendre", "aulas", "课程", "学习", "教程", "コース", "講座"],
        ["tutorial", "tutoriales", "ensenar", "academia", "tutoriel", "学び", "勉強"],
        [["courses", "cursos.html"]], ["contacto"], {
        es: "Artify Basics es la sección de cursos del sitio. Entra para ver los cursos disponibles y sus detalles.",
        en: "Artify Basics is the courses section of the site. Go in to see the available courses and their details.",
        fr: "Artify Basics est la section des cours du site. Ouvrez-la pour voir les cours disponibles et leurs détails.",
        pt: "Artify Basics é a seção de cursos do site. Entre para ver os cursos disponíveis e seus detalhes.",
        zh: "Artify Basics 是网站的课程版块。进入即可查看现有课程及详情。",
        ja: "Artify Basics はサイトのコースセクションです。開講中のコースと詳細はこちらでご覧ください。"
    });

    I("diseno",
        ["diseno", "disenador", "logo", "logos", "branding", "design", "designer", "graphisme", "设计", "标志", "デザイン", "ロゴ"],
        ["marca", "grafico", "marque", "graphique", "品牌", "ブランド"],
        [["design", "diseño_visual.html"]], ["cotizar"], {
        es: "En la sección Diseñador visual encuentras el trabajo de diseño visual de Artify Studios.",
        en: "In the Visual designer section you will find Artify Studios' visual design work.",
        fr: "Dans la section Designer visuel, vous trouverez le travail de design visuel d’Artify Studios.",
        pt: "Na seção Designer visual você encontra o trabalho de design visual da Artify Studios.",
        zh: "在“视觉设计”部分可以看到 Artify Studios 的视觉设计作品。",
        ja: "「ビジュアルデザイン」セクションで Artify Studios のビジュアルデザイン作品をご覧いただけます。"
    });

    I("gracias",
        ["gracias", "thanks", "thank you", "chao", "adios", "bye", "listo", "merci", "au revoir", "obrigado", "obrigada", "tchau", "谢谢", "再见", "ありがとう", "さようなら"],
        ["vale", "ok", "d accord", "beleza", "好的", "了解"],
        [], ["servicios", "contacto"], {
        es: "¡Con gusto! Si tienes otra duda, aquí estoy.",
        en: "You're welcome! If you have another question, I'm here.",
        fr: "Avec plaisir ! Si vous avez une autre question, je suis là.",
        pt: "Por nada! Se tiver outra dúvida, estou aqui.",
        zh: "不客气！如果还有其他问题，随时问我。",
        ja: "どういたしまして！ほかにご質問があれば、いつでもどうぞ。"
    });

    I("saludo",
        ["hola", "buenas", "buenos", "hey", "hello", "hi", "saludos", "bonjour", "salut", "bonsoir", "ola", "oi", "bom dia", "boa tarde", "boa noite", "你好", "您好", "嗨", "こんにちは", "こんばんは", "おはよう"],
        [],
        [], MAIN, {
        es: "¡Hola! ¿En qué puedo ayudarte?",
        en: "Hi! How can I help you?",
        fr: "Bonjour ! Comment puis-je vous aider ?",
        pt: "Olá! Como posso ajudar?",
        zh: "你好！有什么可以帮你的？",
        ja: "こんにちは！何かお手伝いできることはありますか？"
    });

    var FALLBACK = {
        a: ["@HELP"], s: MAIN, t: {
            es: "Eso lo resuelve mejor el equipo directamente: escríbenos por WhatsApp" + dc(" o entra a nuestro Discord", "") + " y te responden. Mientras tanto, puedo ayudarte con estos temas:",
            en: "The team can answer that best: message us on WhatsApp" + dc(" or join our Discord", "") + " and they will reply. Meanwhile, I can help with these topics:",
            fr: "L’équipe pourra mieux vous répondre : écrivez-nous sur WhatsApp" + dc(" ou rejoignez notre Discord", "") + " et elle vous répondra. En attendant, je peux vous aider sur ces sujets :",
            pt: "A equipe responde isso melhor: fale com a gente pelo WhatsApp" + dc(" ou entre no nosso Discord", "") + " e eles respondem. Enquanto isso, posso ajudar com estes temas:",
            zh: "这个问题由团队直接回答会更好：请通过 WhatsApp" + dc(" 或我们的 Discord", "") + " 联系，他们会回复你。在此期间，我可以帮你了解这些主题：",
            ja: "そのご質問はチームが直接お答えするのが一番です。WhatsApp" + dc(" または Discord", "") + " からご連絡いただければ担当者が返信します。それまでの間、次のトピックについてご案内できます："
        }
    };

    // Seguimiento: si antes hablaban de un script y ahora preguntan "y el precio?", se responde sobre ese script.
    var PRICE_OF = {
        autosave: {
            es: "Autosave Pro tiene una versión gratis limitada y una versión Premium por " + P + " (licencia para 1 PC).",
            en: "Autosave Pro has a limited free version and a Premium version for " + P + " (1-PC license).",
            fr: "Autosave Pro a une version gratuite limitée et une version Premium à " + P + " (licence pour 1 PC).",
            pt: "O Autosave Pro tem uma versão gratuita limitada e uma versão Premium por " + P + " (licença para 1 PC).",
            zh: "Autosave Pro 有功能受限的免费版，以及售价 " + P + " 的高级版（1 台电脑的许可证）。",
            ja: "Autosave Pro には機能限定の無料版と、" + P + " のプレミアム版（PC 1 台用ライセンス）があります。"
        },
        uvs: {
            es: "UVS Suite cuesta " + U + " y sale el " + UD.es + ".",
            en: "UVS Suite costs " + U + " and is released on " + UD.en + ".",
            fr: "UVS Suite coûte " + U + " et sort le " + UD.fr + ".",
            pt: "O UVS Suite custa " + U + " e sai em " + UD.pt + ".",
            zh: "UVS Suite 售价 " + U + "，" + UD.zh + " 上线。",
            ja: "UVS Suite の価格は " + U + " で、" + UD.ja + " 発売です。"
        },
        wrap: {
            es: "Surface Wrap cuesta " + W + " y está próximamente.",
            en: "Surface Wrap costs " + W + " and is coming soon.",
            fr: "Surface Wrap coûte " + W + " et arrive bientôt.",
            pt: "O Surface Wrap custa " + W + " e chega em breve.",
            zh: "Surface Wrap 售价 " + W + "，即将推出。",
            ja: "Surface Wrap の価格は " + W + " で、近日公開予定です。"
        },
        reticula: {
            es: "Para ver el precio actual de Retícula Pro, revisa su tarjeta en Artify Development.",
            en: "For Retícula Pro's current price, check its card in Artify Development.",
            fr: "Pour le prix actuel de Retícula Pro, consultez sa fiche dans Artify Development.",
            pt: "Para ver o preço atual do Retícula Pro, confira o card dele no Artify Development.",
            zh: "Retícula Pro 的当前价格请查看 Artify Development 中它的卡片。",
            ja: "Retícula Pro の現在の価格は Artify Development のカードでご確認ください。"
        }
    };
    var PRICE_URL = { autosave: "plugin-detalle.html?id=autosave-pro", uvs: "plugin-detalle.html?id=uvs-suite", wrap: "plugin-detalle.html?id=surface-wrap", reticula: "artify-development.html" };
    var PRICE_WORDS = ["precio", "precios", "cuanto", "cuesta", "vale", "costo", "price", "cost", "much", "prix", "combien", "coute", "preco", "quanto", "custa", "价格", "多少钱", "价钱", "価格", "値段", "いくら", "料金"].map(nkey);

    // Presentarse: "me llamo Ana", "my name is Ana", "je m'appelle Ana", "me chamo Ana", "我叫小明", "私の名前はさくらです"
    var NAME_RE = [
        /(?:me llamo|mi nombre es|my name is|i am called|je m['’]appelle|mon nom est|meu nome [eé]|me chamo|eu me chamo)\s+([\p{L}]{2,20})/iu,
        /(?:我叫|我的名字是)\s*([\p{L}]{1,10})/u,
        /(?:私の名前は|名前は|わたしは)\s*([\p{L}]{1,12})/u
    ];
    var NICE = {
        es: function (n) { return "Mucho gusto, " + n + ". ¿En qué te puedo ayudar?"; },
        en: function (n) { return "Nice to meet you, " + n + ". How can I help you?"; },
        fr: function (n) { return "Enchanté, " + n + ". Comment puis-je vous aider ?"; },
        pt: function (n) { return "Prazer, " + n + ". Como posso ajudar?"; },
        zh: function (n) { return "很高兴认识你，" + n + "。有什么可以帮你的？"; },
        ja: function (n) { return n + "さん、はじめまして。何かお手伝いできることはありますか？"; }
    };
    var AGAIN = {
        es: function (n) { return "¡Hola de nuevo, " + n + "! ¿En qué te ayudo?"; },
        en: function (n) { return "Hi again, " + n + "! How can I help?"; },
        fr: function (n) { return "Rebonjour, " + n + " ! Que puis-je faire pour vous ?"; },
        pt: function (n) { return "Olá de novo, " + n + "! Como posso ajudar?"; },
        zh: function (n) { return n + "，又见面了！有什么可以帮你的？"; },
        ja: function (n) { return n + "さん、こんにちは！何かお手伝いしましょうか？"; }
    };

    var last = null, userName = "";

    function byId(id) { var i; for (i = 0; i < INTENTS.length; i++) { if (INTENTS[i].id === id) { return INTENTS[i]; } } return null; }
    // convierte una respuesta (intent, fallback o especial) al idioma activo
    function render(o, L) { return { t: typeof o.t === "string" ? o.t : pick(o.t, L), a: o.a || [], s: o.s && o.s.length ? o.s : MAIN }; }

    function answer(text) { var o = answerRaw(text); last = o.id; return o; }
    function answerRaw(text) {
        var L = lang(), n = norm(text), tokens = n.split(" "), full = " " + n + " ", best = null, bestScore = 0, i, j, sc, it, m, ask = false, nm;
        for (i = 0; i < NAME_RE.length && !m; i++) { m = NAME_RE[i].exec(String(text)); }
        if (m) {
            nm = m[1].replace(/(です|と申します|だよ|だ)$/, "");
            userName = /[a-z]/i.test(nm.charAt(0)) ? nm.charAt(0).toUpperCase() + nm.slice(1).toLowerCase() : nm;
            last = null;
            return { id: "nombre", r: { t: NICE[L](userName), a: [], s: MAIN } };
        }
        for (i = 0; i < INTENTS.length; i++) {
            it = INTENTS[i]; sc = 0;
            for (j = 0; j < it.strong.length; j++) { if (has(tokens, full, it.strong[j])) { sc += 3; } }
            for (j = 0; j < it.weak.length; j++) { if (has(tokens, full, it.weak[j])) { sc += 1; } }
            if (sc > bestScore) { bestScore = sc; best = it; }
        }
        for (j = 0; j < PRICE_WORDS.length; j++) { if (has(tokens, full, PRICE_WORDS[j])) { ask = true; } }
        if (ask && last && PRICE_OF[last] && (!best || best.id === "cotizar" || best.id === last)) {
            return { id: last, r: { t: PRICE_OF[last][L], a: [["more", PRICE_URL[last]]], s: ["licencias", "notify"] } };
        }
        if (best && best.id === "saludo" && userName) {
            return { id: best.id, r: { t: AGAIN[L](userName), a: [], s: MAIN } };
        }
        return best ? { id: best.id, r: render(best, L) } : { id: null, r: render(FALLBACK, L) };
    }

    // ===================== interfaz =====================
    var TXT = {
        es: { title: "Asistente de Artify", sub: "En línea · Te respondo al instante", ph: "Escribe tu pregunta…", send: "Enviar", open: "Abrir asistente", close: "Cerrar", hello: "¡Hola! Soy el asistente virtual de Artify Studios. Pregúntame lo que quieras sobre nuestros servicios, cotizaciones o scripts y te ayudo; si necesitas a una persona, te conecto con el equipo. ¿Por dónde empezamos?", note: "No guardamos tu conversación.", switched: "Listo, sigo en español." },
        en: { title: "Artify Assistant", sub: "Online · I reply instantly", ph: "Type your question…", send: "Send", open: "Open assistant", close: "Close", hello: "Hi! I'm Artify Studios' virtual assistant. Ask me anything about our services, quotes or scripts and I'll help; if you need a person, I'll connect you with the team. Where shall we start?", note: "We do not store your conversation.", switched: "Sure, I'll continue in English." },
        fr: { title: "Assistant Artify", sub: "En ligne · Réponse immédiate", ph: "Écrivez votre question…", send: "Envoyer", open: "Ouvrir l’assistant", close: "Fermer", hello: "Bonjour ! Je suis l’assistant virtuel d’Artify Studios. Posez-moi vos questions sur nos services, devis ou scripts et je vous aide ; si vous avez besoin d’une personne, je vous mets en contact avec l’équipe. Par où commençons-nous ?", note: "Nous n’enregistrons pas votre conversation.", switched: "Entendu, je continue en français." },
        pt: { title: "Assistente da Artify", sub: "Online · Respondo na hora", ph: "Digite sua pergunta…", send: "Enviar", open: "Abrir assistente", close: "Fechar", hello: "Olá! Sou o assistente virtual da Artify Studios. Pergunte o que quiser sobre nossos serviços, orçamentos ou scripts e eu ajudo; se precisar de uma pessoa, conecto você com a equipe. Por onde começamos?", note: "Não guardamos sua conversa.", switched: "Certo, vou continuar em português." },
        zh: { title: "Artify 助手", sub: "在线 · 即时回复", ph: "输入你的问题…", send: "发送", open: "打开助手", close: "关闭", hello: "你好！我是 Artify Studios 的虚拟助手。关于我们的服务、报价或脚本，有什么问题都可以问我；如果需要真人帮助，我会为你联系团队。我们从哪里开始？", note: "我们不会保存你的对话。", switched: "好的，接下来我会用中文回复。" },
        ja: { title: "Artify アシスタント", sub: "オンライン · すぐに返信します", ph: "質問を入力してください…", send: "送信", open: "アシスタントを開く", close: "閉じる", hello: "こんにちは！Artify Studios のバーチャルアシスタントです。サービス、お見積もり、スクリプトについて何でも聞いてください。担当者と話したい場合はチームにおつなぎします。何から始めましょうか？", note: "会話は保存されません。", switched: "承知しました。ここからは日本語でお答えします。" }
    };
    var CSS = [
        ".ac-root{position:fixed;right:0;bottom:0;z-index:1060;font-family:'Inter',system-ui,-apple-system,Segoe UI,Roboto,sans-serif}",
        ".ac-launch{position:fixed;right:20px;bottom:82px;width:50px;height:50px;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center}",
        ".ac-launch{background:radial-gradient(130% 120% at 30% 15%,rgba(255,255,255,.22) 0%,rgba(255,255,255,.06) 40%,rgba(255,255,255,0) 65%),rgba(28,28,34,.42);-webkit-backdrop-filter:blur(14px) saturate(180%);backdrop-filter:blur(14px) saturate(180%);border:1px solid rgba(255,255,255,.18);box-shadow:inset 0 1px 1px rgba(255,255,255,.4),inset 0 -3px 8px rgba(0,0,0,.35),0 8px 24px rgba(0,0,0,.35);color:#fff;transition:transform .3s ease,box-shadow .3s ease,border-color .3s ease,opacity .3s ease,visibility .3s}",
        ".ac-launch::after{content:'';position:absolute;inset:-1px;border-radius:inherit;background:radial-gradient(130% 120% at 30% 15%,rgba(255,255,255,.3) 0%,rgba(255,255,255,0) 55%),linear-gradient(135deg,rgba(143,29,44,.94),rgba(217,72,95,.88));opacity:0;transition:opacity .3s ease;pointer-events:none}",
        ".ac-launch:hover,.ac-launch:focus-visible{border-color:rgba(255,113,130,.55);box-shadow:inset 0 1px 1px rgba(255,255,255,.45),inset 0 -3px 8px rgba(0,0,0,.25),0 10px 28px rgba(201,74,90,.45)}",
        ".ac-launch:hover::after,.ac-launch:focus-visible::after{opacity:1}",
        ".ac-launch svg{position:relative;z-index:1}",
        ".ac-launch:hover{transform:translateY(-3px)}",
        ".ac-launch:focus-visible,.ac-x:focus-visible,.ac-chip:focus-visible,.ac-act:focus-visible,.ac-send:focus-visible{outline:2px solid #ff7182;outline-offset:2px}",
        ".ac-launch svg{width:24px;height:24px}",
        ".ac-panel{position:fixed;right:20px;bottom:144px;width:360px;max-width:calc(100vw - 20px);height:520px;max-height:calc(100vh - 180px);display:flex;flex-direction:column;background:#141414;color:#e5e7eb;border:1px solid #2b2b2b;border-radius:16px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.6);opacity:0;visibility:hidden;transform:translateY(12px) scale(.98);transition:opacity .2s,transform .2s,visibility .2s}",
        ".ac-panel.open{opacity:1;visibility:visible;transform:none}",
        ".ac-head{display:flex;align-items:center;gap:.7rem;padding:.8rem 1rem;background:linear-gradient(135deg,#8f1d2c,#b83a4d);color:#fff}",
        ".ac-av{width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;flex:none}",
        ".ac-av svg{width:20px;height:20px}",
        ".ac-ht{flex:1;min-width:0}.ac-ht strong{display:block;font-size:.95rem;line-height:1.2}.ac-ht span{font-size:.75rem;opacity:.85}",
        ".ac-x{background:none;border:0;color:#fff;cursor:pointer;padding:.25rem;border-radius:6px;display:flex}.ac-x svg{width:20px;height:20px}",
        ".ac-msgs{flex:1;overflow-y:auto;padding:1rem;display:flex;flex-direction:column;gap:.6rem;scroll-behavior:smooth}",
        ".ac-m{max-width:86%;padding:.6rem .85rem;border-radius:14px;font-size:.9rem;line-height:1.45;white-space:pre-line;word-wrap:break-word}",
        ".ac-bot{align-self:flex-start;background:#1f1f1f;border:1px solid #2b2b2b;border-bottom-left-radius:4px}",
        ".ac-usr{align-self:flex-end;background:linear-gradient(135deg,#8f1d2c,#b83a4d);color:#fff;border-bottom-right-radius:4px}",
        ".ac-acts,.ac-chips{display:flex;flex-wrap:wrap;gap:.4rem;align-self:flex-start;max-width:100%}",
        ".ac-act{display:inline-flex;align-items:center;padding:.4rem .8rem;border-radius:999px;background:#8f1d2c;color:#fff!important;font-size:.8rem;font-weight:600;text-decoration:none!important}",
        ".ac-act:hover{background:#a92f43}",
        ".ac-chip{padding:.35rem .75rem;border-radius:999px;border:1px solid #8f1d2c;background:transparent;color:#ff7182;font-size:.8rem;cursor:pointer;font-family:inherit}",
        ".ac-chip:hover{background:rgba(143,29,44,.25)}",
        ".ac-dots{display:flex;gap:4px;padding:.2rem 0}.ac-dots i{width:7px;height:7px;border-radius:50%;background:#9ca3af;animation:acb 1s infinite}.ac-dots i:nth-child(2){animation-delay:.15s}.ac-dots i:nth-child(3){animation-delay:.3s}",
        "@keyframes acb{0%,60%,100%{opacity:.3;transform:none}30%{opacity:1;transform:translateY(-3px)}}",
        ".ac-form{display:flex;gap:.5rem;padding:.7rem;border-top:1px solid #2b2b2b;background:#111}",
        ".ac-in{flex:1;min-width:0;background:#1a1a1a;border:1px solid #333;border-radius:999px;color:#fff;padding:.55rem .9rem;font-size:.9rem;font-family:inherit}.ac-in:focus{outline:none;border-color:#d9485f}",
        ".ac-send{width:40px;height:40px;border:0;border-radius:50%;background:#8f1d2c;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;flex:none}.ac-send:hover{background:#a92f43}.ac-send svg{width:18px;height:18px}",
        ".ac-note{font-size:.68rem;color:#6b7280;text-align:center;padding:.1rem .8rem .5rem;background:#111}",
        // liquid glass del panel
        ".ac-panel{background:radial-gradient(140% 90% at 12% 0%,rgba(255,255,255,.13) 0%,rgba(255,255,255,.04) 32%,rgba(255,255,255,0) 58%),rgba(20,20,26,.62);-webkit-backdrop-filter:blur(26px) saturate(185%);backdrop-filter:blur(26px) saturate(185%);border:1px solid rgba(255,255,255,.14);border-radius:20px;box-shadow:inset 0 1px 1px rgba(255,255,255,.28),inset 0 0 0 1px rgba(255,255,255,.03),inset 0 -12px 32px rgba(0,0,0,.28),0 24px 60px rgba(0,0,0,.55)}",
        ".ac-head{background:radial-gradient(120% 140% at 15% 0%,rgba(255,255,255,.22),rgba(255,255,255,0) 55%),linear-gradient(135deg,rgba(143,29,44,.78),rgba(184,58,77,.58));border-bottom:1px solid rgba(255,255,255,.12);box-shadow:inset 0 1px 0 rgba(255,255,255,.25)}",
        ".ac-av{border:1px solid rgba(255,255,255,.25);box-shadow:inset 0 1px 1px rgba(255,255,255,.35)}",
        ".ac-bot{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);box-shadow:inset 0 1px 0 rgba(255,255,255,.08)}",
        ".ac-usr{background:linear-gradient(135deg,rgba(143,29,44,.92),rgba(184,58,77,.82));box-shadow:inset 0 1px 0 rgba(255,255,255,.22)}",
        ".ac-chip{background:rgba(255,255,255,.04);border-color:rgba(217,72,95,.55)}",
        ".ac-form{background:rgba(0,0,0,.2);border-top:1px solid rgba(255,255,255,.08)}",
        ".ac-in{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);box-shadow:inset 0 1px 2px rgba(0,0,0,.25)}",
        ".ac-send{background:linear-gradient(135deg,rgba(143,29,44,.95),rgba(201,74,90,.88));box-shadow:inset 0 1px 0 rgba(255,255,255,.25)}",
        ".ac-note{background:rgba(0,0,0,.2);color:rgba(229,231,235,.55)}",
        "@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.ac-panel{background:#141418}}",
        "@media (max-width:575px){.ac-panel{right:8px;left:8px;bottom:8px;width:auto;max-width:none;height:auto;max-height:calc(100vh - 90px);min-height:380px}.ac-root.is-open .ac-launch{display:none}}",
        "@media (prefers-reduced-motion:reduce){.ac-panel,.ac-launch,.ac-launch::after{transition:none}.ac-launch:hover{transform:none}.ac-dots i{animation:none}.ac-msgs{scroll-behavior:auto}}"
    ].join("\n");
    var ICON = {
        chat: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg>',
        x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
        send: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 11.5 21 3l-8.5 18-2.3-7.2z"/></svg>',
        bot: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a1.5 1.5 0 0 1 .8 2.8V6H17a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h4.2V4.8A1.5 1.5 0 0 1 12 2zM8.5 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm7 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg>'
    };

    var root, panel, msgs, input, launch, sendBtn, closeBtn, titleEl, subEl, noteEl, helloEl = null;
    var started = false, busy = false, userSpoke = false, lastActs = [], lastChips = MAIN;

    function el(tag, cls, html) { var e = document.createElement(tag); if (cls) { e.className = cls; } if (html) { e.innerHTML = html; } return e; }
    function scroll() { msgs.scrollTop = msgs.scrollHeight; }
    function clearChoices() { var o = msgs.querySelectorAll(".ac-chips,.ac-acts"), i; for (i = 0; i < o.length; i++) { o[i].parentNode.removeChild(o[i]); } }
    function addMsg(text, who) { var m = el("div", "ac-m " + (who === "usr" ? "ac-usr" : "ac-bot")); m.textContent = text; msgs.appendChild(m); scroll(); return m; }
    function addActions(list) {
        var L = lang(), box, i, a, lb, ext;
        lastActs = list || [];
        if (!list || !list.length) { return; }
        list = list.reduce(function (acc, x) { return acc.concat(x === "@HELP" ? helpActions() : [x]); }, []);
        box = el("div", "ac-acts");
        for (i = 0; i < list.length; i++) {
            lb = LB[list[i][0]];
            a = el("a", "ac-act"); a.textContent = lb ? pick(lb, L) : list[i][0]; a.href = list[i][1];
            ext = /^https?:/i.test(list[i][1]);
            if (ext) { a.target = "_blank"; a.rel = "noopener"; }
            box.appendChild(a);
        }
        msgs.appendChild(box);
    }
    function addChips(list) {
        var L = lang(), box;
        lastChips = list && list.length ? list : MAIN;
        box = el("div", "ac-chips");
        lastChips.forEach(function (id) {
            if (!CH[id]) { return; }
            var b = el("button", "ac-chip"); b.type = "button"; b.textContent = pick(CH[id], L);
            b.addEventListener("click", function () { askIntent(id); });
            box.appendChild(b);
        });
        msgs.appendChild(box); scroll();
    }
    function reply(r) {
        var typing = el("div", "ac-m ac-bot", '<span class="ac-dots"><i></i><i></i><i></i></span>');
        msgs.appendChild(typing); scroll();
        setTimeout(function () {
            msgs.removeChild(typing);
            // se vuelve a calcular por si el idioma cambio mientras "escribia"
            var out = typeof r === "function" ? r() : r;
            addMsg(out.t, "bot"); addActions(out.a); addChips(out.s);
            busy = false; scroll();
        }, 450);
    }
    // pregunta escrita por la persona
    function ask(text) {
        var t = String(text || "").trim().slice(0, 200), o;
        if (!t || busy) { return; }
        busy = true; userSpoke = true; clearChoices(); addMsg(t, "usr");
        o = answer(t);
        reply(o.r);
    }
    // chip pulsado: va directo a la respuesta, en el idioma activo
    function askIntent(id) {
        var it = byId(id);
        if (!it || busy) { return; }
        busy = true; userSpoke = true; clearChoices(); addMsg(pick(CH[id]), "usr");
        last = id;
        reply(function () { return render(it, lang()); });
    }
    function setOpen(o) {
        panel.classList.toggle("open", o); root.classList.toggle("is-open", o);
        launch.setAttribute("aria-expanded", o ? "true" : "false");
        if (o) {
            if (!started) { started = true; helloEl = addMsg(TXT[lang()].hello, "bot"); addChips(MAIN); }
            setTimeout(function () { input.focus(); }, 80);
        } else { launch.focus(); }
    }

    // textos fijos del panel en el idioma activo
    function applyTexts() {
        var T = TXT[lang()];
        launch.setAttribute("aria-label", T.open);
        panel.setAttribute("aria-label", T.title);
        titleEl.textContent = T.title; subEl.textContent = T.sub;
        closeBtn.setAttribute("aria-label", T.close);
        input.placeholder = T.ph; input.setAttribute("aria-label", T.ph);
        sendBtn.setAttribute("aria-label", T.send);
        noteEl.textContent = T.note;
    }
    // cuando la persona cambia el idioma en el selector de la web
    function onLangChange() {
        var L = lang();
        applyTexts();
        if (!started) { return; }
        if (!userSpoke && helloEl) {
            helloEl.textContent = TXT[L].hello;          // solo estaba el saludo: se traduce
        } else if (!busy) {
            clearChoices();
            addMsg(TXT[L].switched, "bot");              // conversacion en curso: se avisa y sigue en el nuevo idioma
        } else { return; }                               // si esta "escribiendo", la respuesta ya saldra en el idioma nuevo
        clearChoices();
        addActions(lastActs); addChips(lastChips);
    }

    function build() {
        var head, form;
        if (root) { return; }
        var st = el("style"); st.id = "artify-chat-css"; st.textContent = CSS; document.head.appendChild(st);
        root = el("div", "ac-root");
        // el chat trae sus propias traducciones: i18n.js no debe tocarlo (ni traducir lo que escribe la persona)
        root.setAttribute("translate", "no"); root.setAttribute("data-no-i18n", "");
        launch = el("button", "ac-launch", ICON.chat); launch.type = "button"; launch.setAttribute("aria-expanded", "false"); launch.setAttribute("aria-controls", "ac-panel");
        panel = el("div", "ac-panel"); panel.id = "ac-panel"; panel.setAttribute("role", "dialog");
        head = el("div", "ac-head", '<div class="ac-av">' + ICON.bot + '</div><div class="ac-ht"><strong></strong><span></span></div>');
        titleEl = head.querySelector("strong"); subEl = head.querySelector(".ac-ht span");
        closeBtn = el("button", "ac-x", ICON.x); closeBtn.type = "button"; head.appendChild(closeBtn);
        msgs = el("div", "ac-msgs"); msgs.setAttribute("aria-live", "polite");
        form = el("form", "ac-form"); form.setAttribute("autocomplete", "off");
        input = el("input", "ac-in"); input.type = "text"; input.maxLength = 200;
        sendBtn = el("button", "ac-send", ICON.send); sendBtn.type = "submit";
        form.appendChild(input); form.appendChild(sendBtn);
        noteEl = el("div", "ac-note");
        panel.appendChild(head); panel.appendChild(msgs); panel.appendChild(form); panel.appendChild(noteEl);
        root.appendChild(launch); root.appendChild(panel); document.body.appendChild(root);
        applyTexts();
        // Alinea el boton con el boton de "subir" de la pagina midiendo su posicion real (mismo centro y tamano).
        function align() {
            var b = document.querySelector(".scroll-to-top.show, .back-to-top.show, .scroll-to-top, .back-to-top"), r, de = document.documentElement, size, bottom;
            if (!b) { return; }
            r = b.getBoundingClientRect();
            if (!r.width || !r.height) { return; }
            size = Math.round(r.width);
            bottom = Math.round(de.clientHeight - r.top + 12);
            launch.style.width = size + "px"; launch.style.height = size + "px";
            launch.style.right = Math.round(de.clientWidth - r.right) + "px";
            launch.style.bottom = bottom + "px";
            if (window.innerWidth > 575) { panel.style.bottom = (bottom + size + 12) + "px"; } else { panel.style.bottom = ""; }
        }
        align(); window.addEventListener("resize", align); window.addEventListener("load", align);
        window.addEventListener("scroll", function () { if (!align.t) { align.t = setTimeout(function () { align.t = 0; align(); }, 120); } }, { passive: true });
        launch.addEventListener("click", function () { setOpen(!panel.classList.contains("open")); });
        closeBtn.addEventListener("click", function () { setOpen(false); });
        form.addEventListener("submit", function (e) { e.preventDefault(); var v = input.value; input.value = ""; ask(v); });
        // El sitio usa la barra espaciadora para pausar el carrusel; dentro del chat no debe llegar ahi.
        panel.addEventListener("keydown", function (e) { if (e.key === "Escape") { setOpen(false); } e.stopPropagation(); });
        document.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel.classList.contains("open")) { setOpen(false); } });
        // sincronizado con el selector de idioma de la web (i18n.js)
        document.addEventListener("artify:langchange", onLangChange);
    }
    if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", build); } else { build(); }
})();
