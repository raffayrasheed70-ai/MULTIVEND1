# MULTIVEND
Run: `npm install`, then `npm run dev`. Production: `npm run build && npm run preview`.
Hosting needs an SPA fallback to index.html.

Demo accounts (password `demo123`): customer@demo.com, seller@demo.com (Northline), admin@demo.com. Coupon: SAVE10.
Data persists in localStorage (key `mv2`; delete it to reset). Authentication is demo-only and not secure.

Product data and photos: DummyJSON demo dataset (hotlinked). Replace with licensed assets before commercial use. Not yet built: variants, newsletter, search suggestions, cart drawer, recently viewed, account settings, tracking timeline, store branding upload, admin category/coupon management and activity log.

Images: `npm run images` (runs before dev and build) saves photos to public/images. Their reuse licence is unconfirmed; replace before commercial use.
