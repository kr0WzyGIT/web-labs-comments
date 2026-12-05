'use server';

import { createComment, deleteComment, updateComment } from '../lib/api';
import type { Mutation, Result } from '../lib/model';

export async function mutate(change: Mutation): Promise<Result> {
  try {
    if (change.operation === 'create') {
      return { ok: true, item: await createComment(change.input) };
    }
    if (change.operation === 'edit' && change.id > 0) {
      return { ok: true, item: await updateComment(change.id, change.input) };
    }
    if (change.operation === 'delete' && change.id > 0) await deleteComment(change.id);
    return { ok: true };
  } catch {
    return { ok: false, status: 502, message: 'Не удалось сохранить изменение. Попробуйте ещё раз.' };
  }
}
