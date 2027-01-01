import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { TextDecoder } from "node:util";
import { runInNewContext } from "node:vm";
import { createHash } from "node:crypto";
import { checkTown } from "../town/check.mjs";
import { townPaths } from "../town/paths.mjs";
import { checkAssets } from "./check-assets.mjs";
import assert from "node:assert/strict";
import { product, appClipURL, appStoreURL, campaignURL, campaignFor, campaigns } from "./product.mjs";
import { stickerPage, stickerShelfImage, stickerPouchImage } from "./sticker-guide.mjs";
import { choosingPage } from "./choosing-guide.mjs";
import { guideContent, guidePages, guideLocales } from "./guides.mjs";
import { homeContent } from "./home-content.mjs";
import { storyContent } from "./story-content.mjs";
import { guideVisualContent } from "./guide-visual-content.mjs";
import { pageMarkdown } from "./search-content.mjs";

// Product navigation must never silently fall back to another language.
assert.deepEqual([...guideLocales].sort(), Object.keys(homeContent).sort());
assert.deepEqual(Object.keys(guideContent).sort(), [...guideLocales].sort());
for (const locale of guideLocales) {
  const copy = guideContent[locale];
  assert.deepEqual(Object.keys(copy.pages).sort(), [...guidePages].sort(), `${locale} is missing a guide`);
  for (const key of ["label", "explore", "practice", "more", "contents", "updated", "relatedRecords", "relatedNFC", "faq", "faqShort"]) {
    assert.ok(copy[key]?.trim(), `${locale} is missing guide UI copy: ${key}`);
  }
  for (const page of guidePages) assert.deepEqual(copy.pages[page].sections.map((s) => s.id), guideContent.en.pages[page].sections.map((s) => s.id), `${locale}/${page} is missing sections`);
}

const root = new URL("../dist/", import.meta.url);
const rootPath = fileURLToPath(root);
const readHTML = await checkAssets(root);
assert.match(campaigns.providerToken, /^\d+$/);
assert.equal(new Set(Object.values(campaigns.campaigns)).size, 3);
for (const name of Object.values(campaigns.campaigns)) assert.match(name, /^[a-z_]{1,30}$/);
// Verify that published characters are the approved, unmodified IP exports.
const ipAssets = JSON.parse(await readFile(new URL("../ip-assets.json", import.meta.url), "utf8")).assets;
for (const id of ["cat-sitting-v2", "dog-sitting", "diary"]) {
  const asset = ipAssets[id];
  assert.equal(asset.url, `/assets/home/ip/${id}.png`);
  const bytes = await readFile(new URL(asset.url.slice(1), root));
  assert.equal(createHash("sha256").update(bytes).digest("hex"), asset.sha256, `${id} differs from the approved IP source`);
}
const guideAssets = JSON.parse(await readFile(new URL("../guide-assets.json", import.meta.url), "utf8"));
for (const [id, asset] of Object.entries(guideAssets.assets)) {
  const bytes = await readFile(new URL(asset.url.slice(1), root));
  assert.equal(createHash("sha256").update(bytes).digest("hex"), asset.sha256, `${id} differs from the reviewed guide artwork`);
}
assert.equal(guideAssets.jointSignature, "George & Biscuit");
const {storyArt} = guideAssets.editorial;
assert.deepEqual(Object.keys(storyArt), guideAssets.storyScenes);
assert.equal(new Set(Object.values(storyArt)).size, 6);
function checkEditorial(html, names, page) {
  const images = [...html.matchAll(/<img\b[^>]*src="(\/assets\/editorial\/[^"]+)"[^>]*>/g)];
  assert.equal(images.length, names.length, `${page} has the wrong number of editorial illustrations`);
  for (const [i, name] of names.entries()) {
    const id = `editorial-${name}`;
    const asset = guideAssets.assets[id];
    const [tag, url] = images[i];
    assert.equal(url, asset.url, `${page} misses ${id}`);
    assert.ok(tag.includes(`data-asset-id="${id}"`));
    assert.match(tag, /width="1536" height="1024" alt="[^"]+"/);
    assert.match(asset.sourceSHA256, /^[0-9a-f]{64}$/);
  }
}
if (!/^[0-9]+$/.test(product.appStoreAppleID) || !/^[0-9a-f]{64}$/.test(product.iconSourceSHA256)) throw new Error("Invalid product identity");
for (const key of ["icon", "favicon", "touchIcon"]) {
  if (!product[key]?.startsWith("/assets/brand/") || !product[key].includes(product.iconSourceSHA256.slice(0, 12))) throw new Error(`Invalid fingerprinted ${key}`);
  const bytes = await readFile(new URL(product[key].slice(1), root));
  if (createHash("sha256").update(bytes).digest("hex") !== product.assets[product[key]]) throw new Error(`${key} does not match the exported App brand`);
}
const compatibilityIcon = await readFile(new URL("app-icon.png", root));
if (createHash("sha256").update(compatibilityIcon).digest("hex") !== product.iconSourceSHA256) throw new Error("Compatibility icon still contains an older brand");
const required = [
  "index.html", "privacy/index.html", "privacy/choices/index.html", "terms/index.html", "support/index.html",
  "link/index.html", "zh-Hant/index.html", "en/index.html", "ja/index.html", "ko/index.html", "robots.txt", "sitemap.xml", "llms.txt", "llms-full.txt", "llms-en.txt", "llms-zh.txt", "_headers", "_redirects", "404.html",
  ".well-known/apple-app-site-association",
];
for (const path of required) {
  await readFile(new URL(path, root));
}

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const result = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) result.push(...await htmlFiles(path));
    else if (entry.name.endsWith(".html")) result.push(path);
  }
  return result;
}

