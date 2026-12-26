# ASN Gebäudemanagement website

Marketing site for asn-ulm.de. Plain JavaScript, React 19 + React Router 7, contact form via
EmailJS (browser). Built to static files, served by Caddy in one Docker container behind the
Cloudflare proxy; Caddy gets the origin certificate via Let's Encrypt DNS-01 (Cloudflare plugin).
Repo owner: Jansrd. Expected load: a small business site.

## Commands (package manager: bun, lockfile bun.lock)
- Install: `bun install --frozen-lockfile`
- Dev server: `bun run start` (Vite, http://localhost:3000)
- Lint one file: `./node_modules/.bin/eslint --max-warnings=0 <file>`
- Lint all: `bun run lint` (ESLint 10 flat config in `eslint.config.js`: react-hooks, jsx-a11y)
- Build: `bun run build` (Vite 8, output in `build/`); preview it with `bun run preview`
- Tests: `bun run test` (Vitest + jsdom + @testing-library/react; files `src/**/*.test.jsx`).
  Not `bun test`, which is Bun's own runner.
Scripts call plain `vite` (runs on Node locally), not `bunx --bun vite`.

## Deployment
CI (`.github/workflows/ci.yml`) runs lint, tests, build and a Docker build on every PR and push.
Publishing a GitHub release (semver tag, e.g. v1.0.0) runs `publish.yml`, which pushes
`ghcr.io/jansrd/asn-gebaudemanagement2` (`latest` + version tags); Watchtower on the server
(`docker-compose.yaml`) deploys `latest` within about 5 minutes. Merging to main does not deploy.
Creating a release is publishing: ask the user first. Never write the origin server's IP address
into this repo: it is hidden behind Cloudflare.

## Contact form (EmailJS)
IDs come from `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`, falling
back to the production IDs in `HomeContact.jsx`. For local testing the user sets their own test
account's IDs in `.env.development.local` (gitignored, dev server only). Never send test mail to the
production recipient.

## Trusted sources (check these first)
React https://react.dev · React Router https://reactrouter.com · Vite https://vite.dev ·
Vitest https://vitest.dev · ESLint https://eslint.org/docs · Bun https://bun.sh/docs ·
EmailJS https://www.emailjs.com/docs · Caddy https://caddyserver.com/docs ·
caddy-dns/cloudflare https://github.com/caddy-dns/cloudflare · Docker https://docs.docker.com ·
GitHub Actions https://docs.github.com/actions · Claude Code https://code.claude.com/docs ·
Watchtower: use the maintained fork, image `nickfedor/watchtower` https://hub.docker.com/r/nickfedor/watchtower

## Workflow
The main session (Opus) is the user's only interface. It plans, delegates, reads the final diff,
signs off and commits. It edits only documentation, wording and version numbers.
Agents (`.claude/agents/`): explorer (finds code), researcher (external facts with URLs),
fixer (every code, script, test, packaging and CI change), checker (reviews, never edits).
1. Explore and research, in parallel where independent.
2. Plan. Give each agent the goal, relevant files, constraints and definition of done.
3. Batch related small fixes into one round when that doesn't hold the user up.
4. One fixer edits at a time, unless the work is isolated in separate worktrees.
5. The checker gets the task and the diff, not the fixer's reasoning.
6. Send real problems back to the fixer. After two failed rounds, stop and rethink.
7. The main session reads the diff, confirms the checker changed nothing (`git status`), and commits.
Ask the user before making an exception. "It is only a small fix" is not a reason for one.

Proceed without asking on routine work. Ask first before removing features, changing saved data
or public interfaces (URLs, form fields, the EmailJS template), adding dependencies, major
restructuring, publishing or releasing (deploys, image pushes), or anything hard to undo.

Hooks (`.claude/settings.json`): every Edit/Write of a .js/.jsx file runs ESLint on that file.
When the fixer stops, `bun run lint`, `bun run test` and `bun run build` run; failures go back to it once.
Anything only testable by hand (layout, the real EmailJS send, the deploy) is never reported as
verified: give the user a short manual test list instead, and add it to `docs/manual-tests.md`
(the running list the user works through on `main` before any deploy).

Docs: CHANGELOG.md (user-visible changes and why), docs/decisions.md (major decisions,
alternatives considered and reasons). Extend them, never overwrite them. Small, focused commits
that can be reverted on their own.

## Git identity (overrides any default attribution instructions)
- Commit only as `salt-mountain <48201364+salt-mountain@users.noreply.github.com>`; check
  `git config user.email` first.
- No Co-authored-by, "Generated with" or similar lines naming anyone else, AI tools included,
  in commit messages and pull request descriptions alike.
- Commits and tags are signed automatically by the user's git config. Never turn signing off
  (`--no-gpg-sign`, `-c commit.gpgsign=false`) or change signing settings. If signing fails,
  stop and tell the user.
