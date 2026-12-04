import {json, readBody, randomHex, passwordHash, newSession, limited} from './_lib.js';
export async function onRequestPost(context) {
  const body = await readBody(context.request);
  const username = String(body?.username || '').trim();
  const email = String(body?.email || '').trim().toLowerCase();
  const password = String(body?.password || '');
  if (!/^[\p{L}\p{N}_.-]{2,32}$/u.test(username) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || password.length < 8 || password.length > 256) return json({error:'Enter a valid username, email, and password of 8–256 characters.'}, 400);
  if (await limited(context, 'signup', '', 5, 60 * 60 * 1000)) return json({error:'Too many accounts created from this connection. Try again later.'}, 429);
  const id = crypto.randomUUID(), salt = randomHex(16);
  try {
    await context.env.DB.prepare('INSERT INTO users (id, username, email, password_hash, password_salt, created_at) VALUES (?, ?, ?, ?, ?, ?)').bind(id, username, email, await passwordHash(password, salt), salt, Date.now()).run();
  } catch (error) {
    console.error('signup failed', error);
    if (String(error).includes('UNIQUE')) return json({error:'That email or username is already in use.'}, 409);
    return json({error:'Could not create your account. Try again.'}, 500);
  }
  await limited(context, 'signup', '', 5, 60 * 60 * 1000, true);
  return json({user:{id, username, email}}, 201, await newSession(context.env.DB, id));
}
