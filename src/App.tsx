import "./App.css";
// `Provider` puts the store into React context. Every component below
// it can then read state (`useAppSelector`) and dispatch actions
// (`useAppDispatch`) without passing the store down as props.
import { Provider } from "react-redux";

// Import components
import Posts from "./components/Posts";
import PostForm from "./components/PostForm";

// Import store
import store from "./store";

function App() {
  return (
    // The store is created once in store.ts and shared by the whole app
    <Provider store={store}>
      <nav className="navbar app-nav">
        <div className="container">
          <span className="navbar-brand mb-0">Vice City Posts</span>
        </div>
      </nav>
      <main className="container py-5">
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="app-sticky">
              <PostForm />
            </div>
          </div>
          <div className="col-lg-8">
            <Posts />
          </div>
        </div>
      </main>
    </Provider>
  );
}

export default App;
