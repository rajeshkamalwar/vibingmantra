# Vibing Mantra Commerce Backend

## Production architecture

- Storefront: React, TypeScript, and Vite in `public_html`.
- Commerce API: PHP 8.3 in `public_html/api`.
- Admin: server-rendered PHP at `/admin/`.
- Database: SQLite at `private/vibingmantra.sqlite`, outside the web root.
- Private application code and password hash: `private/app` and `private/admin.json`.

The Hostinger account does not provide Node.js, a persistent process manager, or PostgreSQL, so the local Medusa scaffold is not used in production.

## Commerce behavior

- Twelve products are seeded on first database access.
- Admin controls price, stock, active status, and order status.
- Checkout accepts an Indian delivery address and cash on delivery.
- Prices, availability, shipping, and totals are recalculated by the server.
- Shipping is INR 99 below INR 1499 and free from INR 1499.
- Gift wrapping costs INR 149.
- Inventory is decremented in the order transaction and restored when an order is cancelled.

## Security boundaries

- The API uses parameterized SQL and validates all checkout fields.
- The database, password hash, and backend source are outside `public_html`.
- Admin sessions use secure, HTTP-only, SameSite cookies and CSRF tokens.
- Admin login locks for 15 minutes after five failed attempts in one session.
- Admin output is HTML-escaped and protected by CSP/frame/security headers.
- No card data or payment credentials are collected; payment is COD only.

## Verification

```powershell
php -d zend.assertions=1 -d assert.exception=1 server\tests\backend_test.php
npm test
npm run lint
npm run build
```

Production health endpoint: `https://vibingmantra.com/api/health`
