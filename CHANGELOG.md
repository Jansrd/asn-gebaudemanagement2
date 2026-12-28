# Changelog

User-visible changes to asn-ulm.de and why they were made. Newest first.

## v2.1.2 (2026-12-27)

### Fixed
- Accessibility: the home page has one main heading ("ASN Gebäudemanagement", read by screen readers
  only) instead of three; the section titles are subheadings. The look is unchanged.

### Changed
- Server: the access log, which records visitors' IP addresses, now keeps entries for at most 7 days.
  Before, at the site's traffic, they stayed for months. Requests from scanners that call the server
  directly are no longer recorded in the server's internal log.

## v2.1.1 (2026-12-27)

### Fixed
- Contact form: the alert for an unticked checkbox named "Nutzungsbedingungen", which the site
  doesn't have; it now names the Datenschutzerklärung, like the checkbox.
- Accessibility: screen readers and keyboard users can now use the site fully. The mobile menu
  button can be reached with the Tab key, the privacy checkbox and the Instagram, Facebook and
  WhatsApp icons have names, and the Impressum and Datenschutzerklärung have one main heading
  instead of one nested inside another. The look is unchanged.

### Changed
- Server: the daily certificate check now covers www.asn-ulm.de too (Caddy holds a separate
  certificate per name). A broken Caddyfile now fails the image build instead of taking the site
  down after a deploy.

## v2.1.0 (2026-12-27)

### Changed
- Server: Watchtower can send a push notification (ntfy) when it deploys a new release or a deploy
  fails, so a release is confirmed without logging in. A daily check on the server also warns
  two weeks before the HTTPS certificate would expire.
- Security headers (step 2 of 2): the strict Content-Security-Policy is now enforced and the old
  permissive one is gone, so the browser only runs scripts from the site itself and Cloudflare Web
  Analytics. HSTS now lasts one year (still without subdomains, which carry mail).
- Privacy policy: a short section on Cloudflare Web Analytics (page views and load times, no cookies),
  which the site keeps using.

## v2.0.1 (2026-12-26)

### Changed
- Impressum: the VAT ID (Umsatzsteuer-Identifikationsnummer DE432998926), which § 5 DDG requires
  because the business has one.

## v2.0.0 (2026-12-26)

The first release built and deployed by CI, after the move from Create React App to Vite.

### Fixed
- Contact form: the "Nachricht wurde gesendet" message now appears only after the message was
  actually sent. If sending fails, visitors see an error with the phone number and email address,
  and their text stays in the form. Before, failures were silent and inquiries could be lost.
- Pages opened with a trailing slash (e.g. `/kontakt/`) showed no header or footer, and a malformed
  URL (e.g. `/%zz`) showed a blank page. Both now render correctly.

### Changed
- Footer: "© 2026 ASN Gebäudemanagement." instead of "©Copyright 2026 …" (© already means
  copyright; the year still updates itself).
- Privacy policy layout: headings no longer break in the middle of a word, text is hyphenated and
  left-aligned on phones (no more wide gaps between words), and the address in section 2 is one
  compact block. The wording is unchanged.
- Security headers (step 1 of 2): a strict Content-Security-Policy now runs in trial mode
  (Report-Only) next to the old permissive one; HSTS is switched on with a short lifetime;
  the referrer policy is explicit, a Permissions-Policy is added, the deprecated XSS header is
  turned off and the server no longer names its software. A follow-up release enforces the strict
  policy and raises HSTS to one year. Also: the "JavaScript is needed" notice is now in German.
- Deployment: the site is now built and tested by GitHub Actions on every change, and published
  by creating a GitHub release; the server updates itself automatically (Watchtower). Before, every
  deploy was a manual image build. Merging alone still doesn't change the live site.
- Wording: consistent "Sie" ("Kontaktieren Sie uns", "Folgen Sie uns"), "Zufriedenheit garantiert",
  "Uhr" in the header opening hours, "ASN Gebäudemanagement" without hyphen,
  "E-Mail-Adresse", "qualitativ hochwertige", missing commas, "Ulm und darüber hinaus", and the
  footer button now reads "Senden bei Ulm" (was "Ulm, Germany"; the business is in Senden).
- Phone number, email and the shared about text now live in one place (`src/company.js`), so a
  change is made once instead of in up to seven files.
- Service texts: fixed the typos "dafÜr", "hartnackige" and "Baureiningung".
- Footer: the copyright year is now the current year instead of a fixed 2024.
- Internal cleanup with no visible change: one scroll-to-top on page change instead of six copies,
  the header's scroll listener is removed when it unmounts, the two social-icon components are one,
  and the footer service list is valid HTML.
- Home page map: the embedded Google Maps map is replaced by a map image (OpenStreetMap) with a
  "Route in Google Maps öffnen" link. Visitors' browsers no longer contact Google just by opening the
  page; Google Maps opens only when they click. (Privacy: the embed sent every visitor's IP address
  to Google without consent.)
- Impressum: now cites the current law (§ 5 DDG instead of the replaced TMG) and contains only the
  required business details. Removed text that described Google Analytics and Google AdSense, which
  the site never used, and optional generator disclaimers.
- Privacy policy (Datenschutzerklärung): replaced with a freshly generated DGD text that matches
  what the site does (hosting at Linode in Frankfurt, Cloudflare, contact form), plus our own
  sections on EmailJS, external links and a "Stand" date. Removed the cookie and Facebook/Instagram
  plugin sections: the site sets no cookies and only links to those services.
- Contact form: the message box shows text as typed instead of in capitals (it was only displayed
  in capitals; the sent text was always correct). While a message is sending, the button reads
  "Wird gesendet…" so visitors know something is happening.
- The site is now built with Vite 8 instead of Create React App, which is no longer maintained.
  Pages and URLs are unchanged. Very old browsers (Safari before 16.4, Chrome before 111) are no
  longer targeted.
- The page language is now German (`lang="de"`) and search engines get a real description
  instead of the "created using create-react-app" placeholder. The installed-app name is now
  "ASN Gebäudemanagement".
- Footer service links: the scroll-to-top now happens when the link itself is clicked. Clicking the
  empty space beside a link no longer scrolls up. (Accessibility lint fix.)
