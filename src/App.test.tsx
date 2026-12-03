import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import App from "./App";
import type { Post } from "./actions/types";

// 25 posts = 3 pages of 10 (the last page has 5)
const samplePosts: Post[] = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  title: `Post ${i + 1}`,
  body: `Body ${i + 1}`,
}));

// Integration test: renders the real app with the real Redux store. Only
// `fetch` is replaced, so the whole flow runs: Posts mounts -> fetchPosts thunk
// -> FETCH_POSTS action -> reducer -> store update -> re-render with the posts.
beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(() =>
      Promise.resolve({ json: () => Promise.resolve(samplePosts) })
    )
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test("renders the form and the first page of posts", async () => {
  render(<App />);

  expect(screen.getByText("Add Post")).toBeInTheDocument();
  expect(screen.getByText("Posts")).toBeInTheDocument();
  expect(await screen.findByText("Post 1")).toBeInTheDocument();
  expect(screen.getByText("Post 10")).toBeInTheDocument();
  expect(screen.queryByText("Post 11")).not.toBeInTheDocument();
  expect(screen.getByText("Page 1 of 3")).toBeInTheDocument();
});

test("pagination controls move between pages", async () => {
  render(<App />);
  await screen.findByText("Post 1");

  const first = screen.getByRole("button", { name: "First page" });
  const previous = screen.getByRole("button", { name: "Previous page" });
  const next = screen.getByRole("button", { name: "Next page" });
  const last = screen.getByRole("button", { name: "Last page" });

  // On the first page there is nothing before it
  expect(first).toBeDisabled();
  expect(previous).toBeDisabled();

  fireEvent.click(next);
  expect(screen.getByText("Page 2 of 3")).toBeInTheDocument();
  expect(screen.getByText("Post 11")).toBeInTheDocument();
  expect(screen.queryByText("Post 1")).not.toBeInTheDocument();

  fireEvent.click(last);
  expect(screen.getByText("Page 3 of 3")).toBeInTheDocument();
  expect(screen.getByText("Post 25")).toBeInTheDocument();
  expect(next).toBeDisabled();
  expect(last).toBeDisabled();

  fireEvent.click(previous);
  expect(screen.getByText("Page 2 of 3")).toBeInTheDocument();

  fireEvent.click(first);
  expect(screen.getByText("Page 1 of 3")).toBeInTheDocument();
  expect(screen.getByText("Post 1")).toBeInTheDocument();
});
