import {json, readBody, currentUser, passwordHash, randomHex, equal, tokenFrom, digest} from './_lib.js';
export async function onRequestPost(context) {
  const user = await currentUser(context);
  if (!user) return json({error:'Sign in first.'}, 401);
  const body = await readBody(context.request);
  const current = String(body?.current || ''), next = String(body?.next || '');
  if (next.length < 8 || next.length > 256) return json({error:'New password must be 8–256 characters.'}, 400);
  const stored = await context.env.DB.prepare('SELECT password_hash, password_salt FROM users WHERE id = ?').bind(user.id).first();
  if (!equal(await passwordHash(current, stored.password_salt), stored.password_hash)) return json({error:'Current password is incorrect.'}, 401);
  const salt = randomHex(16);
  await context.env.DB.prepare('UPDATE users SET password_hash = ?, password_salt = ? WHERE id = ?').bind(await passwordHash(next, salt), salt, user.id).run();
  await context.env.DB.prepare('DELETE FROM sessions WHERE user_id = ? AND token_hash != ?').bind(user.id, await digest(tokenFrom(context.request))).run();
  return json({ok:true});
}
