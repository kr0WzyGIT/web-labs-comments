import type { Comment } from './model';

export function CommentList({ items, onEdit, onRemove }: {
  items: Comment[]; onEdit: (id: number) => void; onRemove: (id: number) => void;
}) {
  if (!items.length) return <p className="muted">Комментариев пока нет. Добавьте первый с помощью формы.</p>;
  return <ul className="list">{items.map(item => <li className="row" key={item.id}>
    <div><strong>{item.body}</strong><div className="meta">
      <span className="badge">Публикация №{item.postId}</span><span>@{item.user.username}</span><span>Лайков: {item.likes}</span>
    </div></div>
    <div className="actions">
      <button className="button" onClick={() => onEdit(item.id)}>Изменить</button>
      <button className="button danger" onClick={() => onRemove(item.id)}>Удалить</button>
    </div>
  </li>)}</ul>;
}
