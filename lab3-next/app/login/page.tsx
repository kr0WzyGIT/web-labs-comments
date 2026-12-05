import Link from 'next/link';
import { redirect } from 'next/navigation';
import { LoginForm } from '../../components/LoginForm';
import { viewer } from '../../lib/session';

export default async function Login() {
  if (await viewer()) redirect('/');
  return <><Link className="back" href="/">← К списку комментариев</Link>
    <section className="pane narrow"><h1>Вход в систему</h1><LoginForm /></section></>;
}
