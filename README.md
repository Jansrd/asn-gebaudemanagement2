# ASN Gebäudemanagement Website

Company website for ASN Gebäudemanagement - a German building management and facility services company based in Ulm.

## Architecture

This project uses a modern, single-container deployment with automatic HTTPS:

```
┌──────────────────────────────────────┐
│             Caddy Server             │
│  ┌────────────────────────────────┐  │
│  │   Automatic HTTPS (Let's       │  │
│  │   Encrypt + Cloudflare DNS)    │  │
│  └────────────────────────────────┘  │
│  ┌────────────────────────────────┐  │
│  │   Static File Server           │  │
│  │   (React SPA build)            │  │
│  └────────────────────────────────┘  │
└──────────────────────────────────────┘
         ↓ Ports 80 (HTTP) & 443 (HTTPS)
    asn-ulm.de / www.asn-ulm.de
```

### Tech Stack

- **Frontend**: React 19, built with Vite 8 (package manager: Bun)
- **Routing**: React Router 7 with German URL paths
- **Server**: Caddy with Cloudflare DNS plugin
- **SSL/TLS**: Automatic Let's Encrypt certificates via DNS-01 challenge
- **Deployment**: Docker + Docker Compose; GitHub Actions builds and publishes the image on a
  GitHub release, Watchtower deploys it
- **Tests**: Vitest + Testing Library (`bun run test`), ESLint (`bun run lint`)
- **Resource Footprint**: ~15-30MB RAM (optimized for low-resource servers)

## Prerequisites

1. **Docker** and **Docker Compose** installed
2. **Cloudflare account** with DNS for `asn-ulm.de`
3. **Cloudflare API token** with DNS edit permissions

## Quick Start

### 1. Setup Environment Variables

Create a `.env` file with your Cloudflare credentials:

```bash
cp .env.example .env
```

Edit `.env` and add your credentials:
```env
CLOUDFLARE_API_TOKEN=your-cloudflare-api-token-here
ACME_EMAIL=admin@asn-ulm.de
# optional: push on every deploy (see .env.example)
# WATCHTOWER_NOTIFICATION_URL=ntfy://:tk_...@ntfy.sh/<topic>?title=asn-ulm.de+Watchtower&tags=whale
```

### 2. Build the Container

```bash
docker build -f Dockerfile.caddy -t ghcr.io/jansrd/asn-gebaudemanagement2:latest .
```

This will:
- Build the React application (production optimized)
- Build Caddy with Cloudflare DNS plugin
- Create a minimal Alpine-based container (~50MB)

### 3. Run the Container

On the server (published image, with Watchtower):

```bash
docker compose up -d
```

To run a locally built image, start only `web`, otherwise Watchtower replaces it with the published one:

```bash
docker compose up -d web
```

The container will:
- Start Caddy server
- Automatically obtain SSL certificates from Let's Encrypt
- Serve the website on ports 80 (HTTP) and 443 (HTTPS)
- Auto-redirect HTTP → HTTPS

### 4. Verify Deployment

**Check container status:**
```bash
docker compose ps
```

Expected: Container shows "Up" and "healthy"

**Check the certificate log** (Caddy logs to a file in the data volume, not to `docker logs`):
```bash
docker exec asn-web sh -c 'grep -iE "certificate|tls|error" /data/caddy-internal.log | tail -15'
```

Look for: `"enabling automatic TLS certificate management"` and, on first run, `"certificate obtained successfully"`

**Test the website:**
```bash
# Test HTTP redirect
curl -I http://asn-ulm.de

# Test HTTPS
curl -I https://asn-ulm.de

# Test www subdomain
curl -I https://www.asn-ulm.de
```

**Test in browser:**
- Navigate to https://asn-ulm.de
- Verify all routes work: `/`, `/über-uns`, `/dienstleistungen`, `/kontakt`, `/impressum`, `/datenschutzerklärung`
- Check that page refresh works on all routes (SPA routing)

### 5. Tear Down

**Stop the container:**
```bash
docker compose down
```

**Stop and remove volumes (certificates, etc.):**
```bash
docker compose down -v
```

**Remove everything including images:**
```bash
docker compose down -v --rmi all
```

## Deploying

- Every pull request and push to `main` runs lint, tests, build and a Docker image build in GitHub Actions. Merging does not deploy.
- To deploy, publish a GitHub release with a semver tag such as `v2.1.0` ("Generate release notes" fills in the notes). This pushes the image to GHCR; prereleases are ignored.
- Watchtower on the server picks up the new `:latest` within about 5 minutes and, if
  `WATCHTOWER_NOTIFICATION_URL` is set in `.env`, sends an ntfy push ("deployed asn-web: old → new",
  or "FAILED …", repeated every poll until fixed). A malformed URL stops Watchtower: check
  `docker logs asn-watchtower` after changing it, and don't restart Watchtower right after a release.
- To roll back, publish a new release from the previous good commit, or temporarily pin the image in `docker-compose.yaml` to an older version tag.
- The GHCR package is public, so the server pulls without a token.

## Development

### Local Development Server

For development with hot-reload:

```bash
bun install
bun run start
```

