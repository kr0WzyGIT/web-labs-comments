# Web. Лабораторные работы № 1–3

Вариант 7, **Comments**. Предметная область — комментарии к публикациям. Для запуска нужен Node.js 22.16+ и npm.

```powershell
npm ci
npm run dev -w lab1-react
npm run dev -w lab2-next -- --port 3002
npm run setup:demo -w lab3-next
npm run dev -w lab3-next -- --hostname 127.0.0.1 --port 3003
```

Команды запускайте в отдельных терминалах после установки зависимостей. Адрес первой лабораторной печатает Vite. Для второй откройте `http://localhost:3002`, для третьей — `http://127.0.0.1:3003`.

| Работа | Реализация |
| --- | --- |
| 1 | React, TypeScript и Vite. Локальный список комментариев, добавление, редактирование и удаление. |
| 2 | Next.js App Router, реальное чтение из DummyJSON Comments, динамические страницы, Route Handler, Server Action, кэширование и Zustand. |
| 3 | Та же модель и маршруты, валидация Zod, вход и выход, подписанная сессия, роли, компонентные тесты и покрытие. |

В работах 2–3 изменения отражаются в Zustand до полного обновления страницы. DummyJSON имитирует запись. Локальные комментарии получают отрицательные ID и поддерживают просмотр, редактирование и удаление в текущей сессии интерфейса.

Команда `setup:demo` создаёт два локальных аккаунта (`user` и `admin`). Данные входа записываются в `lab3-next/.local/demo-accounts.txt`. Секрет и хэши паролей хранятся в `lab3-next/.env.local`. Настройка HTTP предназначена для запуска на loopback. Для HTTPS удалите `DEMO_INSECURE_COOKIE=1`. Учётные данные и локальная конфигурация исключены из Git.

```powershell
npm run build -w lab1-react
npm run build -w lab2-next
npm run build -w lab3-next
npm run test -w lab3-next
npm run test:coverage -w lab3-next
```

HTML-отчёт V8 появляется в `lab3-next/coverage/index.html`. Покрытие рассчитано для карточки, формы и модуля схем. Компонентные тесты проверяют интерфейс, а браузерные сценарии проверены отдельно.

Документация API: [DummyJSON Comments](https://dummyjson.com/docs/comments).
