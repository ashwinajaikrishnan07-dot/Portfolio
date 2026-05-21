# Deploy Ashwina Portfolio

Your project builds successfully (`npm run build`). Easiest host for Next.js: **Vercel**.

## Option A: Vercel website (recommended, ~5 minutes)

1. Push this folder to GitHub:
   - Create a new repo at [github.com/new](https://github.com/new) (name e.g. `ashwina-portfolio`, **private or public**).
   - In PowerShell:

   ```powershell
   cd C:\Users\HP\Desktop\ashwina-portfolio
   git remote add origin https://github.com/YOUR_USERNAME/ashwina-portfolio.git
   git push -u origin master
   ```

   If your default branch is `main`, use `git branch -M main` before push.

2. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.

3. **Import** the `ashwina-portfolio` repository.

4. Leave defaults (Framework: Next.js, Build: `npm run build`, Output: automatic).

5. Click **Deploy**. You get a live URL like `https://ashwina-portfolio.vercel.app`.

6. Optional: **Settings → Domains** to add a custom domain.

---

## Option B: Vercel CLI (from this folder)

1. In a terminal:

   ```powershell
   cd C:\Users\HP\Desktop\ashwina-portfolio
   npx vercel login
   ```

2. Follow the browser link to log in.

3. Deploy:

   ```powershell
   npx vercel --prod
   ```

4. Answer prompts (link to existing project or create new). Production URL prints at the end.

---

## Option C: Netlify

1. Push to GitHub (same as Option A, step 1).

2. [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import from Git**.

3. Build command: `npm run build`  
   Publish directory: `.next` is wrong for Netlify; use the **Netlify Next.js runtime** or deploy via Vercel instead. **Vercel is simpler for this project.**

---

## Before you deploy

- [x] Code committed locally
- [ ] GitHub remote added and pushed
- [ ] Vercel (or host) connected to the repo

## After deploy

- Test the live URL on mobile (marquee scroll, card flip, MAGNIFICENT pin section).
- GSAP ScrollTrigger works on Vercel with no extra config.

## Troubleshooting

| Issue | Fix |
|--------|-----|
| Build fails on Vercel | Run `npm run build` locally; fix any errors first |
| 404 on refresh | Next.js on Vercel handles this automatically |
| Animations janky on phone | Normal on low-end devices; `prefers-reduced-motion` still applies |
