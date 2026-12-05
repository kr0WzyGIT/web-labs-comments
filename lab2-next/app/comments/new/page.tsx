import Link from 'next/link';
import { Editor } from '../../../components/Editor';

export default function Page() {
  return <><Link className="back" href="/">← К списку комментариев</Link>
    <section className="pane narrow"><h1>Новый комментарий</h1><Editor /></section></>;
}
