# SHUGO — Autonomous Blue Team Multi-Agent SOC Website

<div align="center">
  <img src="public/shugo-logo.png" alt="SHUGO Logo" width="140" />
  <p><strong>Safe Automation. Secure Automation.</strong></p>
  <p><em>"Agreeing agents are not independent confirmation. An API success is not containment."</em></p>
</div>

Official web platform for **SHUGO** — an autonomous collaborative multi-agent framework for cyber threat analysis, deterministic policy enforcement, and closed-loop post-action verification.

---

## Key Capabilities & Sections

- **Control Room UI & Dual Themes**: Mild Slate-Blue Light mode and Night SOC Dark mode, cursor-reactive Neural Threat Mesh + Matrix background (`CyberLoopBackground.jsx`), custom cyber-blade cursor (`ScopeCursor.jsx`), and `Ctrl+K` / `verify` command palette.
- **SHUGO Acronym Morph Showcase**: Dynamic `SHUGO` → `Security · Hazard · Unified · Guardian · Orchestration` brand reveal (`ShugoMorphTitle.jsx`).
- **8 Route-Split Pages** (`React.lazy` + `react-router-dom` v6):
  - `/` **Home**: Hero carousel, live 4-stage Incident Replay tour, Before vs. After comparison, SOC Console Preview, 10-stage Evidence Trail rail, and 30-second Architecture Readiness Check.
  - `/platform` **Platform**: Interactive 6-layer defense architecture, SVG closed-loop flow, trust guarantees, and Engineering FAQ.
  - `/agents` **Agents**: 4 specialist squads + explicit **Deterministic Policy Gate (Not AI)** boundary inspector and sanitized contract previews.
  - `/downloads` **Products & Downloads**: Direct `.zip` archives and multi-line executable install/run scripts for **SentryIP** and **LOG-IT**, plus the **SHUGO v0** demonstration showcase.
  - `/lab` **Interactive Lab**: Conceptual simulations for Uncertainty-Aware Risk Posture, Echo-Chamber Provenance, Deterministic Policy Gating, and `"API Says Success"`.
  - `/research` **Principles**: Autonomous SOC failure modes vs. SHUGO's architectural answers.
  - `/team` **Team**: Founding builders (**Shrikant More**, **Mokshada Naphade**, **Gayatri Gaikwad**) with custom cybernetic mask portraits and direct Gmail / LinkedIn / GitHub links.
  - `/contact` **Contact**: Validated inquiry terminal with optional serverless form endpoint + Google Mail (Gmail) handoff.

---

## Tech Stack

- **Frontend**: React 18, Vite 5, React Router v6, CSS Modules + design tokens (`src/styles/tokens.css`)
- **Testing**: Vitest + React Testing Library (`npm test`)
- **CI/CD & Hosting**: GitHub Actions (`.github/workflows/ci-cd.yml`), Vercel (`vercel.json`), Netlify (`public/_redirects`)
- **SEO**: `public/robots.txt`, `public/sitemap.xml`, Open Graph card (`public/og-card.svg`), JSON-LD `SoftwareApplication` schema (`index.html`)

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server (http://127.0.0.1:5173)
npm run dev

# 3. Run automated crash-prevention tests
npm test

# 4. Build production bundle
npm run build

# 5. Preview production build locally
npm run preview
```

---

## Content & Deployment Guides

- **[UPDATE_GUIDE.md](UPDATE_GUIDE.md)** — Edit content, add new released agents in `src/content/products.js`, update team profiles, or connect a live contact endpoint without editing UI code.
- **[DEPLOY_AND_SEO_GUIDE.md](DEPLOY_AND_SEO_GUIDE.md)** — Custom domain setup, Vercel push-to-live CI/CD, and Google Search Console indexing steps.

---

## Team & Contact

- **Shrikant More** — [GitHub](https://github.com/Samore141025) · [LinkedIn](https://www.linkedin.com/in/samore141025/) · `shrikantashokmore@gmail.com`
- **Mokshada Naphade** — [GitHub](https://github.com/naphademokshada/naphademokshada) · [LinkedIn](https://www.linkedin.com/in/mokshada-naphade-597baa334/) · `mokshadanaphade@gmail.com`
- **Gayatri Gaikwad** — [GitHub](https://github.com/Gayatri-gg) · [LinkedIn](https://www.linkedin.com/in/gayatri-gaikwad-b0950a27a/) · `ggaikwad2006@gmail.com`

---

## License

Released under the [MIT License](LICENSE).
