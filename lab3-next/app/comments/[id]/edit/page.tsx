import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Editor } from '../../../../components/Editor';
import { requireUser } from '../../../../lib/session';
import { readComment } from '../../../../lib/api';
import { parseId } from '../../../../lib/id';

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();
  const id = parseId((await params).id);
  if (id === null) notFound();
  const initial = id > 0 ? await readComment(id) : null;
  if (id > 0 && !initial) notFound();
  return <><Link className="back" href="/">← К списку комментариев</Link>
    <section className="pane narrow"><h1>Редактировать комментарий</h1><Editor id={id} initial={initial} /></section></>;
}
