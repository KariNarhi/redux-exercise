/**
 * Flow steps 2-3: action creators for posts.
 *
 * Normal action creators return a plain action object. These return a THUNK
 * instead: a function `(dispatch) => { ... }`. When a component dispatches a
 * function, the thunk middleware (included by `configureStore`) calls it with
 * `dispatch` instead of sending it to the reducers. That is what allows async
 * work: start a `fetch` now, and dispatch a plain action when the answer
 * arrives.
 *
 * Note: there is no error handling. A failed request is silently ignored and
 * no action is dispatched.
 */
import { FETCH_POSTS, NEW_POST, SET_PAGE } from "./types";
import type { NewPost, Post, PostAction } from "./types";
import type { AppThunk } from "../store";

/** Loads the list of posts. Called by Posts.tsx when it mounts. */
export const fetchPosts = (): AppThunk => (dispatch) => {
  // Step 2: async work
  fetch("https://jsonplaceholder.typicode.com/posts")
    .then((res) => res.json() as Promise<Post[]>)
    .then((posts) =>
      // Step 3: dispatch a plain action. It goes through the store to the
      // reducers (reducers/postReducer.ts, case FETCH_POSTS).
      dispatch({
        type: FETCH_POSTS,
        payload: posts,
      })
    );
};

/** Creates a post. Called by PostForm.tsx when the form is submitted. */
export const createPost = (postData: NewPost): AppThunk => (dispatch) => {
  // Step 2: send the new post to the API.
  // JSONPlaceholder does NOT save it; it just echoes the data back with
  // `id: 101`. The post therefore lives only in the Redux store.
  fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(postData),
  })
    .then((res) => res.json() as Promise<Post>)
    .then((post) =>
      // Step 3: dispatch with the API's answer as payload
      // (reducers/postReducer.ts, case NEW_POST)
      dispatch({
        type: NEW_POST,
        payload: post,
      })
    );
};

/**
 * Changes the visible page of the list.
 *
 * A plain (synchronous) action creator: unlike the thunks above it returns the
 * action object itself, so there is no async work and flow steps 2-3 are
 * skipped. Pagination components dispatch `setPage(n)` directly.
 */
export const setPage = (page: number): PostAction => ({
  type: SET_PAGE,
  payload: page,
});
