const encoder = new TextEncoder();
const cookieName = 'madmedics_session';
const lifetime = 60 * 60 * 24 * 30;

function hex(bytes) { return [...new Uint8Array(bytes)].map(x => x.toString(16).padStart(2, '0')).join(''); }
function bytes(hexString) { return Uint8Array.from(hexString.match(/../g).map(x => parseInt(x, 16))); }
export async function digest(value) { return hex(await crypto.subtle.digest('SHA-256', encoder.encode(value))); }
export async function passwordHash(password, salt) {
  let material = encoder.encode(password);
  const baseSalt = bytes(salt);
  for (let round = 0; round < 3; round++) {
    const key = await crypto.subtle.importKey('raw', material, 'PBKDF2', false, ['deriveBits']);
    const roundSalt = new Uint8Array([...baseSalt, round]);
    material = new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2', salt:roundSalt, iterations:100000, hash:'SHA-256'}, key, 256));
  }
  return hex(material);
}
export function randomHex(length = 32) { return hex(crypto.getRandomValues(new Uint8Array(length))); }
export function equal(a, b) {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return result === 0;
}
export function json(data, status = 200, cookie) {
  const headers = {'Content-Type':'application/json; charset=utf-8', 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff'};
  if (cookie) headers['Set-Cookie'] = cookie;
  return Response.json(data, {status, headers});
}
export function sessionCookie(token) { return `${cookieName}=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${lifetime}`; }
export function clearCookie() { return `${cookieName}=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`; }
export function tokenFrom(request) {
  const raw = request.headers.get('Cookie') || '';
  return raw.split(';').map(x => x.trim()).find(x => x.startsWith(cookieName + '='))?.slice(cookieName.length + 1) || '';
}
export async function currentUser(context) {
  const token = tokenFrom(context.request);
  if (!/^[0-9a-f]{64}$/.test(token)) return null;
  return context.env.DB.prepare('SELECT users.id, users.username, users.email, users.created_at FROM sessions JOIN users ON users.id = sessions.user_id WHERE sessions.token_hash = ? AND sessions.expires_at > ?').bind(await digest(token), Date.now()).first();
}
export async function newSession(db, userId) {
  const token = randomHex();
  await db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)').bind(await digest(token), userId, Date.now() + lifetime * 1000).run();
  return sessionCookie(token);
}
export async function readBody(request) {
  if (!request.headers.get('Content-Type')?.startsWith('application/json')) return null;
  if (Number(request.headers.get('Content-Length') || 0) > 4096) return null;
  try { return await request.json(); } catch { return null; }
}
export async function limited(context, action, identity, limit, windowMs, increment = false) {
  const key = await digest(action + ':' + (context.request.headers.get('CF-Connecting-IP') || 'unknown') + ':' + identity);
  const now = Date.now();
  const record = await context.env.DB.prepare('SELECT attempts, reset_at FROM auth_limits WHERE key = ?').bind(key).first();
  if (!increment) return Boolean(record && record.reset_at > now && record.attempts >= limit);
  await context.env.DB.prepare('INSERT INTO auth_limits (key, attempts, reset_at) VALUES (?, 1, ?) ON CONFLICT(key) DO UPDATE SET attempts = CASE WHEN reset_at <= ? THEN 1 ELSE attempts + 1 END, reset_at = CASE WHEN reset_at <= ? THEN excluded.reset_at ELSE reset_at END').bind(key, now + windowMs, now, now).run();
}
