import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import Privacy from "./Privacy";

afterEach(cleanup);

test("shows the generator text, our additions and none of the old text", () => {
  const { container } = render(<Privacy />);
  screen.getByRole("heading", { name: "Kontaktformular (EmailJS)" });
  expect(container.querySelector(".privacy-company p").textContent).toMatch(
    /^ASN GebäudemanagementInhaber: Slavisa RadivojacEckstraße 789250 SendenTel\.: .+E-Mail: .+Website: https:\/\/asn-ulm\.de$/,
  );
  screen.getByText("Stand: Dezember 2026");
  const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
  expect(hrefs).toEqual(
    expect.arrayContaining([
      "https://www.wbs.legal/",
      "https://dg-datenschutz.de/",
      "https://cert-authority.com/",
      "https://www.linkedin.com/in/heikomaniero/",
      "https://dg-datenschutz.de",
      "mailto:info@dg-datenschutz.de",
    ]),
  );
  expect(container.textContent).toContain(
    "Quelle: DGD Deutsche Gesellschaft für Datenschutz EOOD – Web: https://dg-datenschutz.de – E-Mail: info@dg-datenschutz.de",
  );
  const web = screen.getByRole("link", { name: "https://dg-datenschutz.de" });
  expect(web.getAttribute("target")).toBe("_blank");
  expect(web.getAttribute("rel")).toBe("noopener noreferrer");
  const site = screen.getByRole("link", { name: "https://asn-ulm.de" });
  expect(site.getAttribute("href")).toBe("https://asn-ulm.de");
  expect(site.getAttribute("target")).toBe("_blank");
  expect(site.getAttribute("rel")).toBe("noopener noreferrer");
  expect(container.textContent).not.toMatch(/Facebook-Plugin|3\. Cookies/);
});
