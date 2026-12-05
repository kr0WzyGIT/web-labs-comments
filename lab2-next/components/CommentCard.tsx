import Link from 'next/link';
import type { Comment } from '../lib/model';

export function CommentCard({ item, onDelete, deleting }: {
  item: Comment; onDelete?: (id: number) => void; deleting?: boolean;
}) {
  return <li className="row">
    <div><strong><Link href={'/comments/' + item.id}>{item.body}</Link></strong>
      <div className="meta"><span className="badge">Публикация №{item.postId}</span>
        <span>@{item.user.username}</span><span>Лайков: {item.likes}</span></div></div>
    <div className="actions">
      <Link className="button" href={'/comments/' + item.id + '/edit'}>Изменить</Link>
      {onDelete && <button className="button danger" disabled={deleting} onClick={() => onDelete(item.id)}>
        {deleting ? 'Удаление…' : 'Удалить'}
      </button>}
    </div>
  </li>;
}
