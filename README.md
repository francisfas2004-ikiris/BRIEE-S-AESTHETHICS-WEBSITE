# BRIEE'S AESTHETICS

A Netlify-hosted storefront with a separate Decap CMS product dashboard and Paystack checkout in Ghana cedis.

## Product dashboard and alternate admin access

- Dashboard: open `https://lustrous-halva-7eafd3.netlify.app/admin/` directly (it is separate from the storefront).
- In Netlify, enable **Identity** and **Git Gateway** for this site, invite the administrator by email, and have them sign in at `/admin/`. Do not enable open public registration for an admin dashboard.
- If the CMS sign-in is unavailable, an authorized GitHub collaborator can sign in to GitHub and edit `data/products.json` in the repository directly. Changes published to the deployment update the storefront catalogue. The Netlify Identity login and the GitHub repository login are separate accounts.
- Product photos added through the dashboard are stored in `assets/uploads`. Prices must be numeric (for example `125.00`) and are presented as GHS.

## Enable Ghana cedi payments

1. Create/activate the merchant account in Paystack and confirm GHS is enabled for it.
2. In Netlify site settings, add `PAYSTACK_SECRET_KEY` as an environment variable for the deploy and Functions runtime. Use the live secret only for live payments; use a test secret while testing. Never place the secret key in browser code or commit it to Git.
3. Redeploy after setting the variable. The server function reads product prices from `data/products.json` and computes the charge itself; the browser cannot set a different price.
4. Test with Paystack's test environment before accepting live payments. A valid product price is required: products still marked “Add price” cannot be checked out until updated in the admin dashboard.

The site initializes and verifies transactions server-side, charges in `GHS`, and sends amounts in pesewas. The storefront is not a full order-management or fulfillment system; confirm the Paystack transaction in the merchant dashboard before fulfilling any order.
