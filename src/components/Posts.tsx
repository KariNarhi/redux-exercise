/**
 * Flow steps 1 and 6: shows the posts from the store and starts loading them.
 *
 * It uses two react-redux hooks (see hooks.ts):
 * - `useAppSelector` reads data from the store (here through a selector from
 *   selectors/postSelectors.ts that returns only the posts of the current page)
 * - `useAppDispatch` gives access to `dispatch` for sending actions
 */
import { useEffect } from "react";
import { fetchPosts } from "../actions/postActions";
import { useAppDispatch, useAppSelector } from "../hooks";
import { selectCurrentPagePosts } from "../selectors/postSelectors";
import Pagination from "./Pagination";

function Posts() {
  // Step 6: the selector picks the data this component needs. react-redux
  // re-runs it after every store update. If the returned value changed (compared
  // by reference, which is why reducers must return new objects and the selector
  // is memoized), the component re-renders with the new posts. Unrelated state
  // changes don't re-render this component.
  const posts = useAppSelector(selectCurrentPagePosts);

  const dispatch = useAppDispatch();

  useEffect(() => {
    // Step 1: fetch posts after the component mounts. Dispatching the thunk runs
    // fetch() and later dispatches FETCH_POSTS (see actions/postActions.ts). The
    // resulting state change re-renders this component with the loaded posts.
    // (In development, StrictMode runs effects twice, so the fetch happens twice.
    // That is harmless: FETCH_POSTS replaces the list.)
    dispatch(fetchPosts());
  }, [dispatch]);

  const postItems = posts.map((post, index) => (
    // JSONPlaceholder gives every created post id 101, so ids are not unique;
    // adding the index keeps the React keys unique (and render pure, unlike
    // Math.random()). Posts have no internal state, so shifting indexes when a
    // post is prepended is harmless.
    <article className="app-card app-card--post" key={`${post.id}-${index}`}>
      <h3 className="post-title">{post.title}</h3>
      <p className="post-body">{post.body}</p>
    </article>
  ));

  return (
    <div>
      <h2 className="app-title mb-4">Posts</h2>
      {postItems}
      <Pagination />
    </div>
  );
}

export default Posts;