// Search Console serves this exact ownership proof as a plain verification file.
const verificationFile = "google044d9f950647aca5.html";
assert.equal((await readFile(new URL(verificationFile, root), "utf8")).trim(), `google-site-verification: ${verificationFile}`);
assert.equal((await readFile(new URL("BingSiteAuth.xml", root), "utf8")).replace(/\s+/g, ""), '<?xmlversion="1.0"?><users><user>8CEE0ECD144F66DCF1F89365EA2CD96F</user></users>');
await checkTown(root, "petterdays.app");
const files = (await htmlFiles(rootPath)).filter((file) =>
  file !== join(rootPath, verificationFile) && !file.startsWith(join(rootPath, "town") + "/")
);
const homeFiles = new Set(["index.html", "zh-Hant/index.html", "en/index.html", "ja/index.html", "ko/index.html"].map((path) => join(rootPath, path)));
const expectedHTMLCount = 32 + guidePages.length * guideLocales.length;
if (files.length !== expectedHTMLCount) throw new Error(`Expected ${expectedHTMLCount} HTML files, found ${files.length}`);
for (const file of files) {
  const html = await readHTML(file);
  for (const token of ["<title>", 'name="description"', 'rel="canonical"', 'href="/assets/styles.css"', "Petter Days"]) {
    if (!html.includes(token)) throw new Error(`${file} misses ${token}`);
  }
  const scripts = [...html.matchAll(/<script\b[^>]*src="([^"]+)"[^>]*><\/script>/gi)].map((match) => match[1]);
  const marketing = homeFiles.has(file) || file.includes("/guide/");
  const expectedScripts = file.endsWith("/link/index.html")
    ? ["/assets/language.js", "/assets/nfc-wire.js"]
    : file.endsWith("/templates/index.html")
      ? ["/assets/language.js", "/assets/qr.js", "/assets/templates.js"]
      : homeFiles.has(file) ? ["/assets/language.js", "/assets/home.js", "/assets/download.js"] : marketing ? ["/assets/language.js", "/assets/download.js"] : ["/assets/language.js"];
  if (JSON.stringify(scripts) !== JSON.stringify(expectedScripts)) throw new Error(`${file} contains an unexpected script`);
  if (marketing) {
    const page = homeFiles.has(file) ? "home" : file.endsWith("/guide/index.html") ? "guide" : "guide/content";
    const expected = campaignURL(page);
    const storeLinks = [...html.matchAll(/href="(https:\/\/apps\.apple\.com[^" ]+)"/g)].map((m) => m[1].replaceAll("&amp;", "&"));
    assert.ok(storeLinks.length >= 3, `${file} needs navigation, article and mobile download destinations`);
    assert.ok(storeLinks.every((href) => href === expected), `${file} has inconsistent campaign attribution`);
    for (const marker of ['data-download-start', 'data-download-end', 'data-download-bar hidden', '/assets/download.css', `/assets/download/${campaignFor(page)}.svg`]) assert.ok(html.includes(marker), `${file} misses ${marker}`);
    assert.ok(html.includes(`affiliate-data=${expected.split("?")[1].replaceAll("&", "&amp;")}`));
  } else {
    assert.ok(!html.includes("data-download-bar") && !html.includes("affiliate-data="), `${file} must not acquire marketing attribution`);
  }
  const dataBlocks = [...html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)];
  const executableHTML = html.replace(/<script type="application\/ld\+json">[^<]*<\/script>/g, "");
  if (/<script\b(?![^>]*src="\/assets\/(?:language|nfc-wire|home|download|qr|templates)\.js")[^>]*>/i.test(executableHTML)) throw new Error(`${file} contains inline or third-party executable script`);
  for (const [, json] of dataBlocks) {
    const data = JSON.parse(json);
    assert.equal(data["@context"], "https://schema.org");
    const app = data["@graph"].find((node) => node["@type"] === "MobileApplication");
    assert.equal(app.name, "Petter Days");
    assert.equal(app.downloadUrl, appStoreURL);
    assert.ok(Array.isArray(app.featureList) && app.featureList.length >= 6, `${file} misses MobileApplication featureList`);
    assert.ok(!app.aggregateRating && !app.review && !app.offers, "Do not invent reviews, ratings or prices");
    const dev = data["@graph"].find((node) => node["@type"] === "Person");
    assert.equal(dev.url, "https://wongkoo.group/");
    assert.ok(dev.sameAs?.includes("https://github.com/wongkoo"));
    const page = data["@graph"].find((node) => node["@type"] === "WebPage");
    assert.equal(page.url, html.match(/rel="canonical" href="([^"]+)"/)[1]);
    if (file.endsWith("/support/index.html") || file.endsWith(`/${stickerPage}/index.html`) || file.endsWith(`/${choosingPage}/index.html`)) {
      const faq = data["@graph"].find((node) => node["@type"] === "FAQPage");
      assert.ok(faq && faq.mainEntity.length >= 2, `${file} misses FAQPage schema`);
    }
    if (file.endsWith("/guide/pet-care-records/index.html") || file.endsWith("/guide/nfc/index.html") || file.endsWith(`/${stickerPage}/index.html`) || file.endsWith(`/${choosingPage}/index.html`)) {
      const howTo = data["@graph"].find((node) => node["@type"] === "HowTo");
      assert.ok(howTo && howTo.step.length >= 3, `${file} misses HowTo schema`);
    }
  }
  if (homeFiles.has(file) || file.includes("/guide/")) assert.equal(dataBlocks.length, 1, `${file} needs structured product facts`);
  if (/google-analytics|googletagmanager|segment\.com|mixpanel|facebook\.net/i.test(html)) throw new Error(`${file} contains tracking reference`);
  for (const [, src] of html.matchAll(/src="(\/assets\/[^"]+)"/g)) await readFile(new URL(src.slice(1), root));
  if (/\{\{APP_(?:CLIP|ICON|STORE)_|\{\{(?:FAVICON|TOUCH_ICON)_|(?:src|href)="\/app-icon\.png"/.test(html)) throw new Error(`${file} contains an unresolved or obsolete brand reference`);
  for (const match of html.matchAll(/(?:src|href)="(\/assets\/brand\/[^"]+)"/g)) {
    if (!Object.hasOwn(product.assets, match[1])) throw new Error(`${file} references an older icon ${match[1]}`);
  }
  for (const token of [`href="${product.favicon}"`, `href="${product.touchIcon}"`, `app-id=${product.appStoreAppleID}`]) {
    if (!html.includes(token)) throw new Error(`${file} misses the current product identity ${token}`);
  }
  if (file.endsWith("/link/index.html")) {
    assert.ok(html.includes(`id="nfc-store" href="${appStoreURL}"`), "NFC fallback must offer the actual App Store listing");
    assert.ok(html.includes(`id="nfc-clip" href="${appClipURL}" rel="noreferrer"`), "NFC fallback must offer the standalone App Clip link without a referrer");
    const disclosure = html.match(/<details\b([^>]*)id="nfc-details"([^>]*)>([\s\S]*?)<\/details>/);
    assert.ok(disclosure && !/\bopen\b/.test(disclosure[1] + disclosure[2]), "NFC details must start closed");
    assert.ok(html.indexOf('id="nfc-store"') < html.indexOf('id="nfc-clip"') && html.indexOf('id="nfc-clip"') < disclosure.index, "Download and App Clip must precede the tag contents");
    for (const id of ["nfc-type", "nfc-mode", "nfc-prefill"]) {
      assert.ok(disclosure[3].includes(`id="${id}"`), `${id} must be inside the tag disclosure`);
    }
  }
  if (homeFiles.has(file)) {
    if (/\bPro\b|\bfree\b|subscription|免费|免費|订阅|訂閱|無料|購読|무료|구독/i.test(html)) throw new Error(`${file} still contains plan marketing`);
    if (/上架准备中|上架準備中|Getting ready for the App Store|公開準備中|출시 준비 중/i.test(html)) throw new Error(`${file} still contains prelaunch copy`);
    if (html.split(`class="store-button" href="${campaignURL("home").replaceAll("&", "&amp;")}"`).length - 1 !== 2) throw new Error(`${file} needs working store destinations in the hero and closing`);
    const isChineseHome = file === join(rootPath, "index.html");
    assert.equal(html.includes('class="town-entry" href="/town/"'), isChineseHome);
    assert.equal(html.includes('class="town-shelf"'), isChineseHome);
    if (isChineseHome) {
      for (const [slug, art] of Object.entries({join: "night", age: "age", court: "court"})) {
        const url = `/town/assets/editorial/${art}.webp`;
        assert.ok(html.includes(`class="town-card" href="/town/${slug}/"><img src="${url}"`), `Missing town shortcut or illustration for ${slug}`);
        await readFile(new URL(url.slice(1), root));
      }
    }
    assert.ok(html.includes('class="explore-link" href="#features"'));
    assert.ok(html.includes("© 2026 ZhenHui Wang"));
    for (const id of ["features", "care", "supplies", "nfc", "devices-title", "hero-panel-0", "hero-panel-1", "hero-panel-2", "record-panel-0", "record-panel-1"]) {
      if (!html.includes(`id="${id}"`)) throw new Error(`${file} misses feature ${id}`);
    }
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(new Set(ids).size, ids.length, `${file} contains duplicate IDs`);
    for (const id of ["cat-sitting-v2", "dog-sitting"]) assert.ok(html.includes(`src="${ipAssets[id].url}"`), `${file} misses companion artwork`);
    assert.ok(!html.includes(ipAssets.diary.url), `${file} still displays the previous closing illustration`);
    checkEditorial(html, ["meal"], file);
    for (const match of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) {
      await readFile(new URL(match[1].slice(1), root));
    }
  }
}

// Crawl the generated link graph, including alternate languages and sitemap URLs.
// This catches missing guide routes, accidental locale fallbacks and orphan pages.
const siteOrigin = "https://petterdays.app";
const sitemap = await readFile(new URL("sitemap.xml", root), "utf8");
const indexedURLs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.equal(new Set(indexedURLs).size, expectedHTMLCount - 2 + townPaths.length);
for (const path of townPaths) assert.ok(indexedURLs.includes(siteOrigin + path));
for (const url of indexedURLs) {
  assert.equal(new URL(url).origin, siteOrigin, "Only the new domain belongs in the sitemap");
  const path = new URL(url).pathname;
  const html = await readFile(new URL(`${path.slice(1)}index.html`, root), "utf8");
  assert.equal(html.match(/rel="canonical" href="([^"]+)"/)[1], url);
  if (townPaths.includes(path) || path.endsWith("/templates/")) continue; // Standalone interactive tools have no product guide or Markdown equivalent.
  assert.ok(html.includes(`type="text/markdown" href="${url}index.md"`));
  const locale = html.match(/<html lang="([^"]+)">/)[1];
  const markdown = await readFile(new URL(`${path.slice(1)}index.md`, root), "utf8");
  assert.equal(markdown, pageMarkdown(html, url, locale), `${path} Markdown must match the visible public content`);
  assert.ok(!/<(?:script|svg|style)\b|wongkoo\.group/.test(markdown));
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]*)<\/script>/)[1])["@graph"];
  if (path !== "/" && !["/en/", "/ja/", "/ko/", "/zh-Hant/"].includes(path)) {
    const breadcrumbs = graph.find((node) => node["@type"] === "BreadcrumbList");
    assert.equal(breadcrumbs.itemListElement.at(-1).item, url);
    assert.ok(breadcrumbs.itemListElement.every((item, i) => item.position === i + 1 && item.item.startsWith(siteOrigin)));
  }
  for (const [, alternate] of html.matchAll(/rel="alternate" hreflang="[^"]+" href="([^"]+)"/g)) {
    assert.equal(new URL(alternate).origin, siteOrigin);
    const peer = await readFile(new URL(`${new URL(alternate).pathname.slice(1)}index.html`, root), "utf8");
    assert.ok(peer.includes(`hreflang="${locale}" href="${url}"`), `${path} has a non-reciprocal language alternate`);
  }
  assert.ok(!/name="robots"[^>]*content="[^"]*noindex/.test(html), `${path} unexpectedly excluded`);
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    const target = new URL(href.replaceAll("&amp;", "&"), url);
    if (target.origin !== siteOrigin) continue;
    const localPath = target.pathname.slice(1) + (target.pathname.endsWith("/") ? "index.html" : "");
    await readFile(new URL(localPath, root));
    if (target.hash && target.pathname === path) assert.ok(html.includes(`id="${decodeURIComponent(target.hash.slice(1))}"`), `${path} has broken anchor ${target.hash}`);
  }
}
const llms = await readFile(new URL("llms.txt", root), "utf8");
const fullText = await readFile(new URL("llms-full.txt", root), "utf8");
const enText = await readFile(new URL("llms-en.txt", root), "utf8");
const zhText = await readFile(new URL("llms-zh.txt", root), "utf8");
assert.ok(llms.includes(appStoreURL) && llms.includes("not veterinary diagnosis") && llms.includes("separate Pro subscription"));
assert.ok(llms.includes(`${siteOrigin}/town/`) && llms.includes(`${siteOrigin}/llms-en.txt`) && llms.includes(`${siteOrigin}/llms-zh.txt`));
assert.ok(fullText.indexOf("Language: en") < fullText.indexOf("Language: zh-Hans"), "llms-full.txt should put English first");
assert.ok(enText.includes("Language: en") && !enText.includes("Language: ja"), "llms-en.txt must stay English-only");
assert.ok(zhText.includes("Language: zh-Hans") && !zhText.includes("Language: en"), "llms-zh.txt must stay Simplified Chinese-only");
for (const [, href] of llms.matchAll(/\]\((https:\/\/petterdays\.app\/[^)]+)\)/g)) {
  const path = new URL(href).pathname.slice(1);
  await readFile(new URL(path + (path.endsWith("/") ? "index.html" : ""), root));
}
for (const locale of guideLocales) {
  const prefix = locale === "zh-Hans" ? "" : `${locale}/`;
  for (const page of ["guide", choosingPage, "guide/pet-care-records", "guide/nfc", stickerPage]) {
    const markdown = await readFile(new URL(`${prefix}${page}/index.md`, root), "utf8");
    assert.ok(fullText.includes(markdown), `${locale}/${page} missing from full product text`);
  }
}
for (const locale of guideLocales) {
  const prefix = locale === "zh-Hans" ? "" : `${locale}/`;
  for (const page of guidePages) {
    assert.ok(indexedURLs.includes(`${siteOrigin}/${prefix}${page}/`));
    const html = await readHTML(new URL(`${prefix}${page}/index.html`, root));
    assert.ok(html.includes(`<html lang="${locale}">`));
    const menu = html.match(/<div class="lang-menu">(.*?)<\/div>/s)[1];
    for (const targetLocale of guideLocales) {
      const targetPrefix = targetLocale === "zh-Hans" ? "" : `${targetLocale}/`;
      assert.ok(menu.includes(`href="/${targetPrefix}${page}/?lang=${targetLocale}"`), `${locale}/${page} cannot switch to ${targetLocale}`);
    }
    const main = html.match(/<main id="content">(.*?)<\/main>/s)[1];
    if (page === stickerPage) {
      assert.ok(main.includes(stickerShelfImage(locale)) && main.includes(stickerPouchImage(locale)));
      assert.ok(llms.includes(`${siteOrigin}/${prefix}${page}/index.md`));
    }
    if (page === "guide") {
      assert.ok(main.includes(`href="/${prefix}${stickerPage}/"`));
      assert.ok(guideVisualContent[locale]);
      assert.equal(guideVisualContent[locale].sections.length, 6);
      checkEditorial(main, ["meal", "care"], `${locale} overview`);
      for (const screen of ["02-record-types", "03-custom-record", "04-warehouse"]) assert.ok(main.includes(`/assets/home/${locale}/${screen}.png`), `${locale} overview misses its localized screen`);
    }
    if (page !== "guide/our-story") {
      assert.ok(!main.includes("-at-work.webp") && !main.includes("data-story-art=") && !main.includes("guide/our-story"), `${locale}/${page} mixes the developer story into feature content`);
    }
    const navigation = html.match(/<div class="nav-links site-tabs">(.*?)<\/div>/s)[1];
    const active = [...navigation.matchAll(/<a href="([^"]+)" aria-current="(?:page|location)"/g)].map((match) => match[1]);
    assert.deepEqual(active, [`/${prefix}${page === "guide/our-story" ? page : "guide"}/`], `${locale}/${page} highlights the wrong navigation item`);
    if (page === "guide/our-story") {
      assert.ok(main.includes("George &amp; Biscuit"), `${locale} story misses the approved signature`);
      assert.deepEqual(Object.keys(storyContent[locale].art), guideAssets.storyScenes);
      checkEditorial(main, Object.values(storyArt), `${locale} story`);
      for (const [id, art] of Object.entries(storyArt)) {
        const url = guideAssets.assets[`editorial-${art}`].url;
        assert.ok(main.includes(`data-story-art="${id}"><img src="${url}"`), `${locale} story misses ${id} illustration`);
      }
      assert.ok(!main.includes('class="story-disclosure"'), `${locale} story still renders the removed disclaimer`);
      assert.equal(html.includes("/assets/story-dialogue.css"), locale === "zh-Hans", `${locale} story has the wrong dialogue layout`);
      if (locale === "zh-Hans") {
        assert.equal(main.match(/data-speaker="George"/g)?.length, 9);
        assert.equal(main.match(/data-speaker="Biscuit"/g)?.length, 12);
        assert.doesNotMatch(main, /(?:George|Biscuit): /);
        for (const chapter of storyContent[locale].sections) {
          if (!chapter.art) continue;
          const start = main.indexOf(`id="${chapter.id}"`);
          const scene = main.slice(start, main.indexOf("</section>", start));
          assert.match(scene, /class="story-prose".*data-story-art=/s, `${chapter.id} must end with its illustration`);
        }
        assert.match(main, /data-story-art="story-off-duty".*class="story-request".*<blockquote>/s);
      }
    }
    for (const [, href] of main.matchAll(/href="(\/[^"#?]*)"/g)) {
      assert.ok(href.startsWith(`/${prefix}`), `${locale}/${page} links outside its language: ${href}`);
      if (locale === "zh-Hans") assert.ok(!/^\/(en|zh-Hant|ja|ko)\//.test(href), `Chinese guide links outside its language: ${href}`);
    }
  }
  const home = await readFile(new URL(`${prefix}index.html`, root), "utf8");
  assert.ok(home.includes(`href="/${prefix}${stickerPage}/"`));
  const navigation = home.match(/<div class="nav-links site-tabs">(.*?)<\/div>/s)[1];
  assert.ok(navigation.includes(`href="/${prefix}guide/"`), `${locale} product navigation must stay in its language`);
  assert.ok(navigation.includes(`href="/${prefix}guide/our-story/"`), `${locale} story needs a top-level navigation entry`);
}
for (const suffix of ["sc", "tc", "en", "j", "k"]) await readFile(new URL(`assets/fonts/rounded-${suffix}.woff2`, root));
await readFile(new URL("assets/fonts/OFL.txt", root));
const homeScript = await readFile(new URL("assets/home.js", root), "utf8");
if (/fetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage/.test(homeScript)) throw new Error("Home interaction must not collect data or make network requests");

const headers = await readFile(new URL("_headers", root), "utf8");
assert.ok(headers.includes("script-src 'self' https://static.cloudflareinsights.com;"), "Public pages must allow the Cloudflare beacon");
assert.ok(headers.includes("connect-src 'self' https://cloudflareinsights.com;"), "Public pages must allow Cloudflare analytics reporting");
assert.ok(!headers.includes("'unsafe-inline'") && !headers.includes("'unsafe-eval'"), "Analytics must not permit inline scripts or eval");
// Pages injects analytics after build. These pages can carry private URL payloads,
// so their own policy must block the injected script and all reporting requests.
for (const path of ["link/index.html", "404.html"]) {
  const html = await readFile(new URL(path, root), "utf8");
  const policy = `<meta http-equiv="Content-Security-Policy" content="script-src 'self'; connect-src 'none'">`;
  assert.ok(html.includes(policy) && html.indexOf(policy) < html.indexOf("<script"), `${path} must block analytics before any script`);
  assert.ok(html.includes('<meta name="referrer" content="no-referrer">'), `${path} must not forward private URLs as referrers`);
}
for (const locale of guideLocales) {
  const prefix = locale === "zh-Hans" ? "" : `${locale}/`;
  const html = await readFile(new URL(`${prefix}privacy/index.html`, root), "utf8");
  assert.ok(html.includes("Cloudflare Web Analytics"), `${locale} must disclose website analytics`);
}
if (!headers.includes("/.well-known/apple-app-site-association\n  Content-Type: application/json")) {
  throw new Error("AASA JSON Content-Type rule missing");
}
const association = JSON.parse(await readFile(new URL(".well-known/apple-app-site-association", root), "utf8"));
const associationDetails = association?.applinks?.details;
if (!Array.isArray(associationDetails) || associationDetails.length !== 1) {
  throw new Error("AASA must contain exactly one applinks detail");
}
const [associationDetail] = associationDetails;
if (associationDetail.appIDs?.length !== 1 || associationDetail.appIDs[0] !== "546HJ5BCYA.com.wongkoo.petterdays") {
  throw new Error("AASA App ID does not match the signed Petter Days identity");
}
if (JSON.stringify(associationDetail.components?.map((item) => item["/"])) !== JSON.stringify(["/1/*", "/2/*", "/3/e", "/3/e/*"])) {
  throw new Error("AASA must expose the published routes and the version 3 NFC entry");
}
assert.deepEqual(association.appclips, { apps: [`546HJ5BCYA.${product.appClipBundleIdentifier}`] });
const redirects = await readFile(new URL("_redirects", root), "utf8");
if (!redirects.split("\n").some((line) => line.trim() === "/1/* /link/?route=:splat 200")) {
  throw new Error("Universal Link fallback rewrite is missing");
}
if (!redirects.includes("/2/* /link/?route=:splat 200")) throw new Error("NFC preset fallback rewrite is missing");
assert.ok(redirects.split("\n").includes("/3/e /link/ 200"), "App Clip invocation URL needs a browser fallback");
assert.ok(redirects.split("\n").includes("/3/e/* /link/?route=e/:splat 200"), "Version 3 tags need the NFC preset fallback");
await readFile(new URL("assets/language.js", root));
await readFile(new URL("assets/nfc-wire.js", root));
const languageScript = await readFile(new URL("assets/language.js", root), "utf8");
for (const [language, destination] of [["zh-CN", undefined], ["zh-TW", "/zh-Hant/"], ["en-US", "/en/"], ["ja-JP", "/ja/"], ["ko-KR", "/ko/"]]) {
  let redirectedTo;
  runInNewContext(languageScript, {
    URL,
    navigator: { language, languages: [language] },
    window: {
      location: { href: "https://petterdays.app/", pathname: "/", replace: (path) => { redirectedTo = path; } },
      localStorage: { getItem: () => null, setItem: () => {} },
      history: { replaceState: () => {} },
    },
  });
  if (redirectedTo !== destination) throw new Error(`Language ${language} routed to ${redirectedTo}, expected ${destination}`);
}

for (const [language, savedLanguage, destination] of [["en-US", null, "/en/"], ["en-US", "ja", "/ja/"]]) {
  let redirectedTo;
  const suffix = "?ref=shared%20link#nfc";
  runInNewContext(languageScript, {
    URL,
    navigator: { language, languages: [language] },
    window: {
      location: { href: `https://petterdays.app/${suffix}`, pathname: "/", replace: (path) => { redirectedTo = path; } },
      localStorage: { getItem: () => savedLanguage, setItem: () => {} },
      history: { replaceState: () => {} },
    },
  });
  assert.equal(redirectedTo, `${destination}${suffix}`, "Language routing must preserve shared-link parameters and section anchors");
}

for (const crawlerUA of [
  "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
  "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
  "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.2; +https://openai.com/gptbot",
  "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot",
  "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)",
]) {
  let redirectedTo;
  runInNewContext(languageScript, {
    URL,
    navigator: { language: "en-US", languages: ["en-US"], userAgent: crawlerUA },
    window: {
      location: { href: "https://petterdays.app/", pathname: "/", replace: (path) => { redirectedTo = path; } },
      localStorage: { getItem: () => null, setItem: () => {} },
      history: { replaceState: () => {} },
    },
  });
  assert.equal(redirectedTo, undefined, `Crawler ${crawlerUA} must not be redirected away from canonical root`);
}

const wireScript = await readFile(new URL("assets/nfc-wire.js", root), "utf8");
if (/\b(?:fetch|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage)\b/.test(wireScript)) {
  throw new Error("NFC fallback decoder must remain local-only and stateless");
}
const wireContext = { atob, TextDecoder, URL };
runInNewContext(wireScript, wireContext);
const vector = "UEQBAwEgZbsrH_gryrWurvwBCQEBAwUBAwYBA3jKH1Y";
const decoded = wireContext.PetterDaysNFCWire.decodeToken(vector);
if (decoded.version !== 1 || decoded.record !== "urination" || decoded.mode !== "direct" || !decoded.hasPrefill) {
  throw new Error("NFC Swift/JavaScript fixed vector did not decode as published");
}
const corrupted = `${vector.slice(0, 20)}A${vector.slice(21)}`;
let acceptedCorruption = false;
try { wireContext.PetterDaysNFCWire.decodeToken(corrupted); acceptedCorruption = true; } catch (_) {}
if (acceptedCorruption) throw new Error("NFC fallback decoder accepted a corrupted checksum");

const countVectors = [
  ["UEQBAwEgZbsrH_gryrWurvwBEwEBAwUBAwYBAwgIAAAAAAAAAAOWzW4n", 3],
  ["UEQBAwEgZbsrH_gryrWurvwBEwEBAwUBAwYBAwgIf_________8Ymboy", "9223372036854775807"],
];
for (const [token, count] of countVectors) {
  const fields = wireContext.PetterDaysNFCWire.decodeToken(token).fields;
  assert.equal(fields.find((field) => field.key === "urineClumpCount")?.value, count);
}
for (const token of [
  "UEQBAwEgZbsrH_gryrWurvwBEwEBAwUBAwYBAwgIAAAAAAAAAAAPxD-d",
  "UEQBAwEgZbsrH_gryrWurvwBEgEBAwUBAwYBAwgHAAAAAAAAAMVuS5s",
  "UEQBAwEgZbsrH_gryrWurvwBFAEBAwUBAwYBAwgJAAAAAAAAAAAA2pYpLQ",
  "UEQBAwEgZbsrH_gryrWurvwBCwEBAwUBAwYBAwgABNKJhQ",
  "UEQBAwEgZbsrH_gryrWurvwBEwEBAwUBAwYBAwgIgAAAAAAAAABc_7pH",
  "UEQBAwIgZbsrH_gryrWurvwBEwEBAwUBAwYBAwgIAAAAAAAAAAP7S519",
  "UEQBAwEgZbsrH_gryrWurvwBHQEBAwUBAwYBAwgIAAAAAAAAAAMICAAAAAAAAAADNyPcbg",
]) {
  assert.throws(() => wireContext.PetterDaysNFCWire.decodeToken(token), /Invalid NFC payload/);
}

function renderNFCFallback(path, language = "zh-CN") {
  function element() {
    const children = new Map();
    let textContent = "";
    return {
      get textContent() { return textContent; },
      set textContent(value) { textContent = String(value); },
      hidden: true, open: false, appended: [],
      querySelector(selector) {
        if (!children.has(selector)) children.set(selector, element());
        return children.get(selector);
      },
      append(...nodes) { this.appended.push(...nodes); },
    };
  }
  const elements = new Map();
  const document = {
    readyState: "complete", documentElement: {}, createElement: element,
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, element());
      return elements.get(id);
    },
  };
  let replacement;
  runInNewContext(wireScript, {
    atob, TextDecoder, URL, document,
    navigator: { language, languages: [language] },
    location: new URL(path, "https://p.petterdays.app"),
    history: { replaceState: (_state, _title, path) => { replacement = path; } },
  });
  const details = document.getElementById("nfc-details");
  const prefill = document.getElementById("nfc-prefill");
  return {
    labels: prefill.appended.filter((_node, index) => index % 2 === 0).map((node) => node.textContent),
    values: prefill.appended.filter((_node, index) => index % 2 === 1).map((node) => node.textContent),
    clipLabel: document.getElementById("nfc-clip").textContent,
    record: document.getElementById("nfc-type").textContent,
    prefillHidden: prefill.hidden,
    noticeHidden: document.getElementById("nfc-unavailable").hidden,
    detailsHidden: details.hidden, detailsOpen: details.open, replacement,
  };
}

