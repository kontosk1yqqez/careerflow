# CareerFlow

Сайт для пошуку роботи: фронтенд на чистому HTML/CSS/JS (Netlify) + API на Node.js/Express з базою PostgreSQL (Render).
Реєстрація з підтвердженням пошти кодом.

```
web/        фронтенд → Netlify
  index.html, styles.css, app.js
  config.js   ← тут адреса API на Render
server/     API → Render
  index.js    маршрути /api/...
  db.js       підключення до PostgreSQL + таблиця users
  mailer.js   відправка коду на пошту (Brevo / Resend)
render.yaml   Blueprint для Render (API + база)
netlify.toml  налаштування Netlify (публікує папку web)
```

## API

| Метод | Шлях | Що робить |
|---|---|---|
| POST | `/api/auth/register` | `{first, last, email, password}` → створює акаунт і надсилає 6-значний код |
| POST | `/api/auth/verify` | `{email, code}` → підтверджує пошту, повертає `token` |
| POST | `/api/auth/resend` | `{email}` → новий код (не частіше 1 разу на хвилину) |
| POST | `/api/auth/login` | `{email, password, remember}` → `token` (або 403, якщо пошта не підтверджена) |
| GET | `/api/me` | дані користувача (заголовок `Authorization: Bearer <token>`) |
| PUT | `/api/me/data` | зберегти `{saved, apps, resume, courses, steps}` |
| GET | `/api/health` | перевірка сервера і бази |

Код діє 15 хвилин, 5 спроб. Паролі — bcrypt, код зберігається лише як хеш.

## Деплой

### 1. GitHub
Залийте цю папку в репозиторій на GitHub (`node_modules` уже в `.gitignore`).

### 2. Пошта (Brevo, безкоштовно 300 листів/день)
1. Зареєструйтеся на brevo.com.
2. **Senders, Domains & Dedicated IPs → Senders → Add a sender** — додайте свою пошту (наприклад Gmail) і підтвердіть її з листа.
3. **SMTP & API → API keys → Generate a new API key** — скопіюйте ключ `xkeysib-...`.

> Render на безкоштовному тарифі блокує SMTP, тому лист надсилається через HTTP API Brevo.
> Листи з Gmail-відправника без власного домену можуть потрапляти в «Спам».

### 3. Render (API + база)
1. Render → **New → Blueprint** → оберіть репозиторій. Render прочитає `render.yaml` і створить сервіс `careerflow-api` та базу `careerflow-db`.
2. Заповніть змінні, які він попросить:
   - `ALLOWED_ORIGIN` — адреса сайту на Netlify (наприклад `https://careerflow.netlify.app`). Поки не знаєте — поставте `*`, потім заміните.
   - `BREVO_API_KEY` — ключ з кроку 2.
   - `EMAIL_FROM` — `CareerFlow <ваша.підтверджена@gmail.com>`.
   - `DEMO_EMAIL` / `DEMO_PASSWORD` — за бажанням, готовий демо-акаунт (вже підтверджений).
3. Після деплою відкрийте `https://<ваш-сервіс>.onrender.com/api/health` — має бути `"status":"ok"`.

### 4. Netlify (сайт)
1. У `web/config.js` замініть `https://careerflow-api.onrender.com` на адресу свого сервісу з Render. Закомітьте.
2. Netlify → **Add new site → Import an existing project** → репозиторій. Netlify сам візьме `netlify.toml` (папка `web`, без збірки).
3. Скопіюйте адресу сайту і вставте її в Render → `careerflow-api` → Environment → `ALLOWED_ORIGIN`.

Готово: реєстрація → лист із кодом → підтвердження → дані зберігаються в базі на Render.

### Важливо про безкоштовний Render
- Сервіс «засинає» після 15 хв без запитів; перший запит після цього триває до ~1 хв (на сайті з'явиться «Підключаємося до сервера…»).
- Безкоштовна база PostgreSQL на Render має обмежений строк дії — перевірте дату в панелі Render і за потреби перейдіть на платний план або створіть нову базу.

## Локальний запуск

```bash
cd server && npm install && npm start      # API на http://localhost:3000
python -m http.server 5173 --directory web # сайт на http://localhost:5173
```

Без `DATABASE_URL` сервер використовує базу в пам'яті (дані зникають після перезапуску),
а без `EMAIL_PROVIDER` код не надсилається поштою — він пишеться в лог сервера і показується на сайті.
