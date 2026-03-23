# Building Manager — Admin Dashboard

A portfolio rebuild of an older CRA + class component + Bootstrap admin dashboard, rewritten from scratch using a modern React stack. The goal was to make deliberate architectural decisions rather than migrate old patterns.

---

## Stack

| Tool | Purpose |
|---|---|
| Vite + React 19 | Build tooling and UI framework |
| TypeScript (strict) | Type safety throughout |
| Redux Toolkit | Global state management |
| React Router v6 | Client-side routing |
| React Hook Form | Form handling and validation |
| Axios | HTTP client with interceptors |
| MSW (Mock Service Worker) | API mocking in the browser — no separate server needed |
| SCSS + Tailwind v4 | Component styles and layout utilities |
| date-fns | Date formatting |

---

## Features

- **Auth** — login form with JWT token stored in `sessionStorage`, protected routes, auto-redirect on session expiry
- **Buildings** — list and detail views for building complexes
- **Companies** — tenant company list and detail views
- **People** — resident directory with detail views
- **Spaces** — bookable meeting rooms and event spaces
- **Events** — event listings with attendance tracking
- **Dashboard** — summary stats across all features with upcoming events preview
- **App shell** — persistent sidebar navigation and top bar with logout

---

## Architecture decisions

**Vite over CRA** — CRA is deprecated. Vite is faster and the current standard.

**Redux Toolkit over plain Redux** — same mental model, significantly less boilerplate. Each feature has its own slice with separate loading flags for list and detail fetches to prevent state interference.

**MSW over json-server** — intercepts requests inside the browser at the service worker level. No separate process to run, and it behaves like a real network request in DevTools.

**Axios instance with interceptors** — a single configured `http` instance handles auth token injection on every request, 401 detection (clears session and redirects to login), and 429 rate limit errors centrally. No auth logic in individual service files.

**React Hook Form** — replaces manual `useState` form handling. Validation rules live with the inputs, not scattered across handlers.

**date-fns over moment** — tree-shakeable, no global mutation, smaller bundle.

---

## Project structure

```
src/
├── components/       # Shared UI: LoadingSpinner, ErrorMessage, PageHeader
├── features/         # Feature modules — each contains list + detail components
│   ├── auth/
│   ├── buildings/
│   ├── companies/
│   ├── dashboard/
│   ├── events/
│   ├── people/
│   └── spaces/
├── helpers/          # Utility functions (e.g. getUserFromSession)
├── layouts/          # AppShell, Sidebar, TopNav
├── mocks/            # MSW handlers and stub JSON data
├── routes/           # Route definitions
├── services/         # Axios service layer — one file per feature
├── store/            # Redux store and slices — one slice per feature
├── styles/           # Global SCSS: variables, mixins, reset
└── types/            # Shared TypeScript interfaces
```

---

## Getting started

```bash
npm install
npm run dev       # development server at localhost:5173
npm run build     # type-check + production build
npm run preview   # preview production build locally
```

The app uses environment variables for mock credentials. Create a `.env.local` file:

```
VITE_MOCK_USERNAME=your@email.com
VITE_MOCK_PASSWORD=yourpassword
```

---

## Key conventions

- `ReactElement` as component return type — not `JSX.Element` (removed in React 19)
- `useAppDispatch` and `useAppSelector` always — never raw `useDispatch`/`useSelector`
- MSW handler added before writing the service call for any new feature
- No `any` — `unknown` with proper narrowing where types are uncertain
- Separate `loadingList` and `loadingDetail` flags per slice — prevents concurrent thunks interfering with each other
