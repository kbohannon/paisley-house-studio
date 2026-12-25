# Paisley House Studio LLC — Official Studio Website

Zero-dependency static website for **Paisley House Studio LLC** (Indiana), ready for GitHub Pages, Cloudflare Pages, or Netlify—and structured to satisfy **Apple Developer**, **Google Play Organization**, **D-U-N-S**, and **business banking** website verification.

## Files Included
- `index.html` — Studio homepage showcasing Paisley & Page, Simmer, Starlight Meadow, and Gold Dust & Sage, plus a Sunlit / Lamplit lighting toggle
- `support.html` — Dedicated App Support & FAQ page (for App Store & Google Play Support URL)
- `privacy.html` — Studio-wide Privacy Policy (including children's privacy note for Starlight Meadow)
- `terms.html` — Terms of Use (covering App Store/Google Play billing and Indiana governing law)
- `styles.css` & `app.js` — Editorial sunlit-linen styling and lightweight interactivity
- `favicon.svg` — Custom arched-doorway & open-book studio emblem

## Quick Deploy (Free via GitHub Pages or Cloudflare Pages)
1. **Buy your domain** (e.g., `paisleyhousestudio.com`) at Cloudflare Registrar, Porkbun, or Namecheap.
2. **Host for free:**
   - **GitHub Pages:** Push this folder to a GitHub repo, enable **Settings → Pages → Deploy from branch**, and add your custom domain.
   - **Cloudflare Pages:** Drag-and-drop this folder (or connect GitHub) and attach your domain with automatic HTTPS.
3. **Set up email forwarding (free with Cloudflare Email Routing or Porkbun):**
   - Route `hello@paisleyhousestudio.com` and `support@paisleyhousestudio.com` to your inbox so Apple, Google Play, and users can reach your studio address.
   - *(If you use a different domain or email address, just find-and-replace `paisleyhousestudio.com` across the four `.html` files.)*

## Local Preview
Run a quick local server from this folder:
```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080`.
