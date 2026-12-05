import Link from 'next/link';
import { requireUser } from '../../../lib/session';
import { Editor } from '../../../components/Editor';

export default async function Page() {
  await requireUser();
  return <><Link className="back" href="/">← К списку комментариев</Link>
    <section className="pane narrow"><h1>Новый комментарий</h1><Editor /></section></>;
}
