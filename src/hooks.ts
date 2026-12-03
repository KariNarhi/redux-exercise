/**
 * Typed versions of the react-redux hooks. Use these in components instead of
 * the plain `useDispatch` / `useSelector`.
 *
 * - `useAppDispatch`: returns `store.dispatch`. The plain `useDispatch` doesn't
 *   know that thunks can be dispatched; this one is typed with `AppDispatch`,
 *   so `dispatch(fetchPosts())` type-checks.
 * - `useAppSelector`: reads data from the store. The plain `useSelector` doesn't
 *   know the shape of the state; this one is typed with `RootState`, so
 *   `state.posts.items` is checked and autocompleted.
 */
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "./store";
import type { RootState } from "./reducers";

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
