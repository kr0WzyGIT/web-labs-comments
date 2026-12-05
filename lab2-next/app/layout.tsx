import type { ReactNode } from 'react';
import Link from 'next/link';
import { CommentStore } from '../components/CommentStore';
import './globals.css';

export const metadata = { title: 'Комментарии', description: 'Просмотр и управление комментариями' };
export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="ru"><body>
    <header className="top"><Link href="/" className="brand"><span className="mark" aria-hidden="true">≋</span> Обсуждения</Link></header>
    <CommentStore><main>{children}</main></CommentStore>
  </body></html>;
}
