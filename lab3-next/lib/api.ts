import 'server-only';
import { pageSize } from './model';
import { commentSchema, pageSchema, type CommentInput } from './validation';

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

export async function listComments(skip: number) {
  return pageSchema.parse(await request('/comments?limit=' + pageSize + '&skip=' + skip));
}

export async function readComment(id: number) {
  try {
    return commentSchema.parse(await request('/comments/' + id));
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export async function createComment(input: CommentInput) {
  return commentSchema.parse(await request('/comments/add', 'POST', input));
}

export async function updateComment(id: number, input: CommentInput) {
  return commentSchema.parse(await request('/comments/' + id, 'PATCH', input));
}

export async function deleteComment(id: number) {
  const response = await request('/comments/' + id, 'DELETE');
  commentSchema.parse(response);
}
