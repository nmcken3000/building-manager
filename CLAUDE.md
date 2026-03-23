# Building Manager v2 — Claude Context

## Stack

- Vite + React 19
- TypeScript (strict mode)
- Redux Toolkit (state management)
- React Router v6
- React Hook Form
- SCSS (custom, no utility framework)
- MSW (Mock Service Worker — replaces real API in dev)
- date-fns
- Axios
- Tailwind

## Reference Project

The original project lives at `../district-react-admin/`. Use it to check:

- Existing HTML/JSX structure to port across
- Stub data shapes (`src/js/stubs/residents.json`, `building-spaces.json`)
- What features exist and how they were wired up

## Project Structure

```
src/
├── assets/         # Images and static files
├── components/     # Shared/reusable UI components
├── features/       # Feature modules (auth, buildings, companies, events etc.)
├── hooks/          # Custom React hooks
├── layouts/        # App shell, sidebar, top nav
├── mocks/          # MSW handlers and stub data (residents.json, building-spaces.json)
├── routes/         # Route definitions
├── services/       # Axios service layer
├── store/          # Redux Toolkit store and slices
├── styles/         # Global SCSS and variables
└── types/          # Shared TypeScript interfaces
```

## Coding Conventions

- TypeScript for all files — no `any`, use `unknown` and narrow properly
- Functional components only — no class components
- `ReactElement` as return type (not `JSX.Element` — removed in React 19)
- SCSS modules per feature — variables will live in `src/styles/_variables.scss`
- Custom hooks for reusable stateful logic
- `useAppDispatch` and `useAppSelector` (typed wrappers) — never import raw `useDispatch`/`useSelector`

## State Management

- Each feature gets its own RTK slice in `src/store/`
- `createAsyncThunk` for all async operations (API calls)
- Slices handle pending/fulfilled/rejected states via `extraReducers`
- Add new slices to the root store in `src/store/index.ts`

## Mock API (MSW)

- All API handlers live in `src/mocks/handlers.ts`
- MSW starts before the app mounts (see `src/main.tsx`)
- Stub data for shaping responses: `src/mocks/residents.json`, `src/mocks/building-spaces.json`
- Add a new handler for every new API endpoint before building the feature

## Commands

- `npm run dev` — start development server (Vite, default port 5173)
- `npm run build` — type-check + production build
- `npm run preview` — preview production build locally

## How to Work With Me

This project is being built as a learning exercise. The goal is for the developer to write the code, not Claude.

- **Do not write full implementations unprompted** — explain the approach and let the developer write it first
- **Guide, don't build** — if asked how to do something, explain the concept and show a minimal example, then ask the developer to apply it
- **Review and give feedback** on code the developer has written rather than replacing it
- **Ask questions** to test understanding before moving on — e.g. "what do you think this hook is doing?"
- **Point out mistakes directly** — don't soften feedback, but explain why something is wrong
- **If the developer is stuck**, give a nudge or a hint before giving the answer
- Only write full code when explicitly asked (e.g. "write this for me") or for boilerplate that teaches nothing (config files, type definitions etc.)

## Project History & Decisions

### What this project is

A rebuild of `district-react-admin` (an older CRA + Bootstrap + Redux admin dashboard for a co-working space management platform). The original APIs are no longer accessible, so MSW is used to serve stub data shaped from the original project's JSON files.

### Why it's being rebuilt

- To demonstrate modern React and TypeScript skills for a portfolio
- The original used class components, Bootstrap, and old Redux patterns — all outdated
- Rebuilding from scratch forces deliberate decisions rather than migration hacks

### Key decisions made and why

- **Vite over CRA** — CRA is deprecated, Vite is the current standard
- **Redux Toolkit over plain Redux** — same mental model, far less boilerplate, industry standard in larger teams
- **Tailwind added alongside SCSS** — Tailwind for layout/spacing utilities, SCSS for component-specific and custom styles
- **Vite downgraded to v7** — `@tailwindcss/vite` didn't support Vite 8 at time of setup (March 2026)
- **MSW over json-server** — intercepts requests in the browser, no separate server needed, more realistic
- **React Hook Form** — industry standard, replaces old Formik v1 usage
- **date-fns over moment** — lighter, tree-shakeable, modern alternative

### What's been built so far

- Project scaffolded with Vite + React 19 + TypeScript strict mode
- Redux store configured with typed hooks (`useAppDispatch`, `useAppSelector`)
- Auth feature: `LoginPage.tsx`, `authSlice.ts`, MSW handler, `LoginCredentials` type
- Protected routing in `App.tsx`
- Tailwind v4 wired up via `@tailwindcss/vite` plugin and `@import "tailwindcss"` in `index.css`
- SCSS structure: `_variables.scss`, `_mixins.scss`, `_reset.scss`, `main.scss`
- Mock credentials stored in `.env` via `VITE_MOCK_USERNAME` and `VITE_MOCK_PASSWORD`

### What's next

- App shell layout (sidebar, top nav, main content area) in `src/layouts/`
- Buildings feature (list + detail views)
- Then remaining features section by section

## Key Rules

- Never use `JSX.Element` — use `ReactElement` from react instead
- Never import raw `useDispatch` or `useSelector` — always use the typed versions from `src/store/index.ts`
- All form validation goes through React Hook Form's `register` rules — no manual state for form fields
- MSW handler must exist before writing the service call for a feature
- Auth token is stored in `sessionStorage` under the key `user`
- Protected routes use the `ProtectedRoute` wrapper in `App.tsx`
- Never commit `.env.local`
