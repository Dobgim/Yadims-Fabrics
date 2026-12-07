# YADIMS Fabrics: getting found on Google, Bing and Maps

Everything the website itself can do is already built in: keyword titles and
descriptions on every page, one page per region of Cameroon, a Christmas page,
structured data (store, products, FAQs, breadcrumbs, delivery service areas),
image alt text, an XML sitemap with images, and IndexNow for Bing.

What is left has to be done by the shop owner, in Google's and Bing's own
dashboards, because those accounts belong to the business. Work down this list
in order; the first five steps matter most.

**Business details to use everywhere, written exactly the same each time**
(search engines match these letter for letter):

```
Name:     YADIMS Fabrics & Seams
Address:  Tam-Tam, Opposite Bali Hotel, Yaoundé, Centre, Cameroon
Phone:    +237 677 69 39 01
Website:  https://www.yadimsfabrics.com
Hours:    Monday to Friday 8:00 to 18:30, Saturday 8:00 to 19:00, Sunday closed
```

---

## 1. Google Search Console (today, about 20 minutes)

1. Open <https://search.google.com/search-console> with the shop's Google
   account.
2. **Add property** → **URL prefix** → `https://www.yadimsfabrics.com`
   → choose **HTML tag**. Copy only the code inside `content="..."`.
3. In **Vercel → Project → Settings → Environment Variables** add
   `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` = that code. Redeploy, then press
   **Verify** in Search Console.
4. **Sitemaps** (left menu) → enter `sitemap.xml` → **Submit**.
   It should say *Success* and about 40 pages discovered.
5. **URL inspection** (search bar at the top): paste each URL below, wait,
   then press **Request indexing**. Google allows about 10 a day, so do them in
   this order over four days:

   **Day 1**
   - https://www.yadimsfabrics.com
   - https://www.yadimsfabrics.com/christmas
   - https://www.yadimsfabrics.com/cameroon/yaounde
   - https://www.yadimsfabrics.com/cameroon/douala
   - https://www.yadimsfabrics.com/shop
   - https://www.yadimsfabrics.com/gallery
   - https://www.yadimsfabrics.com/cameroon
   - https://www.yadimsfabrics.com/cameroon/bamenda
   - https://www.yadimsfabrics.com/cameroon/buea
   - https://www.yadimsfabrics.com/cameroon/bafoussam

   **Day 2**
   - https://www.yadimsfabrics.com/cameroon/garoua
   - https://www.yadimsfabrics.com/cameroon/maroua
   - https://www.yadimsfabrics.com/cameroon/ngaoundere
   - https://www.yadimsfabrics.com/cameroon/bertoua
   - https://www.yadimsfabrics.com/cameroon/ebolowa
   - https://www.yadimsfabrics.com/services
   - https://www.yadimsfabrics.com/collections
   - https://www.yadimsfabrics.com/contact
   - https://www.yadimsfabrics.com/about
   - https://www.yadimsfabrics.com/faqs

   **Day 3 and after:** each fabric page (`/shop/...`) and collection page
   (`/collections/...`). Search Console → **Sitemaps** → click `sitemap.xml`
   → **See page indexing** lists every one.
6. Come back weekly: **Pages** shows anything not indexed and why;
   **Performance** shows the searches that bring visitors and which towns
   they come from.

## 2. Bing Webmaster Tools and IndexNow (10 minutes)

Bing results also feed Yahoo, DuckDuckGo, Ecosia and several AI search tools.

1. <https://www.bing.com/webmasters> → sign in → **Import from Google Search
   Console** (one click once step 1 is done).
2. After every deploy that adds or changes pages, run from the project folder:

   ```
   npm run indexnow
   ```

   It tells Bing and the other IndexNow engines about every page in the
   sitemap at once; they usually crawl within hours. The key file
   `public/81eeb65b081e6b7aada8573ec889109b.txt` proves the site is ours,
   so do not delete it.

## 3. Google Business Profile: the biggest win for local searches

Searches like "fabric shop near me", "lace Yaoundé" or "tissu Bastos" show a
map with three shops **above** every website. Only a Business Profile can
appear there.

1. <https://business.google.com> → **Add your business**.
2. Fill it in exactly:
   - **Name:** YADIMS Fabrics & Seams (nothing added, no keywords)
   - **Primary category:** Fabric store
   - **More categories:** Bridal shop, Textile merchant, Wholesaler
   - **Address:** as above. Drag the map pin onto the shop door, opposite
     Bali Hotel.
   - **Service area:** add Yaoundé, Douala, Buea, Bamenda, Bafoussam,
     Ngaoundéré, Garoua, Maroua, Bertoua, Ebolowa
   - **Hours, phone, website:** as above. Website link:
     `https://www.yadimsfabrics.com/cameroon/yaounde`
   - **WhatsApp:** if the profile offers a WhatsApp contact or chat link,
     add +237 677 69 39 01
