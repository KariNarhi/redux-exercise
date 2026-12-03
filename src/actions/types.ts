/**
 * Action types and the data shapes they carry.
 *
 * Redux data flow in this app (the step numbers are referenced in other files):
 *
 *   1. A component dispatches the result of an action creator (via `useAppDispatch`)
 *        -> components/Posts.tsx, components/PostForm.tsx
 *   2. The action creator is a thunk: it runs async work (`fetch`)
 *        -> actions/postActions.ts
 *   3. The thunk dispatches a plain action object `{ type, payload }`
 *        -> actions/postActions.ts (types and shapes defined below)
 *   4. The store passes the action to the root reducer, which hands it to postReducer
 *        -> store.ts, reducers/index.ts
 *   5. The reducer returns a NEW state object (it never mutates the old one)
 *        -> reducers/postReducer.ts
 *   6. react-redux sees the new state, re-runs the `useAppSelector` selectors
 *      and re-renders the components whose selected data changed
 *        -> components/Posts.tsx, selectors/postSelectors.ts
 *
 * Synchronous actions, like SET_PAGE (changing the page), skip steps 2-3: the
 * component dispatches the plain action object directly and the flow continues
 * from step 4.
 */

// Action type constants. Using constants instead of repeating string literals
// avoids typos, and `typeof FETCH_POSTS` lets TypeScript treat them as exact
// string types (so the PostAction union below can be discriminated by `type`).
export const FETCH_POSTS = "FETCH_POSTS"; // The list of posts arrived from the API
export const NEW_POST = "NEW_POST"; // A post was created and the API answered
export const SET_PAGE = "SET_PAGE"; // The user picked another page of the list

/** A post as returned by the API. */
export interface Post {
  id: number;
  title: string;
  body: string;
  userId?: number;
}

/** What the form submits; the API assigns the id. */
export type NewPost = Pick<Post, "title" | "body">;

/**
 * Every action this app dispatches. It is a "discriminated union": checking
 * `action.type` tells TypeScript which `payload` type applies (see the switch
 * in reducers/postReducer.ts).
 */
export type PostAction =
  | { type: typeof FETCH_POSTS; payload: Post[] } // payload: the whole list
  | { type: typeof NEW_POST; payload: Post } // payload: the created post
  | { type: typeof SET_PAGE; payload: number }; // payload: the page number (1-based)
