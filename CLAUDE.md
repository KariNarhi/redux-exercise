# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A small React 19 + Redux exercise in strict TypeScript (Vite, Redux Toolkit) that emphasizes the Redux side. It lists and creates posts against the public `https://jsonplaceholder.typicode.com/posts` API. Requires Node 20.19+.

## Commands

- `npm run dev` (alias `npm start`) — dev server at http://localhost:5173
- `npm run build` / `npm run preview` — production build into `dist/` and serve it
- `npm run typecheck` — `tsc -b` (also run by `npm run build`)
- `npm run lint` — ESLint (flat config in `eslint.config.js`)
- `npm test` — Vitest in watch mode; `npm run test:run` runs once. A single file: `npx vitest run src/reducers/postReducer.test.ts`; by name: `npx vitest run -t "<pattern>"`.
- `npm run test:report` — serve the HTML report that every test run writes to `test-report/` (reporters: `default` + `html`, needs `@vitest/ui` pinned to the same version as `vitest`)

Vitest is configured in `vite.config.ts` (jsdom, globals, `src/setupTests.ts`).

## Architecture

Classic Redux layout, wired in `src/App.tsx` with `<Provider store={store}>`:

- `src/store.ts` — `configureStore({ reducer: rootReducer })`. Thunk middleware comes with `configureStore`. It exports `AppDispatch` and `AppThunk`; type thunks as `AppThunk`.
- `src/reducers/index.ts` — `combineReducers({ posts: postReducer })`, so state lives under `state.posts` (`items` list, `item` last created post or `null`). `RootState` is exported from here.
- `src/actions/types.ts` — action type constants (`FETCH_POSTS`, `NEW_POST`); add new types here, plus the `Post`/`NewPost`/`PostAction` types.
- `src/actions/postActions.ts` — thunk action creators that call `fetch` directly and dispatch with `payload`. There is no error handling.
- `src/selectors/postSelectors.ts` — memoized (`createSelector`) selectors for the current page, total pages and the posts of the current page. Use them with `useAppSelector`; don't `slice()` inside a component's selector.
- `src/components/Posts.tsx` / `Pagination.tsx` / `PostForm.tsx` — function components. Use the typed `useAppSelector` / `useAppDispatch` from `src/hooks.ts` (not plain `useSelector`/`useDispatch`, and not `connect()`). `Posts` fetches in a mount effect and reads `state.posts.items`; `Pagination` dispatches the synchronous `setPage` action (10 posts per page, `POSTS_PER_PAGE`); the current page lives in Redux (`state.posts.currentPage`) and resets to 1 on `FETCH_POSTS`/`NEW_POST`. `PostForm` keeps draft title/body in local state and dispatches `createPost`.

Reducers and actions are deliberately hand-written (not `createSlice`) because this is a Redux exercise. Files containing JSX must use the `.tsx` extension. The tsconfig is strict with `verbatimModuleSyntax`, so type-only imports need `import type`.

## Styling

Layers, loaded in this order in `src/main.tsx`: Bootstrap 5 CSS (no Bootstrap JS) -> `@fontsource` fonts (Bebas Neue, Poppins) -> `src/gta-vi-theme.css` -> `src/App.css`. The theme file is portable and should not be edited; put app-specific styles in `App.css` and reuse the theme's CSS variables (`--magenta`, `--warm-yellow`, ...). `<body class="app-body">` in `index.html` is required by the theme.

## Gotchas

- JSONPlaceholder does not persist writes. `NEW_POST` prepends the server's echo response to `items` in the store only, and every created post comes back with `id: 101`. This is why `Posts` builds list keys as `${post.id}-${index}`.
- `src/App.test.tsx` renders the full app with the real store and stubs `fetch` via `vi.stubGlobal`; tests should not hit the network.
