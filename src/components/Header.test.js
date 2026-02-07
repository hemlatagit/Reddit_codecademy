import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../Apps/store";
import Header from "./Header";
test("renders search input", () => {
  render(
    <Provider store={store}>
      <Header />
    </Provider>
  );

  const input = screen.getByPlaceholderText(/search reddit/i);
  expect(input).toBeInTheDocument();
});

test("allows typing in search input", () => {
  render(
    <Provider store={store}>
      <Header />
    </Provider>
  );

  const input = screen.getByPlaceholderText(/search reddit/i);
  fireEvent.change(input, { target: { value: "react" } });

  expect(input.value).toBe("react");
});