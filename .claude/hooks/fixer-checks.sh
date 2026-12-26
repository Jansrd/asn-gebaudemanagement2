#!/usr/bin/env bash
# SubagentStop for fixer: lint all of src and build (no tests exist yet), so files changed via Bash count too.
# On failure, block once and send the errors back; on a second failure, let it stop and warn the user.
input=$(cat)
cd "$CLAUDE_PROJECT_DIR" || exit 0
out=$({ ./node_modules/.bin/eslint --max-warnings=0 --ext .js,.jsx src && CI=true bun run build; } 2>&1) && exit 0
tail=$(printf '%s\n' "$out" | tail -40)
if [ "$(jq -r '.stop_hook_active // false' <<<"$input")" = "true" ]; then
  jq -n --arg m "Fixer checks still fail after one retry. Not verified:
$tail" '{systemMessage: $m}'
  exit 0
fi
printf 'Project checks failed (eslint src + CI=true bun run build). Fix the cause, then finish:\n%s\n' "$tail" >&2
exit 2
