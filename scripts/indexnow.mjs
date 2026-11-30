// Submit every page in the live sitemap to IndexNow (Bing, Yandex, Seznam and other participating engines).
// Run after a deploy:  node scripts/indexnow.mjs            (all pages)
//                      node scripts/indexnow.mjs /fleet /    (only these paths)
// The key file public/<KEY>.txt must already be live on the site.

const HOST = "www.shanvitoursandtravels.com";
const KEY = "881ba3184d994c829450b3c3140c188d";
const SITE = `https://${HOST}`;

const keyRes = await fetch(`${SITE}/${KEY}.txt`, { cache: "no-store" });
const keyText = (await keyRes.text()).trim();
if (!keyRes.ok || keyText !== KEY) {
  console.error(`Key file ${SITE}/${KEY}.txt is not live yet (HTTP ${keyRes.status}). Deploy first.`);
  process.exit(1);
}

const paths = process.argv.slice(2);
let urlList;
if (paths.length) {
  urlList = paths.map((p) => SITE + (p.startsWith("/") ? p : `/${p}`));
} else {
  const xml = await (await fetch(`${SITE}/sitemap-pages.xml`, { cache: "no-store" })).text();
  urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
// 200 = accepted, 202 = accepted (key validation pending), 4xx = problem with key, host or URLs.
console.log(`IndexNow: HTTP ${res.status} for ${urlList.length} URL(s)`);
for (const u of urlList) console.log("  " + u);
if (res.status >= 400) {
  console.error(await res.text());
  process.exit(1);
}
