# SHUGO Website Update Guide

All editable content lives under `src/content/`. You never need to edit JSX components to update status, links, team profiles, or feature flags.

---

## 1. Change Project Build Status
Open `src/content/site.config.js` and edit `projectStatus`:
```js
projectStatus: {
  stage: 'ALPHA',
  badgeText: 'BUILD: v0.1 ALPHA',
  shortLabel: 'v0.1 ALPHA',
  stickyCtaText: 'Open Interactive Lab',
  isReleaseReady: true,
},
```

---

## 2. Connect Live Contact Form Delivery (Web3Forms / Formspree)
Open `src/content/site.config.js` → `contact.formEndpoint`:
- Paste your endpoint URL (for example `https://api.web3forms.com/submit` or `https://formspree.io/f/your-id`).
- When `formEndpoint` is `null`, the Contact page validates input and offers a 1-click pre-filled **Google Mail (Gmail)** handoff.

---

## 3. Update Team Member Details & Hacker Mask Portraits
Open `src/content/team.js`:
1. Portraits live in `public/team/` (`male-hacker-mask.jpg`, `female-hacker-mask-1.jpg`).
2. Update `role`, `focus`, `bio`, `skills`, and `socials` (`gmail`, `linkedin`, `github`).

---

## 5. Add New Released Agents to Products & Downloads
Open `src/content/products.js` and append a new entry to `releasedAgents` with `repoUrl`, `zipUrl`, `runtime`, and 1-line `commands` (`windows`, `unix`, `clone`).
- Keep `shugoV0Demo` in the separate demonstration showcase section (never in `releasedAgents` downloads).

---

## 6. Deploying to Vercel or Netlify
- `vercel.json` and `public/_redirects` are already configured for React Router SPA routes (`/platform`, `/agents`, `/downloads`, `/lab`, `/research`, `/team`, `/contact`).
- Open Graph preview card is wired to `public/og-card.svg` in `index.html`.
