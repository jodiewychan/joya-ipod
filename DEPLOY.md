# JOYA iPod — Deployment Guide

## What's in this folder

```
joya-ipod/
├── index.html          ← entry point, OG tags live here
├── package.json        ← dependencies
├── vite.config.js      ← build config
└── src/
    ├── main.jsx        ← React mount
    └── JoyaIPod.jsx    ← the whole app
```

---

## Before deploying: Fix Spotify IDs

Open `src/JoyaIPod.jsx` and replace every `REPLACE_ID` with the real
Spotify track ID. Get each ID from the track URL:

  open.spotify.com/track/**THIS_PART**

Example: `https://open.spotify.com/track/4iJLjeVMpMpHFHKtMSxE71`
→ ID is `4iJLjeVMpMpHFHKtMSxE71`

---

## Deploy to Cloudflare Pages (free, recommended)

### One-time setup (~15 mins)

1. Push this folder to a GitHub repo (public or private both work)
   ```
   git init
   git add .
   git commit -m "JOYA iPod v1"
   git remote add origin https://github.com/YOURNAME/joya-ipod.git
   git push -u origin main
   ```

2. Go to **dash.cloudflare.com** → Pages → Create a project → Connect to Git

3. Select your repo. Build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`

4. Click Deploy. First build takes ~2 minutes.

### Add your custom domain

In Cloudflare Pages → your project → Custom domains → Add domain

Type: `ipod.sheisjoya.com`

Since your domain is already on Cloudflare (sheisjoya.com), it will
auto-configure the DNS. Takes ~1 minute.

### Future updates

Just push to GitHub — Cloudflare auto-deploys every commit.
```
git add .
git commit -m "update catalogue"
git push
```

---

## Deploy to Vercel (alternative, also free)

1. Push to GitHub (same as above)
2. Go to **vercel.com** → New Project → Import your repo
3. Framework: Vite (auto-detected)
4. Deploy → done
5. Custom domain: Project Settings → Domains → Add `ipod.sheisjoya.com`
   (Update your DNS: add a CNAME record pointing to `cname.vercel-dns.com`)

---

## ERA 03 unlock (when Good Stuff drops)

When you're ready to show the ERA 03 tracklist, share this URL:

  `https://ipod.sheisjoya.com?era03=unlocked`

No redeployment needed. The URL parameter unlocks it on the fly.

---

## OG image (for link previews)

Upload a square or 1200×630px screenshot of the iPod to:
  `https://sheisjoya.com/og-ipod.jpg`

This is already referenced in `index.html`. If you want a different
path, update the `og:image` meta tags in `index.html`.

---

## Update the Words / liner note

All text is in `src/JoyaIPod.jsx` in the `WORDS` object.
- `WORDS.en` — English paragraphs
- `WORDS.zh` — Chinese paragraphs (Traditional)

Edit and push. Done.
