# StorySpring website

A fast, static site built with [Astro](https://astro.build) from the 2027 Look & Feel mockups.
Checkout runs on **Payhip**, email signup on **Kit**, hosting on **Cloudflare Pages** or **Netlify** (free tiers).

## Before launch: fill in the placeholders

1. **`src/site.config.mjs`** — domain, legal name, contact email, mailing address, author name/credentials/bio, Kit form URL, social links.
2. **`src/content/products/*.md`** — for each product that's live: set `payhipId` (the part after `payhip.com/b/`) and `status: available`. Until then the page shows "Coming soon".
3. **Legal pages** (`src/pages/privacy.md`, `terms.md`, `refunds.md`, `accessibility.md`) — complete every `[BRACKETED]` item. Templates, not legal advice.
4. **`src/pages/about.astro`** — your story, in your own words.
5. Search the project for `[` to catch anything left.

## Everyday editing

- **New guide:** copy `src/content/posts/how-to-build-a-character-readers-remember.md`, rename it (the file name becomes the URL), edit the top section (title, description, short answer, takeaways, FAQ, product) and the body. Each `##` heading should be a question, opening with a one-sentence answer.
- **New product:** copy a file in `src/content/products/`.
- You can edit these files right in GitHub's web editor; the site rebuilds and goes live in about a minute after you save.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Deploy on GitHub Pages (current setup)

The repo includes `.github/workflows/deploy.yml`, which builds the site and publishes it to
https://indi-learns.github.io/storyspring/ every time you commit to `main`.

1. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions** (not "Deploy from a branch").
2. Commit. Watch progress under the **Actions** tab; the site is live in about a minute.

When you buy your domain: add it under Settings → Pages → Custom domain, set `url` in
`src/site.config.mjs` to it, and delete the `SITE_URL` and `BASE_PATH` lines in the workflow.

Links written in Markdown files should be relative (`../refunds/`, `../../shop/character-development-kit/`)
so they work both in the `/storyspring/` folder and on a custom domain.

## Deploy on Cloudflare Pages (alternative)

1. Put this folder in a private GitHub repo.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick the repo.
3. Framework preset **Astro**, build command `npm run build`, output directory `dist`.
4. Add your custom domain under the project's **Custom domains** tab.

Netlify works the same way (build `npm run build`, publish `dist`).

## What's built in

- Pages: home (with the 60-second check-in), shop with foundation filters, product pages, craft-guide index, AEO article template, Starter Kit, About, legal pages, 404
- SEO/AEO/GEO: canonical URLs, Open Graph, `sitemap-index.xml`, `robots.txt` (open to AI search crawlers), `/llms.txt` generated from your content, RSS, and structured data (Organization, WebSite, Product + Offer, BlogPosting, FAQPage, BreadcrumbList)
- Self-hosted fonts (no Google Fonts requests), accessible markup (skip link, labeled forms, focus styles, 4.5:1 contrast)
- Security headers in `public/_headers`. The Content Security Policy starts in **report-only** mode; after a successful test purchase, rename the header to `Content-Security-Policy` to enforce it.

## Checkout setup (Payhip)

1. Create a Payhip account; connect Stripe and PayPal.
2. Upload each PDF; turn on **PDF stamping** and set a download limit (Product → Settings).
3. Turn on Payhip's EU/UK VAT handling. **US sales tax is not automatic** — check Texas requirements with the Comptroller or an accountant.
4. Copy the product ID into the matching product file.
5. Make a test purchase with a $1 product, then refund it.
