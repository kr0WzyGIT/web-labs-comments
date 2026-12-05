import Link from 'next/link';
export default function NotFound() {
  return <section className="pane narrow"><h1>Комментарий не найден</h1><Link href="/">Вернуться к списку</Link></section>;
}
