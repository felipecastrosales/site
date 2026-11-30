// Tells Bing, Yandex, Seznam and Naver (IndexNow) that every URL in the live
// sitemap changed, so they recrawl soon. Google does not use IndexNow; ask it
// in Search Console (URL Inspection › Request indexing).
//   node scripts/indexnow.mjs
// The key is the public/<key>.txt file; it must be live before this runs.
import { readdir } from "node:fs/promises";
import { join } from "node:path";

const host = "felipecastrosales.com";
const root = join(import.meta.dirname, "..");
const keyFile = (await readdir(join(root, "public"))).find((name) =>
  /^[0-9a-f]{32}\.txt$/.test(name),
);

if (!keyFile) {
  throw new Error("No IndexNow key file (public/<32 hex>.txt).");
}

const key = keyFile.replace(".txt", "");
const keyLocation = `https://${host}/${keyFile}`;

const live = await fetch(keyLocation);
if (!live.ok || (await live.text()).trim() !== key) {
  throw new Error(`The key file is not live at ${keyLocation}; deploy first.`);
}

const sitemap = await (await fetch(`https://${host}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation, urlList }),
});

console.log(`IndexNow: ${response.status} for ${urlList.length} URLs`);
// 200 and 202 mean accepted; anything else should not fail a deploy.
if (![200, 202].includes(response.status)) {
  console.log(await response.text());
}
