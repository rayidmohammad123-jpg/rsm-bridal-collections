# RSM Bridal Collections — custom store

A Next.js + Prisma + SQLite starter with a customer storefront, cart, Razorpay online checkout, and password-protected admin dashboard.

## Included
- Storefront, category filtering, product detail pages, cart and checkout
- Razorpay order creation and server-side signature verification
- Admin login, dashboard, product creation, stock editing, visibility toggle
- Order list and status management
- Homepage headline and subheading editor
- Mobile responsive layout

## Setup
1. Install Node.js 20.9+.
2. Copy `.env.example` to `.env`.
3. Set a long random `SESSION_SECRET`, a private admin email/password, and Razorpay test/live credentials.
4. Run:
   ```bash
   npm install
   npx prisma generate
   npm run db:push
   npm run db:seed
   npm run dev
   ```
5. Open `http://localhost:3000`. Admin: `http://localhost:3000/admin/login`.

## Razorpay
- Start with Razorpay Test Mode. Set `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `NEXT_PUBLIC_RAZORPAY_KEY_ID`.
- Use the same key pair from your Razorpay account. Never put the secret key in browser code or commit `.env`.
- Before live launch, complete Razorpay account activation/KYC and configure webhook monitoring for payment events. This starter verifies the checkout signature server-side.

## Before public launch — important
- Replace `public/shop-banner.webp` with the shop's own banner and upload actual product images.
- Update the sample admin credentials and keep `.env` private.
- Deploy to a Node-compatible host and use managed PostgreSQL for production rather than SQLite.
- Configure backups, HTTPS, shipping/returns/privacy policies, GST/invoice requirements, and transactional email/SMS/WhatsApp notifications.
- Add rate limiting, CSRF/origin protections, audit logs, image uploads (S3/Cloudinary), and payment webhook reconciliation before accepting live customer traffic.
- The current admin homepage editor changes headline/subheading. The hero image URL is stored but replacing the banner file is a deployment task in this starter.
- Online checkout only. No COD flow is included.
- Prices are stored as paise; enter rupee amounts in admin.

This is a working foundation, not a hosted production service. You still need your own domain, hosting, Razorpay account and environment secrets.
