#!/bin/sh
# Warns via ntfy when the origin certificate (Caddy) is about to expire or cannot be read.
# Runs on the server itself: from outside, only the Cloudflare certificate is visible.
# --ok also reports success (proof that the check is alive).
#
# Config, ~/.config/asn-cert-check.env (chmod 600, shell syntax, override path with CONFIG):
#   NTFY_TOPIC=...              required; treat it like a password
#   NTFY_TOKEN=...              optional
#   NTFY_URL=https://ntfy.sh    optional
#
# Cron (crontab -e as webadmin):
#   0 7 * * * /home/webadmin/automated-website/asn-gebaudemanagement2/scripts/cert-check.sh 2>&1 | logger -t asn-cert-check
#   0 7 * * * CERT_NAME=www.asn-ulm.de /home/webadmin/automated-website/asn-gebaudemanagement2/scripts/cert-check.sh 2>&1 | logger -t asn-cert-check
#   30 7 1 * * /home/webadmin/automated-website/asn-gebaudemanagement2/scripts/cert-check.sh --ok 2>&1 | logger -t asn-cert-check

case $#:${1:-} in
    0: | 1:--ok) ;;
    *) echo "cert-check: usage: cert-check.sh [--ok]" >&2; exit 2 ;;
esac

CERT_HOST=${CERT_HOST:-127.0.0.1}
CERT_PORT=${CERT_PORT:-443}
CERT_NAME=${CERT_NAME:-asn-ulm.de}
WARN_DAYS=${WARN_DAYS:-14}
CONFIG=${CONFIG:-$HOME/.config/asn-cert-check.env}

[ -r "$CONFIG" ] || { echo "cert-check: cannot read config $CONFIG" >&2; exit 2; }
# shellcheck source=/dev/null
. "$CONFIG"
[ -n "${NTFY_TOPIC:-}" ] || { echo "cert-check: NTFY_TOPIC not set in $CONFIG" >&2; exit 2; }
case $WARN_DAYS in
    *[!0-9]*) echo "cert-check: WARN_DAYS is not a number: $WARN_DAYS" >&2; exit 2 ;;
esac

push() { # priority tags title message
    # Topic and token go through stdin (-K -) so that ps cannot show them.
    # ntfy's reply contains the topic, so it must not reach the log.
    {
        printf 'url = "%s"\n' "${NTFY_URL:-https://ntfy.sh}/$NTFY_TOPIC"
        [ -z "${NTFY_TOKEN:-}" ] || printf 'header = "Authorization: Bearer %s"\n' "$NTFY_TOKEN"
    } | curl -fsS --max-time 30 -K - -H "Title: $3" -H "Priority: $1" -H "Tags: $2" -d "$4" >/dev/null ||
        { echo "cert-check: push failed: $3" >&2; exit 2; }
}

fail() {
    echo "cert-check: check failed: $1" >&2
    push 5 warning "$CERT_NAME: certificate check failed" "$1"
    exit 1
}

end=$(timeout 30 openssl s_client -connect "$CERT_HOST:$CERT_PORT" -servername "$CERT_NAME" </dev/null 2>/dev/null |
    openssl x509 -noout -enddate 2>/dev/null)
end=${end#notAfter=}
[ -n "$end" ] || fail "no certificate from $CERT_HOST:$CERT_PORT"
end_s=$(date -d "$end" +%s) || fail "cannot parse expiry date: $end"
now=$(date +%s)
days=$(((end_s - now) / 86400))

# Separate from the day count: a cert expired for less than a day has 0 days left.
if [ "$end_s" -le "$now" ]; then
    echo "cert-check: certificate EXPIRED ($end)" >&2
    push 5 warning "$CERT_NAME: certificate EXPIRED" "Expired $end. Check the Caddy logs for renewal errors."
    exit 1
fi
if [ "$days" -ge "$WARN_DAYS" ]; then
    if [ "${1:-}" = --ok ]; then
        push 2 white_check_mark "$CERT_NAME: certificate OK" "certificate OK, $days days left, expires $end"
    fi
    exit 0
fi
echo "cert-check: certificate expires in $days days ($end)" >&2
push 5 warning "$CERT_NAME: certificate expires in $days days" "Expires $end. Check the Caddy logs for renewal errors."
exit 1
