import {json, tokenFrom, digest, clearCookie} from './_lib.js';
export async function onRequestPost(context) {
  const token = tokenFrom(context.request);
  if (/^[0-9a-f]{64}$/.test(token)) await context.env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await digest(token)).run();
  return json({ok:true}, 200, clearCookie());
}
