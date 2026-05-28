# DevToolbox Pro

**10 free online developer tools that run entirely in your browser. No installs, no uploads, no BS.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![Tailwind](https://img.shields.io/badge/Tailwind-CSS-38bdf8?logo=tailwindcss)](https://tailwindcss.com)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ecf8e?logo=supabase)](https://supabase.com)
[![Stripe](https://img.shields.io/badge/Stripe-Payments-635bff?logo=stripe)](https://stripe.com)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

## Tools

| Tool | Description |
|------|-------------|
| JSON Formatter | Format, validate & minify JSON with error detection |
| Base64 Encoder | Bidirectional Base64 encode/decode |
| JWT Decoder | Inspect JWT header, payload & expiration |
| Timestamp Converter | Unix timestamp ↔ human-readable dates |
| UUID Generator | Generate UUID v1 & v4 in bulk |
| YAML/JSON Converter | Convert between YAML and JSON |
| Regex Tester | Test regex patterns with match highlighting |
| Diff Checker | Compare text side-by-side with color-coded diff |
| Color Converter | Convert between HEX, RGB, HSL & HSV |
| Markdown Previewer | Write and preview Markdown with live rendering |

## Why DevToolbox Pro?

- **Privacy-first**: All processing happens locally in your browser. Your data never touches our servers.
- **Instant results**: No server round-trips. Formatting, encoding, and conversion happen at native speed.
- **Works offline**: Once the page loads, every tool works without an internet connection.
- **No sign-up required**: Start using any tool immediately. Free tier gives you 50 uses/tool/day.

## Tech Stack

- **Framework**: Next.js 16 (App Router + Turbopack)
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Database**: Supabase (PostgreSQL + Auth + RLS)
- **Payments**: Stripe Checkout + Webhooks
- **Email**: Resend
- **Deployment**: Netlify

## Getting Started

```bash
git clone https://github.com/your-username/devtoolbox-pro.git
cd devtoolbox-pro
npm install
cp .env.local.example .env.local
# Fill in your Supabase, Stripe, and Resend credentials in .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/             # Login / Signup
│   ├── (dashboard)/        # User dashboard
│   ├── (marketing)/        # Pricing page
│   ├── api/                # API routes (Stripe, usage tracking)
│   └── tools/              # Individual tool pages
├── components/
│   ├── layout/             # Header, Footer, Mobile Nav
│   ├── tools/              # Tool UI components
│   └── ui/                 # shadcn/ui primitives
├── hooks/                  # Shared React hooks
├── lib/
│   ├── tools/              # Tool logic (pure functions)
│   ├── supabase/           # Supabase clients (browser, server, admin)
│   └── stripe/             # Stripe server client
└── types/                  # TypeScript types
```

## Monetization

Free tier: 50 uses per tool per day. Pro tier ($5/month or $50/year) includes:
- Unlimited tool usage
- API access (1,000 calls/day)
- Save tool configurations
- Priority support

## Contributing

Contributions welcome! Open an issue or submit a PR.

## License

MIT