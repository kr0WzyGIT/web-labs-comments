import { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { initialComments, type CommentInput } from './model';
import { CommentForm } from './CommentForm';
import { CommentList } from './CommentList';
import './style.css';

function App() {
  const [items, setItems] = useState(initialComments);
  const [selected, setSelected] = useState<number>();
  const [notice, setNotice] = useState('');
  const nextId = useRef(initialComments.length + 1);
  const edited = items.find(item => item.id === selected);

  function save({ body, postId, userId }: CommentInput) {
    const user = items.find(item => item.user.id === userId)?.user ?? { id: userId, username: 'user' + userId };
    if (edited) {
      setItems(current => current.map(item => item.id === edited.id ? { ...item, body, postId, user } : item));
    } else {
      const item = { id: nextId.current++, body, postId, likes: 0, user };
      setItems(current => [item, ...current]);
    }
    setNotice(edited ? 'Изменения сохранены.' : 'Комментарий добавлен.');
    setSelected(undefined);
  }

  function remove(id: number) {
    if (!window.confirm('Удалить комментарий?')) return;
    setItems(current => current.filter(item => item.id !== id));
    if (selected === id) setSelected(undefined);
    setNotice('Комментарий удалён.');
  }

  return <>
    <header className="top"><a href="/" className="brand"><span className="mark" aria-hidden="true">≋</span> Обсуждения</a></header>
    <main>
      <section className="hero"><div><h1>Комментарии</h1><p>Обсуждения под публикациями.</p></div>
        <span className="badge">Комментариев: {items.length}</span></section>
      {notice && <p className="notice" role="status">{notice}</p>}
      <div className="layout">
        <section className="pane"><h2>Последние комментарии</h2><CommentList items={items} onEdit={setSelected} onRemove={remove} /></section>
        <section className="pane"><h2>{edited ? 'Редактировать комментарий' : 'Новый комментарий'}</h2>
          <CommentForm key={edited?.id ?? 'new'} item={edited} onSave={save} onCancel={() => setSelected(undefined)} /></section>
      </div>
    </main>
  </>;
}

createRoot(document.getElementById('root')!).render(<App />);
