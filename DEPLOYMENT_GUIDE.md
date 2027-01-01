# RSM Bridal Collections — update and deployment

## Before changing anything
- Download a backup of your current project/repository.
- In Neon, create a database backup/branch before applying the new schema.
- Do not delete your current GitHub repository or Netlify site.

## Important database note
The ZIP you supplied had `provider = "sqlite"` in `prisma/schema.prisma`. This updated version is configured for PostgreSQL because you previously set up Neon. Changing a Prisma provider does **not** migrate records from an existing SQLite database. If you already entered products/orders into a SQLite database, stop before `prisma db push` and export/migrate those records first. If the live app is already using Neon and contains data, back up Neon first; this update adds fields and tables using defaults.

## Local update on your laptop
1. Download and extract this ZIP.
2. Open your existing `rsm-bridal-collections` project folder in VS Code.
3. Copy the files from the extracted folder into the existing project folder and choose **Replace** when asked. Do not delete your `.env` file or `.git` folder.
4. Open the terminal in the project folder (VS Code: **Terminal → New Terminal**).
5. Confirm `.env` contains your existing Neon `DATABASE_URL`, `SESSION_SECRET`, and Razorpay values. Do not copy the example secrets from `.env.example`.
6. Add these Cloudinary variables to `.env`:
   ```env
   NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
   NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="your-unsigned-upload-preset"
   ```
7. Run these commands one at a time:
   ```bash
   npm install
   npx prisma generate
   npx prisma db push
   npm run build
   ```
8. If the build succeeds, run `npm run dev` and test the shop, admin login, product creation, delivery PIN validation, and checkout before deploying.

## Netlify
1. Open the existing Netlify site connected to your current GitHub repository.
2. Go to **Site configuration → Environment variables**.
3. Keep all current variables. Add `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` and `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`.
4. Push the updated files to the same GitHub repository. Netlify should deploy automatically.
5. Check the deploy log. Do not change the publish directory to `public` or `out`; keep the Next.js build configuration.

## First admin setup after deployment
- Open `/admin` and sign in using your existing admin credentials.
- In **Shop settings**, verify the phone numbers and WhatsApp number. The default WhatsApp value was taken from the source project's existing WhatsApp link; change it if it is not the correct number.
- In **Delivery & fees**, add each supported PIN code and its delivery charge. Until a PIN code is added and enabled, checkout will reject that delivery address.
- Set the platform fee. Both fees are displayed to the customer and calculated again on the server.
- Add products and upload photos. Cloudinary must be configured for direct photo upload.
- Use **Dress requests** to review customer requests and update their status.

Do not run `npm run db:seed` during an update; that seed script can reset the admin password from environment variables.
