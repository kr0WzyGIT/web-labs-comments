import { z } from 'zod';

const entityId = z.number().int('Введите целый ID.').positive('ID должен быть больше нуля.');
const commentId = z.number().int().refine(value => value !== 0, 'Укажите ID комментария.');
const body = z.string().trim().min(5, 'Введите не менее 5 символов.')
  .max(500, 'Комментарий должен быть не длиннее 500 символов.')
  .refine(text => /\p{L}/u.test(text), 'Добавьте в комментарий хотя бы одну букву.');

export const createSchema = z.object({ body, postId: entityId, userId: entityId });
export const editSchema = createSchema.extend({ id: commentId });
export const mutationSchema = z.discriminatedUnion('operation', [
  z.object({ operation: z.literal('create'), input: createSchema }),
  z.object({ operation: z.literal('edit'), id: commentId, input: createSchema }),
  z.object({ operation: z.literal('delete'), id: commentId }),
]);
export const commentSchema = z.object({
  id: commentId, body: z.string(), postId: entityId, likes: z.number().int().nonnegative().default(0),
  user: z.object({ id: entityId, username: z.string(), fullName: z.string() }),
});
export const pageSchema = z.object({
  comments: z.array(commentSchema), total: z.number().int().nonnegative(),
  skip: z.number().int().nonnegative(), limit: z.number().int().nonnegative(),
});
export const skipSchema = z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int().nonnegative());
export const idParamSchema = z.string().regex(/^-?[1-9]\d*$/).transform(Number).pipe(commentId);
export type CommentInput = z.infer<typeof createSchema>;
export type Comment = z.infer<typeof commentSchema>;
export type CommentPage = z.infer<typeof pageSchema>;
export type Mutation = z.infer<typeof mutationSchema>;
