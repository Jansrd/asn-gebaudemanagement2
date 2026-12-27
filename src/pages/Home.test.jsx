import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, test } from "vitest";
import Home from "./Home";

afterEach(cleanup);

test("has one h1 and the section titles are h2", () => {
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>
  );
  const headings = (level) =>
    screen.queryAllByRole("heading", { level }).map((h) => h.textContent);

  expect(headings(1)).toEqual(["ASN Gebäudemanagement"]);
  // the first h2 is the visible hero line
  expect(headings(2)).toEqual([
    "ASN Gebäudemanagement",
    "Dienstleistungen",
    "Warum wir?",
    "Kontaktieren Sie uns",
  ]);
});
