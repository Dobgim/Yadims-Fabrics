# Getting YADIMS Fabrics indexed and ranking on Google

The website already does its part: every page has a keyword title and
description, a canonical link, share images, structured data (store, website,
product, breadcrumb, FAQ), descriptive image alt text, and an image sitemap at
**https://www.yadimsfabrics.com/sitemap.xml**.

Google will not index a new site quickly until someone tells it the site
exists. These steps are done once, in Google's and Bing's dashboards, by the
site owner.

## 1. Google Search Console — verify the site (10 minutes)

1. Go to <https://search.google.com/search-console> and sign in with the shop's
   Google account.
2. **Add property** → choose **Domain** and enter `yadimsfabrics.com`.
   Google shows a TXT record; add it at the domain registrar (DNS settings).
   This is the best option because it covers www and non-www together.
   - *Easier alternative:* choose **URL prefix** →
     `https://www.yadimsfabrics.com` → **HTML tag**. Copy only the code inside
     `content="..."`, then in **Vercel → Project → Settings → Environment
     Variables** add `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` = that code and
     redeploy. Then press **Verify**.

## 2. Submit the sitemap

In Search Console → **Sitemaps** → enter `sitemap.xml` → **Submit**.
Status should read "Success" with the number of pages discovered.

## 3. Ask Google to index the main pages now

In Search Console, paste each URL into the top search bar (**URL inspection**)
and press **Request indexing**. Start with:

- https://www.yadimsfabrics.com
- https://www.yadimsfabrics.com/shop
- https://www.yadimsfabrics.com/collections
- https://www.yadimsfabrics.com/contact
- https://www.yadimsfabrics.com/services
- the best-selling fabric pages

There is a daily limit of about 10 requests; the sitemap covers the rest.
Indexing usually takes a few days to two weeks.

## 4. Bing (also powers Yahoo and DuckDuckGo results)

<https://www.bing.com/webmasters> → **Import from Google Search Console**
(one click once step 1 is done). Or use the meta-tag method with
`NEXT_PUBLIC_BING_SITE_VERIFICATION`.

## 5. Google Business Profile — the biggest win for "fabric shop Yaoundé"

Searches like "fabric store near me" or "lace Yaoundé" show the map pack
**above** normal results. Only a Business Profile gets you there.

1. <https://business.google.com> → add **YADIMS Fabrics & Seams**.
2. Category: **Fabric store** (add *Bridal shop* / *Textile wholesaler* as
   secondary).
3. Address: Tam-Tam, opposite Bali Hotel, Yaoundé. Hours exactly as on the
   website. Phone +237 677 69 39 01. Website https://www.yadimsfabrics.com.
4. Upload 10+ real photos of the shop and fabrics, then post new arrivals
   weekly.
5. Ask every happy customer for a Google review. Reviews are the strongest
   local ranking factor.

## 6. Ongoing habits that move rankings

- **Product names and descriptions** (admin → Fabrics): say what the cloth is
  and what it is for — e.g. "Wine beaded French lace for bridal and
  engagement gowns". Each fabric page's Google title and description are built
  from these.
- **Image file names**: before uploading, rename photos from `IMG_2041.jpg`
  to `wine-beaded-french-lace-yaounde.jpg`.
- **Links in**: put the website link on Instagram, Facebook, TikTok and
  WhatsApp Business profiles, and ask tailors / wedding planners you work
  with to link to it.
- **Check Search Console monthly**: *Pages* shows anything not indexed and
  why; *Performance* shows which searches bring visitors.

No one can honestly guarantee position #1 on Google, but these steps are what
gets a local shop to the top of local results.
