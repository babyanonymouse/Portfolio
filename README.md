# Personal Portfolio

The portfolio is transitioning from static HTML/CSS/JavaScript to Next.js 16,
React 19, and Tailwind CSS 3.4. The current static files remain in the repository
while the Next.js version is validated.

## Requirements

- Node.js compatible with Next.js 16
- pnpm 12.21.0

## Development

```sh
pnpm install
pnpm dev
```

## Checks

```sh
pnpm lint
pnpm build
pnpm start
```

## EmailJS

Copy `.env.example` to `.env.local` and fill in the EmailJS public key, service
ID, and template ID. `.env.local` is ignored by Git. Configure the same variables
in the production hosting environment before enabling contact form delivery.

## SEO

The site URL is configured with `NEXT_PUBLIC_SITE_URL` (currently
`https://samuellwanga.vercel.app`). Keep this value aligned with the canonical
URL and the sitemap and robots files if the production domain changes. After
deployment, verify the site in Google Search Console and submit `/sitemap.xml`.

## Portfolio images

Place project screenshots in `public/images/` and set their paths in
`data/portfolio.js`. The Green Habits screenshot is pending; its live link is
available in the project data in the meantime.
