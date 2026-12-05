'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';
import { changeComment } from '../lib/mutations';
import { beginSession, endSession } from '../lib/session';

export async function mutate(change: unknown) {
  return changeComment(change);
}

const loginSchema = z.object({ username: z.enum(['user', 'admin']), password: z.string().min(1).max(128) });

export async function signIn(_previous: string, data: FormData) {
  const input = loginSchema.safeParse({ username: data.get('username'), password: data.get('password') });
  if (!input.success || !(await beginSession(input.data.username, input.data.password))) {
    return 'Неверный логин или пароль.';
  }
  redirect('/');
}

export async function signOut() {
  await endSession();
  redirect('/');
}
