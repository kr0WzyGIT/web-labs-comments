'use client';

import { useState, type FormEvent } from 'react';
import { createSchema, editSchema } from '../lib/validation';
import type { Result, CommentInput } from '../lib/model';

type Fields = Partial<Record<keyof CommentInput, string>>;

export function CommentForm({ initial, id, save, done }: {
  initial?: CommentInput; id?: number; save: (input: CommentInput) => Promise<Result>;
  done: (result: Extract<Result, { ok: true }>, input: CommentInput) => void;
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [fields, setFields] = useState<Fields>({});

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const raw = { body: data.get('body'), postId: Number(data.get('postId')), userId: Number(data.get('userId')) };
    const validated = id === undefined ? createSchema.safeParse(raw) : editSchema.safeParse({ ...raw, id });
    setError('');
    if (!validated.success) {
      const fieldErrors = validated.error.flatten().fieldErrors;
      setFields({ body: fieldErrors.body?.[0], postId: fieldErrors.postId?.[0], userId: fieldErrors.userId?.[0] });
      return;
    }
    const { body, postId, userId } = validated.data;
    const input = { body, postId, userId };
    setFields({});
    setPending(true);
    try {
      const result = await save(input);
      if (result.ok) done(result, input);
      else setError(result.message);
    } catch {
      setError('Не удалось отправить форму. Проверьте подключение.');
    } finally { setPending(false); }
  }

  return <form className="fields" onSubmit={submit} noValidate>
    <div><label>Текст комментария<textarea name="body" rows={3} defaultValue={initial?.body}
      aria-invalid={Boolean(fields.body)} aria-describedby={fields.body ? 'body-error' : undefined} /></label>
      {fields.body && <p className="error" role="alert" id="body-error">{fields.body}</p>}</div>
    <div><label>ID публикации<input name="postId" type="number" defaultValue={initial?.postId ?? 1}
      aria-invalid={Boolean(fields.postId)} aria-describedby={fields.postId ? 'post-error' : undefined} /></label>
      {fields.postId && <p className="error" role="alert" id="post-error">{fields.postId}</p>}</div>
    <div><label>ID автора<input name="userId" type="number" defaultValue={initial?.userId ?? 1}
      aria-invalid={Boolean(fields.userId)} aria-describedby={fields.userId ? 'user-error' : undefined} /></label>
      {fields.userId && <p className="error" role="alert" id="user-error">{fields.userId}</p>}</div>
    {error && <p className="error" role="alert">{error}</p>}
    <button className="button primary" disabled={pending}>{pending ? 'Сохранение…' : initial ? 'Сохранить' : 'Добавить'}</button>
  </form>;
}
