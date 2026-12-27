import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import Imprint from "./Imprint";

afterEach(cleanup);

test("shows the VAT ID with its label", () => {
  const { container } = render(<Imprint />);
  screen.getByText(
    "Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:",
  );
  expect(container.textContent).toContain("DE432998926");
});

test("has exactly one level 1 heading", () => {
  render(<Imprint />);
  const headings = screen.getAllByRole("heading", { level: 1 });
  expect(headings.map((h) => h.textContent)).toEqual(["Impressum"]);
});
