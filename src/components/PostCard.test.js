import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../Apps/store";
import PostCard from "./PostCard";

const mockPost = {
  id: "1",
  title: "Test Post",
  score: 100,
  num_comments: 10,
  permalink: "/r/test",
};

test("renders post title", () => {
  render(
    <Provider store={store}>
      <PostCard post={mockPost} />
    </Provider>
  );

  expect(screen.getByText("Test Post")).toBeInTheDocument();
});