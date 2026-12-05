import { listComments } from '../../../lib/api';

export async function GET(request: Request) {
  const value = new URL(request.url).searchParams.get('skip') ?? '0';
  const skip = Number(value);
  if (!/^\d+$/.test(value) || !Number.isSafeInteger(skip)) {
    return Response.json({ message: 'Смещение должно быть целым неотрицательным числом.' }, { status: 400 });
  }
  try {
    return Response.json(await listComments(skip));
  } catch {
    return Response.json({ message: 'Сервис комментариев недоступен. Повторите запрос.' }, { status: 502 });
  }
}
