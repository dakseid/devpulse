# DevPulse — GitHub Profile Analytics

A GitHub profile analytics dashboard built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, and Recharts.

## Features
- Profile card with avatar, bio, location, and join date
- Animated stats: total stars, forks, public repos, followers
- Top 6 repositories with language, stars, forks, and topics
- Language breakdown donut chart
- 52-week contribution heatmap
- Recent activity feed
- Shareable URLs — every profile is bookmarkable via ?u=username
- Skeleton loading states and friendly error messages

## Tech stack
Next.js 14 · TypeScript · Tailwind CSS · Framer Motion · Recharts · React Query · GitHub REST API

## Getting started
git clone https://github.com/dakseid/devpulse
cd devpulse
pnpm install
cp .env.local.example .env.local
pnpm dev

## GitHub token
Without a token: 60 API requests/hour.
With a token: 5,000/hour.
Generate at github.com/settings/tokens — no scopes needed.

## Built by
Esaias Akinyemi · github.com/dakseid · esaias.dev
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
