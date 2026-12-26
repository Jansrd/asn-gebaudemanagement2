#!/usr/bin/env bash
# SubagentStop for fixer: lint the whole repo, test and build, so files changed via Bash count too.
# On failure, block once and send the errors back; on a second failure, let it stop and warn the user.
input=$(cat)
cd "$CLAUDE_PROJECT_DIR" || exit 0
out=$({ bun run lint && bun run test && bun run build; } 2>&1) && exit 0
tail=$(printf '%s\n' "$out" | tail -40)
if [ "$(jq -r '.stop_hook_active // false' <<<"$input")" = "true" ]; then
  jq -n --arg m "Fixer checks still fail after one retry. Not verified:
$tail" '{systemMessage: $m}'
  exit 0
fi
printf 'Project checks failed (bun run lint + bun run test + bun run build). Fix the cause, then finish:\n%s\n' "$tail" >&2
exit 2
