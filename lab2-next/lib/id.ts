export function parseId(value: string) {
  const id = Number(value);
  return /^-?[1-9]\d*$/.test(value) && Number.isSafeInteger(id) ? id : null;
}
