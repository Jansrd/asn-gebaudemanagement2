import emailjs from "@emailjs/browser";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, test, vi } from "vitest";
import HomeContact from "./HomeContact";

vi.mock("@emailjs/browser", () => ({ default: { sendForm: vi.fn() } }));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

// Renders the form, fills it, ticks the box and submits with a pending send.
function submitForm() {
  const send = Promise.withResolvers();
  vi.mocked(emailjs.sendForm).mockReset().mockReturnValue(send.promise);
  const alert = vi.spyOn(window, "alert").mockImplementation(() => {});
  render(
    <MemoryRouter>
      <HomeContact />
    </MemoryRouter>
  );
  const fields = ["Name", "E-Mail-Adresse", "Nachricht"].map((p) =>
    screen.getByPlaceholderText(p)
  );
  const values = ["Max", "max@example.com", "Hallo"];
  fields.forEach((field, i) =>
    fireEvent.change(field, { target: { value: values[i] } })
  );
  const checkbox = screen.getByRole("checkbox", {
    name: /Datenschutzerklärung zur Kenntnis genommen/,
  });
  fireEvent.click(checkbox);
  fireEvent.click(screen.getByRole("button", { name: "Absenden" }));
  const current = () => fields.map((field) => field.value);
  return { send, alert, checkbox, values, current };
}

test("reports success and clears the form only after the send resolves", async () => {
  const { send, alert, checkbox, values, current } = submitForm();
  expect(alert).not.toHaveBeenCalled();
  expect(current()).toEqual(values);

  send.resolve();
  await waitFor(() =>
    expect(alert).toHaveBeenCalledWith(
      expect.stringContaining("Die Nachricht wurde gesendet")
    )
  );
  expect(current()).toEqual(["", "", ""]);
  expect(checkbox.checked).toBe(false);
});

test("reports failure and keeps the form contents", async () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  const { send, alert, checkbox, values, current } = submitForm();
  const error = new Error("nope");

  send.reject(error);
  await waitFor(() =>
    expect(alert).toHaveBeenCalledWith(
      expect.stringContaining("konnte leider nicht gesendet werden")
    )
  );
  expect(alert).toHaveBeenCalledTimes(1);
  expect(log).toHaveBeenCalledWith(expect.any(String), error);
  expect(current()).toEqual(values);
  expect(checkbox.checked).toBe(true);
  const button = screen.getByRole("button", { name: "Absenden" });
  expect(button.disabled).toBe(false);
});

test("sends only once while a send is pending", async () => {
  const { send } = submitForm();
  const button = screen.getByRole("button", { name: "Wird gesendet…" });

  expect(button.disabled).toBe(true);
  fireEvent.click(button);
  fireEvent.submit(button.closest("form"));
  expect(emailjs.sendForm).toHaveBeenCalledTimes(1);

  send.resolve();
  await waitFor(() => expect(button.disabled).toBe(false));
  expect(button.textContent).toBe("Absenden");
});

test("shows a self-hosted map that only links out to Google and OSM", () => {
  const { container } = render(
    <MemoryRouter>
      <HomeContact />
    </MemoryRouter>
  );
  expect(container.querySelector("iframe")).toBeNull();
  const link = screen.getByRole("link", { name: /Route in Google Maps öffnen/ });
  expect(link.getAttribute("href")).toBe(
    "https://www.google.com/maps/place/Eckstra%C3%9Fe+7,+89250+Senden,+Germany/@48.3273409,10.0266518,17z/data=!3m1!4b1!4m6!3m5!1s0x479960f39c166e1b:0xb005c6235cb46f6a!8m2!3d48.3273374!4d10.0292267!16s%2Fg%2F11c24t_m6z?entry=ttu"
  );
  expect(
    screen.getByAltText("Karte: ASN Gebäudemanagement, Eckstraße 7, 89250 Senden")
  ).toBeTruthy();
  const credit = screen.getByRole("link", { name: /OpenStreetMap/ });
  expect(credit.getAttribute("href")).toBe(
    "https://www.openstreetmap.org/copyright"
  );
});