This runs the Vite dev server on http://localhost:3000

### Building for Production

To build the React app locally (without Docker):

```bash
bun run build
```

Output will be in the `build/` directory. Preview it with `bun run preview`.

### Linting and tests

```bash
bun run lint
bun run test
```

### Testing the contact form locally

To send test messages to your own inbox instead of the business inbox, create a free EmailJS
account with a template that uses `{{user_name}}`, `{{user_email}}` and `{{message}}`, and put its
IDs in `.env.development.local` (gitignored, used only by the dev server):

```env
VITE_EMAILJS_SERVICE_ID=service_xxx
VITE_EMAILJS_TEMPLATE_ID=template_xxx
VITE_EMAILJS_PUBLIC_KEY=xxxx
```

Restart `bun run start` after changing it.

## Project Structure

```
/src
├── index.jsx                 # Entry point
├── App.jsx                   # Main routing component
├── routes.js                 # Route definitions
├── components/               # Reusable components
├── layouts/                  # Header, Footer
└── pages/                    # Page components
    ├── Home.jsx
    ├── About.jsx
    ├── Services.jsx
    ├── Contact.jsx
    ├── Imprint.jsx
    └── Privacy.jsx

index.html                    # Entry HTML (Vite)
vite.config.js                # Vite and Vitest configuration
eslint.config.js              # ESLint configuration
/public                       # Static assets
Dockerfile.caddy              # Multi-stage Caddy production build
Caddyfile                     # Caddy server configuration
docker-compose.yaml           # Server: Caddy + Watchtower
scripts/cert-check.sh         # Daily origin certificate check (cron on the server, ntfy push)
docs/                         # Decisions, manual test list, ideas
```

## Routes

The website supports German URL paths:

- `/` - Homepage (Startseite)
- `/über-uns` - About (Über uns)
- `/dienstleistungen` - Services (Dienstleistungen)
- `/kontakt` - Contact (Kontakt)
- `/impressum` - Imprint (legal requirement)
- `/datenschutzerklärung` - Privacy Policy

## Configuration

### Caddy Configuration

The `Caddyfile` handles:
- Automatic HTTPS via Let's Encrypt
- DNS-01 challenge using Cloudflare API
- Security headers: enforced Content-Security-Policy, HSTS (one year, no subdomains),
  Referrer-Policy, Permissions-Policy, X-Frame-Options, nosniff (see docs/decisions.md)
- Gzip compression
- SPA routing (fallback to index.html)

### Docker Configuration

**Multi-stage build** for minimal image size:
1. **Stage 1**: Build React app with Bun and Vite
2. **Stage 2**: Build Caddy with Cloudflare plugin
3. **Stage 3**: Combine into minimal Alpine image

**Environment variables:**
- `CLOUDFLARE_API_TOKEN` - Cloudflare API token for DNS-01 challenge
- `ACME_EMAIL` - Email for the Let's Encrypt account (Let's Encrypt no longer sends expiry emails)
- `WATCHTOWER_NOTIFICATION_URL` - optional ntfy URL for deploy pushes

## SSL Certificates

- **Automatic issuance** on first run
- **Automatic renewal** 30 days before expiry
- **Stored in Docker volume** (`caddy_data`)
- **Expiry warning**: `scripts/cert-check.sh` runs daily by cron on the server, once per name (`asn-ulm.de`,
  `www.asn-ulm.de`; Caddy holds a certificate for each), and pushes to ntfy
  if fewer than 14 days are left or the certificate can't be read; a monthly `--ok` push shows the
  check is alive. Setup: the script's header and `docs/manual-tests.md`. It has to run on the
  server: from outside, only Cloudflare's certificate is visible.

## Monitoring

**View logs:**
```bash
docker compose logs -f web
```

**Check resource usage:**
```bash
docker stats asn-web --no-stream
```

**View the origin certificate** (on the server; from outside you only see Cloudflare's):
```bash
openssl s_client -connect 127.0.0.1:443 -servername asn-ulm.de </dev/null 2>/dev/null | openssl x509 -noout -issuer -dates
```

## Troubleshooting

### Container is unhealthy
Check logs for errors:
```bash
docker compose logs web
```

### Certificate not obtaining
Check that the Cloudflare API token is set (without printing it), then the certificate log above:
```bash
docker exec asn-web sh -c 'test -n "$CLOUDFLARE_API_TOKEN" && echo token set'
```

### React Router 404 errors
Verify Caddyfile has `try_files {path} /index.html` directive.

## Performance

- **Image size**: ~50MB (multi-stage build)
- **Memory usage**: ~15-30MB (Caddy only)
- **Build time**: ~5-10 minutes (first build with Caddy plugin compilation)
- **Optimizations**: Gzip, HTTP/2

## Security

- **HTTPS only** (automatic redirect from HTTP)
- **Security headers**: strict CSP (scripts only from the site and Cloudflare Web Analytics), HSTS,
  clickjacking and MIME-sniffing protection
- **Non-root container** execution
- **Minimal attack surface** (Alpine base, no unnecessary packages)

## License

Proprietary - ASN Gebäudemanagement

## Support

For issues or questions, contact: info@asn-ulm.de
