import { changeComment } from '../../../../lib/mutations';
import { parseId } from '../../../../lib/id';

export async function DELETE(request: Request, { params }: { params: Promise<{id: string}> }) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ message: 'Источник запроса не разрешён.' }, { status: 403 });
  }
  const id = parseId((await params).id);
  if (id === null || id < 0) return Response.json({ message: 'Некорректный ID.' }, { status: 400 });
  const result = await changeComment({ operation: 'delete', id });
  if (!result.ok) return Response.json({ message: result.message }, { status: result.status });
  return new Response(null, { status: 204 });
}

