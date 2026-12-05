import Link from 'next/link';
import { Board } from '../components/Board';
import { viewer } from '../lib/session';
import { listComments } from '../lib/api';

export default async function Page({ searchParams }: { searchParams: Promise<{ result?: string }> }) {
  const [initial, params, session] = await Promise.all([listComments(0), searchParams, viewer()]);
  const message = params.result === 'created' ? 'Комментарий добавлен.' :
    params.result === 'updated' ? 'Изменения сохранены.' : undefined;
  return <>
    <section className="hero"><div><h1>Комментарии</h1><p>Управляйте обсуждениями под публикациями.</p></div>
      {session && <Link href="/comments/new" className="button primary">Новый комментарий</Link>}</section>
    <Board initial={initial} message={message} role={session?.role} />
  </>;
}
