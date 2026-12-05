import type { ReactNode } from 'react';
import Link from 'next/link';
import { CommentStore } from '../components/CommentStore';
import { viewer } from '../lib/session';
import { signOut } from './actions';
import './globals.css';

export const metadata = { title: 'Комментарии', description: 'Просмотр и управление комментариями' };
export default async function Layout({ children }: { children: ReactNode }) {
  const session = await viewer();
  return <html lang="ru"><body>
    <header className="top"><Link href="/" className="brand"><span className="mark" aria-hidden="true">≋</span> Обсуждения</Link>
      <div className="account">{session ? <>
        <span>{session.displayName}</span><span className="badge">{session.role}</span>
        <form action={signOut}><button className="button">Выйти</button></form>
      </> : <Link className="button" href="/login">Войти</Link>}</div>
    </header>
    <CommentStore key={session?.role ?? 'anonymous'}><main>{children}</main></CommentStore>
  </body></html>;
}
