import postReducer from "./postReducer";
import type { PostsState } from "./postReducer";
import type { Post } from "../actions/types";
import { FETCH_POSTS, NEW_POST, SET_PAGE } from "../actions/types";

// Reducers are pure functions, so these tests call them directly with a state
// and an action: no store, components or network needed.

// Helper that builds a post
const mk = (id: number): Post => ({ id, title: `t${id}`, body: `b${id}` });

// Redux calls reducers with an undefined state at startup to get the initial state
test("returns the initial state", () => {
  expect(postReducer(undefined, { type: "@@INIT" } as never)).toEqual({
    items: [],
    item: null,
    currentPage: 1,
  });
});

test("FETCH_POSTS replaces the items", () => {
  const posts: Post[] = [mk(1), mk(2)];
  const state = postReducer(undefined, { type: FETCH_POSTS, payload: posts });
  expect(state.items).toEqual(posts);
});

test("NEW_POST prepends the post and stores it as item", () => {
  const before: PostsState = { items: [mk(1)], item: null, currentPage: 3 };
  const post = mk(101);
  const state = postReducer(before, { type: NEW_POST, payload: post });
  expect(state.items).toEqual([post, mk(1)]);
  expect(state.item).toEqual(post);
});

test("SET_PAGE stores the page and keeps the items", () => {
  const before: PostsState = { items: [mk(1)], item: null, currentPage: 1 };
  const state = postReducer(before, { type: SET_PAGE, payload: 4 });
  expect(state.currentPage).toBe(4);
  expect(state.items).toBe(before.items); // same reference: nothing else changed
});

test("FETCH_POSTS and NEW_POST go back to the first page", () => {
  const before: PostsState = { items: [], item: null, currentPage: 5 };
  expect(
    postReducer(before, { type: FETCH_POSTS, payload: [mk(1)] }).currentPage
  ).toBe(1);
  expect(
    postReducer(before, { type: NEW_POST, payload: mk(101) }).currentPage
  ).toBe(1);
});
