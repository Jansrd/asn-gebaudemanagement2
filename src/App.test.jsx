import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, test, vi } from "vitest";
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

test("link clicks scroll to the top, also to the current page", () => {
  const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  renderAt("/");
  expect(scrollTo).not.toHaveBeenCalled();

  fireEvent.click(screen.getByRole("link", { name: "Impressum" }));
  expect(scrollTo).toHaveBeenCalledExactlyOnceWith(0, 0);

  fireEvent.click(screen.getByRole("link", { name: "Impressum" }));
  expect(scrollTo).toHaveBeenCalledTimes(2);
  scrollTo.mockRestore();
});

test("footer shows the current year", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2031-06-01"));
  try {
    renderAt("/kontakt");
    expect(screen.getByText("© 2031 ASN Gebäudemanagement.")).toBeTruthy();
  } finally {
    vi.useRealTimers();
  }
});
