#!/usr/bin/env bash
# PostToolUse on Edit|Write: lint only the changed JS file. Exit 2 shows the errors to the agent.
f=$(jq -r '.tool_input.file_path // empty')
case "$f" in *.js|*.jsx|*.mjs) ;; *) exit 0 ;; esac
case "$f" in */node_modules/*|*/build/*) exit 0 ;; esac
[ -f "$f" ] || exit 0
cd "$CLAUDE_PROJECT_DIR" || exit 0
out=$(./node_modules/.bin/eslint --max-warnings=0 "$f" 2>&1) && exit 0
printf 'ESLint failed for %s:\n%s\n' "$f" "$out" >&2
exit 2
