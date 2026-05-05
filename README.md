# TSender UI

> Send ERC-20 tokens to multiple wallets in one transaction — no spreadsheets, no manual transfers.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

---

## What it does

TSender lets you airdrop ERC-20 tokens to any number of recipients in a single on-chain transaction. Paste addresses and amounts, connect your wallet, hit send — done.

**How it works:**
1. You enter a token address, list of recipients, and amounts
2. The app checks your current allowance
3. If needed, it requests an `approve` transaction first
4. Then sends one `airdropERC20` call that distributes everything at once

---

## Stack

- **Next.js 14** — App Router, server + client components
- **TypeScript** — fully typed
- **Wagmi + RainbowKit** — wallet connection and contract interaction
- **Tailwind CSS** — styling
- **Playwright + Synpress** — E2E testing with wallet support
- **Vitest** — unit tests

---

## Supported networks

| Network | Status |
|---|---|
| Anvil | ✅ |
| ZKsync | ✅ |

---

## Run locally

```bash
# Install dependencies
pnpm install

# Copy env file and fill in values
cp .env.example .env.local

# Start dev server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Environment variables

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id
```

Get a WalletConnect Project ID at [cloud.walletconnect.com](https://cloud.walletconnect.com)

---

## Tests

```bash
# Unit tests
pnpm test

# E2E tests
pnpm test:e2e
```

---

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Or manually:
```bash
pnpm build
pnpm start
```

---

## Contributing

PRs welcome. Open an issue first for major changes.

1. Fork the repo
2. Create a branch: `git checkout -b feat/your-feature`
3. Commit and push
4. Open a pull request

---

## License

MIT