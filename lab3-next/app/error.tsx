'use client';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <section className="pane narrow" role="alert">
    <h1>Не удалось загрузить данные</h1>
    <p className="muted">Проверьте доступ к DummyJSON и повторите запрос.</p>
    <button className="button primary" onClick={reset}>Повторить</button>
  </section>;
}
