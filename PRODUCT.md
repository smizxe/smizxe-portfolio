# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences weighted equally, and the page must speak to all of them:

- Vietnamese business owners and founders (companies, shops, brands) who need a website, app, or AI automation and usually reach out by Zalo or phone.
- Fashion, luxury, and lifestyle brands that need strong, distinct art direction (the POA, Kage Noir, Lasante kind of client).
- International companies hiring a Vietnamese studio and reading in English (the TNG Trading kind of client).

## Product Purpose

Yangai (Agency Yangai, yangai.tech) is a small, founder-led studio that designs and builds websites, web/mobile apps, and AI workflows and automation. The portfolio exists to turn a visitor into a brief: a lead-form submission, a Zalo message, a call, or an email. Success means a visitor sees the work, trusts the studio, and sends a brief.

## Positioning

- Distinct art direction per project: every build gets its own visual world, no templates.
- Web + App + AI in one place: one studio ships the website, the app, and the automation behind it.

Founder Vương Hoàng Giang works directly with clients and designs in code, so what clients approve is what ships.

## Operating Context

Bilingual (Vietnamese default, English via `?lang=en` or browser language). Light and dark themes. Visitors arrive from referrals, Zalo, social, and search. Contact runs through the lead form (name, phone/Zalo, need, message), a Zalo QR, the phone number, Facebook, and email.

## Capabilities and Constraints

- Next.js 16 / React 19 / Tailwind 3, single page (`src/App.tsx`), copy in `src/data/i18n.ts`, project metadata in `src/data/site.ts`.
- Must keep: vi/en switching, SEO metadata and JSON-LD in `app/layout.tsx`, the lead form behavior, contact links, and project links.
- Deployed on Vercel at yangai.tech.

## Brand Commitments

- Name: Yangai / Agency Yangai. Logo files: `public/logo.png`, `public/logo-black.png`.
- Voice: direct, warm, unpretentious; "Yangai" / "bọn mình" in Vietnamese. No hype.

## Evidence on Hand

- Six shipped projects with preview images in `public/images/`: Piece of Art (thepoa.co), Educhill, Kage Noir, Lasante, Emfulfill, TNG Trading.
- Showreel clips in `public/videos/`.
- Founder photos: `src/assets/smizxe-ngoi.jpg`, `src/assets/smizxe-chu-tich.jpg`.
- Real client chat and payment screenshots in `src/assets/feedback/` and `public/feedback/` (real).
- Six text testimonials in i18n are paraphrased from real feedback. They are real in substance but not verbatim quotes, so do not present them as exact quotes with extra attribution detail.
- No client logos, pricing, metrics, or awards on hand. Do not invent them.

## Product Principles

1. The work is the proof: real shipped projects lead, claims follow.
2. Every project has its own world, and the portfolio must show range without dissolving into a template.
3. One studio, three layers (Web, App, AI), said plainly.
4. Contact is always close: brief, Zalo, call.
