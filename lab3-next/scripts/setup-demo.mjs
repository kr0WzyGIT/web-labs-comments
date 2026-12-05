import { randomBytes, scryptSync } from 'node:crypto';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';

const env = new URL('../.env.local', import.meta.url);
const accountFile = new URL('../.local/demo-accounts.txt', import.meta.url);
if (existsSync(env)) {
  console.log('Файл .env.local уже существует. Данные первого запуска находятся в lab3-next/.local/demo-accounts.txt.');
} else {
  const user = randomBytes(12).toString('base64url');
  const admin = randomBytes(12).toString('base64url');
  function hash(password) {
    const salt = randomBytes(16).toString('hex');
    return salt + ':' + scryptSync(password, salt, 64).toString('hex');
  }
  writeFileSync(env, 'SESSION_SECRET=' + randomBytes(48).toString('base64url') +
    '\nDEMO_USER_HASH=' + hash(user) + '\nDEMO_ADMIN_HASH=' + hash(admin) +
    '\nDEMO_INSECURE_COOKIE=1\n', { flag: 'wx', mode: 0o600 });
  mkdirSync(new URL('../.local/', import.meta.url), { recursive: true });
  writeFileSync(accountFile, 'user: ' + user + '\nadmin: ' + admin + '\n', { mode: 0o600 });
  console.log('Демо-аккаунты созданы. Данные входа в lab3-next/.local/demo-accounts.txt.');
}
