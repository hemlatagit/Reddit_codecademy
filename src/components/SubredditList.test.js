import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import subredditsReducer from "../Subreddits/subRedditsSlice";
import SubredditList from "./SubredditList";

test("renders subreddit buttons", () => {
  const mockStore = configureStore({
    reducer: {
      subreddits: subredditsReducer
    },
    preloadedState: {
      subreddits: {
        list: [{ id: "1", display_name: "reactjs" }],
        isLoading: false,
        error: false
      }
    }
  });

  render(
    <Provider store={mockStore}>
      <SubredditList />
    </Provider>
  );

  expect(screen.getByText("r/reactjs")).toBeInTheDocument();
});