import { stickerGuides, stickerPouchImage } from "./sticker-guide.mjs";
import { storeLink, downloadQR } from "./download-render.mjs";

export const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const lines = (text) => text.map((line) => `<span>${escape(line)}</span>`).join("");

// Small, rounded illustrations use our own geometry, not vendor artwork.
const symbols = {
  water: '<path d="M32 10C23 23 17 31 17 40a15 15 0 0 0 30 0c0-9-6-17-15-30Z"/><path d="M24 40c0 5 3 8 7 9"/>',
  food: '<path d="M12 30h40l-5 20H17l-5-20Z"/><path d="M19 22c0-4 5-4 5-8m8 8c0-4 5-4 5-8m8 8c0-4 5-4 5-8"/>',
  weight: '<rect x="14" y="12" width="36" height="40" rx="11"/><path d="M24 27a11 11 0 0 1 16 0m-8 0 5-5"/>',
  care: '<path d="M25 13c-5 0-8 4-8 9v7c0 7 7 12 15 12s15-5 15-12v-7c0-5-3-9-8-9H25Z"/><path d="M23 20v10m9-10v10m9-10v10m-9 11v13"/>',
  pill: '<g transform="rotate(-35 32 32)"><rect x="10" y="22" width="44" height="20" rx="10"/><path d="M32 22v20"/></g>',
  custom: '<rect x="16" y="14" width="32" height="39" rx="8"/><rect x="25" y="9" width="14" height="10" rx="4"/><path d="M24 29h16m-16 8h11m-11 8h16"/>',
  tooth: '<path d="M17 14c7-5 10 0 15 0s8-5 15 0c9 8-1 37-7 39-5 1-3-17-8-17s-3 18-8 17c-6-2-16-31-7-39Z"/>',
  offline: '<rect x="20" y="9" width="25" height="46" rx="7"/><path d="M28 47h9M10 21c7-8 18-10 28-7m5 3 11 7M8 9l48 47"/>',
  lock: '<rect x="15" y="27" width="34" height="27" rx="9"/><path d="M23 27V17a9 9 0 0 1 18 0v10m-9 11v7"/>',
  backup: '<path d="M17 23V12h30v11m-31 4-4 26h40l-4-26H16Z"/><path d="M25 36h14m-7-13v-9m-5 5 5-5 5 5"/>',
};
const icon = (name) => `<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${symbols[name]}</svg>`;
export const editorialImage = (name, alt, {className = "", eager = false} = {}) =>
  `<img${className ? ` class="${className}"` : ""} src="/assets/editorial/${name}.webp" data-asset-id="editorial-${name}" width="1536" height="1024" alt="${escape(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const screenPath = (locale, name) => `/assets/home/${locale}/${name}.png`;
const phone = (locale, name, alt, extra = "", eager = false) => `<div class="device phone ${extra}"><img src="${screenPath(locale, name)}" width="660" height="1434" alt="${escape(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`;

const townIcon = `<svg width="54" height="40" viewBox="0 0 54 40" aria-hidden="true" stroke="#354b3d" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
  <path fill="#84b78b" d="M2 24C2 18 5 11 9 11s7 7 7 13a7 7 0 0 1-14 0Z"/><path d="M9 23v12"/>
  <path fill="#fffaf0" d="M16 17 27 7l11 10v18H16Z"/><path fill="#ff925c" d="M13 18 27 4l14 14-4 2L27 10 17 20Z"/>
  <circle cx="27" cy="19" r="2" fill="#ffcd62"/><path fill="#96c3b3" d="M23 35v-6a4 4 0 0 1 8 0v6Z"/>
  <path fill="#ffcf70" d="M36 26h14v9H36Z"/><path fill="#78ab92" d="M34 26l4-7h10l4 7Z"/>
  <path d="M41 30v1m4-1v1M4 35h48"/><path d="m40 8 3-4m1 8 5-1" stroke="#d9733f" stroke-width="2.4"/>
</svg>`;
const arrow = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
const paw = '<svg width="24" height="22" viewBox="0 0 36 34" fill="currentColor" aria-hidden="true"><ellipse cx="5" cy="15" rx="4" ry="5"/><ellipse cx="12" cy="6" rx="4" ry="5.5"/><ellipse cx="23" cy="6" rx="4" ry="5.5"/><ellipse cx="31" cy="15" rx="4" ry="5"/><path d="M9 32C0 29 8 14 18 14s18 15 9 18c-3 1-6-1-9-1s-6 2-9 1Z"/></svg>';
const townEntry = `<a class="town-entry" href="/town/">${townIcon}<span>逛逛宠物小镇</span>${arrow}</a>`;
const townCards = [
  ["join", "深夜开发部", "给它找份工作", "night"],
  ["age", "时间研究所", "你们哪年同岁？", "age"],
  ["court", "宠物法庭", "这事儿谁的错？", "court"],
];
const townShelf = `<section class="town-shelf" aria-labelledby="town-title">
  <div class="town-heading"><h2 id="town-title">${townIcon}宠物小镇</h2><a href="/town/">全部玩法 ${arrow}</a></div>
  <div class="town-cards">${townCards.map(([slug, name, title, art]) =>
    `<a class="town-card" href="/town/${slug}/"><img src="/town/assets/editorial/${art}.webp" data-asset-id="editorial-${art}" width="1536" height="1024" alt="" loading="lazy" decoding="async"><div><span>${name}</span><strong>${title}</strong>${arrow}</div></a>`
  ).join("")}</div>
</section>`;
const pointer = '<svg viewBox="0 0 52 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M42 5Q8 10 15 40M6 31l10 10 8-13"/></svg>';

