export type { Comment, CommentInput, CommentPage, Mutation } from './validation';
export type Role = 'user' | 'admin';
export type Result = { ok: true; item?: import('./validation').Comment } |
  { ok: false; message: string; status: number };
export const pageSize = 10;
