import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import SocialContact from "./SocialContact";

afterEach(cleanup);

test("names each icon-only social link and hides its icon", () => {
  render(<SocialContact />);
  for (const name of [/Instagram/, /Facebook/, /WhatsApp/]) {
    const link = screen.getByRole("link", { name });
    expect(link.querySelector("svg").getAttribute("aria-hidden")).toBe("true");
  }
});
