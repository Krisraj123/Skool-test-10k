# Skool-like CCU Harness (Next.js App Router)

A tiny, production-deployable Next.js app that lets you **load test for ~10k concurrent users** by exercising:

- **Edge** read endpoints (cache-friendly) — simulates your feed/leaderboard
- **Node** write endpoints — simulates comments/reactions write path

> This is a **harness**: minimal logic, no DB. Use it to validate infra (Edge/CDN, serverless concurrency, timeouts).

## Quickstart (Local)

```bash
pnpm i # or npm i / yarn
pnpm dev
# open http://localhost:3000
```

## Deploy to Vercel (recommended)

1. Create a new GitHub repo and push this project.
2. In Vercel, **Import Project** → select the repo.
3. Framework preset: **Next.js**; Build Command: `next build`; Output: `.next`
4. Deploy. Note your staging URL, e.g. `https://your-project.vercel.app`

## k6 Load Tests

This repo includes k6 scripts in `/loadtest` and a GitHub Action to run them on demand.

### Locally

```bash
# Install k6 (macOS)
brew install k6

# Smoke test
BASE_URL=https://your-project.vercel.app k6 run loadtest/k6-http-smoke.js

# 10k CCU approximation (2k RPS read mix + 100 RPS writes)
BASE_URL=https://your-project.vercel.app \
COMMUNITIES=alpha,beta,gamma \
k6 run loadtest/k6-ccu-10k.js
```

### In GitHub Actions

- Commit and push to GitHub.
- Open **Actions → loadtest → Run workflow** and provide:
  - `base_url`: `https://your-project.vercel.app`
  - `communities`: `alpha,beta,gamma`
  - `bearer`: (optional) token; not required for this harness

The Action installs k6 and runs both the smoke and 10k-ccu tests.

## Pass/Fail Gates (tune to your target)

- Read endpoints p95 < **200ms**
- Write endpoints p95 < **400ms**
- Error rate < **1%**
- No function timeouts or 5xx spikes

If you fail, add:
- Connection pooling & DB (when you add one)
- Edge caching (ISR for pages, CDN headers for APIs)
- Redis for rate limiting & short-lived feed caches
- Read replica before re-testing
