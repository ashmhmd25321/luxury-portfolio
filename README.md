# John Doe — Portfolio

A single-page luxury portfolio for a creative professional. Dark, restrained, and built to be edited from one content file.

**Live locally:** [http://localhost:3000](http://localhost:3000)

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion
- lucide-react
- `next/font` (Playfair Display + Inter)

Ready for Vercel.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Edit content

All placeholder copy, images, projects, services, testimonials, and contact details live in:

```
data/portfolio.ts
```

Replace:

- `site.name`, `site.role`, `site.email`, `site.location`
- Unsplash URLs in `hero`, `about.portrait`, and each project `cover` / `gallery`
- Project case studies, service blurbs, and testimonials

Social links are in `socials`. Navigation labels are in `navigation`.

Optional: set the canonical URL for SEO and the sitemap.

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Structure

```
app/                  # App Router layout, metadata, homepage
components/
  layout/             # Navbar, footer, logo
  sections/           # Hero, About, Work, Services, Testimonials, Contact
  work/               # Project cards and case-study overlay
  contact/            # Form with validation
  motion/             # Scroll reveal and custom cursor
data/portfolio.ts     # All editable content
```

## Deploy

### GitHub Pages

Pushes to `main` publish automatically.

Live site: [https://ashmhmd25321.github.io/luxury-portfolio](https://ashmhmd25321.github.io/luxury-portfolio)

The workflow in `.github/workflows/deploy.yml` builds a static export and deploys it. Preview the export locally:

```bash
GITHUB_PAGES=true npm run build
npx serve out
```

### Vercel

1. Import the project in [Vercel](https://vercel.com/new).
2. Set `NEXT_PUBLIC_SITE_URL` to your production domain.
3. Deploy.

On Vercel, omit `GITHUB_PAGES` so the app is served from the domain root.

## Notes

- The contact form validates on the client and shows a success state. Wire `onSubmit` in `components/contact/ContactForm.tsx` to your email provider when you have one.
- Images use `next/image` with `images.unsplash.com` allowed in `next.config.mjs`. Add your own host there if you switch CDNs.
- The custom cursor is desktop-only and respects `prefers-reduced-motion`.
