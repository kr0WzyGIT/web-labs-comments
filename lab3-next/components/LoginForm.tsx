'use client';
import { useActionState } from 'react';
import { signIn } from '../app/actions';

export function LoginForm() {
  const [error, submit, pending] = useActionState(signIn, '');
  return <form className="fields" action={submit}>
    <label>Логин<input name="username" required autoComplete="username" /></label>
    <label>Пароль<input name="password" type="password" required autoComplete="current-password" /></label>
    {error && <p className="error" role="alert">{error}</p>}
    <button className="button primary" disabled={pending}>{pending ? 'Вход…' : 'Войти'}</button>
  </form>;
}
