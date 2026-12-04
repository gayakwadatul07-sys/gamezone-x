# GAMEZONE X GLOBAL V3

A mobile-first worldwide gaming discovery portal using Next.js App Router, TypeScript and static export. Designed for free hosting; no paid API or database is required for the core site.

## Included
- 25 game entries with generated dedicated `/games/[slug]/` pages
- Premium black/neon-blue responsive interface
- Instant game search and genre filters
- 7 UI languages: English, Hindi, Gujarati, Spanish, French, Japanese and Arabic (Arabic switches to RTL)
- Global gaming news section with optional live RSS integration
- Esports resources and verified source links (no invented live scores)
- Game guides, wallpaper section, SEO metadata, sitemap and robots file
- PWA manifest, icon and service-worker offline caching
- Cloudflare RSS proxy source in `functions/rss-proxy.js`

## Build the website
Requires Node.js 20+.

```bash
npm install
npm run build
```

The static website is generated in `out/`.

## Optional live RSS news (free)
The website is static, so browsers cannot reliably fetch many RSS feeds directly because of CORS. A small Cloudflare Worker proxy is included.

1. In Cloudflare, create a separate Worker named `gamezone-x-rss`.
2. Paste the contents of `functions/rss-proxy.js` into its editor and deploy.
3. Copy its public URL and append `/news` (example: `https://gamezone-x-rss.<your-subdomain>.workers.dev/news`).
4. Put that URL in `.env.local` as `NEXT_PUBLIC_RSS_PROXY_URL=...` (see `.env.example`).
5. Run `npm run build` again and deploy the newly generated `out/` folder.

The proxy fetches from an allowlist of GamesIndustry.biz, PC Gamer and The Verge Gaming. It does not accept arbitrary URLs. Feed availability depends on the publishers and may temporarily fail.

## Deploy the site to Cloudflare Pages for free
Recommended: connect the GitHub repository to Cloudflare Pages and use:
- Build command: `npm run build`
- Build output directory: `out`

For the Cloudflare dashboard's manual **Upload and deploy** flow, upload the **contents of `out/`** after building. Do not upload this source ZIP or the `src/` directory directly as static assets.

## Accuracy and licensing
- Esports cards are resources/links, not live scores. Connect a verified data provider before publishing live fixtures or results.
- Wallpaper cards are a curated section placeholder until original or properly licensed image files are added. Do not publish copyrighted game art as downloadable wallpaper without permission.
- The seven language choices translate the main interface. Individual game descriptions and guides are currently authored in English; full article translation is a separate content task.
- Game names and trademarks belong to their respective owners.

## Budget
Core site and hosting target: ₹0. Keep total spend under ₹500. Do not buy a domain, API plan or other paid service without explicit approval.