3. **Description** (paste this):

   > YADIMS Fabrics & Seams is a family fabric shop at Tam-Tam, opposite Bali
   > Hotel, Yaoundé. We sell luxury lace, beaded bridal lace, French and
   > sequin lace, brocade and aso-ebi for weddings, traditional marriages,
   > church events and the festive season. Order on WhatsApp: we send photos
   > and video of the real fabric, agree the price, and deliver the same day
   > anywhere in Yaoundé, the next day in Douala, and in 2 to 4 days to every
   > region of Cameroon. Matching dye lots for family and group orders.
   > Boutique de tissus à Yaoundé : dentelle, brocart, tissus de mariage.

4. **Products:** add each fabric from the website with its photo and a link
   to its page.
5. **Services:** Fabric sales; Wholesale fabric supply; Aso-ebi and group
   orders; Bridal fabric; Fashion consultation; Delivery across Cameroon.
6. **Photos:** at least 15 real ones: the shop front (so people recognise
   it), inside, the lace wall, close-ups of fabric, finished outfits. Add 3
   new photos every week.
7. **Posts:** one a week. Now: "Christmas fabrics: order by 17 December for
   delivery anywhere in Cameroon" with a photo and the link
   `https://www.yadimsfabrics.com/christmas`.
8. **Reviews:** the strongest local ranking signal. After every sale, send
   the customer the review link (Profile → **Ask for reviews**) on WhatsApp.
   Reply to every review. Aim for 20 before the end of January. Never buy
   reviews or write them yourself; Google removes them and can suspend the
   profile.
9. Google sends a verification code (video call, phone or post). The
   profile appears on Maps only after verification, so start today.

## 4. The same details everywhere else (citations)

Each listing that shows the name, address and phone exactly as above
confirms to Google that the shop is real and where it is. Create or update:

| Where | What to do |
| --- | --- |
| Bing Places (bingplaces.com) | Import from Google Business Profile |
| Apple Business Connect (businessconnect.apple.com) | iPhone Maps listing |
| Facebook Page | Category *Fabric store*, address, hours, website, WhatsApp button |
| Instagram (@yadimsfabrics) | Business account, category, address, website link in bio |
| TikTok | Business account, website link in bio |
| WhatsApp Business | Profile address, hours, website; put every fabric in the **Catalogue** |
| Cameroon business directories | Search "annuaire entreprises Cameroun" and list the shop on two or three well-known free directories, with the details exactly as above |

Use the same photo as the logo everywhere.

## 5. Links from other websites (backlinks)

Links from real, related websites tell Google the shop is trusted. They have
to be earned; bought links and link schemes get sites penalised. Good ways
for a fabric shop:

- **Tailors and fashion designers** you supply: ask them to link to the shop
  from their website, Instagram bio or Linktree ("fabric from YADIMS
  Fabrics"), and offer the same in return.
- **Wedding planners, event halls and photographers** in Yaoundé and Douala:
  a "where to buy aso-ebi" recommendation on their page.
- **Bloggers and Instagram/TikTok creators** who cover Cameroonian fashion or
  weddings: give a length of fabric to style and ask them to tag and link the
  shop.
- **Churches, associations and njangi groups** that order uniform cloth: a
  thank-you link on their page or Facebook post.
- **Local press and fashion pages**: a short story ("a family fabric shop at
  Tam-Tam delivering to all ten regions") with photos.
- **YouTube and Pinterest**: post fabric videos and photos with the link in
  the description. Pinterest pins often rank in Google Images.

## 6. Making Google crawl faster

- Submit the sitemap and request indexing (step 1). That is the fastest way
  for Google.
- Run `npm run indexnow` after every deploy (step 2). Fastest for Bing.
- **Keep adding fabrics.** Each new fabric is a new page Google has to come
  back for, and sites that change often are crawled more often.
- **Share links.** Visitors arriving from WhatsApp, Facebook and Instagram,
  and links from other sites, lead Google to new pages sooner.
- Pages already link to each other (footer, region pages, gallery), so
  Google finds new pages as soon as it reads one.

## 7. Weekly routine (30 minutes)

1. Add 1 to 3 new fabrics in the admin, with good daylight photos, an exact
   name ("Wine beaded French lace") and a description that says what it is
   for. Rename photo files before upload: `wine-beaded-french-lace.jpg`, not
   `IMG_2041.jpg`.
2. Post the same fabrics on Instagram, TikTok, Facebook and WhatsApp Status
   with the link to their page.
3. One Google Business Profile post and three new photos.
4. Ask every customer of the week for a Google review.
5. Glance at Search Console **Performance**: which searches and towns are
   growing.

## What to expect

- **Bing:** pages often appear within days of IndexNow.
- **Google:** pages requested in Search Console are usually indexed within a
  few days to two weeks. Ranking near the top for competitive searches takes
  weeks to months and depends mostly on reviews, links and fresh content.
- **Maps:** only after the Business Profile is verified; reviews then decide
  the position.
- **This month:** most customers will come from the links you share yourself
  and from WhatsApp, while Google catches up.

No one can honestly guarantee position one on Google. These are the steps
that get a local shop to the top of local results over time.
