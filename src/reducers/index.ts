/**
 * Flow step 4: the root reducer.
 *
 * `combineReducers` takes an object of slice reducers. Each key becomes a key
 * of the state object, and each reducer manages only its own slice:
 *
 *   state = { posts: <whatever postReducer returns> }
 *
 * That is why components read `state.posts.items`. On every action it calls
 * each slice reducer with that slice's part of the state and combines the
 * results into the next state.
 */
import { combineReducers } from "@reduxjs/toolkit";
import postReducer from "./postReducer";

const rootReducer = combineReducers({
  posts: postReducer,
});

/** The type of the whole state tree, inferred from the reducers (no manual typing). */
export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;
