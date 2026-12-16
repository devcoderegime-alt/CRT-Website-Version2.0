# Code Regime Technologies – Website

Marketing website for [Code Regime Technologies](https://www.coderegimetechnologies.com),
built with **Next.js 15 (App Router)** and **React 19**.

## Requirements

- Node.js 18.18 or newer (20 LTS or 22 LTS recommended)
- npm (or pnpm / yarn)

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Command         | What it does                                  |
| --------------- | --------------------------------------------- |
| `npm run dev`   | Development server with hot reload            |
| `npm run build` | Production build (static prerender of `/`)    |
| `npm start`     | Serve the production build (port 3000)        |

## Project structure

```
.
├── app/                          # Next.js App Router
│   ├── layout.jsx                # Root layout: fonts, metadata, theme script, header/footer
│   ├── page.jsx                  # Homepage – composes the sections in order
│   ├── globals.css               # Global styles (design tokens, layout, components)
│   ├── not-found.jsx             # 404 page
│   ├── robots.js                 # /robots.txt
│   ├── sitemap.js                # /sitemap.xml
│   └── fonts/                    # Self-hosted Inter & Sora (woff2, SIL OFL)
├── components/
│   ├── layout/                   # Header, footer links, reveal-on-scroll observer
│   ├── sections/                 # One component per homepage section
│   └── ui/                       # Reusable pieces (accordion item, subscribe form)
├── lib/
│   └── content.js                # All homepage copy and link data
├── public/
│   └── assets/
│       ├── images/               # Logo (dark + light variants)
│       └── icons/                # Review-platform logos, SVG
├── next.config.mjs               # Security headers, React strict mode
└── jsconfig.json                 # `@/` import alias
```

## Editing content

Almost all text, service/product/industry lists, testimonials, FAQs and project
cards live in **`lib/content.js`**. Change an entry there and it appears on the
site; no component changes needed.

Section layout and copy that is not list-driven lives in the matching file under
`components/sections/` (for example `Hero.jsx`, `About.jsx`, `CtaBanner.jsx`).

## Interactive components

These are client components (`"use client"`), because they hold browser state:

| Component                              | Behaviour                                                  |
| -------------------------------------- | ---------------------------------------------------------- |
| `layout/Header.jsx`                    | Sticky header, mobile menu, light/dark theme toggle        |
| `layout/RevealObserver.jsx`            | Scroll-reveal animation for `.rv` blocks                   |
| `sections/HeroStage.jsx`               | Pointer tilt on the hero illustration (desktop)            |
| `sections/Stats.jsx`                   | Count-up numbers when scrolled into view                   |
| `sections/ProcessSteps.jsx`            | Development process tabs                                   |
| `sections/TechStack.jsx`               | Layered tech diagram with drawn connectors                 |
| `sections/ProductCard.jsx`             | Pointer tilt on product mock-ups                           |
| `sections/ProjectsCarousel.jsx`        | Project carousel with dots                                 |
| `sections/TestimonialsCarousel.jsx`    | Auto-rotating testimonials                                 |
| `sections/ReviewsCarousel.jsx`         | Auto-rotating review-platform strip                        |
| `ui/AccordionItem.jsx`                 | Expand/collapse (values and FAQ)                           |
| `ui/SubscribeForm.jsx`                 | Newsletter sign-up (opens a pre-filled email)              |

Everything else renders on the server, so the page content is present in the
initial HTML for search engines and fast first paint.

## Theme

The light/dark choice is stored in `localStorage` under the key `crt`. A small
inline script in `app/layout.jsx` applies it before the first paint, so there is
no flash of the wrong theme. If nothing is stored, the system preference is used.

## Fonts

Inter and Sora are self-hosted from `app/fonts/` and loaded with `next/font/local`.
No request is made to Google Fonts at runtime. Both are licensed under the SIL Open
Font License; the licence files are in the same folder.

## Deployment

The app needs a Node.js runtime (or any platform that runs Next.js), because
security headers are set in `next.config.mjs`.

- **Vercel:** import the repository and deploy; no configuration needed.
- **Other Node hosts / Docker:** run `npm ci && npm run build && npm start`
  and put a reverse proxy (nginx, Caddy, or the platform's load balancer) in front.
  Set `PORT` to change the listening port.

## Production checklist

- Update `SITE_URL` in `app/layout.jsx` and `app/robots.js` / `app/sitemap.js` if the
  domain changes.
- Replace the placeholder `[DRAFT – please confirm]` text in `lib/content.js` (Our Vision)
  before launch.
- Add an analytics or consent solution if required in your region.

## Rules for every change

- **One site footer per page.** Every page renders the shared footer from
  `components/layout/Footer.jsx` (content in `lib/footer.js`). When a page is
  converted from an HTML export, its own `<footer>` must be removed. Testimonial
  cards that use `<footer>` inside `<main>` are not site footers and stay.
- **Internal links stay internal.** Link to routes (`/about-us`, `/contact-us`,
  `/portfolio`, `/products/<slug>`), not to the live site, when the page exists here.
- **Product pages link back.** Each product page has a back button
  (`components/ui/BackButton.jsx`) that returns to the previous page on this site,
  falling back to the homepage Products section.
- **Run the checks before shipping:** `one site footer per page`, navigation,
  and product back-button tests.

## Where things live (edit these, not the pages)

- **Header:** `components/layout/SiteHeader.jsx`, rendered once in `app/layout.jsx` for every page.
  Menus, submenu items and the call-to-action are in `lib/navigation.js`.
- **Footer:** `components/layout/Footer.jsx`, rendered once in `app/layout.jsx`.
  Text, links, social, contact and legal content are in `lib/footer.js`.
- **Pages:** `components/pages/*` and `components/products/*` contain only page content.
  They must not contain their own `<header>` or `<footer>`.
- **Styles:** `app/header.css` and `app/footer.css` are scoped to `.site-header` / `.site-footer`.
  Page stylesheets live in `public/legacy/*.css` inside `@layer page`, so the shared header and footer always win.
- **Route params:** dynamic routes read `params` with `await` (Next.js 15).

## Routes (current)

- Pages: `/`, `/about-us`, `/contact-us`, `/portfolio`, `/careers`, `/blog`, `/privacy-policy`, `/refund-policy`, `/security-policy`, `/disclaimer`
- Services (`/services/<slug>`): `ai-ecommerce-development`, `flight-booking-software`, `ecommerce-website-development`, `clone-script-development`, `fintech-app-development`, `mobile-app-development`, `blockchain-app-development`, `ios-app-development`, `android-app-development`, `enterprise-app-development`, `web-app-development`, `flutter-app-development`
- Products (`/products/<slug>`): `cabregime-uber-clone`, `foodregime-ubereats-clone`, `handymanregime-app`, `ai-social-media-management`
- Registries: `lib/services-pages.js`, `lib/products.js`. Live-site slug mappings: `lib/product-routes.js`. Menus: `lib/navigation.js`.
