import 'server-only';
import type { Comment, CommentInput, CommentPage } from './model';
import { pageSize } from './model';

const base = 'https://dummyjson.com';
const tags = ['comments'];

export class ApiError extends Error {
  constructor(public status: number) {
    super('DummyJSON вернул ошибку ' + status);
  }
}

async function request(path: string, method = 'GET', body?: CommentInput): Promise<unknown> {
  const response = await fetch(base + path, {
    method,
    ...(body && { body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } }),
    ...(method === 'GET' ? { next: { revalidate: 60, tags } } : { cache: 'no-store' as const }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new ApiError(response.status);
  return response.json();
}

export async function listComments(skip: number): Promise<CommentPage> {
  return await request('/comments?limit=' + pageSize + '&skip=' + skip) as CommentPage;
}

export async function readComment(id: number): Promise<Comment | null> {
  try {
    return await request('/comments/' + id) as Comment;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export async function createComment(input: CommentInput): Promise<Comment> {
  const result = await request('/comments/add', 'POST', input) as Omit<Comment, 'likes'>;
  return { ...result, likes: 0 };
}

export async function updateComment(id: number, input: CommentInput): Promise<Comment> {
  return await request('/comments/' + id, 'PATCH', input) as Comment;
}

export async function deleteComment(id: number): Promise<void> {
  await request('/comments/' + id, 'DELETE');
}
