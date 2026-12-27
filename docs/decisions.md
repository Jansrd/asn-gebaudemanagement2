# Decisions

## 2026-12-26: Multi-agent Claude Code workflow, committed to the repo
- Decision: main session plus explorer, researcher, fixer and checker agents, with lint/build hooks.
  CLAUDE.md and .claude/ are committed.
- Alternatives: keep them local via .git/info/exclude; a single session without agents.
- Reason: the user wants the workflow and its checks shared with the repo.

## 2026-12-26: Migrate from Create React App to Vite before other fixes
- Decision: redo PR #12 on current main with current Vite and add ESLint (react-hooks, jsx-a11y)
  as a replacement for CRA's built-in lint. Add Vitest when the first test is written.
- Alternatives: rebase PR #12 as-is (downgrades packages, Vite two majors old); stay on CRA
  (unmaintained, needs 22 security overrides); fix audit findings first.
- Reason: merging does not deploy today, so order is free; the migration removes about 1200 packages
  and the overrides, and the fixes then land on the new tooling.

## 2026-12-26: Deploy by CI-built image and Watchtower (planned)
- Decision: one container (Caddy serving the static build), built and pushed by GitHub Actions,
  updated on the server by Watchtower using the maintained fork `nickfedor/watchtower`.
- Alternatives: several containers (adds parts, no gain for static files); keep manual builds;
  the original containrrr/watchtower (the user reports it is no longer maintained).
- Reason: merges should reach the live site without manual builds on the server.

## 2026-12-26: Vite 8 build details
- ESLint 10 with eslint-plugin-jsx-a11y 6.10.2, although the plugin does not yet declare ESLint 10
  support (jsx-eslint/eslint-plugin-jsx-a11y#1075). Verified it runs and reports. Alternatives:
  ESLint 9 (end of life since 2026-08-06); oxlint (not evaluated).
- Vite's default browser target (Safari 16.4+, Chrome 111+) accepted. Alternative: a wider
  `build.target`. Reason: very old devices are a tiny share of visitors.
- Scripts run plain `vite`, not `bunx --bun vite`: Vite officially runs on Node, and a Vite 8 dev
  server crash under `--bun` was reported on Bun 1.5.
- The empty `<h2>` under the home logo became an empty `<p>`: on phones CSS fills it with the
  tagline, so deleting it would remove the tagline; as a heading it failed the a11y lint.

## 2026-12-26: Deploy on GitHub releases, image on ghcr.io/jansrd (refines the entry above)
- Decision: CI (lint, tests, build, Docker build) runs on every PR and push to main. Only
  publishing a GitHub release (semver tag such as v1.0.0) pushes the image
  `ghcr.io/jansrd/asn-gebaudemanagement2` with tags `latest`, `1.0.0` and `1.0`; Watchtower on the
  server deploys `latest`. Release notes come from GitHub's built-in generator (`.github/release.yml`).
- Alternatives: deploy every merge to main (rejected: the user tests main locally before any
  deploy, see docs/manual-tests.md); Release Drafter (rejected: a third-party action with write
  access, little gain when releases are rare); keep `ghcr.io/salt-mountain` (needs a personal
  access token as a repo secret; the repo owner's namespace works with the built-in GITHUB_TOKEN).
- The image is public: it holds only the built site, which visitors download anyway; `.env*` is
  excluded from the build context and the Cloudflare token is read from the server's environment.
- Pins: actions by full commit SHA; base images and Watchtower by exact version; Dependabot updates
  them (github-actions, docker, docker-compose). Dependabot can't see the caddy-dns/cloudflare
  version in the Dockerfile's RUN line or the workflow's Bun version, so a weekly pin-check
  workflow opens an issue when they fall behind (user asked that every pin gets an update signal).
- Risk accepted: Watchtower mounts the Docker socket, which gives it root-level control of the
  server; it is limited to containers labelled for it.

## 2026-12-26: Security headers in two steps; HSTS without subdomains
- Decision: the Caddyfile sends a strict CSP (`default-src 'self'`, `connect-src` adds
  `https://api.emailjs.com`, `object-src 'none'`, `base-uri`/`form-action`/`frame-ancestors 'self'`).
  Step 1 sends it as Report-Only while the old permissive CSP stays enforced; step 2 (next release
  after the console stays clean on the live site) enforces it and drops the old one. HSTS starts at
  `max-age=300` and goes to one year in step 2.
- Why two steps: Cloudflare can inject scripts (Rocket Loader, Web Analytics, bot checks) that only
  appear on the live site. None were present on 2026-12-26, and the build passed a local browser
  check with the strict policy enforced, but the trial catches what only some visitors get.
- HSTS: no `includeSubDomains` and no `preload`. Subdomains of asn-ulm.de carry mail services, and a
  web host there without HTTPS would become unreachable in browsers; preload takes months to undo.
- `header -Server` is its own directive: a deletion inside the main `header` block makes Caddy defer
  the whole block, and error responses then lose every security header.
- Update 2026-12-27 (step 2): the live console showed one violation, Cloudflare Web Analytics
  (`static.cloudflareinsights.com/beacon.min.js`), injected by the proxy. We keep Web
  Analytics, so `script-src` allows that one host; its beacon reports to the site's own
  `/cdn-cgi/rum` (Cloudflare FAQ), covered by `connect-src 'self'`. Alternatives: switch Web
  Analytics off (no statistics), or stay Report-Only (no protection; the enforced old CSP allowed
  everything). HSTS is now one year, still without includeSubDomains/preload.


## 2026-12-27: Certificate expiry check on the server, warnings via ntfy
- Decision: `scripts/cert-check.sh` runs daily by cron on the origin server and pushes to an ntfy.sh
  topic when the origin certificate has fewer than 14 days left or cannot be read; a monthly `--ok`
  push shows the check itself still runs.
- Why: Caddy renews about 30 days before expiry, but a failure (expired Cloudflare token, DNS change,
  full disk) would stay silent; Let's Encrypt ended its expiry emails on 2025-06-04. An outside
  monitor only sees Cloudflare's edge certificate, so the check must run on the server.
- Alternatives: healthchecks.io-style dead man's switch (also catches a dead server, one more
  account), email via SMTP (more setup). ntfy is what the user already uses.
- Topic and token live in `~/.config/asn-cert-check.env` (chmod 600), never in the repo; they reach
  curl on stdin so `ps` cannot show them.
- Update 2026-12-27: also checked for www.asn-ulm.de (Caddy holds a separate certificate per name),
  as a second daily cron line with `CERT_NAME`.

## 2026-12-27: No keepalive for the weekly pin check
- Decision: `pin-check.yml` stays a plain weekly schedule. GitHub disables scheduled workflows in a
  public repo after 60 days without repository activity, and emails a warning with a link to keep it
  ([docs](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows)).
  Merged Dependabot PRs are commits on `main` and very likely reset the timer.
- Alternatives: a keepalive (a scheduled job that commits or calls the enable API). Rejected: the reset
  is undocumented, and GitHub disabled the best-known keepalive action for a terms violation.
- If it gets disabled: `gh workflow enable pin-check.yml`, or "Enable workflow" in the Actions tab.
  GitHub's docs disagree on who gets the warning (the workflow's creator, the last person to change its
  cron line, or the last to enable it); whoever re-enables it is a likely recipient.

