# Google Merchant Center: setup for YADIMS Fabrics

The website is ready for Merchant Center. Two things outside the code decide
when it can actually show products on Google, so read them first.

## Before you start: two limits

1. **Cameroon is not yet a Merchant Center country.** Google's list of
   countries for free listings and Shopping ads has no Cameroon row, and XAF
   (FCFA) is not a listed currency
   (<https://support.google.com/merchants/answer/160637>). Products can be
   prepared and approved, but they will not show to shoppers in Cameroon until
   Google adds it. Check the list again from time to time.
2. **Merchant Center needs a public price.** Every product needs a price, and
   the fabric's page must show the same price. The shop agrees prices on
   WhatsApp, so prices are hidden by default. Showing them is the owner's
   decision.

## What the website already does

| Piece | Where |
| --- | --- |
| Product feed (all active fabrics with photos, built from the live catalogue) | `https://www.yadimsfabrics.com/feeds/google-merchant.xml` |
| Price switch: shows prices on fabric pages, shop cards, structured data and the feed, all together | `NEXT_PUBLIC_SHOW_PRICES` |
| Price per yard entered in the admin | Admin → Fabrics → a fabric → **Price per unit (FCFA)** |
| Product structured data on every fabric page | already live; gains the price when the switch is on |
| Shipping, returns, privacy, terms and contact pages Merchant Center checks | `/shipping-policy`, `/return-policy`, `/privacy-policy`, `/terms`, `/contact` |

Each feed item has: id (SKU, or the product id), title, description, link,
main and extra images, availability, condition (new), brand (YADIMS Fabrics),
`identifier_exists: no` (fabric has no barcode), Google product category
(Textiles > Fabric), product type, colour, material, and, when prices are
on, the price per yard with unit pricing. Pre-order fabrics are left out,
because Merchant Center needs an exact arrival date for those.

## Step by step

### 1. Enter the prices (owner, in the admin)

Admin → **Fabrics** → open each fabric → **Price per unit (FCFA)**: the price
for one yard (or one metre, piece...). Save. A fabric with price 0 is never
shown with a price.

### 2. Switch prices on (only when the owner agrees)

Vercel → the project → **Settings → Environment Variables** → add
`NEXT_PUBLIC_SHOW_PRICES` = `true` for all environments → **Deployments** →
**Redeploy** the latest. Prices then appear on the site and in the feed at
the same time.

To hide them again: set it to `false` and redeploy.

### 3. Create the Merchant Center account

1. <https://merchants.google.com> → sign in with the same Google account as
   Search Console.
2. Business name **YADIMS Fabrics & Seams**, address as on the website, and
   website `https://www.yadimsfabrics.com`.
3. **Verify and claim the website.** Because the site is already verified in
   Search Console with the same account, Merchant Center can usually claim it
   in one click.
4. Business info → add the **contact phone** and **customer service** details.

### 4. Shipping and returns (Merchant Center → Settings)

- **Shipping:** create a service for each country you target, with delivery
  times matching the shipping policy and the delivery charge. Merchant Center
  needs a cost (it can be a flat amount or "free").
- **Returns:** link `https://www.yadimsfabrics.com/return-policy`. Cut lengths
  are not returnable unless faulty; faults must be reported within 7 days;
  full uncut pieces within 14 days.

### 5. Add the feed

Merchant Center → **Products → Add products → From a file** → **Enter a link
to your file** →
`https://www.yadimsfabrics.com/feeds/google-merchant.xml` → fetch **daily**.
New fabrics added in the admin are picked up at the next fetch.

### 6. Fix what Merchant Center reports

Products → **Needs attention** lists each problem. Expect:

- **Missing price:** prices are still switched off, or that fabric's price is 0.
- **Country not supported:** Cameroon is not on Google's list yet (see above).
- **Image too small:** upload photos at least 800 px on the short side.

## Selling to customers abroad

Merchant Center does support countries such as France, the United Kingdom
and the United States. To target them, the site would need prices shown in
that country's currency and a delivery cost to that country. Ask if you want
this built.
