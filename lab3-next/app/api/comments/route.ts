import { changeComment } from '../../../lib/mutations';
import { listComments } from '../../../lib/api';
import { skipSchema } from '../../../lib/validation';

export async function GET(request: Request) {
  const skip = skipSchema.safeParse(new URL(request.url).searchParams.get('skip') ?? '0');
  if (!skip.success) return Response.json({ message: 'Смещение должно быть целым неотрицательным числом.' }, { status: 400 });
  try {
    return Response.json(await listComments(skip.data));
  } catch {
    return Response.json({ message: 'Сервис комментариев недоступен. Повторите запрос.' }, { status: 502 });
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ message: 'Источник запроса не разрешён.' }, { status: 403 });
  }
  let input: unknown;
  try { input = await request.json(); } catch {
    return Response.json({ message: 'Ожидается JSON.' }, { status: 400 });
  }
  const result = await changeComment({ operation: 'create', input });
  return result.ok ? Response.json(result.item, { status: 201 }) :
    Response.json({ message: result.message }, { status: result.status });
}

