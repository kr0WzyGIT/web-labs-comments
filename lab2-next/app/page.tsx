import Link from 'next/link';
import { Board } from '../components/Board';
import { listComments } from '../lib/api';

export default async function Page({ searchParams }: { searchParams: Promise<{ result?: string }> }) {
  const [initial, params] = await Promise.all([listComments(0), searchParams]);
  const message = params.result === 'created' ? 'Комментарий добавлен.' :
    params.result === 'updated' ? 'Изменения сохранены.' : undefined;
  return <>
    <section className="hero"><div><h1>Комментарии</h1><p>Управляйте обсуждениями под публикациями.</p></div>
      <Link href="/comments/new" className="button primary">Новый комментарий</Link></section>
    <Board initial={initial} message={message} />
  </>;
}
