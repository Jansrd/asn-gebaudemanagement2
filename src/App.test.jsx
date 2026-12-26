import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, test } from "vitest";
import { App } from "./App";

afterEach(cleanup);

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );

test("/kontakt/ shows header and contact page", () => {
  renderAt("/kontakt/");
  expect(screen.getByAltText("asn header")).toBeTruthy();
  expect(screen.getByText("Sonntag GESCHLOSSEN")).toBeTruthy();
});

test("/%zz shows the 404 page without header", () => {
  renderAt("/%zz");
  expect(screen.getByText("Ooops...")).toBeTruthy();
  expect(screen.queryByAltText("asn header")).toBeNull();
});
