'use client';

import { useRef, useState } from 'react';
import { mutate } from '../app/actions';
import { type Comment, type CommentPage, type Role } from '../lib/model';
import { CommentCard } from './CommentCard';
import { useComments } from './CommentStore';

export function Board({ initial, message, role }: { initial: CommentPage; message?: string; role?: Role }) {
  const [items, setItems] = useState(initial.comments);
  const [next, setNext] = useState(initial.skip + initial.comments.length);
  const [total, setTotal] = useState(initial.total);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState<number>();
  const [status, setStatus] = useState(message ?? '');
  const [error, setError] = useState('');
  const loadingRef = useRef(false);
  const changes = useComments(state => state.changes);
  const created = useComments(state => state.created);
  const remove = useComments(state => state.remove);
  const merged = [...created.map(id => changes[id]), ...items.map(item => changes[item.id] === undefined ? item : changes[item.id])];
  const query = search.trim().toLocaleLowerCase();
  const visible = merged.filter((item): item is Comment => Boolean(item &&
    [item.body, item.user.username, item.user.fullName].some(value => value.toLocaleLowerCase().includes(query))));

  async function loadMore() {
    if (loadingRef.current || next >= total) return;
    loadingRef.current = true;
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/comments?skip=' + next);
      if (!response.ok) throw new Error();
      const page: CommentPage = await response.json();
      setItems(current => Array.from(new Map([...current, ...page.comments].map(item => [item.id, item])).values()));
      setNext(page.comments.length ? page.skip + page.comments.length : page.total);
      setTotal(page.total);
    } catch {
      setError('Не удалось загрузить следующую порцию. Нажмите «Загрузить ещё», чтобы повторить.');
    } finally { loadingRef.current = false; setLoading(false); }
  }

  async function deleteItem(id: number) {
    if (deleting !== undefined || !window.confirm('Удалить комментарий?')) return;
    setDeleting(id);
    setError('');
    setStatus('');
    try {
      const result = await mutate({ operation: 'delete', id });
      if (!result.ok) { setError(result.message); return; }
      remove(id);
      setStatus('Комментарий удалён.');
    } catch {
      setError('Не удалось удалить комментарий.');
    } finally { setDeleting(undefined); }
  }

  return <section className="pane">
    <h2>Последние комментарии</h2>
    <label className="search">Поиск<input type="search" value={search}
      onChange={event => setSearch(event.currentTarget.value)} placeholder="Текст или автор" /></label>
    {status && <p className="notice" role="status">{status}</p>}
    {error && <p className="error" role="alert">{error}</p>}
    {visible.length ? <ul className="list">{visible.map(item =>
      <CommentCard key={item.id} item={item} role={role} onDelete={deleteItem} deleting={deleting === item.id} />)}</ul> :
      <p className="muted">Среди загруженных записей нет подходящих комментариев.</p>}
    {loading && <><p className="muted" role="status">Загружаем следующую порцию…</p><div className="skeleton" aria-hidden="true" /></>}
    {next < total ? <button className="button more" onClick={loadMore} disabled={loading}>
      {loading ? 'Загрузка…' : 'Загрузить ещё'}
    </button> : <p className="muted">Все комментарии загружены.</p>}
    <p className="footer">Получено записей из API: {items.length} из {total}. Поиск применяется к загруженным записям.</p>
  </section>;
}
