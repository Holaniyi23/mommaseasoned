# Momma Seasoned — Catering Website

A complete, mobile-responsive 5-page business website for **Momma Seasoned** homemade catering.

> Great Food. Made Fresh. Served with Love.

## Pages

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Hero, featured dishes, occasions, why-choose, gallery preview, custom catering, testimonials placeholder |
| About Us | `about.html` | Brand story, passion, values, why customers trust Momma Seasoned |
| Services & Menu | `services.html` | 9 catering service cards + featured menu (Smothered Sausage, Mac & Cheese, Collard Greens, Peach Cobbler) |
| Gallery | `gallery.html` | Masonry photo gallery with click-to-expand lightbox (keyboard + touch supported) |
| Book Now | `booking.html` | Booking form → prefilled WhatsApp message, plus a general inquiry form (WhatsApp fallback) |

## Run locally

No dependencies to install (the local machine could not reach the npm registry, so the site is intentionally zero-build):

```bash
npm start        # or: node server.js
```

Then open <http://localhost:5173>. Clean URLs work locally: `/about`, `/services`, `/gallery`, `/booking`.

**Deploy anywhere static:** upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, cPanel…). No build step required. `index.html` is the entry page.

## WhatsApp booking (the main conversion path)

- Phone/WhatsApp: **+1 262-880-1470** → `https://wa.me/12628801470`
- The booking form validates required fields, then opens WhatsApp with a fully formatted, URL-encoded message containing name, phone, email, event type, date, guest count, services, menu preferences and special requests.
- A live **message preview** on the form shows exactly what will be sent.
- A floating WhatsApp button appears on every page; hero, dish cards, service cards and footer all link into WhatsApp.
- The form sends an *inquiry* — Momma Seasoned confirms availability personally. This is stated honestly on the page.

## Owner's guide — editing the site

**Everything editable lives in one file: `assets/js/config.js`**

- **Phone number:** change `whatsappNumber` (digits only) and `phoneDisplay`.
- **Social links:** edit `SITE.socials` (Facebook `@MelissaGister`, Instagram `@Mommasasoned2.0`, TikTok `@Mommasasoned.2.0`, Snapchat `@Mommasasoned`). Verify the exact URLs as profiles are confirmed.
- **Menu dishes:** copy an entry in `MENU_ITEMS`, change name/description/image/tag — it appears on Home + Services automatically. No prices are shown.
- **Services:** edit `SERVICES` (also fills the booking dropdown and footer links).
- **Gallery photos:** edit `GALLERY_ITEMS`.
- **Real business photos:** drop files into `assets/img/` (create the folder) and use e.g. `"assets/img/mac-and-cheese.jpg"` as the `image` value. Current photos are clearly-labeled presentation images from Unsplash, ready to be swapped for real Momma Seasoned photography; nothing is presented as a customer event photo.

**Testimonials:** the Home page has an honest placeholder layout ("Coming Soon") — no reviews were fabricated. Replace the three placeholder cards in `index.html` with real customer quotes (with permission) when available.

## Brand identity

Colors from the flyer: Warm Cream `#FFF0D8`, Tomato Red `#B82025`, Burgundy `#741719`, Rich Black `#171311`, Gold `#E9A52B`.
Type: Playfair Display (headlines), Dancing Script (accents), Oswald (labels/CTAs), DM Sans (body).

## Structure

```
index.html  about.html  services.html  gallery.html  booking.html  404.html
assets/
  css/styles.css        Full design system (responsive, reduced-motion aware)
  js/config.js          ★ Owner-editable: contacts, socials, menu, services, gallery
  js/chrome.js          Header / footer / floating WhatsApp button
  js/cards.js           Dish, service & gallery card renderers
  js/home.js  services.js  gallery.js  booking.js  page-init.js  main.js
  js/utils.js           WhatsApp message builders (pure, testable)
  js/icons.js           Inline SVG icon set
server.js               Zero-dependency local server (node server.js)
favicon.svg
```
