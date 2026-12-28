# LOVE MUSEUM — Uzbek edition

Luxury storefront for a personalized romantic memory museum. This repository is the **first Uzbek-language edition**. Tajik and Russian editions should be prepared as separate customer-facing versions after this one is approved.

## Current release
- Responsive landing page and product presentation
- Three package tiers (Mini / Love / Premium)
- Order enquiry form that prepares a Telegram message
- No customer media is uploaded to this public website

## Important: media upload and privacy
Customers should ultimately upload their own photos, videos, music, and letter through a private order portal. **That secure upload feature is not implemented in this static release.** Do not add customer photos, videos, letters, passwords, API keys, or other private data to this public GitHub repository. Before accepting real customer files, connect private object storage (for example, a private Cloudflare R2 bucket) through an authenticated upload API, with per-order access controls, file type/size limits, and a deletion/retention policy.

## Configure enquiries
Edit `app.js` and replace `YOUR_TELEGRAM_USERNAME` with the business Telegram username (without needing the @ prefix). The current form sends text only; it does not upload files or process payments.

## Publish with GitHub Pages
1. Open repository Settings → Pages.
2. Select Deploy from a branch, branch `main`, folder `/ (root)`.
3. Save and wait for the published URL.

## Next build steps
1. Confirm the Uzbek copy and package pricing.
2. Build the private customer upload portal and protected admin dashboard.
3. Build the interactive 3D museum template that reads customer-provided content securely.
4. Duplicate and translate the approved product into separate Tajik and Russian editions.
5. Add payment confirmation and order status workflow only after a suitable payment provider is selected.
