# Haris Gaba portfolio

Next.js (App Router) site, statically rendered.

```bash
npm install
npm run dev
```

- **Content:** `src/lib/data.js` (profile, projects, websites, services, skills, education)
- **SEO:** `src/lib/seo.js` (site URL, titles, structured data), `src/app/sitemap.js`, `src/app/robots.js`
- **Motion:** `src/app/globals.css` (CSS scroll-driven animations) and `src/components/Motion.jsx` (smooth scroll and fallback)

## Environment variables (all optional)

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Set when a custom domain is connected; used in canonical URLs, sitemap and social images |
| `GOOGLE_SITE_VERIFICATION` | Google Search Console verification code |

## Resume and photo

- Replace `public/assets/Haris-Fahim-Gaba-Resume.pdf`, then set `resume` in `src/lib/data.js` to `'/assets/Haris-Fahim-Gaba-Resume.pdf'`.
- Replace `public/assets/haris.jpg` with a larger square photo (400px or more) for a sharper hero portrait.
