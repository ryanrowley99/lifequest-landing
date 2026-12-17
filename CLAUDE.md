# CLAUDE.md: Questree landing page

Static landing page for Questree (iPhone app). Plain HTML, CSS and vanilla JS. No framework, no build step. Deployed by Vercel on push. Domain: getquestree.com.

**There is no waitlist and no sign-up form.** Every call to action is Apple's official black App Store badge (`app-store-badge.svg`, unmodified). Each badge link carries `data-appstore`; `landing.js` sets them all from one constant, `APP_STORE_URL`. Replace `__APPLE_ID__` in it once the App Store ID exists. Do not merge before that.

## Files

- `index.html`: the page. Hero, three proof cards, three screenshots (zig-zag rows), founder note, FAQs, download section.
- `style.css`: styles; palette variables at the top. `starforge.css` and `legal.css` style the legal pages.
- `landing.js`: sets `APP_STORE_URL` on every `[data-appstore]` link.
- `shots/`: app screenshots (see `SHOTS.md`).
- `privacy.html`, `app-privacy.html`, `terms.html`, `support.html`, `consumer-health-data.html`: legal and support pages. Footer carries the Rowley Labs Ltd trading disclosure (required).
- `api/keepalive.js`: leave alone.

## Rules

- Claims on the page must match `../FEATURES.md` and cite real sources (proof cards link to the papers).
- Never mention a head start or how fast progress comes. No waitlist, early access, or streaks promised.
- Write "skill tree", never standalone "tree".
- Check page copy against `lifequest-content-design` (marketing register) and layout against `lifequest-ui-design` before shipping.
