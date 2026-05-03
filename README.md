# Imprynt

A professional printing business website built with **Next.js 16**, **Tailwind CSS v4**, and **Framer Motion**. Features a vibrant CMY (Cyan, Magenta, Yellow) color system that mirrors real printing ink — bold, fast, and colorful.

## Features

- **CMY Color System** — Cyan `#00bcd4`, Magenta `#d81b60`, Yellow `#fdd835` throughout the design
- **Scroll Animations** — Framer Motion `whileInView` animations on every section
- **Sections** — Hero, Services, Products, About, Contact, Footer
- **Contact Form** — Validated with `react-hook-form` + `zod`
- **Product Images** — Real Unsplash photos (business cards, mugs, t-shirts, stickers, tarpaulins, invitations)
- **Smooth Scrolling** — Native CSS `scroll-behavior: smooth`
- **Responsive** — Mobile-first layout with Tailwind CSS

## Tech Stack

| Tool | Version |
|---|---|
| [Next.js](https://nextjs.org) | 16.2.4 (App Router, Turbopack) |
| [Tailwind CSS](https://tailwindcss.com) | v4 |
| [Framer Motion](https://www.framer.com/motion/) | ^12 |
| [react-hook-form](https://react-hook-form.com) | — |
| [zod](https://zod.dev) | — |
| [lucide-react](https://lucide.dev) | — |
| [shadcn/ui](https://ui.shadcn.com) | — |

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
src/
├── app/
│   ├── globals.css       # CMY tokens, Tailwind imports, utility classes
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Services.tsx
│   ├── Products.tsx
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── ui/               # shadcn/ui primitives
└── lib/
    ├── motion.ts          # Shared Framer Motion variants
    └── utils.ts

```

## Deploy

The easiest way to deploy is via [Vercel](https://vercel.com/new):

```bash
pnpm build
```

Or connect the GitHub repo directly to Vercel for automatic deployments on push.
