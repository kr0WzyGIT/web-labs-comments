import 'server-only';

import { createComment, deleteComment, updateComment } from './api';
import { viewer } from './session';
import { editSchema, mutationSchema } from './validation';
import type { Result } from './model';

export async function changeComment(raw: unknown): Promise<Result> {
  const user = await viewer();
  if (!user) return { ok: false, status: 401, message: 'Войдите, чтобы изменить комментарии.' };
  const validated = mutationSchema.safeParse(raw);
  if (!validated.success) return { ok: false, status: 400, message: 'Проверьте поля и идентификатор комментария.' };
  const change = validated.data;
  if (change.operation === 'delete' && user.role !== 'admin') {
    return { ok: false, status: 403, message: 'Удалять комментарии может только администратор.' };
  }
  try {
    if (change.operation === 'create') return { ok: true, item: await createComment(change.input) };
    if (change.operation === 'edit') {
      const { id, ...input } = editSchema.parse({ ...change.input, id: change.id });
      return id < 0 ? { ok: true } : { ok: true, item: await updateComment(id, input) };
    }
    if (change.id > 0) await deleteComment(change.id);
    return { ok: true };
  } catch {
    return { ok: false, status: 502, message: 'Не удалось сохранить изменение. Попробуйте ещё раз.' };
  }
}
