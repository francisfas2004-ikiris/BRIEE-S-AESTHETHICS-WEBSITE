# Briee's Aesthetics — beginner setup guide

This is a static HTML, CSS and JavaScript storefront. It runs in a browser and is ready to deploy on Vercel. The existing cover-up flyer is preserved and used as the home-page cover image.

## Pages and files

- `index.html` — home, categories, featured styles, newsletter form
- `shop.html` — product search, filters and sorting
- `product.html` — product details, variants, cart and WhatsApp ordering
- `cart.html` — shopping bag and promo code
- `checkout.html` — delivery details and WhatsApp order handoff
- `about.html`, `contact.html` — store story and contact links
- `admin.html` — local-browser product editor and order viewer
- `config.js` — store phone, WhatsApp, name, color, hero, shipping and promo settings
- `data/products.js` — editable product catalog, 24 examples included
- `js/` — page behaviour, cart, checkout and local admin logic
- `styles.css` — responsive visual design
- `images/` — place your own product photos here

## Change phone number, store name, colors or hero image

Open `config.js` in a text editor. Update `storeName`, `phone`, `phoneLink`, and `whatsapp` together when the contact number changes. Set `accentColor` to any CSS color value. Change `heroText` and `heroImage` to update the home hero. `shippingFee` is the estimated shipping charge in Ghana cedis. Update `email` and social links to your real business accounts before publishing.

The original cover-up flyer file is in the repository root and is already configured as the hero image. Do not remove it unless you also replace `heroImage` in config and update the two image elements in the home/about pages.

## Change prices and products

The easiest beginner flow is `/admin.html` in your browser:

1. Open the owner editor and enter the password currently in `config.js`.
2. Add, edit, delete, or mark products sold out. Product changes are saved in **that browser only**.
3. Click **Export products.js** to download the updated catalog.
4. Replace `data/products.js` in this GitHub repository with the downloaded file and commit/push the change. Vercel deploys it, making the new catalog available to everyone.

You can also edit `data/products.js` directly. Instructions for adding/removing items and changing photos/prices are at the top of that file. Images can be stored in `images/` and referenced as `/images/filename.jpg`. The supplied sample products use Picsum images until replaced with your own.

Promo codes and shipping are configured in `config.js`. `BRIEE10` gives 10% off.

## Orders, admin password and important limitations

This project deliberately has no backend or database. Cart, wishlist, saved orders, and newsletter signups use localStorage and are private to the browser/device that created them. They are **not sent to an owner dashboard**. Checkout creates an order reference and builds the full order message in WhatsApp; the customer must tap **Send** to actually send it to the owner.

The admin password is in public browser JavaScript (`config.js`), so it is not secure authentication and must not be used to protect sensitive information. The owner editor is a convenience for making/exporting catalog changes, not a private hosted dashboard. For a genuinely private admin and centralized order records, add a backend/authentication provider before accepting online payments. This site does not collect card payments.

## Publish on Vercel

1. Push the project files to the connected GitHub repository and branch.
2. In Vercel, open the project and confirm the Git repository is connected.
3. Framework preset: **Other**. Build command: leave empty. Output directory: `.` (project root).
4. Deploy. Each later commit to the production branch triggers a new deployment; commits to other branches normally create preview deployments.
5. Open the Vercel deployment URL and test product browsing, phone links, cart, checkout-to-WhatsApp, and mobile layout.

No Netlify functions or backend is needed for this static version. Test the admin editor and export flow locally first. Use a simple local HTTP server or Vercel preview instead of opening the HTML file directly, since browser security can block local file requests.
