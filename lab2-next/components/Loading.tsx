export function Loading() {
  return <section className="pane" aria-busy="true">
    <h2 role="status">Загружаем комментарии…</h2>
    {[1, 2, 3].map(index => <div key={index} className="skeleton" aria-hidden="true" />)}
  </section>;
}
