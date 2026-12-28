// A small App Store Connect API client for FlipUp's listing tools (scripts/asc/listing.mjs). Signs a short-lived
// token with the App Store Connect key from the repository's APPLE_KEY, APPLE_KEY_ID and APPLE_ISSUER_ID secrets.
import { createPrivateKey, sign } from 'node:crypto';
import { readFileSync } from 'node:fs';

const { ASC_KEY_PATH, ASC_KEY_ID, ASC_ISSUER_ID } = process.env;
if (!ASC_KEY_PATH || !ASC_KEY_ID || !ASC_ISSUER_ID) {
  console.error('Set ASC_KEY_PATH, ASC_KEY_ID and ASC_ISSUER_ID.');
  process.exit(2);
}

const b64 = (x) => Buffer.from(typeof x === 'string' ? x : JSON.stringify(x)).toString('base64url');
let cached = { token: '', until: 0 };
function token() {
  const now = Math.floor(Date.now() / 1000);
  if (cached.until > now + 60) return cached.token;
  const head = b64({ alg: 'ES256', kid: ASC_KEY_ID, typ: 'JWT' });
  const body = b64({ iss: ASC_ISSUER_ID, iat: now, exp: now + 15 * 60, aud: 'appstoreconnect-v1' });
  const key = createPrivateKey(readFileSync(ASC_KEY_PATH, 'utf8'));
  const sig = sign('sha256', Buffer.from(`${head}.${body}`), { key, dsaEncoding: 'ieee-p1363' }).toString('base64url');
  cached = { token: `${head}.${body}.${sig}`, until: now + 15 * 60 };
  return cached.token;
}

export async function api(method, path, body) {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(path.startsWith('http') ? path : `https://api.appstoreconnect.apple.com${path}`, {
      method,
      headers: { authorization: `Bearer ${token()}`, ...(body ? { 'content-type': 'application/json' } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (res.status === 429 && attempt < 5) {
      await new Promise((ok) => setTimeout(ok, 5000 * (attempt + 1)));
      continue;
    }
    const text = await res.text();
    const data = text ? JSON.parse(text) : {};
    if (!res.ok) {
      const e = data.errors?.map((x) => `${x.title}: ${x.detail ?? ''}${x.source?.pointer ? ` (${x.source.pointer})` : ''}`).join(' | ');
      throw new Error(`${res.status} ${method} ${path}: ${e ?? text.slice(0, 300)}`);
    }
    return data;
  }
}
export const get = (p) => api('GET', p);

/** Every page of a list. */
export async function all(path) {
  const out = [];
  const included = [];
  let next = path;
  while (next) {
    const d = await get(next);
    out.push(...d.data);
    included.push(...(d.included ?? []));
    next = d.links?.next;
  }
  return { data: out, included };
}
