# RSM Bridal Collections

Next.js 15 storefront and admin panel using Prisma + Neon PostgreSQL and Razorpay.

## Included in this update
- Product inventory with delete confirmation; products referenced by orders are archived to preserve order history.
- Multiple product photos uploaded directly through Cloudinary (unsigned upload preset).
- Coming Soon products that are displayed but cannot be purchased.
- Customer product likes and monthly most-liked analytics.
- Monthly best-seller ranking based on paid order item quantities.
- Admin-managed delivery PIN codes and per-PIN delivery charges.
- Configurable platform charge; checkout validates the delivery PIN and computes fees on the server.
- Customer dress request form and admin request status management.
- Shop settings for name, address, phone numbers, WhatsApp, homepage copy/banner, about text, timings and social links.

## Important before deploying
1. Back up your Neon database before changing the schema.
2. Keep your existing Netlify environment variables. Do not replace DATABASE_URL, SESSION_SECRET or Razorpay keys with the examples.
3. This version uses PostgreSQL. The original ZIP schema was configured for SQLite; this update is configured for Neon PostgreSQL.
4. Set `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` and `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` in Netlify and locally. Create an unsigned image upload preset in Cloudinary. Never add the Cloudinary API secret to a `NEXT_PUBLIC_` variable.
5. Install dependencies and apply the additive schema update:
   ```bash
   npm install
   npx prisma generate
   npx prisma db push
   npm run build
   ```
6. Do not run `npm run db:seed` as part of deployment. The seed script updates the admin password from environment variables.
7. Push the updated files to the same GitHub repository connected to Netlify. Keep the existing Netlify site and its environment variables.

## Notes
- The default WhatsApp number in the settings is `916281326144` based on the contact link in the source project. Confirm/change it in Admin → Shop settings before publishing.
- Delivery starts as unavailable until you add enabled PIN codes under Admin → Delivery & fees.
- Platform charge is in rupees in the admin screen and is stored in paise.
- Payment verification decrements stock only after a valid Razorpay signature.
