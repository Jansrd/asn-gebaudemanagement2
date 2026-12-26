# Manual test list

Running list of checks that can only be done by hand. Test the updated `main` locally
(`bun install && bun run start`, then `bun run build && bun run preview`, then the Docker image)
before any deploy. Tick items off when they pass; remove them once released.

## Vite migration (PR for feat/vite)
- [ ] Every route loads with correct layout and images, no console errors: `/`, `/über-uns`,
      `/dienstleistungen`, `/kontakt`, `/impressum`, `/datenschutzerklärung`, and an unknown URL
      (404 page without header/footer).
- [ ] Home page at phone widths: the tagline "Ihr Partner rund um Gebäude und Garten!" shows under
      the logo, spacing matches the live site. Desktop looks unchanged.
- [ ] Scrolling shrinks the header and hides the logo; the mobile menu opens, navigates and closes.
- [ ] Footer service links open Dienstleistungen at the top. Behaviour change to confirm: clicking
      the empty space beside a link no longer scrolls up.
- [ ] Impressum, browser-settings paragraph: the `>` characters display normally.
- [ ] Contact form sends through the real EmailJS service (use the test recipient once set up).
- [ ] Full Docker image builds and runs (`docker build -f Dockerfile.caddy .`); through Caddy,
      direct loads of `/kontakt` and `/über-uns` work.
