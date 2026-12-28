import { mkdir, writeFile } from "node:fs/promises";
import { stickerPage } from "./sticker-guide.mjs";
import { choosingPage } from "./choosing-guide.mjs";
import { dirname, join } from "node:path";

export const siteOrigin = "https://petterdays.app";
export const searchUpdatedDate = "2026-12-28";

const decode = (text) => text.replace(/&#(x[\da-f]+|\d+);/gi, (_, code) => String.fromCodePoint(code[0].toLowerCase() === "x" ? parseInt(code.slice(1), 16) : Number(code)))
  .replaceAll("&quot;", '"').replaceAll("&#39;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&nbsp;", " ").replaceAll("&amp;", "&");

// Export the same public main content as HTML, stripping purely navigational chrome and QR/CTA boilerplate.
export function pageMarkdown(html, canonical, locale) {
  let content = html.match(/<main id="content">([\s\S]*?)<\/main>/)[1];
  content = content
    .replace(/<section class="download-card"[\s\S]*?<\/section>/gi, "")
    .replace(/<section class="related-guides"[\s\S]*?<\/section>/gi, "")
    .replace(/<figure class="download-qr"[\s\S]*?<\/figure>/gi, "")
    .replace(/<div class="story-authors"[\s\S]*?<\/div>/gi, "")
    .replace(/<(svg|script|style|button)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi, "")
    .replace(/<(?:span|div)\b[^>]*aria-hidden="true"[^>]*>[^<]*<\/(?:span|div)>/gi, "")
    .replace(/<img\b[^>]*alt="([^"]*)"[^>]*>/gi, "")
    .replace(/<table\b[^>]*>([\s\S]*?)<\/table>/gi, (_, tableHtml) => {
      const rows = [...tableHtml.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map((r) =>
        [...r[1].matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((cell) =>
          decode(cell[1].replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim().replaceAll("|", "\\|")
        )
      ).filter((r) => r.length);
      if (!rows.length) return "";
      const head = `| ${rows[0].join(" | ")} |`;
      const sep = `| ${rows[0].map(() => "---").join(" | ")} |`;
      const body = rows.slice(1).map((r) => `| ${r.join(" | ")} |`).join("\n");
      return `\n\n${head}\n${sep}${body ? `\n${body}` : ""}\n\n`;
    })
    .replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, label) => {
      const cleanLabel = label.replace(/<[^>]+>/g, "").trim();
      return cleanLabel ? `[${cleanLabel}](${new URL(decode(href), canonical).href}) ` : "";
    })
    .replace(/<h([1-6])\b[^>]*>/gi, (_, level) => `\n\n${"#".repeat(Number(level))} `)
    .replace(/<\/span>\s*<span\b[^>]*>/gi, " ")
    .replace(/<p\b[^>]*>/gi, "\n\n")
    .replace(/<li\b[^>]*>/gi, "\n- ")
    .replace(/<summary\b[^>]*>/gi, "\n\n### ")
    .replace(/<\/(?:h[1-6]|p|section|header|article|figure|figcaption|div|ul|ol|details|blockquote)>|<br\s*\/?\s*>/gi, "\n\n")
    .replace(/<[^>]+>/g, "");
  content = decode(content).replace(/[\t ]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  return `Source: ${canonical}\nLanguage: ${locale}\n\n${content}\n`;
}

export async function writeSearchContent(out, pages, appStoreURL) {
  for (const page of pages) {
    const file = join(out, new URL(page.markdown).pathname);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, page.markdownContent);
  }
  // Put English first so international LLM agents that truncate long documents read English first.
  const localeOrder = ["en", "zh-Hans", "zh-Hant", "ja", "ko"];
  const locales = localeOrder.filter((l) => pages.some((p) => p.locale === l));
  const localeNames = { "zh-Hans": "简体中文", "zh-Hant": "繁體中文", en: "English", ja: "日本語", ko: "한국어" };
  const index = `# Petter Days\n\n> Petter Days is a local-first pet care journal for iPhone and iPad, published by ZhenHui Wang (https://wongkoo.group/). Official website: ${siteOrigin}/.\n\n## Product facts\n\n- Record each pet's water, meals, weight, medication and grooming; create custom record fields, care plans and supply inventory.\n- Turn pet photos into stickers on iPhone or iPad. Assign each sticker to a pet to collect them automatically. Making, keeping and sharing stickers are free, with no limit on the total saved. Select up to 15 stickers to share a pouch as a single image.\n- Requires iOS 18 / iPadOS 18 or later. Available in Simplified Chinese, Traditional Chinese, English, Japanese and Korean.\n- Core records work offline and are stored on the device. No Petter Days account is required. Complete backup, restore, and veterinary brief export are available without a subscription.\n- Optional iCloud sync and household sharing require Petter Days Pro. Each participating caregiver needs a separate Pro subscription. Sharing covers the whole household.\n- NFC shortcuts require a compatible iPhone and a separately obtained writable NFC tag. A tag opens the App; it does not measure a pet's health.\n- The App supports care records and observation, not veterinary diagnosis.\n- Prices and subscription availability are shown by Apple for the visitor's storefront; no fixed price or rating is asserted here.\n- George (cat / 乔治) and Biscuit (dog / 饼干) are the brand's illustrated characters. The developer-story pages are character storytelling, not factual developer biographies.\n\n## Official sources\n\n- [App Store](${appStoreURL}): Official download and current storefront information.\n- [Sitemap](${siteOrigin}/sitemap.xml): Canonical public HTML URLs.\n- [English product & support documentation](${siteOrigin}/llms-en.txt): Compact English-only full text for AI assistants.\n- [Simplified Chinese product & support documentation](${siteOrigin}/llms-zh.txt): Compact Simplified Chinese full text.\n- [Public product documentation, all 5 languages](${siteOrigin}/llms-full.txt): Generated from the same guides in all five languages (English first).\n- [Developer site & free SRR breathing timer](https://wongkoo.group/tools/srr/): Client-side sleeping respiratory rate counter by ZhenHui Wang.\n\n## Pet Town (Interactive web tools, Simplified Chinese)\n\n- [宠物小镇 · Pet Town](${siteOrigin}/town/): Free browser mini-tools and games for pet owners.\n- [时间研究所 · 猫狗年龄换算](${siteOrigin}/town/age/): Cat and dog to human age calculator based on FelineVMA/AAHA and Hill's tables.\n- [宠粮比价器 · Pet Food Price Comparator](${siteOrigin}/town/food/): Compare unit price per kg, daily cost, and days per bag including bonus food.\n- [猫狗禁食与安全食物速查表 · Pet Toxic Food Guide](${siteOrigin}/town/toxic/): Searchable 24-item cat and dog food safety table referencing ASPCA & Pet Poison Helpline.\n- [猫狗每日饮水量与食量计算器 · Daily Water & Calorie (RER/DER) Calculator](${siteOrigin}/town/water/): Estimate daily water ml, RER/DER kcal, and food grams by weight and life stage.\n- [皇家裁缝铺 · 宠物量三围](${siteOrigin}/town/tailor/): Neck, chest, and back measurement guide and printable size card.\n- [猫咪花色图鉴 · Cat Coat Atlas](${siteOrigin}/town/coats/): Visual guide to 15 common cat coat colors and tabby patterns.\n- [宠物法庭 · Pet Court](${siteOrigin}/town/court/): Shareable 24-hour jury voting game for funny pet cases.\n- [深夜开发部 · Pet Job Badge](${siteOrigin}/town/join/): Local photo job badge generator for pets.\n- [哪只猫不一样 · Spot the Cat](${siteOrigin}/town/spot/): Five-round visual spotting challenge.\n\n`;
  const sections = locales.map((locale) => {
    const selected = pages.filter((p) => p.locale === locale && ["home", "guide", choosingPage, "guide/pet-care-records", "guide/nfc", stickerPage, "privacy", "choices", "terms", "support"].includes(p.page));
    return `## ${localeNames[locale]}\n\n${selected.map((p) => `- [${p.title}](${p.canonical}) ([Markdown](${p.markdown}))`).join("\n")}\n`;
  }).join("\n");
  await writeFile(join(out, "llms.txt"), index + sections);
  const fullPages = ["guide", choosingPage, "guide/pet-care-records", "guide/nfc", stickerPage];
  const full = localeOrder.flatMap((locale) => pages.filter((p) => p.locale === locale && fullPages.includes(p.page)));
  await writeFile(join(out, "llms-full.txt"), `${index}\n${full.map((p) => p.markdownContent).join("\n---\n\n")}`);
  const singleLocalePages = [...fullPages, "support", "choices"];
  for (const [locale, filename] of [["en", "llms-en.txt"], ["zh-Hans", "llms-zh.txt"]]) {
    const slice = pages.filter((p) => p.locale === locale && singleLocalePages.includes(p.page));
    await writeFile(join(out, filename), `${index}\n${slice.map((p) => p.markdownContent).join("\n---\n\n")}`);
  }
}
