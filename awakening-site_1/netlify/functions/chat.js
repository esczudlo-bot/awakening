/* The only thing standing between the journal and the model.
   The key lives in this site's environment variables and never
   reaches anyone's browser. Set ANTHROPIC_API_KEY in Netlify under
   Site configuration, Environment variables.                      */

const ALLOWED_MODELS = ['claude-sonnet-5', 'claude-haiku-4-5-20251001'];
const MAX_TOKENS = 1500;

export default async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204 });
  if (req.method !== 'POST')
    return new Response(JSON.stringify({ error: 'POST only' }), { status: 405 });

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key)
    return new Response(JSON.stringify({ error: 'ANTHROPIC_API_KEY is not set on this site' }),
      { status: 500, headers: { 'content-type': 'application/json' } });

  let body;
  try { body = await req.json(); }
  catch { return new Response(JSON.stringify({ error: 'bad JSON' }), { status: 400 }); }

  /* Only what the journal actually sends. A stray field, an unknown
     model or an oversized request is refused rather than forwarded. */
  const model = ALLOWED_MODELS.includes(body.model) ? body.model : ALLOWED_MODELS[0];
  const messages = Array.isArray(body.messages) ? body.messages.slice(-24) : null;
  if (!messages || !messages.length)
    return new Response(JSON.stringify({ error: 'no messages' }), { status: 400 });

  const size = JSON.stringify(messages).length + String(body.system || '').length;
  if (size > 120000)
    return new Response(JSON.stringify({ error: 'request too large' }), { status: 413 });

  const payload = {
    model,
    max_tokens: Math.min(Number(body.max_tokens) || 1200, MAX_TOKENS),
    temperature: typeof body.temperature === 'number' ? body.temperature : 1,
    system: String(body.system || ''),
    messages,
  };

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(payload),
    });

    const text = await r.text();
    return new Response(text, {
      status: r.status,
      headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'upstream unreachable' }),
      { status: 502, headers: { 'content-type': 'application/json' } });
  }
};

export const config = { path: '/.netlify/functions/chat' };
