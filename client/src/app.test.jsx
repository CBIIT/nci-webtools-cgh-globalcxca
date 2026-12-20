import { render, screen } from "@testing-library/react";
import { RouterProvider, createMemoryRouter } from "react-router-dom";
import { RecoilRoot } from "recoil";
import { routes } from "./routes";
import "./locales/locales.js";

test("renders the home page inside the app layout", async () => {
  // index.html defines this function in a script tag, which the test does not load.
  window.registerLocaleChangeListener = () => () => {};
  const router = createMemoryRouter(routes, { initialEntries: ["/"] });

  render(
    <RecoilRoot>
      <RouterProvider router={router} />
    </RecoilRoot>
  );

  expect(
    await screen.findByRole("heading", { name: "What is CC3S?" })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: "Compare Scenarios" })
  ).toBeInTheDocument();
});
