# Ravi Karn — Portfolio

Rebuilt portfolio site for **Ravi Karn** (karnravi.com.np) using
[Astro](https://astro.build). Fully static, fast, and responsive.

## Tech stack
- Astro 5 (static site)
- Plain CSS (`src/styles/global.css`)
- Vanilla JS (`src/scripts/main.js`)
- Font: Outfit · Icons: Font Awesome

## Local development
```powershell
npm install        # one time
npm run dev        # http://localhost:4321
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

> On Windows, if `npm` is blocked by PowerShell's execution policy, use `npm.cmd`.

## Project structure
```
public/              # images + CNAME (served as-is at the site root)
src/
  components/        # Navbar, Hero, Software, Designs, Videos, About, Footer, Modal
  data/site.ts       # all text/content — edit here
  layouts/Layout.astro
  pages/index.astro  # page assembly
  scripts/main.js    # nav, animations, lightbox
  styles/global.css  # full design system
astro.config.mjs     # site URL
.github/workflows/deploy.yml  # optional GitHub Pages deploy
```

## Editing content
Almost all text lives in `src/data/site.ts`:
- hero / bio text, contact info, socials
- software list
- design gallery items (+ optional links)
- videos
- skills

Images live in `public/Design Work/` and `public/Software image/`.
Replace a file with the same name to update it, or edit the paths in `site.ts`.

## Deploy
Hosting is on **Vercel**, connected to the GitHub repo `ravikarn444/karnravi-portfolio`.
Every push to `main` triggers an automatic deploy.

Custom domain: **www.karnravi.com.np** (DNS managed by Vercel).

## License / credit
© Ravi Karn. Designed & built with care.
