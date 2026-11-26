export const config = { runtime: 'edge' };

export default async function handler(req) {
  const url = new URL(req.url);
  url.hostname = 'openrouter.ai';
  url.protocol = 'https:';
  url.port = '';

  const headers = new Headers();
  const auth = req.headers.get('authorization');
  const contentType = req.headers.get('content-type');

  if (auth) headers.set('Authorization', auth);
  if (contentType) headers.set('Content-Type', contentType);
  headers.set('Accept', 'application/json');
  headers.set('HTTP-Referer', 'https://opencode.ai');
  headers.set('X-Title', 'OpenCode');

  return fetch(url.toString(), {
    method: req.method,
    headers,
    body: req.method !== 'GET' && req.method !== 'HEAD' ? req.body : null,
  });
}

