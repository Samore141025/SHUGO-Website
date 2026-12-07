# SHUGO — Deployment, Custom Domain & Google Search Guide

## Recommended Platform: **Vercel + GitHub CI/CD**
- **Instant Push-to-Live (~20 seconds)**: Every push to `main` runs `npm test` + `npm run build` in GitHub Actions, while Vercel builds and deploys globally with zero downtime.
- **Zero-Touch Domain SEO**: [vite.config.js](vite.config.js) (`shugoSeoPlugin`) automatically detects your production domain (`VITE_SITE_URL`, Vercel `VERCEL_PROJECT_PRODUCTION_URL`, Cloudflare `CF_PAGES_URL`, or Netlify `URL`) and generates domain-accurate `robots.txt`, `sitemap.xml`, Open Graph URLs, and JSON-LD schema at build time.
- **Portable Anywhere**: Works natively on **Vercel** ([vercel.json](vercel.json)), **Netlify / Cloudflare Pages** ([public/_redirects](public/_redirects)), or **GitHub Pages**.

---

## 1. Go Live in 3 Minutes
1. Push this repo to GitHub (`git add . && git commit -m "Deploy ready" && git push -u origin main`).
2. Open **vercel.com** → **Add New Project** → import your repo → click **Deploy** (Vite preset is auto-detected).
3. *(Optional)* To explicitly pin a custom domain at build time on any host, set environment variable:
   `VITE_SITE_URL=https://yourdomain.com`

---

## 2. Connect Your Custom SHUGO Domain
1. Register an available domain (e.g., `shugosec.dev`, `shugosoc.com`, `getshugo.io`, or `shugo.in`).
2. In **Vercel → Project Settings → Domains**, add your domain and add the DNS records shown. HTTPS activates automatically.
3. Add `VITE_SITE_URL=https://yourdomain.com` in Vercel Environment Variables and redeploy so `sitemap.xml` and Open Graph URLs use your custom domain.

---

## 3. Rank on Google Search for "SHUGO"
Because `"SHUGO"` is also a common word outside cybersecurity, do these 3 steps right after connecting your domain so Google indexes and associates your site directly with **SHUGO**:
1. **Google Search Console**: Verify your domain at `search.google.com/search-console`, submit `https://yourdomain.com/sitemap.xml`, and click **Request Indexing** on `/`.
2. **Cross-Link Your Real Entity Graph**: Put your live URL in:
   - Your GitHub profile (`github.com/Samore141025`)
   - `SentryIP`, `LOG-IT`, and `SHUGO-v0` GitHub repository descriptions & READMEs
   - All 3 team LinkedIn profiles
3. **Target Distinct Brand + Product Keywords** (already embedded in `index.html`): `"SHUGO"`, `"SHUGO SOC"`, `"SHUGO Security"`, `"SentryIP"`, `"LOG-IT"`.
