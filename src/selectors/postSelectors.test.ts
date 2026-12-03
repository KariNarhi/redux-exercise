import {
  selectCurrentPage,
  selectCurrentPagePosts,
  selectTotalPages,
} from "./postSelectors";
import type { RootState } from "../reducers";
import type { Post } from "../actions/types";

const mkPosts = (count: number): Post[] =>
  Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    title: `t${i + 1}`,
    body: `b${i + 1}`,
  }));

// Selectors only read `state.posts`, so a minimal state is enough
const stateWith = (items: Post[], currentPage = 1): RootState => ({
  posts: { items, item: null, currentPage },
});

test("selectTotalPages rounds up and is at least 1", () => {
  expect(selectTotalPages(stateWith([]))).toBe(1);
  expect(selectTotalPages(stateWith(mkPosts(10)))).toBe(1);
  expect(selectTotalPages(stateWith(mkPosts(11)))).toBe(2);
  expect(selectTotalPages(stateWith(mkPosts(25)))).toBe(3);
});

test("selectCurrentPagePosts returns the posts of the current page", () => {
  const posts = mkPosts(25);
  expect(selectCurrentPagePosts(stateWith(posts, 1)).map((p) => p.id)).toEqual([
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  ]);
  expect(selectCurrentPagePosts(stateWith(posts, 3)).map((p) => p.id)).toEqual([
    21, 22, 23, 24, 25,
  ]);
});

test("selectCurrentPage clamps to the valid range", () => {
  const posts = mkPosts(25);
  expect(selectCurrentPage(stateWith(posts, 0))).toBe(1);
  expect(selectCurrentPage(stateWith(posts, 99))).toBe(3);
});

test("selectCurrentPagePosts is memoized", () => {
  const state = stateWith(mkPosts(25), 2);
  expect(selectCurrentPagePosts(state)).toBe(selectCurrentPagePosts(state));
});
