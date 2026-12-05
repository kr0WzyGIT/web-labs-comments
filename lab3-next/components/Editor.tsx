'use client';

import { useRouter } from 'next/navigation';
import { mutate } from '../app/actions';
import type { Comment } from '../lib/model';
import { CommentForm } from './CommentForm';
import { useComments } from './CommentStore';

export function Editor({ id, initial }: { id?: number; initial?: Comment | null }) {
  const router = useRouter();
  const override = useComments(state => id === undefined ? undefined : state.changes[id]);
  const insert = useComments(state => state.insert);
  const update = useComments(state => state.update);
  const item = override === undefined ? initial : override;
  if (id !== undefined && !item) return <p role="status">Комментарий недоступен на редактирование.</p>;

  return <CommentForm id={id} initial={item ? { body: item.body, postId: item.postId, userId: item.user.id } : undefined}
    save={input => mutate(item ? { operation: 'edit', id: item.id, input } : { operation: 'create', input })}
    done={(result, input) => {
      if (item) update(result.item ?? {
        ...item, body: input.body, postId: input.postId,
        user: input.userId === item.user.id ? item.user : {
          id: input.userId, username: 'user' + input.userId, fullName: 'Автор №' + input.userId,
        },
      });
      else if (result.item) insert(result.item);
      router.push('/?result=' + (item ? 'updated' : 'created'));
    }} />;
}