// Fixed Wire V1 fixtures: vaccine text collides with enum/prototype names;
// a toilet option alias is literally "normal", while urine color is built-in.
const renderingFixtures = [
  ["UEQBAAwgZbsrH_gBLAEFb3RoZXIDAm5vBAtjb25zdHJ1Y3RvcgUNPGI-Q2xpbmljPC9iPggDeWVz9-ZicQ",
    ["other", "no", "constructor", "<b>Clinic</b>", "yes"]],
  ["UEQBAAEgZbsrH_gBCwEBAwIBAQcDeWVzcAcBbm9ybWFsl5O50w",
    ["normal", "正常", "未知", "未知", "未观察", "未观察", "yes"]],
];
renderingFixtures.push(
  ["UEQBAwEgZbsrH_gryrWurvwBEwEBAwUBAwYBAwgIAAAAAAAAAAOWzW4n", ["中等", "未知", "未知", "未知", "未知", "未知", "3"]],
  ["UEQBAwEgZbsrH_gryrWurvwBEwEBAwUBAwYBAwgIf_________8Ymboy", ["中等", "未知", "未知", "未知", "未知", "未知", "9223372036854775807"]],
);
for (const [token, expectedValues] of renderingFixtures) {
  for (const path of [`/2/e/${token}`, `/3/e/${token}`, `/link/?route=e/${token}`]) {
    const rendered = renderNFCFallback(path);
    assert.deepEqual(rendered.values, expectedValues, "NFC details must preserve user text and translate only built-in options");
    assert.equal(rendered.prefillHidden, false);
    assert.equal(rendered.detailsHidden, false);
    assert.equal(rendered.detailsOpen, false, "Health details must remain collapsed until requested");
    assert.equal(rendered.replacement, "/link/", "Decoded payload must leave the address bar");
  }
}

