# Rebuild Plan — karnravi.com.np with Astro + GitHub Pages

## Goal
Rebuild the existing static portfolio (Ravi Karn) as a clean Astro project
and deploy it live on GitHub Pages using the custom domain `www.karnravi.com.np`.

---

## Phase 0 — Prerequisites (in progress)
- [ ] Install **Git** (winget)
- [ ] Install **Node.js LTS** (winget)
- [ ] Restart terminal so `node`, `npm`, `git` are on PATH

## Phase 1 — Bring in the existing site
- [ ] Copy raw HTML/CSS/JS + all images into this folder
      (`ravi.png`, `Design Work/`, `Software image/`, etc.)
- [ ] I will use the HTML/CSS as the design reference and move images into `public/`

## Phase 2 — Build the Astro project
- [ ] Scaffold Astro (config, `src/`, `public/`)
- [ ] Split the page into components:
      Header / Hero / Software / Designs / Videos / About / Footer
- [ ] Port styling into `src/styles/global.css`
- [ ] Store content in `src/data/site.ts` for easy editing
- [ ] Run `npm run dev` and preview at http://localhost:4321
- [ ] Verify images, links, mobile responsiveness

## Phase 3 — Push to GitHub
- [ ] Initialize git repo: `git init`
- [ ] Create GitHub repo (e.g. `portfolio`)
- [ ] Add remote and push: `git remote add origin ...` / `git push -u origin main`

## Phase 4 — Deploy to GitHub Pages
- [ ] Add GitHub Actions workflow (`.github/workflows/deploy.yml`)
- [ ] Enable Pages: Settings → Pages → Source = GitHub Actions
- [ ] Add `public/CNAME` containing `www.karnravi.com.np`
- [ ] Push → site builds & deploys automatically

## Phase 5 — Connect the domain
- [ ] In your DNS provider for `karnravi.com.np`:
    - `www` → `CNAME` → `<your-github-username>.github.io`
    - apex `@` → `A` records:
      `185.199.108.153`, `185.199.109.153`,
      `185.199.110.153`, `185.199.111.153`
    - (optional IPv6 AAAA)
      `2606:50c0:8000::153`, `2606:50c0:8001::153`,
      `2606:50c0:8002::153`, `2606:50c0:8003::153`
- [ ] In GitHub → Settings → Pages → Custom domain: `www.karnravi.com.np`
- [ ] Tick **Enforce HTTPS** once the certificate is issued

## Phase 6 — Verify
- [ ] Visit https://www.karnravi.com.np
- [ ] Confirm HTTPS lock + no broken images/links
- [ ] (Optional) set `karnravi.com.np` apex to redirect to `www`

---

## Notes
- Astro captures the design once and outputs plain static files — fast + free hosting.
- Every future change: edit → `git add -A` → `git commit -m "..."` → `git push` → auto-deploy.
