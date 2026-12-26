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
