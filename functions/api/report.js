// Reports of missing translations. Stored in the REPORTS KV namespace for 90 days.
const TYPES = ['image/png', 'image/jpeg', 'image/webp'];
const KEEP = { expirationTtl: 60 * 60 * 24 * 90 };
const reply = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function onRequestPost({ request, env }) {
  if (request.headers.get('Origin') !== new URL(request.url).origin) return reply({ error: 'forbidden' }, 403);
  if (Number(request.headers.get('Content-Length')) > 7 * 1024 * 1024) return reply({ error: 'הקבצים גדולים מדי' }, 413);
  const form = await request.formData();
  if (form.get('website')) return reply({ ok: true });
  const text = String(form.get('text') || '').trim();
  if (text.length < 5 || text.length > 2000) return reply({ error: 'כתבו בין 5 ל-2000 תווים' }, 400);
  const images = form.getAll('images').filter(f => typeof f !== 'string' && f.size);
  if (images.length > 3 || images.some(f => !TYPES.includes(f.type) || f.size > 2 * 1024 * 1024)) {
    return reply({ error: 'עד 3 תמונות PNG, JPG או WEBP, כל אחת עד 2MB' }, 400);
  }
  // At most 5 reports a day from one address. Only a hash is kept, and only for a day.
  const day = new Date().toISOString().slice(0, 10);
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(day + request.headers.get('CF-Connecting-IP')));
  const limit = 'limit:' + [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, '0')).join('');
  const used = Number(await env.REPORTS.get(limit)) || 0;
  if (used >= 5) return reply({ error: 'הגעתם למכסה היומית, נסו מחר' }, 429);
  await env.REPORTS.put(limit, String(used + 1), { expirationTtl: 86400 });

  const id = new Date().toISOString() + '_' + crypto.randomUUID().slice(0, 8);
  const keys = [];
  for (const [i, file] of images.entries()) {
    const key = `image:${id}:${i}`;
    await env.REPORTS.put(key, await file.arrayBuffer(), { ...KEEP, metadata: { type: file.type } });
    keys.push(key);
  }
  await env.REPORTS.put('report:' + id, JSON.stringify({ id, text, images: keys }), KEEP);
  return reply({ ok: true });
}

// Team only: needs the ADMIN_KEY secret set in the Pages project settings.
export async function onRequestGet({ request, env }) {
  if (!env.ADMIN_KEY || request.headers.get('x-admin-key') !== env.ADMIN_KEY) return reply({ error: 'unauthorized' }, 401);
  const image = new URL(request.url).searchParams.get('image');
  if (image) {
    if (!image.startsWith('image:')) return reply({ error: 'not found' }, 404);
    const { value, metadata } = await env.REPORTS.getWithMetadata(image, 'arrayBuffer');
    return value ? new Response(value, { headers: { 'Content-Type': metadata.type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } }) : reply({ error: 'not found' }, 404);
  }
  const list = await env.REPORTS.list({ prefix: 'report:', limit: 100 });
  const reports = await Promise.all(list.keys.map(k => env.REPORTS.get(k.name, 'json')));
  return reply(reports.filter(Boolean).reverse());
}
