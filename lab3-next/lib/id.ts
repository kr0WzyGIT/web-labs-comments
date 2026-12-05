import { idParamSchema } from './validation';
export function parseId(value: string) {
  const result = idParamSchema.safeParse(value);
  return result.success ? result.data : null;
}
