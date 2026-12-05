import 'server-only';

import { scryptSync, timingSafeEqual } from 'node:crypto';
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const cookieName = 'comments_session';
const maxAge = 8 * 60 * 60;
const issuer = 'comments-lab';
const claims = z.object({ sub: z.enum(['user', 'admin']), role: z.enum(['user', 'admin']) });

const accounts = {
  user: { displayName: 'Обычный пользователь', password: () => process.env.DEMO_USER_HASH },
  admin: { displayName: 'Администратор', password: () => process.env.DEMO_ADMIN_HASH },
};

function secret() {
  const value = process.env.SESSION_SECRET;
  if (!value || value.length < 32) throw new Error('Выполните npm run setup:demo -w lab3-next.');
  return new TextEncoder().encode(value);
}

export async function beginSession(username: string, password: string) {
  if (username !== 'user' && username !== 'admin') return false;
  const stored = accounts[username].password();
  if (!stored || !/^[a-f0-9]{32}:[a-f0-9]{128}$/i.test(stored)) return false;
  const [salt, hash] = stored.split(':');
  if (!timingSafeEqual(scryptSync(password, salt, 64), Buffer.from(hash, 'hex'))) return false;
  const token = await new SignJWT({ role: username }).setSubject(username)
    .setProtectedHeader({ alg: 'HS256' }).setIssuer(issuer).setIssuedAt().setExpirationTime('8h').sign(secret());
  (await cookies()).set(cookieName, token, {
    httpOnly: true, secure: process.env.DEMO_INSECURE_COOKIE !== '1', sameSite: 'lax', path: '/', maxAge,
  });
  return true;
}

export async function viewer() {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), { algorithms: ['HS256'], issuer });
    const data = claims.safeParse(payload);
    if (!data.success || data.data.role !== data.data.sub) return null;
    return { role: data.data.role, displayName: accounts[data.data.sub].displayName };
  } catch {
    return null;
  }
}

export async function requireUser() {
  if (!(await viewer())) redirect('/login');
}

export async function endSession() {
  (await cookies()).delete(cookieName);
}
