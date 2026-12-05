export type Comment = { id: number; body: string; postId: number; likes: number; user: { id: number; username: string; fullName: string } };
export type CommentInput = { body: string; postId: number; userId: number };
export type CommentPage = { comments: Comment[]; total: number; skip: number; limit: number };
export type Mutation = { operation: 'create'; input: CommentInput } |
  { operation: 'edit'; id: number; input: CommentInput } | { operation: 'delete'; id: number };
export type Result = { ok: true; item?: Comment } | { ok: false; message: string; status: number };
export const pageSize = 10;
