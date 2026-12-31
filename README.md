# RobRunCheats — robruncheats.xyz

A **ROB RUN only** cheat store, rebuilt as an independent **Next.js 15 (App Router)**, **React 19** and **TypeScript** website.

The design, layout, typography, animations and front-end interactions are a close 1:1 recreation of the public Disconnect Cheats store theme, renamed to **robruncheats.xyz** and reduced to the **ROB RUN External** product. All other games (Rust, WARDOGS, Fortnite, HWID spoofer) were removed: their product pages, status entries, reviews, quotes, guides, menu/footer links, images and redirects are gone.

![Home page](docs/screenshot-home.png)

## Quick start

```bash
npm install
npm run dev
# open http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

The project deploys to Vercel without extra configuration (framework preset: Next.js).

## Routes

| Route | Page |
| --- | --- |
| `/` | Home: hero with video, stats band, featured product carousel, ROB RUN game logo strip, "Fast access" tiles (with "Available only" switch), reviews carousel, CTA band with lazy video, footer |
| `/products`, `/store` | Catalogue with product filter pills and "Why RobRunCheats" tiles — only **ROB RUN External** |
| `/products/rob-run-external-cheat` | Product detail: hero + pricing plans + quantity, gallery with lightbox, technical details, feature cards with "+N more" toggle, reviews slider, CTA |
| `/status` | Status board (Status / Updates tabs, 30-day uptime bars, incident tooltip, updates timeline, copy-link) — ROB RUN External only |
| `/reviews` | ROB RUN customer reviews: rating summary, breakdown bars, "would recommend" ring, rating / product / sort filters synced to the URL, pager |
| `/cart` | Client-side cart with quantity stepper, remove, subtotal and order summary |
| `/checkout` | Litecoin payment page: LTC amount, address, QR code, auto payment detection and download |
| `/blogs` | Guide hub with search, game chips and 33 ROB RUN guide cards |
| `/terms-of-service` | Legal copy |

Removed product URLs (`/products/rust-external`, `/products/wardogs-external`, `/products/rust-internal`, `/products/fortnite-external`, `/products/reported-hwid-spoofer`) and their old landing URLs now return **404**. The ROB RUN legacy URL `/rob-run-cheats-hacks-aimbot-esp-wallhacks` still redirects to `/products/rob-run-external-cheat`.

## What is real and what is not connected

Everything visible works as a front end. Backend systems are intentionally **not** faked:

- **Cart** — stored in `localStorage`; add / remove / quantity / subtotal work across pages.
- **Purchase now** — adds the chosen plan to the cart and opens `/checkout`.
- **Checkout / payments** — real Litecoin payment flow, no backend. `/checkout` converts the cart total to LTC with the CoinGecko rate, adds one unique 0.0001 LTC digit, and shows the address `LcevkLA4Egnfj5keLvaph4PdMghk6tVe2B` with a QR code. The browser polls the public Esplora API (`litecoinspace.org/api`) every 10 seconds. When a new transaction pays the order amount to the address, the page unlocks and downloads `RR (1).exe` straight from its raw GitHub URL (`raw.githubusercontent.com/...`, no redirect to github.com).
  - Limits: detection runs in the browser and there is no server check, so a technical user can bypass the page. The address is shared, so other payments to it are also checked; the unique amount keeps orders apart. Confirmation time depends on the Litecoin network (usually a few minutes). A paid order is remembered in `localStorage` on that browser.
- **Payments** — Litecoin (LTC) only. The footer shows the Litecoin logo; no other payment methods are listed.
- **Live "online" counter** — static value (447) from the reference snapshot.
- **Product video** — the "Watch gameplay" button opens the same YouTube embed id as the reference site.
- **No account, sign-in, support or Discord links** — those pages and buttons were removed.

### Environment variables

Copy `.env.example` to `.env.local` and set what you need. All are optional.

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://robruncheats.xyz` | Canonical site URL used for metadata |
| `NEXT_PUBLIC_API_BASE_URL` | — | Reserved for your own backend when you connect accounts or checkout |

## Project structure

```
public/
  fonts/            Geist, Geist Mono, Barlow Condensed, Font Awesome (local woff2)
  images/           logo, ROB RUN game logo, ROB RUN product art + screenshots, auth banner, payment icons
  videos/           hero and CTA background videos
src/
  app/              routes (App Router), global styles
    base.css        neutral reset + small base rules the theme builds on
    theme.css       complete theme stylesheet (same class names as the original store theme)
    globals.css     imports base + theme
  components/       Header, Footer, CartProvider, product, cart, auth, status, reviews pieces
  data/             products.json (ROB RUN only), status updates, reviews, guides
  lib/products.ts   typed access to product data
```

### Styling

The original store is not built on Tailwind; it uses a large hand-written CSS design system with custom properties (`--bg`, `--panel`, `--accent`, `--font`, …). To stay visually faithful, this project uses the same approach: plain CSS with the same class names and breakpoints, imported once in `src/app/globals.css`.

### Data

`src/data/products.json` holds the **ROB RUN External** content (plans, prices, screenshots, technical details, feature groups and their items, reviews). `src/lib/products.ts` adds typed display metadata (rating, review count, "from" price, category, status), and `productOrder` lists the single product.

Other data files were filtered to ROB RUN only:

- `src/data/status.ts` — 1 status product, 2 ROB RUN updates.
- `src/data/siteReviews.ts` — 38 ROB RUN reviews, 5 ROB RUN product options, summary figures scaled to the ROB RUN total (343 reviews, 4.8 average, 93% recommend).
- `src/data/reviews.ts` — 4 ROB RUN home quotes.
- `src/data/blogs.ts` — 33 ROB RUN guides (hrefs point to `https://robruncheats.xyz/blogs/...`).

## Assets and attribution

- Product artwork, payment icons, the logo mark, fonts and background videos come from the public reference site and are reused for visual fidelity. **If you publish this project, replace them with assets you are licensed to use.**
- Fonts: Geist / Geist Mono (Vercel, SIL OFL), Barlow Condensed (SIL OFL), Font Awesome 4.7 (SIL OFL / CC BY 4.0).
- `src/app/theme.css` mirrors the reference theme stylesheet so that spacing, color and shadows match.
- Code in `src/` (components, routes, data layer) is original to this recreation.

## Checks performed

- `npx tsc --noEmit` passes.
- `npm run build` passes.
- All routes above return HTTP 200; removed product/landing URLs return 404.
- Served HTML of every route contains no old brand name and no other game names (the only remaining "untrusted" is a normal English word in a guide description).
- Browser checks: home, products, product detail, cart, status, reviews, checkout.
