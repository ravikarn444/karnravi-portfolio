# Rebuild Plan — karnravi.com.np (Astro)

## Status
- [x] Install Git, Node.js, GitHub CLI
- [x] Rebuild site in Astro (faithful port of current design)
- [x] Download all images into `public/`
- [x] Production build passes
- [x] Local Git repo + first commit
- [x] Push to GitHub: `ravikarn444/karnravi-portfolio`
- [x] GitHub Pages enabled (default URL works)
- [x] Custom domain `www.karnravi.com.np` set on GitHub Pages
- [ ] Connect Vercel project to new repo (chosen hosting path)
- [ ] Verify live site on www.karnravi.com.np

## Hosting decision
The domain's DNS is managed by **Vercel** and the current site is hosted on Vercel.
We are keeping **Vercel** as the host (Option B):
- Connect the existing Vercel project (currently on `Portfolio-Updated`) to the new
  `karnravi-portfolio` repo.
- No DNS changes needed; the custom domain stays attached.
- Every push to `main` auto-deploys.

## Workflow after changes
```
# edit files, then:
git add -A
git commit -m "update content"
git push
```
Vercel (or GitHub Pages, if re-enabled) rebuilds automatically.

## Files
- `src/data/site.ts` — all text/content
- `src/styles/global.css` — design system
- `src/components/*` — page sections
- `public/` — images
