# AdSense setup — ExtensionSwap

Ads are **off by default**. Nothing renders until you set your publisher ID.
That is deliberate: no invalid impressions before approval, no empty ad boxes.

## 1. Before you apply
- [ ] Deploy the site on a real domain (Vercel / Netlify, free tier is fine).
  Domain is already set to `https://extensionswap.online/` in `index.html`, `public/sitemap.xml`,
  `public/robots.txt` and every landing page in `public/*.html` with your real domain.
- [x] Contact email is set to `creatorsofficaltakes@gmail.com` in `public/privacy-policy.html` and
  `public/contact.html` with your real contact email.
- [ ] Check the site has real content: the converter, the 12 landing pages
  (`/heic-to-jpg.html` etc.), FAQ, About, Privacy, Terms and Contact.
  AdSense rejects thin / empty sites — this project now ships all of those.
- [ ] Submit the site in Google Search Console and submit `sitemap.xml`.

## 2. Apply for AdSense
1. Go to https://adsense.google.com and apply with your domain.
2. Wait for approval (usually a few days). Do **not** put ad code up before approval.

## 3. Turn ads on (after approval)
1. In AdSense, copy your publisher ID: `ca-pub-XXXXXXXXXXXXXXXX`.
2. Create ad units and note their slot IDs.
3. Set the env var (locally in `.env.local`, in production in Vercel/Netlify):
   ```
   VITE_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
   ```
4. In `src/components/AdSlot.tsx` the slots are currently named
   `hero-leaderboard` and `after-guide`. Replace those strings with your
   real AdSense slot IDs, or keep the names if you use Auto Ads.
   Optional: also enable Auto Ads in AdSense and keep the manual slots as well.
5. Rebuild and redeploy: `npm run build`.

## Placements (already wired in `src/App.tsx`)
- **Hero leaderboard** — below the hero, above the converter. Horizontal format.
- **After guide** — after the FAQ / guide section, before the footer. Rectangle.
- Do **not** put an ad directly on / above the Download button — that invites
  accidental clicks and can get the account flagged.

## 4. What to expect
- Traffic comes first: the 12 landing pages are the SEO engine.
  Without search traffic, AdSense earns ~nothing.
- Most converter traffic is low-CPC. Expect small earnings at first;
  volume + US/UK/EU traffic is what pays.
- Never click your own ads, and never ask friends to click them.

## 5. Analytics (optional)
Set `VITE_GA_ID=G-XXXXXXXXXX` to enable Google Analytics 4. Add the
gtag snippet in `index.html` only after you have the ID.
