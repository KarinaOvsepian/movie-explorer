# 🎬 Movie Explorer

Підсумковий SPA-застосунок для пошуку та дослідження фільмів, перегляду детальної інформації про стрічки й акторський склад, а також ведення власного **Watchlist** із персональними оцінками та нотатками.

- **Предметна область:** №2 — _Movie Explorer_ (каталог фільмів, жанри, пошук, деталі, watchlist та власні оцінки).
- **Deployed version:** [https://movie-explorer-seven-mocha.vercel.app/movies](https://movie-explorer-seven-mocha.vercel.app/movies)

---

## Технологічний стек

- **React 19** + **TypeScript** + **Vite**
- **React Router** (Declarative Mode + `React.lazy` / `Suspense` code splitting)
- **TanStack Query** (`useQuery`, `useMutation`, `keepPreviousData`, `prefetchQuery`, Dependent Queries)
- **Zustand** (`persist` middleware у `localStorage`)
- **React Hook Form** + **Zod** (`@hookform/resolvers`)
- **Tailwind CSS v4** (із підтримкою світлої та темної теми)
- **TMDB API** (зовнішнє джерело server-side даних)

---

## Інструкція локального запуску

1. **Вимоги до середовища:** Node.js `22.22` або новіша версія.
2. **Клонування репозиторію та встановлення залежностей:**
   ```bash
   git clone [https://github.com/KarinaOvsepian/movie-explorer.git](https://github.com/KarinaOvsepian/movie-explorer.git)
   cd movie-explorer
   npm install
   ```
3. **Налаштування змінних середовища:**
   Скопіюйте `.env.example` у `.env` та вкажіть власний **API Read Access Token** від [The Movie Database (TMDB)](https://www.themoviedb.org/settings/api):
   ```bash
   cp .env.example .env
   ```
   Вміст `.env`:
   ```env
   VITE_TMDB_BASE_URL=[https://api.themoviedb.org/3](https://api.themoviedb.org/3)
   VITE_TMDB_IMAGE_BASE_URL=[https://image.tmdb.org/t/p](https://image.tmdb.org/t/p)
   VITE_TMDB_ACCESS_TOKEN=ваш_токен_з_TMDB
   ```
4. **Запуск у режимі розробки:**
   ```bash
   npm run dev
   ```
5. **Перевірка якості коду та збірка:**
   ```bash
   npm run lint
   npm run format:check
   npm run build
   ```

---

## Архітектурні рішення (`feature-first`)

Код організовано за принципом **feature-first** із чітким розмежуванням відповідальності між UI, бізнес-логікою та шаром доступу до даних:

```text
src/
├── app/                   # Конфігурація BrowserRouter, QueryClientProvider, AppLayout
├── features/
│   ├── auth/              # Автентифікація, ProtectedRoute (з state.from), сторінка профілю
│   ├── movies/            # Каталог, деталі фільму, TMDB DTO-мапери, Repository та Query-хуки
│   ├── theme/             # Перемикання світлої/темної теми з persistence
│   └── watchlist/         # Список перегляду, оцінювання фільмів (RHF + Zod) та мутації
└── shared/
    ├── api/               # Типізований httpClient з обробкою помилок і Bearer-авторизацією
    ├── config/            # Єдине джерело правди для констант і перелічень (as const)
    ├── lib/               # Утиліти форматування дат, тривалості та URL постерів TMDB
    └── ui/                # Перевикористовувані UI-компоненти (MovieCard, Pagination, ModalDialog тощо)
```

### Шар доступу до даних (Data-Access & Repository)

- **`shared/api/httpClient.ts`** інкапсулює роботу з `fetch`, серіалізацію query-параметрів, заголовок `Authorization: Bearer ...`, скасування запитів через `AbortSignal` та стандартизований клас `HttpError`.
- **`features/movies/model/mappers.ts`** ізолює трансформацію сирих `snake_case` DTO від TMDB у чисті доменні моделі (`Movie`, `MovieDetails`, `Genre`, `CastMember`).
- **`features/movies/api/movieRepository.ts` та `genreRepository.ts`** відокремлюють UI від деталей зовнішнього API (включно з нормалізацією обмежень пагінації TMDB та локальною фільтрацією за жанром при пошуку).

---

## Розподіл Server State та Client/UI State

| Тип стану             | Інструмент                                 | Що зберігається та як працює                                                                                                                                                                                                                                                                    |
| :-------------------- | :----------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Server State**      | **TanStack Query**                         | Каталог фільмів, результати пошуку, список жанрів, деталі фільму, акторський склад та схожі фільми. Забезпечує кешування, стани `loading`/`error`/`empty`/`success`, `placeholderData: keepPreviousData`, prefetching при наведенні на картку та залежні запити (`Dependent Queries`).          |
| **URL State**         | **React Router (`useSearchParams`) + Zod** | Параметри каталогу (`?q=...&genre=...&sort=...&page=...`) зберігаються безпосередньо в URL і валідуються через Zod.                                                                                                                                                                             |
| **Client / UI State** | **Zustand + `persist`**                    | Персональний **Watchlist**, власні оцінки (`1–10`) та відгуки (`movie_explorer_watchlist`), обрана тема (`movie_explorer_theme`), сесія користувача (`movie_explorer_auth`) та черга Toast-сповіщень. Для мутацій Watchlist використано `useMutation` із `isPending` та **Optimistic Updates**. |

---

## Реалізовані додаткові розширення

1. **Optimistic Updates:** миттєве оновлення інтерфейсу та лічильника Watchlist при додаванні/редагуванні/видаленні фільму з автоматичним відкатом (`rollback`) у разі помилки.
2. **Lazy Routes & Code Splitting:** сторінки завантажуються динамічно через `React.lazy` та `Suspense`.
3. **Prefetching даних:** при наведенні курсора або фокусі на `MovieCard` виконується `queryClient.prefetchQuery` для деталей фільму.
4. **Dependent Queries:** на сторінці `/movies/:movieId` запити акторського складу та схожих фільмів активуються лише після успішного завантаження основних даних фільму.
5. **Темна тема з persistence:** перемикач `Світла / Темна` зберігає вибір у `localStorage` і синхронізується з Tailwind CSS через клас `.dark`.
