/**
 * Tells Bing (and through IndexNow, Yandex, Seznam and others) that every page
 * in the live sitemap is new or changed, so they crawl it within hours instead
 * of weeks. Google does not take IndexNow; use Search Console for Google.
 *
 *   node scripts/indexnow.mjs
 *
 * Run it after each deploy that adds or changes pages. The key file
 * public/81eeb65b081e6b7aada8573ec889109b.txt must be live first (it proves the site is ours).
 */
const SITE = process.env.SITE_URL ?? "https://www.yadimsfabrics.com";
const KEY = "81eeb65b081e6b7aada8573ec889109b";

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => u.startsWith(SITE));
if (!urls.length) throw new Error("No URLs found in the sitemap.");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE).host,
    key: KEY,
    keyLocation: `${SITE}/${KEY}.txt`,
    urlList: urls.slice(0, 10000),
  }),
});
console.log(`IndexNow: submitted ${urls.length} URLs, response ${res.status} ${res.statusText}`);
if (res.status >= 400) console.log(await res.text());
