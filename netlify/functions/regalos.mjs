import { getStore } from '@netlify/blobs';
import { createHash, randomUUID } from 'node:crypto';

const CIERRE = new Date('2026-12-25T14:00:00-05:00'); // 2:00 p. m. Colombia
const lista = (v) => (v || '').split(',').map((s) => s.trim()).filter(Boolean);

export default async (req, context) => {
  // Los premios viven en variables de entorno de Netlify, nunca en la web
  const premios = { spotify: lista(process.env.SPOTIFY_LINKS), adobe: lista(process.env.ADOBE_CODES) };
  const db = getStore({ name: 'regalos-2026', consistency: 'strong' });

  const previa = (req.headers.get('cookie') || '').match(/regalo_id=([0-9a-f-]{36})/)?.[1];
  const id = previa || randomUUID();
  const responder = (data, status = 200) => Response.json(data, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'Set-Cookie': `regalo_id=${id}; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax`,
    },
  });
  const entregar = (r) => ({ tipo: r.tipo, premio: premios[r.tipo][r.i] });
  const estado = async () => {
    const quedan = {};
    for (const [tipo, items] of Object.entries(premios)) {
      const { blobs } = await db.list({ prefix: `premio/${tipo}/` });
      quedan[tipo] = Math.max(0, items.length - blobs.length);
    }
    return { quedan, cerrado: Date.now() >= CIERRE.getTime(), cierre: CIERRE.toISOString() };
  };

  const mio = await db.get(`persona/${id}`, { type: 'json' });
  if (mio?.tipo) return responder({ ...(await estado()), mio: entregar(mio) });
  if (req.method !== 'POST') return responder(await estado());

  if (Date.now() >= CIERRE.getTime()) return responder({ error: 'Los regalos ya cerraron.' }, 410);
  const { tipo } = await req.json().catch(() => ({}));
  if (!['spotify', 'adobe'].includes(tipo)) return responder({ error: 'Premio no válido.' }, 400);

  // Candados: uno por conexión y uno por navegador
  const ip = 'ip/' + createHash('sha256').update('artify:' + context.ip).digest('hex');
  const candado = await db.setJSON(ip, { id }, { onlyIfNew: true });
  if (!candado.modified && (await db.get(ip, { type: 'json' }))?.id !== id) {
    return responder({ error: 'Desde esta conexión ya se reclamó un regalo.' }, 409);
  }
  if (!(await db.setJSON(`persona/${id}`, {}, { onlyIfNew: true })).modified) {
    return responder({ error: 'Tu solicitud se está procesando. Recarga en unos segundos.' }, 409);
  }

  // onlyIfNew: si dos personas piden el mismo cupo, solo una lo obtiene
  for (let i = 0; i < premios[tipo].length; i++) {
    if ((await db.setJSON(`premio/${tipo}/${i}`, { id }, { onlyIfNew: true })).modified) {
      await db.setJSON(`persona/${id}`, { tipo, i });
      return responder({ ...(await estado()), mio: entregar({ tipo, i }) });
    }
  }
  await db.delete(`persona/${id}`);
  await db.delete(ip);
  return responder({ error: 'Ese premio ya se agotó.' }, 410);
};

export const config = { path: '/api/regalos' };
