/*  Artify Studios - Asistente virtual (chatbot de preguntas frecuentes)
 *  - Funciona 24/7 sin servidor ni costo: las respuestas estan en este archivo.
 *  - Para usarlo en cualquier pagina:  <script src="Script/chatbot.js" defer></script>
 *  - Para cambiar datos (contacto, precios, fechas) edita el bloque DATOS.
 *  - Para agregar respuestas, agrega un bloque I(...) en la lista de abajo.
 */
(function () {
    "use strict";
    if (window.__artifyChat) { return; }
    window.__artifyChat = true;

    // ===================== DATOS (edita aqui) =====================
    var D = {
        email: "byartifycol@gmail.com",
        phone: "+57 3167051399",
        wa: "https://wa.link/50hize",
        autosavePremium: "$90.000 COP",
        uvsPrice: "$90.000 COP",
        uvsDate: { es: "15 de diciembre", en: "December 15" },
        wrapPrice: "$60.000 COP",
        discord: "https://discord.gg/XEbUJF7SHs"
    };
    var HOME = "index.html";   // pagina principal del sitio

    // ===================== utilidades =====================
    function lang() {
        var l = (window.ArtifyI18n && window.ArtifyI18n.lang) || document.documentElement.lang || "es";
        return String(l).toLowerCase().indexOf("es") === 0 ? "es" : "en";
    }
    function norm(s) {
        return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
    }
    function has(tokens, text, key) {
        var p;
        if (key.charAt(key.length - 1) === "*") {
            p = key.slice(0, -1);
            return tokens.some(function (t) { return t.indexOf(p) === 0; });
        }
        if (key.indexOf(" ") >= 0) { return text.indexOf(" " + key + " ") >= 0; }
        return tokens.indexOf(key) >= 0;
    }

    // ===================== base de respuestas =====================
    var WA = ["WhatsApp", "WhatsApp", D.wa];
    var MAIL = ["Correo", "Email", "mailto:" + D.email];
    var FORM = ["Formulario de contacto", "Contact form", HOME + "#contact"];
    var DISCORD = ["Discord", "Discord", D.discord];
    function helpActions() { var l = [WA]; if (D.discord) { l.push(DISCORD); } l.push(MAIL); return l; }
    var DEV = ["Ver Artify Development", "See Artify Development", "artify-development.html"];
    var MAIN = {
        es: ["Servicios 3D", "Cotizar un proyecto", "Scripts y plugins", "Cursos Artify Basics", "Contacto"],
        en: ["3D services", "Get a quote", "Scripts and plugins", "Artify Basics courses", "Contact"]
    };

    var INTENTS = [];
    function I(id, strong, weak, es, en) { INTENTS.push({ id: id, strong: strong, weak: weak, es: es, en: en }); }

    I("autosave", ["autosave", "autoguardado", "autoguardar", "guardado automatico", "autosave pro"], ["guardar", "save", "premium", "illustrator"],
        { t: "Artify Autosave Pro guarda copias numeradas de tu documento cada X minutos (de 1 a 1440) para que no pierdas progreso. Funciona en Photoshop e Illustrator.\n• Versión gratis: autoguardado, explorador y restauración de copias.\n• Premium (" + D.autosavePremium + ", con licencia): miniaturas, limpieza automática de copias, tope de espacio, varios documentos a la vez y perfiles.\nEstá próximamente.",
          a: [["Ver Autosave Pro", "", "plugin-detalle.html?id=autosave-pro"]], s: ["Licencias", "Avísame cuando salga"] },
        { t: "Artify Autosave Pro saves numbered copies of your document every X minutes (1 to 1440) so you never lose progress. It works in Photoshop and Illustrator.\n• Free version: autosave, copy explorer and restore.\n• Premium (" + D.autosavePremium + ", licensed): thumbnails, automatic cleanup, disk-space limit, several documents at once and profiles.\nComing soon.",
          a: [["", "See Autosave Pro", "plugin-detalle.html?id=autosave-pro"]], s: ["Licenses", "Notify me"] });

    I("uvs", ["uvs", "uv suite", "uvs suite", "uv"], ["maya", "unwrap", "texel"],
        { t: "Artify UVS Suite reúne todas las herramientas de UVs en una sola ventana dentro de Maya: 7 pestañas (Straighten, Layout, Cuts, Texel y más), interfaz en English, Español, Français y Português, y cada operación se deshace con un solo Ctrl+Z.\nPrecio: " + D.uvsPrice + ". Disponible el " + D.uvsDate.es + ".",
          a: [["Ver UVS Suite", "", "plugin-detalle.html?id=uvs-suite"]], s: ["Licencias", "Avísame cuando salga"] },
        { t: "Artify UVS Suite puts all the UV tools you need in a single window inside Maya: 7 tabs (Straighten, Layout, Cuts, Texel and more), interface in English, Spanish, French and Portuguese, and every operation undoes with a single Ctrl+Z.\nPrice: " + D.uvsPrice + ". Available on " + D.uvsDate.en + ".",
          a: [["", "See UVS Suite", "plugin-detalle.html?id=uvs-suite"]], s: ["Licenses", "Notify me"] });

    I("wrap", ["surface wrap", "wrap"], ["surface", "metahuman"],
        { t: "Artify Surface Wrap es un plugin con licencia. Precio: " + D.wrapPrice + ". Está próximamente: puedes dejar tu correo en el botón \"Avísame cuando salga\" de su ficha.",
          a: [["Ver Surface Wrap", "", "plugin-detalle.html?id=surface-wrap"]], s: ["Licencias"] },
        { t: "Artify Surface Wrap is a licensed plugin. Price: " + D.wrapPrice + ". It is coming soon: you can leave your email with the \"Notify me\" button on its page.",
          a: [["", "See Surface Wrap", "plugin-detalle.html?id=surface-wrap"]], s: ["Licenses"] });

    I("reticula", ["reticula", "reticulas", "grid"], ["photoshop"],
        { t: "Artify Retícula Pro es un script para Photoshop que automatiza la creación de retículas y te ahorra el trabajo manual en cada proyecto. Mira su tarjeta en Artify Development para ver su disponibilidad y precio actuales.",
          a: [DEV], s: ["Scripts y plugins"] },
        { t: "Artify Retícula Pro is a Photoshop script that automates grid creation and saves you manual work in every project. Check its card in Artify Development for current availability and price.",
          a: [DEV], s: ["Scripts and plugins"] });

    I("licencias", ["licencia", "licencias", "license", "licenses", "licence", "activar", "activacion"], ["codigo", "pc", "computador", "dispositivo", "code"],
        { t: "Los scripts con licencia (Autosave Pro Premium, UVS Suite y Surface Wrap) usan un código de 10 dígitos que solo se puede instalar en un PC a la vez, no en varios.",
          a: [DEV], s: ["Scripts y plugins"] },
        { t: "Licensed scripts (Autosave Pro Premium, UVS Suite and Surface Wrap) use a 10-digit code that can only be installed on one PC at a time, not on several.",
          a: [DEV], s: ["Scripts and plugins"] });

    I("notify", ["avisame", "avisen", "notificame", "notify", "cuando sale", "cuando salga", "lanzamiento", "launch"], ["disponible", "available", "proximamente", "coming"],
        { t: "En la ficha de cada script de Artify Development pulsa \"Avísame cuando salga\", deja tu correo y marca la casilla de consentimiento. Te avisaremos por correo cuando esté disponible. UVS Suite sale el " + D.uvsDate.es + ".",
          a: [DEV], s: ["Scripts y plugins"] },
        { t: "On each script's page in Artify Development press \"Notify me\" (Avísame cuando salga), leave your email and tick the consent box. We will email you when it is available. UVS Suite is released on " + D.uvsDate.en + ".",
          a: [DEV], s: ["Scripts and plugins"] });

    I("comprar", ["compr*", "pagar", "pago", "buy", "purchase", "adquirir"], ["metodos", "pse", "tarjeta", "nequi"],
        { t: "Los scripts marcados como \"Próximamente\" todavía no se pueden comprar: deja tu correo en \"Avísame cuando salga\" y te avisamos. Para dudas sobre la compra, escríbenos por WhatsApp.",
          a: [WA, DEV], s: ["Licencias"] },
        { t: "Scripts marked \"Coming soon\" cannot be purchased yet: leave your email with \"Notify me\" and we will let you know. For purchase questions, message us on WhatsApp.",
          a: [WA, DEV], s: ["Licenses"] });

    I("development", ["development", "script", "scripts", "plugin", "plugins", "herramientas", "tools"], ["precios scripts", "maya", "photoshop"],
        { t: "Artify Development reúne scripts y plugins para artistas:\n• Artify Retícula Pro: script para Photoshop que automatiza retículas.\n• Artify Autosave Pro (Photoshop e Illustrator): guardado automático. Versión gratis limitada y Premium por " + D.autosavePremium + ".\n• Artify UVS Suite (Maya): " + D.uvsPrice + ", disponible el " + D.uvsDate.es + ".\n• Artify Surface Wrap (plugin): " + D.wrapPrice + ", próximamente.\n¿Quieres detalles de alguno?",
          a: [DEV], s: ["Autosave Pro", "UVS Suite", "Surface Wrap", "Retícula Pro", "Licencias"] },
        { t: "Artify Development gathers scripts and plugins for artists:\n• Artify Retícula Pro: Photoshop script that automates grids.\n• Artify Autosave Pro (Photoshop and Illustrator): autosave. Limited free version and Premium for " + D.autosavePremium + ".\n• Artify UVS Suite (Maya): " + D.uvsPrice + ", available on " + D.uvsDate.en + ".\n• Artify Surface Wrap (plugin): " + D.wrapPrice + ", coming soon.\nWant details on any of them?",
          a: [DEV], s: ["Autosave Pro", "UVS Suite", "Surface Wrap", "Retícula Pro", "Licenses"] });

    I("modelado", ["modelado", "modelar", "modeling", "modelos", "personajes", "character*"], ["modelo", "3d", "objeto", "vehiculo"],
        { t: "Transformamos ideas en modelos tridimensionales cuidando cada detalle, desde objetos simples hasta escenarios complejos. Para cotizar, cuéntanos qué necesitas modelar y para qué lo usarás.",
          a: [["Ver proyectos", "", "proyectos.html"], WA], s: ["Cotizar un proyecto", "Servicios 3D"] },
        { t: "We turn ideas into 3D models with attention to every detail, from simple objects to complex scenes. To get a quote, tell us what you need modeled and what it will be used for.",
          a: [["", "See projects", "proyectos.html"], WA], s: ["Get a quote", "3D services"] });

    I("animacion", ["animacion", "animar", "animation", "rigging", "rig"], ["movimiento", "personaje"],
        { t: "Hacemos rigging profesional y animación con narrativa: damos movimiento y expresión a tus personajes para que cobren vida con fluidez, intención y emoción.",
          a: [WA], s: ["Cotizar un proyecto", "Servicios 3D"] },
        { t: "We do professional rigging and story-driven animation: we give movement and expression to your characters so they come alive with fluidity, intent and emotion.",
          a: [WA], s: ["Get a quote", "3D services"] });

    I("render", ["render", "renders", "renderizado", "rendering", "render de producto"], ["producto", "product", "catalogo"],
        { t: "Diseñamos renders de producto que destacan funcionalidad, forma y estilo, con acabados perfectos y listos para catálogos, lanzamientos y campañas.",
          a: [WA], s: ["Cotizar un proyecto", "Servicios 3D"] },
        { t: "We create product renders that highlight function, form and style, with perfect finishes ready for catalogs, launches and campaigns.",
          a: [WA], s: ["Get a quote", "3D services"] });

    I("entornos", ["entorno", "entornos", "arquitectura", "arquitectonico", "architecture", "environment*", "escenario*"], ["fotorrealista", "visualizacion"],
        { t: "Generamos renders realistas e hiperrealistas en 3D de entornos y arquitectura, ideales para presentar, vender o visualizar un proyecto antes de construirlo, animarlo o iniciarlo.",
          a: [WA], s: ["Cotizar un proyecto", "Servicios 3D"] },
        { t: "We produce realistic and hyper-realistic 3D renders of environments and architecture, ideal to present, sell or visualize a project before building, animating or starting it.",
          a: [WA], s: ["Get a quote", "3D services"] });

    I("vfx", ["vfx", "efectos", "visual effects", "simulacion", "simulaciones"], ["cine", "audiovisual"],
        { t: "Combinamos creatividad y técnica para integrar efectos visuales y simulaciones que elevan cualquier pieza audiovisual a otro nivel.",
          a: [WA], s: ["Cotizar un proyecto", "Servicios 3D"] },
        { t: "We combine creativity and technique to integrate visual effects and simulations that take any audiovisual piece to the next level.",
          a: [WA], s: ["Get a quote", "3D services"] });

    I("servicios", ["servicios", "servicio", "services", "ofrecen", "ofreces"], ["hacen", "haces", "trabajos", "trabajan", "que hacen", "what do you do"],
        { t: "En Artify Studios hacemos:\n• Modelado 3D (personajes, entornos, productos y vehículos)\n• Animación y rigging\n• Render de producto\n• Entornos y arquitectura 3D\n• Efectos visuales (VFX)\n• Consultoría\n¿Sobre cuál quieres saber más?",
          a: [], s: ["Modelado 3D", "Animación", "Render de producto", "Entornos", "VFX"] },
        { t: "At Artify Studios we do:\n• 3D modeling (characters, environments, products and vehicles)\n• Animation and rigging\n• Product renders\n• Environments and 3D architecture\n• Visual effects (VFX)\n• Consulting\nWhich one would you like to know more about?",
          a: [], s: ["3D modeling", "Animation", "Product render", "Environments", "VFX"] });

    I("cotizar", ["cotizar", "cotizacion", "presupuesto", "quote", "cuanto cuesta", "cuanto vale", "cuanto cobran", "tarifa*", "how much"], ["precio", "precios", "costo", "costos", "price", "valor", "cobran"],
        { t: "Con gusto te ayudamos con una cotización. El precio depende de cada proyecto, así que no puedo darte un valor aquí. Para cotizar, cuéntanos:\n1. Qué necesitas (modelo, animación, render, VFX…)\n2. Para qué se usará\n3. Referencias o ejemplos\n4. La fecha en que lo necesitas\nPuedes enviarlo por WhatsApp, correo o el formulario.",
          a: [WA, MAIL, FORM], s: ["Tiempos de entrega", "Contacto"] },
        { t: "We are happy to prepare a quote. The price depends on each project, so I can't give you a number here. To quote, tell us:\n1. What you need (model, animation, render, VFX…)\n2. What it will be used for\n3. References or examples\n4. The date you need it\nYou can send it by WhatsApp, email or the form.",
          a: [WA, MAIL, FORM], s: ["Delivery times", "Contact"] });

    I("tiempos", ["tiempos", "plazo", "plazos", "demora", "demoran", "tardan", "tarda", "entrega", "delivery", "how long"], ["cuanto tiempo", "urgente", "rapido"],
        { t: "El tiempo de entrega depende del tipo y la complejidad del proyecto. Cuéntanos qué necesitas y la fecha que tienes en mente, y te confirmamos si es posible.",
          a: [WA, FORM], s: ["Cotizar un proyecto"] },
        { t: "Delivery time depends on the type and complexity of the project. Tell us what you need and your target date, and we will confirm if it is possible.",
          a: [WA, FORM], s: ["Get a quote"] });

    I("software", ["software", "programas", "programa", "blender", "zbrush", "unreal", "substance", "photoshop"], ["herramienta", "usan", "manejan"],
        { t: "Trabajamos con Autodesk Maya, Blender, ZBrush, Substance Painter, Unreal Engine, DaVinci Resolve y Spark AR, y también con Photoshop, Illustrator, After Effects, Premiere Pro, Nuke y Unity, entre otros.",
          a: [], s: ["Servicios 3D", "Cotizar un proyecto"] },
        { t: "We work with Autodesk Maya, Blender, ZBrush, Substance Painter, Unreal Engine, DaVinci Resolve and Spark AR, as well as Photoshop, Illustrator, After Effects, Premiere Pro, Nuke and Unity, among others.",
          a: [], s: ["3D services", "Get a quote"] });

    I("contacto", ["contacto", "contactar", "contact", "correo", "email", "telefono", "whatsapp", "numero", "ubicacion", "donde"], ["escribir", "llamar", "direccion", "location", "phone"],
        { t: "Puedes escribirnos por:\n• WhatsApp: " + D.phone + (D.discord ? "\n• Discord: " + D.discord : "") + "\n• Correo: " + D.email + "\n• Ubicación: Armenia, Quindío - Colombia\nTambién puedes usar el formulario de contacto de la página.",
          a: ["@HELP", FORM], s: ["Cotizar un proyecto"] },
        { t: "You can reach us through:\n• WhatsApp: " + D.phone + (D.discord ? "\n• Discord: " + D.discord : "") + "\n• Email: " + D.email + "\n• Location: Armenia, Quindío - Colombia\nYou can also use the contact form on the page.",
          a: ["@HELP", FORM], s: ["Get a quote"] });

    I("humano", ["humano", "persona", "asesor", "agente", "human", "person", "hablar con"], ["alguien", "someone"],
        { t: "Claro, puedes hablar directamente con el equipo de Artify Studios" + (D.discord ? " por WhatsApp, Discord o correo." : " por WhatsApp o por correo."),
          a: ["@HELP"], s: [] },
        { t: "Of course, you can talk directly to the Artify Studios team" + (D.discord ? " on WhatsApp, Discord or by email." : " on WhatsApp or by email."),
          a: ["@HELP"], s: [] });

    I("bot", ["eres un bot", "eres un robot", "eres humano", "eres real", "eres una persona", "quien eres", "que eres", "are you a bot", "are you human", "are you real", "who are you"], [],
        { t: "Soy el asistente virtual de Artify Studios: un programa, no una persona. Puedo contarte sobre servicios, cotizaciones y scripts, y recordar de qué estamos hablando. Si prefieres hablar con una persona, el equipo te atiende por WhatsApp" + (D.discord ? " o Discord." : "."),
          a: ["@HELP"], s: ["Servicios 3D", "Cotizar un proyecto"] },
        { t: "I'm Artify Studios' virtual assistant: a program, not a person. I can tell you about services, quotes and scripts, and remember what we are talking about. If you prefer a person, the team is available on WhatsApp" + (D.discord ? " or Discord." : "."),
          a: ["@HELP"], s: ["3D services", "Get a quote"] });

    I("estado", ["como estas", "como vas", "que tal", "como te va", "how are you"], [],
        { t: "¡Muy bien, gracias por preguntar! ¿Qué te gustaría saber de Artify Studios?", a: [], s: MAIN.es },
        { t: "Doing great, thanks for asking! What would you like to know about Artify Studios?", a: [], s: MAIN.en });

    I("quien", ["quien", "quienes", "juan", "esteban", "piedrahita", "who", "about"], ["artista", "estudio", "studio", "sobre mi"],
        { t: "Artify Studios es el estudio de Juan Esteban Piedrahita, artista 3D especializado en modelado, texturizado y animación. Está en Armenia, Quindío (Colombia) y toma proyectos freelance, colaboraciones y consultas.",
          a: [["Ver Sobre mí", "", HOME + "#about"]], s: ["Servicios 3D", "Contacto"] },
        { t: "Artify Studios is the studio of Juan Esteban Piedrahita, a 3D artist specialized in modeling, texturing and animation. It is based in Armenia, Quindío (Colombia) and takes freelance projects, collaborations and inquiries.",
          a: [["", "See About me", HOME + "#about"]], s: ["3D services", "Contact"] });

    I("cv", ["cv", "curriculum", "certificado", "certificados", "resume", "hoja de vida", "experiencia"], ["certificate", "sony", "b2"],
        { t: "En la sección Sobre mí encuentras los botones para ver el CV, el Certificado B2 y el Certificado de Sony Pictures Animation.",
          a: [["Ver Sobre mí", "", HOME + "#about"]], s: ["Contacto"] },
        { t: "In the About me section you will find buttons to see the CV, the B2 Certificate and the Sony Pictures Animation Certificate.",
          a: [["", "See About me", HOME + "#about"]], s: ["Contact"] });

    I("proyectos", ["proyectos", "portafolio", "portfolio", "trabajos anteriores", "projects", "ejemplos"], ["muestras", "galeria", "formula", "f1"],
        { t: "Puedes ver el trabajo de Artify Studios en la sección Proyectos. Entre los destacados está la Formula One Signature Collection: 9 monoplazas y 1 entorno, modelados en Maya y Substance Painter.",
          a: [["Ver proyectos", "", "proyectos.html"]], s: ["Cotizar un proyecto"] },
        { t: "You can see Artify Studios' work in the Projects section. A featured one is the Formula One Signature Collection: 9 single-seaters and 1 environment, modeled in Maya and Substance Painter.",
          a: [["", "See projects", "proyectos.html"]], s: ["Get a quote"] });

    I("cursos", ["cursos", "curso", "basics", "aprender", "clases", "courses", "course", "learn"], ["tutorial", "tutoriales", "ensenar", "academia"],
        { t: "Artify Basics es la sección de cursos del sitio. Entra para ver los cursos disponibles y sus detalles.",
          a: [["Ver Artify Basics", "", "cursos.html"]], s: ["Contacto"] },
        { t: "Artify Basics is the courses section of the site. Go in to see the available courses and their details.",
          a: [["", "See Artify Basics", "cursos.html"]], s: ["Contact"] });

    I("diseno", ["diseno", "disenador", "logo", "logos", "branding", "design", "designer"], ["marca", "grafico"],
        { t: "En la sección Diseñador visual encuentras el trabajo de diseño visual de Artify Studios.",
          a: [["Ver diseño visual", "", "diseño_visual.html"]], s: ["Cotizar un proyecto"] },
        { t: "In the Visual designer section you will find Artify Studios' visual design work.",
          a: [["", "See visual design", "diseño_visual.html"]], s: ["Get a quote"] });

    I("gracias", ["gracias", "thanks", "thank you", "chao", "adios", "bye", "listo"], ["vale", "ok"],
        { t: "¡Con gusto! Si tienes otra duda, aquí estoy.", a: [], s: ["Servicios 3D", "Contacto"] },
        { t: "You're welcome! If you have another question, I'm here.", a: [], s: ["3D services", "Contact"] });

    I("saludo", ["hola", "buenas", "buenos", "hey", "hello", "hi", "saludos"], [],
        { t: "¡Hola! ¿En qué puedo ayudarte?", a: [], s: MAIN.es },
        { t: "Hi! How can I help you?", a: [], s: MAIN.en });

    var FALLBACK = {
        es: { t: "Eso lo resuelve mejor el equipo directamente: escríbenos por WhatsApp" + (D.discord ? " o entra a nuestro Discord" : "") + " y te responden. Mientras tanto, puedo ayudarte con estos temas:", a: ["@HELP"], s: MAIN.es },
        en: { t: "The team can answer that best: message us on WhatsApp" + (D.discord ? " or join our Discord" : "") + " and they will reply. Meanwhile, I can help with these topics:", a: ["@HELP"], s: MAIN.en }
    };
    // Seguimiento: si antes hablaban de un script y ahora preguntan "y el precio?", se responde sobre ese script.
    var PRICE_OF = {
        autosave: { es: "Autosave Pro tiene una versión gratis limitada y una versión Premium por " + D.autosavePremium + " (licencia para 1 PC).", en: "Autosave Pro has a limited free version and a Premium version for " + D.autosavePremium + " (1-PC license)." },
        uvs: { es: "UVS Suite cuesta " + D.uvsPrice + " y sale el " + D.uvsDate.es + ".", en: "UVS Suite costs " + D.uvsPrice + " and is released on " + D.uvsDate.en + "." },
        wrap: { es: "Surface Wrap cuesta " + D.wrapPrice + " y está próximamente.", en: "Surface Wrap costs " + D.wrapPrice + " and is coming soon." },
        reticula: { es: "Para ver el precio actual de Retícula Pro, revisa su tarjeta en Artify Development.", en: "For Retícula Pro's current price, check its card in Artify Development." }
    };
    var PRICE_WORDS = ["precio", "precios", "cuanto", "cuesta", "vale", "costo", "price", "cost", "much"];
    var last = null, userName = "";
    // Los chips en ingles se mapean a las mismas respuestas gracias a palabras clave en ambos idiomas.
    var ALIAS = { "3d modeling": "modelado", "animation": "animacion", "product render": "render", "environments": "entornos", "notify me": "notify", "delivery times": "tiempos", "avisame cuando salga": "notify", "tiempos de entrega": "tiempos" };

    function byId(id) { var i; for (i = 0; i < INTENTS.length; i++) { if (INTENTS[i].id === id) { return INTENTS[i]; } } return null; }
    function answer(text) { var o = answerRaw(text); last = o.id; return o; }
    function answerRaw(text) {
        var L = lang(), n = norm(text), tokens = n.split(" "), full = " " + n + " ", best = null, bestScore = 0, i, j, sc, it, m, ask = false;
        m = /\b(me llamo|mi nombre es|my name is)\s+([a-zA-Z\u00C0-\u00FF]{2,20})/i.exec(String(text));
        if (m) {
            userName = m[2].charAt(0).toUpperCase() + m[2].slice(1).toLowerCase();
            last = null;
            return { id: "nombre", r: { t: L === "es" ? "Mucho gusto, " + userName + ". ¿En qué te puedo ayudar?" : "Nice to meet you, " + userName + ". How can I help you?", a: [], s: MAIN[L] } };
        }
        if (ALIAS[n] && byId(ALIAS[n])) { return { id: ALIAS[n], r: byId(ALIAS[n])[L] }; }
        for (i = 0; i < INTENTS.length; i++) {
            it = INTENTS[i]; sc = 0;
            for (j = 0; j < it.strong.length; j++) { if (has(tokens, full, it.strong[j])) { sc += 3; } }
            for (j = 0; j < it.weak.length; j++) { if (has(tokens, full, it.weak[j])) { sc += 1; } }
            if (sc > bestScore) { bestScore = sc; best = it; }
        }
        for (j = 0; j < PRICE_WORDS.length; j++) { if (tokens.indexOf(PRICE_WORDS[j]) >= 0) { ask = true; } }
        if (ask && last && PRICE_OF[last] && (!best || best.id === "cotizar" || best.id === last)) {
            return { id: last, r: { t: PRICE_OF[last][L], a: [["Ver más", "See more", last === "reticula" ? "artify-development.html" : "plugin-detalle.html?id=" + (last === "uvs" ? "uvs-suite" : last === "wrap" ? "surface-wrap" : "autosave-pro")]], s: ["Licencias", "Avísame cuando salga"] } };
        }
        if (best && best.id === "saludo" && userName) {
            return { id: best.id, r: { t: L === "es" ? "¡Hola de nuevo, " + userName + "! ¿En qué te ayudo?" : "Hi again, " + userName + "! How can I help?", a: [], s: MAIN[L] } };
        }
        return best ? { id: best.id, r: best[L] } : { id: null, r: FALLBACK[L] };
    }

    // ===================== interfaz =====================
    var TXT = {
        es: { title: "Asistente de Artify", sub: "En línea · Te respondo al instante", ph: "Escribe tu pregunta…", send: "Enviar", open: "Abrir asistente", close: "Cerrar", hello: "¡Hola! Soy el asistente virtual de Artify Studios. Pregúntame lo que quieras sobre nuestros servicios, cotizaciones o scripts y te ayudo; si necesitas a una persona, te conecto con el equipo. ¿Por dónde empezamos?", note: "No guardamos tu conversación." },
        en: { title: "Artify Assistant", sub: "Online · I reply instantly", ph: "Type your question…", send: "Send", open: "Open assistant", close: "Close", hello: "Hi! I'm Artify Studios' virtual assistant. Ask me anything about our services, quotes or scripts and I'll help; if you need a person, I'll connect you with the team. Where shall we start?", note: "We do not store your conversation." }
    };
    var CSS = [
        ".ac-root{position:fixed;right:0;bottom:0;z-index:1060;font-family:'Inter',system-ui,-apple-system,Segoe UI,Roboto,sans-serif}",
        ".ac-launch{position:fixed;right:20px;bottom:82px;width:50px;height:50px;border:0;border-radius:50%;cursor:pointer;color:#fff;background:linear-gradient(135deg,#8f1d2c,#d9485f);box-shadow:0 6px 20px rgba(143,29,44,.45);display:flex;align-items:center;justify-content:center;transition:transform .2s,box-shadow .2s}",
        ".ac-launch:hover{transform:translateY(-3px);box-shadow:0 10px 26px rgba(143,29,44,.55)}",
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
        "@media (max-width:575px){.ac-panel{right:8px;left:8px;bottom:8px;width:auto;max-width:none;height:auto;max-height:calc(100vh - 90px);min-height:380px}.ac-root.is-open .ac-launch{display:none}}",
        "@media (prefers-reduced-motion:reduce){.ac-panel,.ac-launch{transition:none}.ac-dots i{animation:none}.ac-msgs{scroll-behavior:auto}}"
    ].join("\n");
    var ICON = {
        chat: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg>',
        x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
        send: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 11.5 21 3l-8.5 18-2.3-7.2z"/></svg>',
        bot: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a1.5 1.5 0 0 1 .8 2.8V6H17a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h4.2V4.8A1.5 1.5 0 0 1 12 2zM8.5 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm7 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg>'
    };

    var root, panel, msgs, input, launch, started = false, busy = false;

    function el(tag, cls, html) { var e = document.createElement(tag); if (cls) { e.className = cls; } if (html) { e.innerHTML = html; } return e; }
    function scroll() { msgs.scrollTop = msgs.scrollHeight; }
    function clearChoices() { var o = msgs.querySelectorAll(".ac-chips,.ac-acts"), i; for (i = 0; i < o.length; i++) { o[i].parentNode.removeChild(o[i]); } }
    function addMsg(text, who) { var m = el("div", "ac-m " + (who === "usr" ? "ac-usr" : "ac-bot")); m.textContent = text; msgs.appendChild(m); scroll(); return m; }
    function addActions(list) {
        var L = lang(), box, i, a, lab, ext;
        if (!list || !list.length) { return; }
        list = list.reduce(function (acc, x) { return acc.concat(x === "@HELP" ? helpActions() : [x]); }, []);
        box = el("div", "ac-acts");
        for (i = 0; i < list.length; i++) {
            lab = L === "es" ? (list[i][0] || list[i][1]) : (list[i][1] || list[i][0]);
            a = el("a", "ac-act"); a.textContent = lab; a.href = list[i][2];
            ext = /^https?:/i.test(list[i][2]);
            if (ext) { a.target = "_blank"; a.rel = "noopener"; }
            box.appendChild(a);
        }
        msgs.appendChild(box);
    }
    function addChips(list) {
        var box, i, b;
        if (!list || !list.length) { return; }
        box = el("div", "ac-chips");
        list.forEach(function (c) {
            b = el("button", "ac-chip"); b.type = "button"; b.textContent = c;
            b.addEventListener("click", function () { ask(c); });
            box.appendChild(b);
        });
        msgs.appendChild(box); scroll();
    }
    function ask(text) {
        var t = String(text || "").trim().slice(0, 200), typing, r;
        if (!t || busy) { return; }
        busy = true; clearChoices(); addMsg(t, "usr");
        typing = el("div", "ac-m ac-bot", '<span class="ac-dots"><i></i><i></i><i></i></span>');
        msgs.appendChild(typing); scroll();
        r = answer(t).r;
        setTimeout(function () {
            msgs.removeChild(typing);
            addMsg(r.t, "bot"); addActions(r.a); addChips(r.s && r.s.length ? r.s : MAIN[lang()]);
            busy = false; scroll();
        }, 450);
    }
    function setOpen(o) {
        panel.classList.toggle("open", o); root.classList.toggle("is-open", o);
        launch.setAttribute("aria-expanded", o ? "true" : "false");
        if (o) {
            if (!started) { started = true; addMsg(TXT[lang()].hello, "bot"); addChips(MAIN[lang()]); }
            setTimeout(function () { input.focus(); }, 80);
        } else { launch.focus(); }
    }
    function build() {
        var T = TXT[lang()], head, form, send, closeBtn;
        var st = el("style"); st.id = "artify-chat-css"; st.textContent = CSS; document.head.appendChild(st);
        root = el("div", "ac-root"); root.setAttribute("translate", "no");
        launch = el("button", "ac-launch", ICON.chat); launch.type = "button"; launch.setAttribute("aria-label", T.open); launch.setAttribute("aria-expanded", "false"); launch.setAttribute("aria-controls", "ac-panel");
        panel = el("div", "ac-panel"); panel.id = "ac-panel"; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", T.title);
        head = el("div", "ac-head", '<div class="ac-av">' + ICON.bot + '</div><div class="ac-ht"><strong>' + T.title + '</strong><span>' + T.sub + '</span></div>');
        closeBtn = el("button", "ac-x", ICON.x); closeBtn.type = "button"; closeBtn.setAttribute("aria-label", T.close); head.appendChild(closeBtn);
        msgs = el("div", "ac-msgs"); msgs.setAttribute("aria-live", "polite");
        form = el("form", "ac-form"); form.setAttribute("autocomplete", "off");
        input = el("input", "ac-in"); input.type = "text"; input.maxLength = 200; input.placeholder = T.ph; input.setAttribute("aria-label", T.ph);
        send = el("button", "ac-send", ICON.send); send.type = "submit"; send.setAttribute("aria-label", T.send);
        form.appendChild(input); form.appendChild(send);
        panel.appendChild(head); panel.appendChild(msgs); panel.appendChild(form); panel.appendChild(el("div", "ac-note", T.note));
        root.appendChild(launch); root.appendChild(panel); document.body.appendChild(root);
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
    }
    if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", build); } else { build(); }
})();
