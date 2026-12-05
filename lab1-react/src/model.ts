export type CommentInput = { body: string; postId: number; userId: number };
export type Comment = { id: number; body: string; postId: number; likes: number; user: { id: number; username: string } };

export const initialComments: Comment[] = [
  { id: 1, body: 'Схема помогает разобраться, как связаны компоненты.', postId: 12, likes: 3, user: { id: 7, username: 'sasha' } },
  { id: 2, body: 'Хорошо бы добавить пример работы с фильтрами.', postId: 12, likes: 0, user: { id: 8, username: 'olga' } },
  { id: 3, body: 'Проверил инструкции по запуску. Всё работает.', postId: 4, likes: 2, user: { id: 9, username: 'misha' } },
  { id: 4, body: 'Какие данные сохраняются после обновления страницы?', postId: 4, likes: 0, user: { id: 10, username: 'lera' } },
];
