import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CommentDetail } from '../../../components/CommentDetail';
import { viewer } from '../../../lib/session';
import { readComment } from '../../../lib/api';
import { parseId } from '../../../lib/id';

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const id = parseId((await params).id);
  if (id === null) notFound();
  const initial = id > 0 ? await readComment(id) : null;
  if (id > 0 && !initial) notFound();
  return <><Link className="back" href="/">← К списку комментариев</Link>
    <section className="pane narrow"><CommentDetail id={id} initial={initial} canEdit={Boolean(await viewer())} /></section></>;
}