export function productHome(locale, h, stickerPath) {
  const download = `<a class="store-button" href="${storeLink("home")}">${escape(h.download)} <span aria-hidden="true">↗</span></a>`;
  const screenshot = `${h.screenshot} · `;
  const types = ["water", "food", "weight", "care", "pill", "custom"].map((name, i) => `<div class="type-bubble type-${name}">${icon(name)}<span>${escape(h.records.types[i])}</span></div>`).join("");
  const tabs = h.records.tabs.map((text, i) => `<button type="button" role="tab" id="record-tab-${i}" aria-controls="record-panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${escape(text)}</button>`).join("");
  const panels = ["02-record-types", "03-custom-record"].map((name, i) => `<div class="record-panel" id="record-panel-${i}" role="tabpanel" aria-labelledby="record-tab-${i}" ${i === 0 ? "" : "hidden"} tabindex="0"><p class="panel-caption">${escape(h.records.captions[i])}</p>${phone(locale, name, screenshot + h.records.tabs[i])}</div>`).join("");
  const careRows = ["care", "tooth", "pill"].map((name, i) => `<div class="care-row"><span class="care-row-icon icon-${name}">${icon(name)}</span><div><strong>${escape(h.care.rows[i])}</strong><span>${escape(h.care.repeat)} · ${["10:00", "19:00", "20:00"][i]}</span></div><span class="care-state ${i === 0 ? "is-done" : ""}">${i === 0 ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>' : '<span class="empty-check" aria-hidden="true"></span>'}<span class="sr-only">${escape(i === 0 ? h.care.done : h.care.pending)}</span></span></div>`).join("");
  const careDays = h.care.weekdays.map((day, i) => `<div class="${i === 2 ? "today" : ""}"><span>${escape(day)}</span><strong>${12 + i}</strong>${i === 2 ? '<span class="day-dot" aria-hidden="true"></span>' : ""}</div>`).join("");
  const ownership = ["offline", "lock", "backup"].map((name, i) => `<li>${icon(name)}<span>${escape(h.ownership.items[i])}</span></li>`).join("");
  const heroTabs = h.showcase.tabs.map((text, i) => `<button type="button" role="tab" id="hero-tab-${i}" aria-controls="hero-panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${escape(text)}</button>`).join("");
  const heroPanels = ["01-today", "03-custom-record", "04-warehouse"].map((name, i) => `<div id="hero-panel-${i}" role="tabpanel" aria-labelledby="hero-tab-${i}" ${i === 0 ? "" : "hidden"} tabindex="0"><img src="${screenPath(locale, name)}" width="660" height="1434" alt="${escape(screenshot + h.showcase.tabs[i])}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`).join("");
  const heroCaptions = [h.records.captions[0], h.records.captions[1], h.supplies.intro].map((caption, i) => `<span data-caption-for="hero-panel-${i}" ${i === 0 ? "" : "hidden"}>${escape(caption)}</span>`).join("");
  return `
    <section class="ip-hero" aria-labelledby="hero-title">
      <div class="ip-copy">
        <p class="ip-eyebrow">${paw}${escape(h.appLabel)}<span aria-hidden="true">·</span>iPhone &amp; iPad</p>
        <h1 id="hero-title">${lines(h.hero)}</h1>
        <p class="ip-intro">${lines(h.intro.split("\n"))}</p>
        <div class="hero-actions" data-download-start>${download}${locale === "zh-Hans" ? townEntry : ""}</div>
        <a class="explore-link" href="#features">${escape(h.explore)} <span aria-hidden="true">↓</span></a>
      </div>
      <div class="ip-showcase">
        <div class="ip-stage">
          <div class="ip-name george" aria-hidden="true">${escape(h.companions[0])}${pointer}</div>
          <div class="ip-name biscuit" aria-hidden="true">${escape(h.companions[1])}${pointer}</div>
          <img class="ip-cat" src="/assets/home/ip/cat-sitting-v2.png" alt="" data-asset-id="cat-sitting-v2" width="1400" height="1677">
          <div class="ip-phone"><div class="ip-screen">${heroPanels}</div></div>
          <img class="ip-dog" src="/assets/home/ip/dog-sitting.png" alt="" data-asset-id="dog-sitting" width="1400" height="1568">
        </div>
        <div class="ip-tabs" role="tablist" data-screenshot-tabs aria-label="${escape(h.showcase.label)}">${heroTabs}</div>
        <p class="ip-caption" aria-live="polite">${heroCaptions}</p>
      </div>
    </section>
    ${locale === "zh-Hans" ? townShelf : ""}
    <nav class="story-nav" aria-label="${escape(h.showcase.nav)}"><a href="#features">${escape(h.records.label)}</a><a href="#care">${escape(h.care.label)}</a><a href="#supplies">${escape(h.supplies.label)}</a><a href="#nfc">NFC</a><a href="#stickers">${escape(stickerGuides[locale].label)}</a></nav>
    <section class="records-section product-section" id="features" aria-labelledby="records-title">
      <div class="records-copy"><p class="product-kicker">${escape(h.records.label)}</p><h2 id="records-title">${lines(h.records.title)}</h2><div class="record-tabs" role="tablist" data-screenshot-tabs aria-label="${escape(h.records.label)}">${tabs}</div><div class="type-cloud">${types}</div></div>
      <div class="record-stage">${panels}</div>
    </section>
    <div class="life-grid product-section">
      <section id="care" class="life-card care-card" aria-labelledby="care-title"><div class="card-heading"><p class="product-kicker">${escape(h.care.label)}</p><h2 id="care-title">${lines(h.care.title)}</h2><p>${escape(h.care.intro)}</p></div><div class="care-illustration" role="img" aria-label="${escape(h.nfc.illustration + ' · ' + h.care.label)}"><div class="care-week">${careDays}</div><div class="care-tasks">${careRows}</div></div><small class="illustration-note">${escape(h.nfc.illustration)}</small></section>
      <section id="supplies" class="life-card supplies-card" aria-labelledby="supplies-title"><div class="card-heading"><p class="product-kicker">${escape(h.supplies.label)}</p><h2 id="supplies-title">${lines(h.supplies.title)}</h2><p>${escape(h.supplies.intro)}</p></div><div class="supplies-visual">${phone(locale, "04-warehouse", screenshot + h.supplies.label)}<div class="supply-labels" aria-hidden="true">${h.supplies.tags.map((tag) => `<span>${escape(tag)}</span>`).join("")}</div></div></section>
    </div>
    <div class="home-extras product-section">
      <section class="nfc-section" id="nfc" aria-labelledby="nfc-title"><div class="nfc-copy"><p class="product-kicker">${escape(h.nfc.label)}</p><h2 id="nfc-title">${lines(h.nfc.title)}</h2><p>${escape(h.nfc.intro)}</p><small>${escape(h.nfc.note)}</small></div><figure class="nfc-art"><img src="/assets/home/${locale}/nfc.svg" width="1320" height="1550" alt="${escape(h.nfc.illustration + ' · ' + h.nfc.label)}" loading="lazy" decoding="async"><figcaption>${escape(h.nfc.illustration)}</figcaption></figure></section>
      <aside id="stickers" class="home-sticker-guide"><img src="${stickerPouchImage(locale)}" width="640" height="800" loading="lazy" decoding="async" alt=""><div><h2>${escape(stickerGuides[locale].title)}</h2><a class="explore-link" href="${stickerPath}">${escape(stickerGuides[locale].label)} <span aria-hidden="true">→</span></a></div></aside>
    </div>
    <section class="devices-story product-section" aria-labelledby="devices-title"><div><p class="product-kicker">iPhone &amp; iPad</p><h2 id="devices-title">${lines(h.showcase.devices)}</h2><p>${escape(h.devices)}</p></div><figure><img src="${screenPath(locale, "ipad-today")}" alt="${escape(screenshot + "iPad")}" width="900" height="1200" loading="lazy" decoding="async"><figcaption>${escape(screenshot + "iPad")}</figcaption></figure></section>
    <section class="ownership-section product-section" aria-labelledby="ownership-title"><h2 id="ownership-title">${lines(h.ownership.title)}</h2><ul>${ownership}</ul></section>
    <section class="product-closing">${editorialImage("meal", h.showcase.meal, {className: "closing-characters"})}<h2>${escape(h.closing)}</h2><p>${escape(h.platforms)}</p><div class="download-options"><div data-download-end>${download}</div>${downloadQR(locale, "home")}</div></section>`;
}
