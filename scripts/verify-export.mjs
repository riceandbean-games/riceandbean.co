import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const siteUrl = (process.env.SITE_URL || "https://riceandbean.co").replace(/\/$/, "");
const requiredFiles = [
  "index.html",
  "tr/index.html",
  ".nojekyll",
  "robots.txt",
  "sitemap.xml",
  "app-ads.txt",
  "brand/rice-and-bean.webp",
  "brand/favicon.png",
  "brand/apple-touch-icon.png",
  "brand/social.png",
  "badges/app-store.svg",
  "badges/google-play.png",
];

for (const file of requiredFiles) {
  const info = await stat(`out/${file}`);
  assert(info.isFile() && (info.size > 0 || file === ".nojekyll"), `Invalid export file: ${file}`);
}

const html = await readFile("out/index.html", "utf8");
const turkish = await readFile("out/tr/index.html", "utf8");
const sitemap = await readFile("out/sitemap.xml", "utf8");
const robots = await readFile("out/robots.txt", "utf8");
assert.deepEqual(await readFile("out/app-ads.txt"), await readFile("public/app-ads.txt"), "app-ads.txt must be copied unchanged");
assert(html.includes(`href="${siteUrl}/"`), "Canonical URL does not match the deployment");
assert(html.includes(`content="${siteUrl}/brand/social.png"`), "Social image URL does not match the deployment");
assert(sitemap.includes(`<loc>${siteUrl}/</loc>`), "Sitemap URL does not match the deployment");
assert(robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`), "Robots file links to an incorrect sitemap");
assert(html.includes('href="https://www.instagram.com/riceandbean.co/"'), "Instagram link is missing");
assert(html.includes('<html lang="en"') && html.includes("All rights reserved."), "English must be the default language");
assert(turkish.includes('<html lang="tr"') && turkish.includes("Tüm hakları saklıdır."), "Turkish translation is missing");
assert(turkish.includes(`rel="canonical" href="${siteUrl}/tr/"`), "Turkish canonical URL is incorrect");
assert(sitemap.includes(`<loc>${siteUrl}/tr/</loc>`), "Turkish sitemap entry is missing");
assert(html.includes(`href="${basePath}/tr/" hrefLang="tr"`), "Turkish language link is missing");
assert(turkish.includes(`href="${basePath}/" hrefLang="en"`), "English language link is missing");

const legalRoutes = [
  ["/privacy/juice-jam-3d/", "/tr/gizlilik/juice-jam-3d/", "Privacy policy", "Gizlilik politikası"],
  ["/terms/juice-jam-3d/", "/tr/kosullar/juice-jam-3d/", "Terms of service", "Kullanım koşulları"],
  ["/privacy/bull-bounce/", "/tr/gizlilik/bull-bounce/", "Privacy policy", "Gizlilik politikası"],
  ["/terms/bull-bounce/", "/tr/kosullar/bull-bounce/", "Terms of service", "Kullanım koşulları"],
  ["/support/bull-bounce/", "/tr/destek/bull-bounce/", "Support", "Destek"],
  ["/licenses/bull-bounce/", "/tr/lisanslar/bull-bounce/", "Licenses", "Lisanslar"],
];
const pages = [html, turkish];
for (const [en, tr, titleEn, titleTr] of legalRoutes) {
  for (const [lang, path, counterpart, title, home] of [["en", en, tr, titleEn, html], ["tr", tr, en, titleTr, turkish]]) {
    const page = await readFile(`out${path}index.html`, "utf8");
    assert(page.includes(`<html lang="${lang}"`) && page.includes(`<h1>${title}</h1>`), `Wrong locale or title: ${path}`);
    assert(page.includes(`rel="canonical" href="${siteUrl}${path}"`), `Wrong canonical URL: ${path}`);
    assert(page.includes(`href="${basePath}${counterpart}" hrefLang=`), `Missing language switch: ${path}`);
    assert(sitemap.includes(`<loc>${siteUrl}${path}</loc>`), `Missing sitemap entry: ${path}`);
    assert(home.includes(`href="${basePath}${path}"`), `Missing homepage game link: ${path}`);
    const main = page.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0];
    assert(main?.includes("<article"), `Missing statically rendered content: ${path}`);
    for (const match of main.matchAll(/href="(\/[^"<>]+)"/g)) {
      const href = match[1];
      assert(href.startsWith(`${basePath}/`), `Missing base path: ${href}`);
      const target = new URL(href, "https://example.invalid").pathname.slice(basePath.length);
      const output = target.endsWith("/") ? `${target}index.html` : target;
      assert((await stat(`out${output}`)).isFile(), `Broken internal link: ${path} → ${href}`);
    }
    pages.push(page);
  }
}

const assetUrls = new Set(
  [...pages.join("").matchAll(/(?:src|href)="([^"<>]*(?:\/_next\/|\/brand\/)[^"<>]*)"/g)]
    .map((match) => match[1])
    .filter((url) => url.startsWith("/")),
);
assert(assetUrls.size > 0, "HTML has no static asset references");
for (const url of assetUrls) {
  assert(url.startsWith(`${basePath}/`), `Missing base path: ${url}`);
  const pathname = new URL(url, "https://example.invalid").pathname;
  assert((await stat(`out${pathname.slice(basePath.length)}`)).isFile(), `Missing referenced asset: ${url}`);
}

console.log(`Verified static export at ${siteUrl}/ (${pages.length} localized pages, ${assetUrls.size} referenced assets, app-ads.txt unchanged)`);