const tagWithoutPrefill = renderNFCFallback("/2/e/UEQBAAUgZbsrH_gXAhnX");
assert.ok(tagWithoutPrefill.record && !tagWithoutPrefill.detailsHidden && tagWithoutPrefill.prefillHidden && !tagWithoutPrefill.detailsOpen,
  "A tag without prefill still needs a closed disclosure for its record type and mode");
assert.ok(renderNFCFallback("/1/r/a").noticeHidden, "A legacy link must still offer the two actions without a decode error");
assert.ok(renderNFCFallback("/3/e").noticeHidden, "The App Clip invocation URL has no preset to decode");
const unreadableTag = renderNFCFallback(`/2/e/${corrupted}`);
assert.ok(unreadableTag.detailsHidden && !unreadableTag.noticeHidden, "An unreadable encoded tag should only show a brief status");

for (const [language, label, clipLabel] of [
  ["zh-CN", "尿团数", "体验轻 App"],
  ["zh-TW", "尿團數", "體驗輕 App"],
  ["en", "Urine Clumps", "Try the App Clip"],
  ["ja", "おしっこの塊の数", "App Clip を試す"],
  ["ko", "소변 덩어리 수", "앱 클립 체험하기"],
]) {
  const rendered = renderNFCFallback("/2/e/UEQBAwEgZbsrH_gryrWurvwBEwEBAwUBAwYBAwgIAAAAAAAAAAOWzW4n", language);
  assert.equal(rendered.labels.at(-1), label);
  assert.equal(rendered.values.at(-1), "3");
  assert.equal(rendered.clipLabel, clipLabel);
}

console.log(`Validated ${files.length} HTML files: localized pages, NFC fixed vector, local-only scripts, no known trackers.`);
