import type { FormEvent } from 'react';
import type { Comment, CommentInput } from './model';

export function CommentForm({ item, onSave, onCancel }: {
  item?: Comment; onSave: (value: CommentInput) => void; onCancel: () => void;
}) {
  const initial = item && { ...item, userId: item.user.id };
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = String(data.get('body')).trim();
    if (!body) {
      const field = event.currentTarget.elements.namedItem('body');
      if (field instanceof HTMLTextAreaElement) {
        field.setCustomValidity('Введите текст комментария.');
        field.reportValidity();
      }
      return;
    }
    onSave({ body, postId: Number(data.get('postId')), userId: Number(data.get('userId')) });
    if (!item) event.currentTarget.reset();
  }

  return <form className="fields" onSubmit={submit}>
    <label>Текст комментария<textarea name="body" rows={3} required maxLength={500} defaultValue={initial?.body}
      onInput={event => event.currentTarget.setCustomValidity('')} /></label>
    <label>ID публикации<input name="postId" type="number" min={1} required defaultValue={initial?.postId ?? 1} /></label>
    <label>ID автора<input name="userId" type="number" min={1} required defaultValue={initial?.userId ?? 1} /></label>
    <div className="actions">
      <button className="button primary">{item ? 'Сохранить' : 'Добавить'}</button>
      {item && <button className="button" type="button" onClick={onCancel}>Отмена</button>}
    </div>
  </form>;
}
