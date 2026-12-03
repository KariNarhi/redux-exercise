/**
 * Flow step 1: the form that creates posts.
 *
 * This component only SENDS actions to the store; it reads nothing from it.
 * Because it never calls `useAppSelector`, it doesn't subscribe to the store,
 * so store updates never re-render it.
 *
 * The typed text lives in local component state, not in Redux: it is temporary
 * UI state that no other component needs. Only the finished post is dispatched.
 */
import { useState } from "react";
import type { SubmitEvent } from "react";
import { createPost } from "../actions/postActions";
import type { NewPost } from "../actions/types";
import { useAppDispatch } from "../hooks";

function PostForm() {
  // "Draft" state for the new post
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const dispatch = useAppDispatch();

  const clearDraft = () => {
    setTitle("");
    setBody("");
  };

  const onSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Create new post object
    const post: NewPost = { title, body };

    // Step 1: dispatch the createPost thunk. It POSTs to the API and then
    // dispatches NEW_POST (see actions/postActions.ts), which makes the new
    // post appear at the top of the list in Posts.tsx.
    dispatch(createPost(post));

    // Empty the form for the next post
    clearDraft();
  };

  return (
    <div className="app-card">
      <h2 className="app-title mb-4">Add Post</h2>
      <form onSubmit={onSubmit}>
        <div className="mb-3">
          <label htmlFor="post-title" className="form-label">
            Title
          </label>
          <input
            id="post-title"
            type="text"
            name="title"
            className="form-control app-input"
            onChange={(e) => setTitle(e.target.value)}
            value={title}
          />
        </div>
        <div className="mb-4">
          <label htmlFor="post-body" className="form-label">
            Body
          </label>
          <textarea
            id="post-body"
            name="body"
            rows={4}
            className="form-control app-input"
            onChange={(e) => setBody(e.target.value)}
            value={body}
          />
        </div>
        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-suggest flex-grow-1">
            Submit
          </button>
          <button type="button" className="btn btn-clear" onClick={clearDraft}>
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}

export default PostForm;