## 2026-12-27: Keep eslint-plugin-jsx-a11y 6.10.2 on ESLint 10
- 6.10.2 is still the latest release; its peer range stops at ESLint 9. ESLint 10 support is an open
  issue and PR upstream
  ([#1075](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/issues/1075),
  [#1081](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/pull/1081)). The rules run fine here
  (bun does not enforce the peer range). Dependabot will bring the release that adds ESLint 10.
- Alternative: the fork `eslint-plugin-jsx-a11y-x`. Rejected: different rule prefix, a less known
  maintainer, for no gain while the original works.

## 2026-12-27: Access log: entries kept at most 7 days
- Decision: the access log (`/data/access.log`, with visitor IPs) rolls daily at 00:00 UTC and rolled
  files are deleted after 4 days (`roll_at 00:00`, `roll_keep_for 4d`, Caddy 2.11). Before, it rolled
  only at 10 MB, which at this site's traffic means months. The privacy policy text stays as it is
  (user's decision): it says logs are deleted once their purpose is met.
- Why 4 days for a 7-day limit: a rolled file is named with its roll time, so it holds up to a day of
  older entries; deletion often slips one day (the roll is a few ms after midnight); and after a
  container restart the first midnight is skipped until a request is logged. Worst case: about 6 days
  normally, 7 after a restart (source: timberjack v1.4.8, the rolling library in Caddy 2.11.9).
- Exceptions: entries already in `access.log` at the first deploy are deleted only about a week later
  (delete the file by hand to remove them at once); each further day without a logged request after a
  restart, or with the container stopped, adds a day; rolled files from Caddy before 2.11 (names
  without `-size`/`-time`) are never deleted automatically.
- Alternatives: no access log at all (Cloudflare Web Analytics already counts visits; errors stay in
  `caddy-internal.log`), or masking IPs with `format filter` and `ip_mask`. The user chose 7 days.
- Not covered: `caddy-internal.log` (10 MB rolls, default 90 days) may hold visitor IPs in error
  entries; decided separately after a look on the server.
- Update 2026-12-27: the internal log held thousands of request entries under `http.log.access`:
  requests matching no site, i.e. scanners calling the origin directly by IP (paths like `/.env`).
  The global `log` block now has `exclude http.log.access` (prefix match: it also covers the site's
  `log0`, which has its own log). Those requests are now logged nowhere; Caddy's own messages stay.
  Error entries (5xx) still include the request and its IP, kept up to 90 days; few in number.
  Alternative: the server option `skip_unmapped_hosts`, more precise but not available in the
  Caddyfile without a catch-all site block that would change how unknown hosts are answered.
  Old entries already in `caddy-internal.log` and its rolled files are removed by hand.
