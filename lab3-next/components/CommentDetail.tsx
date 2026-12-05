'use client';

import Link from 'next/link';
import type { Comment } from '../lib/model';
import { useComments } from './CommentStore';

export function CommentDetail({ id, initial, canEdit }: { id: number; initial: Comment | null; canEdit: boolean }) {
  const override = useComments(state => state.changes[id]);
  const item = override === undefined ? initial : override;
  if (!item) return <><h1>Комментарий не найден</h1><p className="muted">Запись удалена или создана в другой сессии.</p></>;
  return <><span className="badge">Публикация №{item.postId}</span>
    <h1>{item.body}</h1><p className="muted">{item.user.fullName} (@{item.user.username}) · Лайков: {item.likes}</p>
    {canEdit && <Link className="button" href={'/comments/' + item.id + '/edit'}>Изменить комментарий</Link>}</>;
}
