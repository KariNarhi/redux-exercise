/**
 * The Redux store: the single source of truth for the app's state.
 *
 * Its three jobs:
 * - holds the state (`store.getState()`)
 * - lets code change it only by dispatching actions (`store.dispatch(action)`)
 * - notifies subscribers after each change (react-redux subscribes for us)
 *
 * It is provided to the React tree in App.tsx with `<Provider store={store}>`.
 */
import { configureStore } from "@reduxjs/toolkit";
import type { ThunkAction } from "@reduxjs/toolkit";
import rootReducer from "./reducers";
import type { RootState } from "./reducers";
import type { PostAction } from "./actions/types";

// `configureStore` creates the store from the root reducer and, by default, also:
// - adds the redux-thunk middleware, which lets us dispatch functions
//   (see actions/postActions.ts)
// - enables the Redux DevTools browser extension
// - in development, adds checks that warn about state mutations and
//   non-serializable values in state or actions
// The initial state comes from the reducers' default `state` arguments.
const store = configureStore({
  reducer: rootReducer,
});

/** The type of `store.dispatch`, including thunk support. Used by `useAppDispatch` in hooks.ts. */
export type AppDispatch = typeof store.dispatch;

/**
 * The type of a thunk: a function that receives `dispatch` (and `getState`)
 * and does async work. `ThunkAction<Return, State, ExtraArg, Action>`:
 * - Return: `void`, the thunk doesn't return anything
 * - State: `RootState`, what `getState()` returns
 * - ExtraArg: `unknown`, no extra argument is injected
 * - Action: `PostAction`, the actions the thunk may dispatch
 */
export type AppThunk = ThunkAction<void, RootState, unknown, PostAction>;

export default store;
