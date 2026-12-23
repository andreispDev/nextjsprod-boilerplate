# nextjsprod

A production-ready [Next.js](https://nextjs.org) application: App Router, TypeScript, Tailwind CSS.

## Getting started

Requires Node.js 24.15+ and pnpm (`corepack enable`).

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open <http://localhost:3000>.

## Scripts

| Command              | What it does                                            |
| -------------------- | ------------------------------------------------------- |
| `pnpm dev`           | Development server                                      |
| `pnpm build`         | Production build                                        |
| `pnpm start`         | Serve the production build                              |
| `pnpm check`         | Lint, types, formatting and unit tests, in parallel     |
| `pnpm format`        | Format all files                                        |
| `pnpm test:watch`    | Unit tests in watch mode                                |
| `pnpm test:coverage` | Unit tests with coverage                                |
| `pnpm test:e2e`      | Playwright tests against the build (`pnpm build` first) |

Before the first e2e run: `pnpm exec playwright install chromium`.

A pre-commit hook lints and formats staged files.

## Structure

```
src/app/                 Routes, layouts, error pages, robots.txt, sitemap
src/app/api/health/      Liveness probe
src/components/          Shared components
src/lib/                 Environment, logging, security headers, site details
src/instrumentation.ts   Startup validation and server error reporting
e2e/                     Playwright tests
```

Unit tests sit next to the code they cover as `*.test.ts(x)`.

## Environment variables

| Variable               | Read at | Default                 |
| ---------------------- | ------- | ----------------------- |
| `NEXT_PUBLIC_SITE_URL` | Build   | `http://localhost:3000` |
| `LOG_LEVEL`            | Runtime | `info`                  |
| `DEPLOYMENT_VERSION`   | Build   | unset                   |

Add application variables to the schemas in `src/lib/env.ts`; invalid values stop the build or the server's startup. Set `DEPLOYMENT_VERSION` (for example, to the commit SHA) to protect clients from version skew during rolling deployments.

## Deployment

```bash
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://example.com -t nextjsprod .
docker run -p 3000:3000 nextjsprod
```

The image runs as a non-root user and has a health check on `/api/health`. Put a reverse proxy or load balancer in front of it for TLS and rate limiting.

When running several instances, build once and deploy the same image everywhere. The cache is per instance; see the [self-hosting guide](https://nextjs.org/docs/app/guides/self-hosting) for sharing it.

## Content Security Policy

Headers are set in `src/lib/security-headers.ts`. Add any third-party origins there.

The policy allows inline scripts because pages are prerendered, which rules out per-request nonces. If the app handles sensitive data, consider a [nonce-based policy](https://nextjs.org/docs/app/guides/content-security-policy); it requires rendering every page dynamically.
