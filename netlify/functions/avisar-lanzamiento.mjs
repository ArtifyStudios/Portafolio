// Artify - aviso de lanzamiento por correo (Netlify Scheduled Function + Brevo gratis)
//
// Se ejecuta SOLA una vez: el 15 de diciembre de 2026 a las 9:00 a. m. (hora de Colombia).
// Lee los correos que dejaron en el pop up "Avisame cuando salga" (Netlify Forms, formulario
// "notify-script"), se queda con los de UVS Suite y les envia el aviso con Brevo.
//
// Variables de entorno (Netlify > Site configuration > Environment variables):
//   NETLIFY_TOKEN       token personal de Netlify (User settings > Applications > Personal access tokens)
//   BREVO_API_KEY       clave de API de Brevo (SMTP & API > API Keys)
//   BREVO_SENDER_EMAIL  correo remitente, ya verificado en Brevo
//   BREVO_SENDER_NAME   (opcional) nombre del remitente. Por defecto "Artify Studios"
//   SITE_ID             (solo si el registro dice que falta) ID del sitio en Netlify
//   DRY_RUN             (opcional) pon 1 para probar: solo escribe en el registro, no envia nada

const SITE_URL = "https://portafolioartify.netlify.app";
const FORM_NAME = "notify-script";
const SCRIPT_TITLE = "Artify UVS Suite";           // debe coincidir con el titulo en plugin-detalle.html
const PRODUCT_URL = SITE_URL + "/plugin-detalle.html?id=uvs-suite";
const LAUNCH_YEAR = 2026;
const DAILY_LIMIT = 300;                           // limite diario del plan gratis de Brevo

// 14:00 UTC = 9:00 a. m. en Colombia, el 15 de diciembre
export const config = { schedule: "0 14 15 12 *" };

const NETLIFY_API = "https://api.netlify.com/api/v1";

async function netlify(path, token) {
    const r = await fetch(NETLIFY_API + path, { headers: { Authorization: "Bearer " + token } });
    if (!r.ok) throw new Error("Netlify API " + r.status + " en " + path);
    return r.json();
}

async function getEmails(token, siteId) {
    const forms = await netlify("/sites/" + siteId + "/forms", token);
    const form = forms.find(function (f) { return f.name === FORM_NAME; });
    if (!form) throw new Error('No existe el formulario "' + FORM_NAME + '". Sube plugin-detalle.html a Netlify primero.');
    const emails = new Set();
    for (let page = 1; page < 50; page++) {
        const subs = await netlify("/forms/" + form.id + "/submissions?per_page=100&page=" + page, token);
        if (!subs.length) break;
        subs.forEach(function (s) {
            const d = s.data || {};
            const mail = String(d.email || "").trim().toLowerCase();
            if (d.script === SCRIPT_TITLE && d.consent === "si" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { emails.add(mail); }
        });
    }
    return Array.from(emails);
}

function buildEmail() {
    const subject = SCRIPT_TITLE + " ya está disponible";
    const text = [
        "¡Hola!",
        "",
        "Pediste que te avisáramos y ya es el día: " + SCRIPT_TITLE + " está disponible.",
        "Todas las herramientas de UVs en una sola ventana dentro de Maya.",
        "",
        "Conócelo y consíguelo aquí: " + PRODUCT_URL,
        "",
        "Recibes este correo una sola vez porque pediste que te avisáramos del lanzamiento. No te escribiremos para nada más.",
        "",
        "Artify Studios"
    ].join("\n");
    const html =
        '<div style="font-family:Arial,Helvetica,sans-serif;max-width:520px;margin:0 auto;padding:24px;color:#222">' +
        '<h2 style="margin:0 0 12px">' + SCRIPT_TITLE + ' ya está disponible</h2>' +
        '<p>¡Hola!</p>' +
        '<p>Pediste que te avisáramos y ya es el día: <strong>' + SCRIPT_TITLE + '</strong> está disponible. ' +
        'Todas las herramientas de UVs en una sola ventana dentro de Maya.</p>' +
        '<p style="margin:24px 0"><a href="' + PRODUCT_URL + '" style="background:#8f1f2c;color:#fff;text-decoration:none;padding:12px 22px;border-radius:8px;font-weight:bold">Ver ' + SCRIPT_TITLE + '</a></p>' +
        '<p style="font-size:12px;color:#777">Recibes este correo una sola vez porque pediste que te avisáramos del lanzamiento. No te escribiremos para nada más.</p>' +
        '<p style="font-size:12px;color:#777">Artify Studios</p></div>';
    return { subject: subject, text: text, html: html };
}

async function sendOne(to, mail, sender, apiKey) {
    const r = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: { "api-key": apiKey, "Content-Type": "application/json", accept: "application/json" },
        body: JSON.stringify({ sender: sender, to: [{ email: to }], subject: mail.subject, htmlContent: mail.html, textContent: mail.text })
    });
    if (!r.ok) { throw new Error("Brevo " + r.status + ": " + (await r.text()).slice(0, 200)); }
}

export default async function () {
    if (new Date().getUTCFullYear() !== LAUNCH_YEAR) { console.log("Fuera del año de lanzamiento, no se envía nada."); return; }

    const token = process.env.NETLIFY_TOKEN, apiKey = process.env.BREVO_API_KEY, senderEmail = process.env.BREVO_SENDER_EMAIL;
    let siteId = process.env.SITE_ID;
    try { if (!siteId && typeof Netlify !== "undefined" && Netlify.context && Netlify.context.site) { siteId = Netlify.context.site.id; } } catch (e) { }
    if (!token || !apiKey || !senderEmail || !siteId) { console.error("Faltan datos: NETLIFY_TOKEN, BREVO_API_KEY, BREVO_SENDER_EMAIL o SITE_ID (el ID del sitio: Site configuration > Site information)."); return; }

    const dry = process.env.DRY_RUN === "1";
    const sender = { name: process.env.BREVO_SENDER_NAME || "Artify Studios", email: senderEmail };
    const emails = await getEmails(token, siteId);
    console.log("Correos a avisar de " + SCRIPT_TITLE + ": " + emails.length);

    if (emails.length > DAILY_LIMIT) { console.warn("Hay más de " + DAILY_LIMIT + " correos: el plan gratis de Brevo solo envía " + DAILY_LIMIT + " por día. Se envían los primeros " + DAILY_LIMIT + "."); }
    const mail = buildEmail();
    let ok = 0, fail = 0;
    for (const to of emails.slice(0, DAILY_LIMIT)) {
        if (dry) { console.log("[DRY_RUN] enviaría a " + to); continue; }
        try { await sendOne(to, mail, sender, apiKey); ok++; }
        catch (e) { fail++; console.error("Fallo con " + to + ": " + e.message); }
    }
    console.log("Listo. Enviados: " + ok + ". Fallidos: " + fail + ".");
}
