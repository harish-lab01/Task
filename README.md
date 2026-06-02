# PixelForge — Digital Design Agency

PixelForge is a modern, fully responsive design agency homepage built with Next.js 14, TypeScript, and Tailwind CSS. It showcases a full-service digital agency offering UI/UX Design, Web Development, Branding, and Digital Marketing.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (with `darkMode: 'class'`)
- **lucide-react** for icons
- **next/image** for optimized images

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Sections

| Section    | ID           | Description                                      |
|------------|--------------|--------------------------------------------------|
| Hero       | `#hero`      | Full-viewport gradient hero with animated text   |
| Services   | `#services`  | 4 service cards with scroll-triggered animation  |
| Portfolio  | `#portfolio` | 6 project cards with hover overlay effects       |
| Contact    | `#contact`   | Validated contact form with success feedback     |

## Features

- **Dark mode** — persisted to `localStorage`, toggled via sun/moon button
- **Smooth scroll** — all nav links and CTA buttons scroll to sections
- **Mobile-first** — responsive navbar with hamburger menu
- **Scroll animations** — cards fade and slide up as they enter the viewport
- **Form validation** — inline errors, async submit simulation, success banner
- **SEO metadata** — title, description, keywords, and Open Graph tags

## Deployment

This project is ready to deploy on [Vercel](https://vercel.com). Push to a GitHub repo and import it — zero configuration needed.
