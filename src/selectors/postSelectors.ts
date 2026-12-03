/**
 * Selectors: functions that read (and derive) data from the Redux state.
 * Components pass them to `useAppSelector` (flow step 6), so the state shape
 * is known in one place and derived values like "the posts of the current
 * page" are not recomputed in every component.
 */
import { createSelector } from "@reduxjs/toolkit";
import { POSTS_PER_PAGE } from "../constants";
import type { RootState } from "../reducers";

// "Input selectors": simple reads straight from the state
export const selectPosts = (state: RootState) => state.posts.items;
const selectRequestedPage = (state: RootState) => state.posts.currentPage;

/** Number of pages. There is always at least one, even for an empty list. */
export const selectTotalPages = createSelector([selectPosts], (posts) =>
  Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE))
);

/** The current page, kept within 1..totalPages (e.g. if the list shrinks). */
export const selectCurrentPage = createSelector(
  [selectRequestedPage, selectTotalPages],
  (page, totalPages) => Math.min(Math.max(1, page), totalPages)
);

/**
 * The posts to show on the current page.
 *
 * `createSelector` memoizes: the result is recomputed only when one of the
 * inputs changed (compared by reference). Without it, `slice()` would return a
 * new array on every store update, so react-redux would think the data changed
 * and re-render needlessly (and RTK warns about such selectors in development).
 */
export const selectCurrentPagePosts = createSelector(
  [selectPosts, selectCurrentPage],
  (posts, page) => posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE)
);
