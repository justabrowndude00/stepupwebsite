# StepUp donations on Vercel

Deploy this directory at the project root using the Other framework preset, with no build command or output-directory override. The HTML, CSS, scripts and assets serve the homepage. Vercel runs api/donations.js as a Node function. The standalone HTML opened from disk carries the selected amount to the public donation form. Deploy the full project including api/donations.js to accept payments.

## Test setup

1. Rotate the test secret shared in chat in the Stripe Dashboard. In the Vercel environment settings, set STRIPE_SECRET_KEY to the replacement. Use the server-only environment setting. Hosted Checkout does not require a publishable key in the browser.
2. Set SITE_URL to the exact origin used by donors, for example https://www.stepuphealth.ca. For a staging deployment, use its HTTPS origin and a test secret. Redirect alternative production domains to the configured domain.
3. Optionally create one “StepUp mobility aid donation” product in Stripe and set STRIPE_PRODUCT_ID to its ID for cleaner reporting. Without this, Checkout creates inline products. Enable card payments and configure StepUp branding, support email and payment receipts in Stripe. Monthly gifts use Stripe Billing. The team can cancel a donor’s subscription from the Dashboard on request.
4. Redeploy after setting variables. From the hosted homepage, test preset and custom gifts, both frequencies, cancellation, declining a payment and retrying. Use Stripe test payment details. Check the gift amount and currency in the Dashboard and verify the monthly subscription and its cancellation in test mode.
5. Before accepting money, activate the Stripe account, configure payouts and live branding, set a live server secret (and corresponding live product ID if used), and redeploy. Configure a host-level rate limit for POST /api/donations. Keep staging in test mode.

## Payment handling

The server validates integer CAD cents and frequency, fixes the return origin, and uses a Stripe idempotency key for retries. Stripe hosts the donor and payment fields. The return page retrieves the session server-side before displaying a paid confirmation. Stripe's Dashboard is the donation ledger, including payments completed by people who close their browser before returning. Stripe payment receipts are acknowledgements of payment. This integration does not issue charitable tax receipts.

If StepUp later needs automatic local bookkeeping, add a signed Stripe webhook with durable event deduplication for one-time gifts, paid monthly invoices and refunds before relying on local balances.
