'use client';

import { useState, type FormEvent } from 'react';
import type { Result, CommentInput } from '../lib/model';

export function CommentForm({ initial, save, done }: {
  initial?: CommentInput; save: (input: CommentInput) => Promise<Result>;
  done: (result: Extract<Result, { ok: true }>, input: CommentInput) => void;
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const input = { body: String(data.get('body')).trim(), postId: Number(data.get('postId')), userId: Number(data.get('userId')) };
    if (!input.body) { setError('Введите текст комментария.'); return; }
    setPending(true);
    setError('');
    try {
      const result = await save(input);
      if (result.ok) done(result, input);
      else setError(result.message);
    } catch {
      setError('Не удалось отправить форму. Проверьте подключение.');
    } finally { setPending(false); }
  }
  return <form className="fields" onSubmit={submit}>
    <label>Текст комментария<textarea name="body" rows={3} required maxLength={500} defaultValue={initial?.body} /></label>
    <label>ID публикации<input name="postId" type="number" min={1} required defaultValue={initial?.postId ?? 1} /></label>
    <label>ID автора<input name="userId" type="number" min={1} required defaultValue={initial?.userId ?? 1} /></label>
    {error && <p className="error" role="alert">{error}</p>}
    <button className="button primary" disabled={pending}>{pending ? 'Сохранение…' : initial ? 'Сохранить' : 'Добавить'}</button>
  </form>;
}
