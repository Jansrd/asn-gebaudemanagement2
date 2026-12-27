#!/bin/sh
# Runs cert-check.sh against throwaway TLS servers and a fake ntfy on localhost.
set -eu

script=$(cd "$(dirname "$0")" && pwd)/cert-check.sh
tmp=$(mktemp -d)
pids=
# Setup errors go to setup.log, printed on any failure so that set -e never exits silently.
cleanup() {
    rc=$?
    if [ "$rc" -ne 0 ]; then
        echo "cert-check test: failed (exit $rc)" >&2
        cat "$tmp/setup.log" >&2 2>/dev/null || true
    fi
    # shellcheck disable=SC2086 # one word per pid
    kill $pids 2>/dev/null || true
    rm -rf "$tmp"
}
trap cleanup EXIT
trap 'exit 1' INT TERM
unset NTFY_TOPIC NTFY_TOKEN NTFY_URL CERT_HOST CERT_NAME WARN_DAYS
log=$tmp/pushes
args=$tmp/curl-args

# Records what ps would show for curl, then runs the real one.
mkdir "$tmp/bin"
printf '#!/bin/sh\necho "$*" >> "%s"\nexec "%s" "$@"\n' "$args" "$(command -v curl)" > "$tmp/bin/curl"
chmod +x "$tmp/bin/curl"
PATH=$tmp/bin:$PATH

die() {
    echo "FAIL: $1" >&2
    cat "$tmp/out" "$log" >&2 2>/dev/null || true
    exit 1
}

free_port() {
    python3 -I -c 'import socket; s = socket.socket(); s.bind(("127.0.0.1", 0)); print(s.getsockname()[1])'
}

# sign <name> <validity options>
sign() {
    n=$1
    shift
    openssl x509 -req -in "$tmp/$n.csr" -signkey "$tmp/$n.key" -out "$tmp/$n.crt" "$@" 2>>"$tmp/setup.log"
}

# serve <days>: starts a TLS server with a certificate valid that long (-1: expired), sets $port
serve() {
    # not "req -x509": it cannot make an expired certificate
    openssl req -new -newkey rsa:2048 -nodes -subj /CN=asn-ulm.de \
        -keyout "$tmp/$1.key" -out "$tmp/$1.csr" 2>>"$tmp/setup.log"
    if [ "$1" -ge 0 ]; then
        sign "$1" -days "$1"
    else
        # OpenSSL 3.5 rejects negative -days, 3.0 lacks -not_before/-not_after
        sign "$1" -not_before 20200101000000Z -not_after 20200102000000Z || sign "$1" -days "$1"
    fi
    port=$(free_port)
    openssl s_server -accept "127.0.0.1:$port" -cert "$tmp/$1.crt" -key "$tmp/$1.key" -www >/dev/null 2>&1 &
    pids="$pids $!"
    for _ in $(seq 50); do
        openssl s_client -connect "127.0.0.1:$port" </dev/null >/dev/null 2>&1 && return
        sleep 0.1
    done
    die "s_server did not start"
}

cat > "$tmp/ntfy.py" <<'PY'
import http.server, sys

class Handler(http.server.BaseHTTPRequestHandler):
    def do_POST(self):
        body = self.rfile.read(int(self.headers["Content-Length"])).decode()
        with open(sys.argv[1], "a") as f:
            f.write(f"POST {self.path}\n{self.headers}{body}\n")
        self.send_response(200)
        self.end_headers()
        self.wfile.write(self.path.encode())  # like ntfy, the reply names the topic

server = http.server.HTTPServer(("127.0.0.1", 0), Handler)
with open(sys.argv[2], "w") as f:
    f.write(str(server.server_port))
server.serve_forever()
PY
python3 -I "$tmp/ntfy.py" "$log" "$tmp/ntfy.port" 2>>"$tmp/setup.log" &
pids="$pids $!"
for _ in $(seq 50); do [ -s "$tmp/ntfy.port" ] && break; sleep 0.1; done
[ -s "$tmp/ntfy.port" ] || die "fake ntfy did not start"
url=http://127.0.0.1:$(cat "$tmp/ntfy.port")
printf 'NTFY_TOPIC=secret-topic\nNTFY_URL=%s\n' "$url" > "$tmp/config"
{ cat "$tmp/config"; echo NTFY_TOKEN=secret-token; } > "$tmp/config-token"
echo "NTFY_URL=$url" > "$tmp/config-no-topic"

# check <config> <port> [args]: sets $status, $tmp/out and $log
check() {
    : > "$log"
    config=$1 p=$2
    shift 2
    status=0
    CONFIG=$tmp/$config CERT_PORT=$p "$script" "$@" >"$tmp/out" 2>&1 || status=$?
    ! grep -q secret "$tmp/out" || die "topic or token in output"
}
pushes() { [ "$(grep -c '^POST ' "$log")" -eq "$1" ] || die "expected $1 pushes"; }
has() { grep -q "$1" "$log" || die "push lacks: $1"; }

serve 60
good=$port
serve 5
expiring=$port
serve -1
expired=$port
closed=$(free_port)

check config "$good"
[ "$status" -eq 0 ] || die "60 days: exit $status"
pushes 0

check config "$good" --ok
[ "$status" -eq 0 ] || die "60 days --ok: exit $status"
pushes 1
has '^Priority: 2'
has 'certificate OK, \(59\|60\) days left, expires '
! grep -q '^Authorization:' "$log" || die "Authorization header without token"

check config "$expiring"
[ "$status" -ne 0 ] || die "5 days: exit 0"
pushes 1
has '^POST /secret-topic'
has '^Priority: 5'
has '^Tags: warning'
has '^Title: asn-ulm.de: certificate expires in [45] days'

CERT_NAME=www.asn-ulm.de check config "$expiring"
pushes 1
has '^Title: www.asn-ulm.de: certificate expires in [45] days'

check config "$expired"
[ "$status" -eq 1 ] || die "expired: exit $status"
pushes 1
has '^Priority: 5'
has '^Title: asn-ulm.de: certificate EXPIRED'
has '^Expired .* GMT'

check config-token "$expiring"
pushes 1
has '^Authorization: Bearer secret-token'
[ -s "$args" ] || die "curl wrapper not used"
! grep -q secret "$args" || die "topic or token in curl arguments"

check config "$good" --OK
[ "$status" -eq 2 ] || die "unknown argument: exit $status"
pushes 0

WARN_DAYS=2w check config "$expiring"
[ "$status" -eq 2 ] || die "bad WARN_DAYS: exit $status"
pushes 0

check config "$closed"
[ "$status" -ne 0 ] || die "closed port: exit 0"
pushes 1
has '^Priority: 5'
has '^Title: asn-ulm.de: certificate check failed'

check config-no-topic "$expiring"
[ "$status" -ne 0 ] || die "no topic: exit 0"
pushes 0

check missing "$expiring"
[ "$status" -ne 0 ] || die "no config: exit 0"
pushes 0

printf 'NTFY_TOPIC=secret-topic\nNTFY_URL=http://127.0.0.1:%s\n' "$closed" > "$tmp/config-down"
check config-down "$good" --ok
[ "$status" -ne 0 ] || die "push failure: exit 0"
grep -q 'push failed' "$tmp/out" || die "push failure not reported"

echo "cert-check: all tests passed"
