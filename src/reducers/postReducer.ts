/**
 * Flow step 4-5: the reducer for the `posts` slice of the state.
 *
 * A reducer is a PURE function: `(currentState, action) => newState`.
 * - No side effects (no fetch, no randomness); the same input gives the same output.
 * - It never mutates `state`; it returns a new object instead.
 *   Redux and react-redux detect changes by comparing references, so an
 *   unchanged reference means "nothing changed, don't re-render".
 */
import { FETCH_POSTS, NEW_POST, SET_PAGE } from "../actions/types";
import type { Post, PostAction } from "../actions/types";

/** Shape of `state.posts` in the store. */
export interface PostsState {
  items: Post[]; // All posts shown in the list, newest created post first
  item: Post | null; // The most recently created post (null until one is created)
  // The page shown in the list (1-based). It lives in Redux, not in a component,
  // so any component can read or change it and the reducer can reset it.
  currentPage: number;
}

// Used as the default `state` argument: Redux calls every reducer once at
// startup with `state === undefined` to build the store's initial state.
const initialState: PostsState = {
  items: [],
  item: null,
  currentPage: 1,
};

export default function postReducer(
  state: PostsState = initialState,
  action: PostAction
): PostsState {
  // The store sends EVERY dispatched action to EVERY reducer, so each reducer
  // decides by `action.type` whether the action concerns it.
  // Inside each case TypeScript narrows `action`, so `payload` has the right type.
  switch (action.type) {
    case FETCH_POSTS:
      return {
        ...state, // Copy the old state (keeps `item` as it was)...
        items: action.payload, // ...and replace `items` with the fetched list
        currentPage: 1, // A fresh list starts on the first page
      };
    case NEW_POST:
      return {
        ...state,
        // Build a new array (no `push`!) with the created post first
        items: [action.payload, ...state.items],
        item: action.payload,
        currentPage: 1, // Go to the first page so the new post is visible
      };
    case SET_PAGE:
      // Only the page changes; `items` keeps its reference, so selectors that
      // depend only on `items` don't recompute
      return {
        ...state,
        currentPage: action.payload,
      };

    default:
      // Unknown action: return the SAME state object so nothing re-renders
      return state;
  }
}
