# Manual test list

Running list of checks that can only be done by hand. Test the updated `main` locally
(`bun install && bun run start`, then `bun run build && bun run preview`, then the Docker image)
before any deploy. Tick items off when they pass; remove them once released.

## Vite migration (PR for feat/vite)
- [x] Every route loads with correct layout and images, no console errors: `/`, `/über-uns`,
      `/dienstleistungen`, `/kontakt`, `/impressum`, `/datenschutzerklärung`, and an unknown URL
      (404 page without header/footer). Done 2026-12-26 (Firefox; only extension and dev-server messages).
- [x] Home page at phone widths: the tagline "Ihr Partner rund um Gebäude und Garten!" shows under
      the logo, spacing matches the live site. Desktop looks unchanged. Done 2026-12-26 (390 and 320 px).
- [x] Scrolling shrinks the header and hides the logo; the mobile menu opens, navigates and closes.
      Done 2026-12-26. The menu slides in but closes without animation: unchanged since 2024, as live.
- [x] Footer service links open Dienstleistungen at the top. Behaviour change to confirm: clicking
      the empty space beside a link no longer scrolls up. Done 2026-12-26 (from Home and Impressum).
- [x] ~~Impressum, browser-settings paragraph: the `>` characters display normally.~~ No longer applies:
      the paragraph was removed with the Impressum rewrite (#78).
- [x] Full Docker image builds and runs (`docker build -f Dockerfile.caddy .`); through Caddy,
      direct loads of `/kontakt` and `/über-uns` work. Done 2026-12-26: real image, site block on local
      HTTP, headless browser: both 200 with header, footer, images, security headers, empty console.

## Contact form and routes (branch fix/contact-form-and-routes)
Never send test mail to the business inbox: set up `.env.development.local` first (see README).
The form is at the bottom of the home page (`/`); the Kontakt page has none, and never had.
- [x] (2026-12-26) With `.env.development.local` set and the dev server restarted, send the form: the mail
      arrives at your test address, and the success alert appears only after sending.
- [x] Without the checkbox ticked: the "Akzeptieren Sie…" alert, nothing sent. Done 2026-12-26
      (entries stay in the form).
- [x] Offline (browser dev tools, network "Offline"), send: the failure alert with phone and email
      appears, and the text and checkbox stay.
- [x] `/kontakt/` in a browser shows header and footer.
- [x] `/%zz` shows the 404 page without header and footer on the dev server (2026-12-26).
- [x] `/%zz` through Caddy in the Docker image (Caddy may answer that URL itself). Done 2026-12-26:
      Caddy rejects it before the app with a plain "400 Bad Request"; fine for a malformed URL.
- [x] Home page looks as before. Done 2026-12-26 (see Vite section: desktop and phone widths).
- [x] With throttled network (dev tools, "Slow 3G"; Firefox: "GPRS"/"2G"), double-click "Absenden": exactly one mail
      arrives; the button does nothing while sending and works again after the success or
      error message. Done 2026-12-26 (one mail; button works again once the alert is closed).
- [x] (2026-12-26) Message box shows mixed-case text exactly as typed; the "Nachricht" placeholder looks as before.
- [x] (2026-12-26) While sending (throttle to "Slow 3G"), the button reads "Wird gesendet…" on one line at phone
      (320–390px) and desktop widths, same size as before, with a wait cursor; afterwards it reads
      "Absenden" again, after both success and failure.

## Static map (branch fix/static-map)
- [x] At desktop width, about 800px and phone width (about 375px): the pin's tip is on Eckstraße 7
      and "Route in Google Maps öffnen" is readable. Done 2026-12-26.
- [x] At the same widths, "© OpenStreetMap contributors" is fully visible, not hidden under the
      form, and no half-cropped second credit from the image itself shows next to it. Done 2026-12-26.
- [x] Clicking the map or label opens Google Maps (the business's place page) in a new tab; the
      credit opens the OpenStreetMap copyright page. Done 2026-12-26.
- [x] Tabbing to the map shows a visible focus outline. Done 2026-12-26 (Enter opens Google Maps).
- [x] Dev tools → Network, reload the home page: no request to google.com or openstreetmap.org.
      Done 2026-12-26 (headless browser, page scrolled to the end: only localhost requests).
- [x] On a wide screen the map image looks acceptable (it's enlarged from a 1091px export; if soft,
      export a wider image from openstreetmap.org and replace src/assets/images/map-eckstrasse.webp). Done 2026-12-26:
      reasonably sharp on a full-width desktop window.

## Impressum (branch fix/impressum)
- [x] `/impressum` shows exactly: Angaben gemäß § 5 DDG, ASN Gebäudemanagement, Inhaber: Slavisa
      Radivojac, Eckstraße 7, 89250 Senden, Kontakt, Telefon, E-Mail; umlauts and ß correct.
      Done 2026-12-26 (page text read with the headless browser).
- [x] "Inhaber:" and "Kontakt" bold, email green as before; spacing acceptable (no blank line
      before "Kontakt"; say if one is wanted). Done 2026-12-26 (desktop and 375px).
- [x] The much shorter page looks right on desktop and phone, footer placement acceptable. Done 2026-12-26.
- [x] Open point for the owner: VAT ID (USt-IdNr.)? If yes, it must be added. Done 2026-12-26: the owner
      has DE432998926 (USt-IdNr.); added below the contact block (branch fix/impressum-ustid). Headless
      at 320/375/1280px: bold label, no sideways scrolling.
- [x] On the live site after the release: /impressum shows the VAT ID block below the contact details.
      Done 2026-12-27 (v2.0.1, headless): `DE432998926` shown.

## Privacy policy (branch fix/privacy)
Before deploying (not testable in code):
- [x] EmailJS message history is switched off in the production template (the policy says so).
- [x] DGD source line ("Quelle: DGD Deutsche Gesellschaft für Datenschutz EOOD …", required by the
      licence terms) shows under the generator credit; its two links work. Done 2026-12-26
      (headless browser: right after the credit; links https://dg-datenschutz.de/ in a new tab and
      mailto:info@dg-datenschutz.de).
- [x] Merge order: PR #77 (static map) before this one; the policy no longer covers a Google Maps embed.
      Done: #77 merged before #79; Google Maps is mentioned only under "Links zu anderen Websites".

In the browser at `/datenschutzerklärung`, desktop and phone width:
- [x] Long headings (sections 9, 11, 13, 15) wrap acceptably (`word-break: break-all` may split words).
      Done 2026-12-26 (375px and desktop).
- [x] Address block, bullet lists and the "a) …" definition lines are spaced sensibly.
      2026-12-26: definitions (section 1) and rights (section 6) fine; no bullet lists on the page.
      Fixed in #86; on main at 375px (Firefox): compact address, heading 3 hyphenated ("allgemei-" / "nen"),
      left-aligned text without gaps. Footer reads "© 2026 ASN Gebäudemanagement." (#87).
- [x] The headings under "Ergänzende Hinweise" look right; "Stand: Dezember 2026" is at the end. Done 2026-12-26.
- [x] Links are green, open in a new tab, and don't overflow on a phone. Done 2026-12-26
      (long URLs break mid-line, e.g. "htt" / "ps://…", but nothing overflows; kept as is).
- [x] The page opens from the footer link and from the contact form's privacy link. Done 2026-12-26
      (footer: at the top; form link: new tab, so the form entries stay).

## Cleanup batch (branch fix/cleanup)
- [x] Scrolled down, click a header link, a footer link and a service card, including one that
      points to the page you're on: each ends at the top of the page. Done 2026-12-26.
- [x] Scroll, go to another page, press Back: the browser behaves as before (no forced jump to top).
      Done 2026-12-26: no forced jump to top (the old site always went to the top). Chromium restores
      the spot exactly; Firefox lands somewhat lower (its own restore). Accepted; exact restore would
      need React Router's data router.
- [x] Mobile menu: tap another page, then the current one; the menu closes and the page is at the top. Done 2026-12-26.
- [x] Header still shrinks and hides the logo when scrolling, and restores at the top. Done 2026-12-26 (see Vite section).
- [x] The arrow button on the home page still scrolls smoothly to the services. Done 2026-12-26.
- [x] Social icons in header, footer and mobile menu are the same size as before. Done 2026-12-26.
- [x] Footer service list has the same spacing; the footer shows the current year.
      Done 2026-12-26 (spacing as live; year 2026).
- [x] Service texts read "dafür", "hartnäckige", "Baureinigung". Done 2026-12-26 (headless: old typos gone).

## Wording and company.js (branch fix/wording)
- [x] Header at phone, tablet and desktop width: "Kontaktieren Sie uns: +49 …" doesn't wrap badly.
      Done 2026-12-26: one line on desktop; hidden below ~1025px (phones, tablets), same as live since 2024.
- [x] Footer: both buttons fit; "Senden bei Ulm" opens the map, the other goes to /kontakt. Done 2026-12-26.
- [x] Home and Kontakt: the heading "Kontaktieren Sie uns" fits on a narrow phone. Done 2026-12-26 (320, 375px).
- [x] WhatsApp icon opens a chat with +49 17684560147. Done 2026-12-26 (link https://wa.me/4917684560147;
      opens the chat on a phone).
- [x] With the test EmailJS IDs only: a forced send failure (offline) shows the phone number and email.
      Done 2026-12-26 (headless, offline: "… Bitte rufen Sie uns an (+49 17684560147) oder schreiben Sie an
      info@asn-ulm.de."; text and checkbox stay).
- [x] Phone number and email are unchanged on Kontakt, Impressum and Datenschutzerklärung. Done 2026-12-26 (headless).
- [x] Footer reads "Folgen Sie uns:" next to the social icons; About page icon reads
      "Zufriedenheit garantiert". Done 2026-12-26 (headless).
- [x] Header hours "… 17:00 Uhr · Sonntag GESCHLOSSEN" stay on one line at desktop and around 1025–1320px, and still
      fit the top bar at 320–390px. Done 2026-12-26 (one line at 375, 800, 1100, 1280).

## Deployment (branch feat/deploy) — after merging, in this order
- [x] The PR shows the `check` and `image` jobs passing (PR #83 and the push to main, 2026-12-26).
- [x] Server architecture is amd64 (`uname -m` → x86_64); the image is built for amd64 only.
- [x] Actions → "Pin check" → Run workflow: passes and opens no issue.
- [x] Repo labels `security`, `content`, `ignore-for-release` exist (for the release-note groups).
      Created 2026-12-26 with `gh label create`; Dependabot adds `dependencies` and `docker` itself.
- [x] Only after the whole list above this section is ticked on `main`: publish release `v1.0.0`
      (Releases → Draft → tag v1.0.0 → "Generate release notes"). GHCR shows `1.0.0`, `1.0`,
      `latest`; release notes are grouped.
      Done 2026-12-26 as `v2.0.0` (old 2024 tags `1.0.0`–`v1.0.3` exist, so 2.0.0 sorts after them):
      publish run pushed `2.0.0`, `2.0`, `latest`. The `unknown/unknown` entry next to `linux/amd64` on
      the package page is the build-provenance attestation, not an image.
- [x] The package is public. Check first: `docker pull ghcr.io/jansrd/asn-gebaudemanagement2:latest`
      works without logging in (a package pushed by a public repo's workflow is probably public
      already). If refused: only a package admin can change it (package settings → Danger Zone →
      Change visibility; irreversible, UI only). That is Jansrd; a collaborator can only if Jansrd
      gives them the admin role on the package (package settings → Manage access).
      Done 2026-12-26: public on first push; anonymous registry request for `latest` returns 200.
- [x] On the server, before switching, keep the running version as a fallback (in the deployment
      folder, before any `git pull` there, which would delete the old compose file):
      - `docker ps --format '{{.Names}} {{.Image}}'`: `asn-web` runs image `asn-gebaudemanagement-web`.
      - `cp docker-compose.caddy.yaml docker-compose.rollback.yaml`, in that same folder: Compose
        names the project and its volumes after the file's folder, so a copy elsewhere would point
        at empty volumes. An untracked file there survives `git pull`.
      - Don't run `docker image prune -a` while the fallback may be needed.
      Done 2026-12-26, adapted to the real server: `asn-web` ran `ghcr.io/salt-mountain/…:latest` from
      a `docker-compose.yaml` in a Git checkout. Tagged that image `asn-web:rollback`, copied the compose
      file to `docker-compose.rollback.yaml` with `image: asn-web:rollback`, then `git pull` (v2.0.0)
      and `docker compose pull`; the live container kept running unchanged. Switch planned for 2–3 am.
- [x] Switch, in the same folder (Docker names the certificate volumes after it): copy the new
      `docker-compose.yaml`, then `docker compose pull && docker compose up -d`. Compose replaces
      the old `asn-web` container (stopping it alone would not do: both use the name `asn-web` and
      ports 80/443). `web` becomes healthy, https://asn-ulm.de serves the new site (e.g. the new
      Impressum), and the security headers are live (section "Security headers, step 1").
      Done 2026-12-27 00:23 CET with v2.0.1 (after a Linode snapshot and a backup of `.env`, the compose
      files and both Caddy volumes on the server): `web` and `watchtower` healthy; same volumes
      (`asn-gebaudemanagement2_caddy_data`/`_config`); origin certificate unchanged (Let's Encrypt,
      valid to 2027-03-14, same serial), so it was loaded from the volume; the token is set in the
      container. Caddy logs to `/data/caddy-internal.log` (not `docker logs`): "enabling automatic TLS
      certificate management" for both names, no permission errors, renewal planned for ~2027-02-12.
      Before the switch, the new image obtained a certificate from Let's Encrypt staging via DNS-01
      as user `caddy` (UID 100, same as the old image and the volume's files).
- [x] Only if something is wrong, flip back: `docker compose stop watchtower web`, then
      `docker compose -f docker-compose.rollback.yaml up -d --no-build web`. It starts the old image
      with the same certificate volumes. Fix forward with a new release, then switch again.
      Not needed on 2026-12-27; `asn-web:rollback` and `docker-compose.rollback.yaml` stay on the server.
- [x] Next release: Watchtower updates `web` within ~5 minutes and removes the old image
      (`docker logs asn-watchtower`; no Docker API version error).
      Done 2026-12-27 with v2.1.0: publish run done 00:30:47 UTC, new headers live 00:33:14 UTC, no
      manual step on the server.
- [x] Dependabot accepts the config and lists the new ecosystems (Insights → Dependency graph →
      Dependabot).
      Done 2026-12-26: Dependabot runs for docker, docker_compose, github_actions and bun all succeeded
      (and it already opened #84).

## Security headers, step 1 (branch fix/security-headers) — after the release that ships it
- [x] `curl -sI https://asn-ulm.de/` shows `Content-Security-Policy-Report-Only`,
      `Strict-Transport-Security: max-age=300`, `Referrer-Policy: strict-origin-when-cross-origin`,
      `Permissions-Policy`, `X-XSS-Protection: 0`; only one HSTS header (Cloudflare's HSTS setting
      stays off).
      Done 2026-12-27: all present, one HSTS header (`max-age=300`).
- [ ] Browser console open (desktop and phone): Home, Über uns, Dienstleistungen, Kontakt,
      Impressum, Datenschutzerklärung and a 404 page show no "Report Only" CSP messages.
      2026-12-27, headless desktop: all seven pages show one Report-Only message: Cloudflare injects its
      Web Analytics script (`static.cloudflareinsights.com/beacon.min.js`), which `script-src 'self'`
      would block. Nothing else. Phone not checked yet.
      2026-12-27: the user looked at the live site on phone and laptop: looks fine (console not opened).
- [ ] Contact form on the live site: only if Slavisa agrees to receive one announced test enquiry;
      otherwise skip (the trial policy cannot block the send).
- [x] With JavaScript switched off, the page shows "Bitte aktivieren Sie JavaScript, um diese
      Seite zu nutzen." Done 2026-12-26 on the dev server (headless, JavaScript off).
- [x] Before step 2: decide on Cloudflare Web Analytics: switch it off in the Cloudflare dashboard,
      or allow it in the CSP and mention it in the privacy policy (section 17 covers Cloudflare only
      in general).
      Decided 2026-12-27: keep it; step 2 allows `https://static.cloudflareinsights.com` in `script-src`.
- [ ] Mid-February 2027: the origin certificate was renewed by the new container (`openssl s_client
      -connect 127.0.0.1:443 -servername asn-ulm.de` on the server shows a new `notBefore`).
- [x] Then step 2 (separate PR): enforce the strict CSP, drop the old one, HSTS `max-age=31536000`.
      Done: #92, live with v2.1.0.

## Security headers, step 2 (branch fix/security-headers-step2) — after the release that ships it
- [x] Before the release: the privacy policy mentions Cloudflare Web Analytics (or it is switched off).
      Done 2026-12-27 (#94): own subsection before "Links zu anderen Websites"; headless at
      320/375/1280px, no sideways scrolling.
- [x] `curl -sI https://asn-ulm.de/` shows exactly one `Content-Security-Policy` (with
      `static.cloudflareinsights.com` in `script-src`), no `Content-Security-Policy-Report-Only`, and
      one `Strict-Transport-Security: max-age=31536000`.
      Done 2026-12-27 (v2.1.0): one CSP with the new value, no Report-Only, HSTS one year.
- [x] Browser console open (desktop and phone): Home, Über uns, Dienstleistungen, Kontakt,
      Impressum, Datenschutzerklärung and a 404 page show no CSP errors; layout and images look
      right; where the beacon is injected, it loads and its request goes to `/cdn-cgi/rum` on
      asn-ulm.de. (Cloudflare may not inject it for EU visitors.)
      2026-12-27, headless desktop (v2.1.0): no CSP errors, no broken images on all seven pages; the
      beacon loads and reports to asn-ulm.de/cdn-cgi/rum. Phone console not checked.
- [ ] Contact form still sends (EmailJS is now behind an enforced `connect-src`): only with one
      announced test enquiry if Slavisa agrees; otherwise watch for real enquiries arriving.
- [x] Watchtower deployed this release by itself within ~5 minutes (`docker logs asn-watchtower`).
      Done 2026-12-27 (v2.1.0), see the Deployment section.
- [x] Where Cloudflare injects the beacon: it leaves no cookies or storage entries (DevTools →
      Application), as the privacy policy says.
      Done 2026-12-27 (v2.1.0, headless): no cookies, localStorage or sessionStorage.

## Certificate expiry check (branch feat/cert-check) — on the server, after `git pull`
Let's Encrypt stopped expiry emails on 2025-06-04; this is the only warning if a renewal fails.
- [x] `curl --version` works on the server. Done 2026-12-27: curl 7.81.0.
- [x] Config: `mkdir -p ~/.config && install -m 600 /dev/null ~/.config/asn-cert-check.env`, then put
      `NTFY_TOPIC=<long random topic>` in it (and `NTFY_TOKEN=tk_...` only if the topic is protected).
      Subscribe to the topic in the ntfy app.
- [x] `scripts/cert-check.sh --ok` sends a low-priority "certificate OK" push whose expiry date matches
      the origin certificate.
- [x] `WARN_DAYS=999 scripts/cert-check.sh` sends an urgent push. Done 2026-12-27: both pushes arrived.
- [x] Both cron lines from the script's header are in `crontab -e` (as webadmin). Installed 2026-12-27
      (server on UTC: 07:00 UTC = 08:00 CET); the first-run check below is still open. After the next
      07:00 run: `journalctl -u cron` shows it ran; `journalctl -t asn-cert-check` shows no topic or token.
      First run done 2026-12-28: `sudo journalctl -u cron --since today | grep -c cert-check` gives 2
      (without sudo, webadmin sees no system messages and gets 0). No topic or token in the log:
      `sudo journalctl -t asn-cert-check | grep -cFf <(sed -n 's/^NTFY_\(TOPIC\|TOKEN\)=//p' ~/.config/asn-cert-check.env)` gives 0.
- [ ] On the 1st of the next month, the "certificate OK" push arrives (the check is alive).

## Audit fixes (branch fix/audit-delta)
- [x] CI on the PR is green (its Docker build now runs `caddy validate` on the Caddyfile). Done:
      #98 green.
- [x] On the server, after `git pull`: add the www line from the header of `scripts/cert-check.sh`
      to `crontab -e` (as webadmin), next to the existing two. Done 2026-12-27: 3 cert-check lines.
- [x] `CERT_NAME=www.asn-ulm.de scripts/cert-check.sh --ok` sends "www.asn-ulm.de: certificate OK"
      with the www certificate's expiry date. Done 2026-12-27: exit 0, push arrived.
- [ ] After the release: on the live site, submit the contact form without ticking the checkbox; the
      alert says "Akzeptieren Sie die Datenschutzerklärung …" and nothing is sent.

## Watchtower notifications (branch feat/watchtower-ntfy) — on the server
- [x] `git pull`, then add `WATCHTOWER_NOTIFICATION_URL=ntfy://:tk_...@ntfy.sh/<topic>?title=asn-ulm.de+Watchtower&tags=whale`
      to `.env` (token part only for a protected topic). Not right after publishing a release: recreating
      Watchtower in the middle of an update can leave `asn-web` stopped.
      Done 2026-12-27.
- [x] `docker compose up -d watchtower`; `docker ps` shows `asn-watchtower` up (not restarting) and
      `asn-web` healthy; `docker logs asn-watchtower` has no `fatal` line (a malformed URL stops
      Watchtower and with it every deploy). No push arrives at startup.
      Done 2026-12-27: healthy, empty log (the startup lines are suppressed too), no push, URL set.
- [x] Next release: exactly one push "deployed asn-web: <old> → <new>" within ~5 minutes, nothing on
      later polls.
      Done 2026-12-27 with v2.1.0: one push "deployed asn-web: 127a51ce1244 → aa314832f29e".

## Accessibility (branch fix/a11y) — after the release that ships it
Layout, tab order and names were checked in a headless browser against a build of `main` (2026-12-27);
these need a real device.
- [ ] Phone (iOS Safari if possible): the menu icon looks as before (no grey button background or
      border), opens and closes the menu, and rotates as before.
- [ ] Desktop, keyboard only: Tab starts at the Instagram, Facebook and WhatsApp icons, then the menu
      links. At a narrow window, Tab reaches the menu button; Enter opens the menu, the focus ring is
      visible, and the next Tab goes into the menu links.
- [ ] With a screen reader (VoiceOver: Cmd+F5 on a Mac, or on the phone): the menu button reads
      "Menü öffnen, Taste, reduziert" (or similar), the icons read "ASN auf Instagram" etc., the contact
      form checkbox reads "Ich habe die Datenschutzerklärung zur Kenntnis genommen".
- [ ] Impressum and Datenschutzerklärung: the title looks and sits as before.

## Home page headings (branch fix/home-headings) — after the release that ships it
Compared in a headless browser against a build of `main` (2026-12-27): 6 pages at 10 widths from
320 to 1900px, identical titles, hero and page size.
- [ ] Phone and desktop: the home page looks as before (no stray "ASN Gebäudemanagement" text at the
      top, no extra space above the hero).
- [ ] With a screen reader's heading list (VoiceOver rotor): the home page has one level-1 heading,
      "ASN Gebäudemanagement", and the sections are level 2.

## Access log retention (branch fix/access-log-retention) — on the server, after the release
- [x] Right after the deploy: empty the old log so months of IPs go at once (empty, not delete: Caddy
      keeps the file open): `docker exec asn-web sh -c ': > /data/access.log; ls -la /data'`. Delete any
      `/data/access-*.log.gz` whose name doesn't end in `-size.log.gz` or `-time.log.gz` (older Caddy
      naming, never deleted automatically). Done 2026-12-27 (v2.1.2): emptied 03:24 UTC, old files deleted.
- [x] The day after: `docker exec asn-web ls -la /data` shows an `access-<date>T00-00-00…-time.log.gz`.
      Done 2026-12-28: `access-2026-12-28T00-00-00.024-time.log.gz`.
- [ ] About 8 days after the deploy: no `access-*-time.log.gz` older than 5 days is left.
- [x] A day after the deploy: `docker exec asn-web sh -c 'grep -c "\"logger\":\"http.log.access\"" /data/caddy-internal.log'`
      does not grow, and `grep -c tls /data/caddy-internal.log` still finds Caddy's own messages.
      Count done 2026-12-28: 2870, same as right after the deploy; tls still found (71).
- [x] After all pending releases (user's choice): remove the old request entries from the internal log.
      Empty the current file (`: > /data/caddy-internal.log`) and delete the rolled
      `caddy-internal-2026-*.log.gz` files (old naming, never deleted automatically).
      Done 2026-12-28: 7 old files (8 Oct to 22 Dec) deleted, `caddy-internal.log` emptied.
