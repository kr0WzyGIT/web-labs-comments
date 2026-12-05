import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CommentCard } from '../components/CommentCard';
import { CommentForm } from '../components/CommentForm';

const item = {
  id: 5, body: 'Спасибо за разбор темы!', postId: 3, likes: 2,
  user: { id: 1, username: 'emilys', fullName: 'Emily Johnson' },
};

describe('Карточка комментария', () => {
  it('показывает текст, автора, публикацию и число лайков', () => {
    render(<ul><CommentCard role="user" item={item} /></ul>);
    expect(screen.getByRole('link', {name: item.body})).toHaveAttribute('href', '/comments/5');
    expect(screen.getByText('@emilys')).toBeVisible();
    expect(screen.getByText('Публикация №3')).toBeVisible();
    expect(screen.getByText('Лайков: 2')).toBeVisible();
  });

  it('обычный пользователь не видит удаление', () => {
    render(<ul><CommentCard role="user" item={item} onDelete={vi.fn()} /></ul>);
    expect(screen.queryByRole('button', {name: 'Удалить'})).not.toBeInTheDocument();
    expect(screen.getByRole('link', {name: 'Изменить'})).toBeVisible();
  });

  it('администратор видит удаление и вызывает обработчик', async () => {
    const onDelete = vi.fn();
    render(<ul><CommentCard role="admin" item={item} onDelete={onDelete} /></ul>);
    await userEvent.click(screen.getByRole('button', {name: 'Удалить'}));
    expect(onDelete).toHaveBeenCalledExactlyOnceWith(5);
  });
});

describe('Форма комментария', () => {
  it('показывает сообщение Zod рядом с недопустимым текстом', async () => {
    const save = vi.fn(async () => ({ok: true as const}));
    render(<CommentForm save={save} done={vi.fn()} />);
    const textbox = screen.getByRole('textbox', {name: 'Текст комментария'});
    await userEvent.type(textbox, '12345');
    await userEvent.click(screen.getByRole('button', {name: 'Добавить'}));
    expect(textbox).toHaveAccessibleDescription('Добавьте в комментарий хотя бы одну букву.');
    expect(save).not.toHaveBeenCalled();
  });

  it('вызывает переданный обработчик с корректными полями', async () => {
    const save = vi.fn(async () => ({ok: true as const}));
    const done = vi.fn();
    render(<CommentForm save={save} done={done} />);
    await userEvent.type(screen.getByRole('textbox', {name: 'Текст комментария'}), 'Проверил текст и ссылки.');
    await userEvent.click(screen.getByRole('button', {name: 'Добавить'}));
    expect(save).toHaveBeenCalledExactlyOnceWith({body:'Проверил текст и ссылки.', postId:1, userId:1});
    expect(done).toHaveBeenCalledOnce();
  });

  it('показывает отказ сервера после отправки формы редактирования', async () => {
    const save = vi.fn(async () => ({ok: false as const, status: 403, message: 'Действие недоступно.'}));
    render(<CommentForm id={5} initial={{body:item.body, postId:3, userId:1}} save={save} done={vi.fn()} />);
    await userEvent.click(screen.getByRole('button', {name: 'Сохранить'}));
    expect(await screen.findByRole('alert')).toHaveTextContent('Действие недоступно.');
  });
});
