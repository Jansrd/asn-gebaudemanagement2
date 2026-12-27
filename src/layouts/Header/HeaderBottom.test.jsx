import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, test } from "vitest";
import HeaderBottom from "./HeaderBottom";

afterEach(cleanup);

test("toggles the mobile menu with a named button", () => {
  render(
    <MemoryRouter>
      <HeaderBottom />
    </MemoryRouter>
  );
  const button = screen.getByRole("button", { name: "Menü öffnen" });
  expect(button.getAttribute("aria-expanded")).toBe("false");
  expect(button.querySelector("svg").getAttribute("aria-hidden")).toBe("true");

  fireEvent.click(button);
  expect(screen.getByRole("button", { name: "Menü schließen" })).toBe(button);
  expect(button.getAttribute("aria-expanded")).toBe("true");

  // Tab order: the menu links follow the button
  const link = document.querySelector("#mobile-menu a");
  expect(
    button.compareDocumentPosition(link) & Node.DOCUMENT_POSITION_FOLLOWING
  ).toBeTruthy();
});
