# Design Notes & Trade-offs — Day 16 Task 2

- **Accessibility:** Skip-to-content link, `role="tablist"` with keyboard navigation (`ArrowLeft`/`ArrowRight`/`Home`/`End`), `aria-live="polite"` status updates, and WCAG AA contrast ratios verified via unit tests.
- **20,000-Record Trade-off:** Filters 20,000 SKUs in a single pass while capping DOM output to 24 cards.
- **Security:** `server.js` normalizes paths and sets `X-Content-Type-Options: nosniff` and `X-Frame-Options: DENY`.
