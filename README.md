# React + Redux exercise

A small React app that emphasizes the Redux side of things. It lists posts (10 per page, with first / previous / next / last controls) and lets you add new ones, styled with a GTA VI-inspired "Vice City" theme, using Redux for state and Redux Thunk for the async calls to the public [JSONPlaceholder](https://jsonplaceholder.typicode.com/posts) API.

> JSONPlaceholder doesn't persist writes. A new post is echoed back by the API and added to the Redux store only, so it disappears on reload.

## Tech stack

| Area | Technology |
| --- | --- |
| Language | TypeScript 6 (strict) |
| UI | React 19 (function components + react-redux hooks) |
| State | Redux via Redux Toolkit 2 (`configureStore`, `combineReducers`), React Redux 9 |
| Async | Thunk actions (included in `configureStore`) calling `fetch` |
| Styling | Bootstrap 5 (CSS only) + the GTA VI-inspired theme in `src/gta-vi-theme.css`, Bebas Neue and Poppins fonts via `@fontsource` |
| Build/dev | Vite 8 |
| Tests | Vitest 5, React Testing Library, jest-dom, jsdom |
| Lint | ESLint 10 (flat config) with typescript-eslint and the React Hooks and React Refresh plugins |

Requires Node.js 20.19 or newer.

## Getting started

```bash
npm install
npm run dev
```

The app runs at http://localhost:5173.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` (or `npm start`) | Start the Vite dev server |
| `npm run build` | Type-check (`tsc -b`), then production build into `dist/` |
| `npm run typecheck` | Type-check only |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run Vitest in watch mode |
| `npm run test:run` | Run all tests once |
| `npm run test:report` | Serve the HTML test report from the last test run |
| `npm run lint` | Lint the project with ESLint |

## Testing

Tests live next to the code (`*.test.ts` / `*.test.tsx`) and run in jsdom.

- `src/reducers/postReducer.test.ts` — pure reducer tests (initial state, `FETCH_POSTS`, `NEW_POST`).
- `src/App.test.tsx` — renders the whole app with the real store and a stubbed `fetch`, so no network access is needed.

Each run prints the default reporter output and also writes an HTML report to `test-report/` (git-ignored). Run `npm run test:report` to view it in the browser.

Run a single file or test:

```bash
npx vitest run src/reducers/postReducer.test.ts
npx vitest run -t "NEW_POST"
```

## Project structure and data flow

```
src/
├── main.tsx            # Entry point (createRoot); imports Bootstrap, fonts, theme
├── App.tsx             # Layout (navbar, form + posts); <Provider store={store}>
├── App.css             # App-specific styles on top of the theme
├── gta-vi-theme.css    # Portable GTA VI "Vice City" theme (don't edit)
├── constants.ts        # POSTS_PER_PAGE
├── hooks.ts            # Typed useAppDispatch / useAppSelector
├── store.ts            # configureStore({ reducer }), AppThunk / AppDispatch types
├── reducers/           # combineReducers({ posts }), RootState, and postReducer
├── selectors/          # Memoized selectors: current page, total pages, page posts
├── actions/
│   ├── types.ts        # FETCH_POSTS, NEW_POST, SET_PAGE and the data types
│   └── postActions.ts  # Thunks (fetchPosts, createPost) and setPage
└── components/
    ├── Posts.tsx       # Fetches on mount and lists the current page of posts
    ├── Pagination.tsx  # First / previous / next / last controls
    └── PostForm.tsx    # Draft form; dispatches createPost
```

1. `Posts` dispatches the `fetchPosts()` thunk on mount. It fetches the list and dispatches `FETCH_POSTS`.
2. `PostForm` keeps the draft in local state and dispatches `createPost()` on submit. The thunk POSTs the data and dispatches `NEW_POST` with the API response.
3. The reducer stores the list in `state.posts.items`, with the newest post first, and `state.posts.item` holds the last created post. A new list or a new post resets the page to 1.
4. `Pagination` dispatches the plain action `setPage(n)`, which the reducer stores in `state.posts.currentPage`. `Posts` renders only the page returned by the memoized `selectCurrentPagePosts` selector.

## License

See [LICENSE](LICENSE).
