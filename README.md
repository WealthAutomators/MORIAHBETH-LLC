# MORIAHBETH LLC

Soft modern boutique marketplace storefront built on the shared ecommerce engine.

## Brand

- Company: MORIAHBETH LLC
- Aesthetic: Soft modern / art-directed boutique marketplace
- Palette: Deep Plum `#302A35`, Dusty Mauve `#C6A6B8`, Muted Coral `#D9826B`, Soft Sand `#F7F4F1`

## Development

```bash
npm install
npm run dev
```

## Key data files

| Purpose | File |
| --- | --- |
| Company / brand | `data/company.ts` |
| Homepage content | `data/homepage.ts` |
| Navigation / footer | `data/navigation.ts` |
| Products | `data/products.ts` |
| Categories | `data/categories.ts` |
| Testimonials | `data/testimonials.ts` |
| Policies | `data/policies.ts` |
| Theme tokens | `styles/theme.ts`, `app/globals.css` |

## Notes

- Login, checkout, and payment remain demo-only.
- No business email or address is currently provided — contact details are intentionally omitted from the UI.
- Product imagery can be refreshed with `node scripts/download-moriahbeth-images.mjs` (Unsplash CDN, no API key in repo).
