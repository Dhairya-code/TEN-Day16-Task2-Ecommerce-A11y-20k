# Day 16 · Task 2 — E-commerce Product Catalogue (Web Accessibility a11y, 20,000 Records)

Production-ready **NovaCart Accessible 20K** catalogue with skip-to-content link, `aria-labels`, keyboard-navigable tabs (`ArrowLeft`/`ArrowRight`/`Home`/`End`), and WCAG AA contrast over **20,000 product records**.

## Run in One Command
```bash
npm start
```
Then open `http://localhost:3020`.

## Measured 20,000-Record Performance
- **Test Suite (`npm test`, 3 tests):** `1,696.04 ms`
- **20,000-Record Generation:** `23.77 ms`

## Trade-offs & Security
- **Trade-off:** Filters 20,000 SKUs in a single pass while capping DOM output to 24 cards.
- **Security:** `server.js` normalizes paths and sets `X-Content-Type-Options: nosniff` and `X-Frame-Options: DENY`.
