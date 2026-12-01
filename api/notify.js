// Vercel serverless function: forwards résumé downloads and "connect" clicks
// to a private ntfy.sh topic, so the owner gets a phone push.
// Setup: set NTFY_TOPIC (a long random string) in Vercel → Project → Settings →
// Environment Variables, then subscribe to that topic in the ntfy app.
const LABEL = {
  resume: '📄 Résumé downloaded',
  email: '✉️ Someone clicked Email',
  linkedin: '💼 LinkedIn click',
  github: '🐙 GitHub click',
  instagram: '📸 Instagram click',
  peek: '👀 Someone peeked past the overlay',
};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const topic = process.env.NTFY_TOPIC;
  if (!topic) return res.status(204).end();

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  const ev = body && LABEL[body.ev] ? body.ev : null;
  if (!ev) return res.status(400).end();

  const h = req.headers;
  const where = [h['x-vercel-ip-city'], h['x-vercel-ip-country']]
    .filter(Boolean).map(decodeURIComponent).join(', ') || 'unknown location';
  const ref = String(body.ref || '').slice(0, 200) || 'direct';
  const ua = String(h['user-agent'] || '');
  const device = /mobile|android|iphone/i.test(ua) ? 'phone' : 'desktop';

  try {
    await fetch(`https://ntfy.sh/${encodeURIComponent(topic)}`, {
      method: 'POST',
      headers: { Title: LABEL[ev].replace(/[^\x20-\x7E]/g, '').trim(), Tags: ev, Priority: ev === 'resume' ? '4' : '3' },
      body: `${LABEL[ev]}\nFrom ${where} on ${device}\nCame via ${ref}`,
    });
  } catch {}
  res.status(204).end();
}
