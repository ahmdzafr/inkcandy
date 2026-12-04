import {json, readBody, passwordHash, equal, newSession, limited} from './_lib.js';
export async function onRequestPost(context) {
  const body = await readBody(context.request);
  const email = String(body?.email || '').trim().toLowerCase();
  const password = String(body?.password || '');
  if (!email || !password) return json({error:'Enter your email and password.'}, 400);
  if (await limited(context, 'login', email, 10, 15 * 60 * 1000)) return json({error:'Too many attempts. Try again in 15 minutes.'}, 429);
  const user = await context.env.DB.prepare('SELECT id, username, email, password_hash, password_salt FROM users WHERE email = ?').bind(email).first();
  const salt = user?.password_salt || '0'.repeat(32);
  const valid = equal(await passwordHash(password, salt), user?.password_hash || '0'.repeat(64));
  if (!user || !valid) { await limited(context, 'login', email, 10, 15 * 60 * 1000, true); return json({error:'Email or password is incorrect.'}, 401); }
  return json({user:{id:user.id, username:user.username, email:user.email}}, 200, await newSession(context.env.DB, user.id));
}
