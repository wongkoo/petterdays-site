export const templateIcons = [
  // play / daily (9)
  { slug: "play", label: "逗猫棒", cat: "play" },
  { slug: "ball", label: "玩具球", cat: "play" },
  { slug: "sun", label: "晒太阳", cat: "play" },
  { slug: "sleep", label: "睡觉", cat: "play" },
  { slug: "timer", label: "计时", cat: "play" },
  { slug: "training", label: "训犬", cat: "play" },
  { slug: "camera", label: "拍照", cat: "play" },
  { slug: "mood", label: "情绪", cat: "play" },
  { slug: "travel", label: "出行", cat: "play" },
  // food / treats (9)
  { slug: "treat", label: "零食", cat: "food" },
  { slug: "fish", label: "罐头鱼", cat: "food" },
  { slug: "milk", label: "喂奶", cat: "food" },
  { slug: "bone", label: "大骨头", cat: "food" },
  { slug: "catnip", label: "猫薄荷", cat: "food" },
  { slug: "bowl", label: "加餐碗", cat: "food" },
  { slug: "egg", label: "蛋黄", cat: "food" },
  { slug: "apple", label: "果蔬", cat: "food" },
  { slug: "waterdrop", label: "营养水", cat: "food" },
  // health / medical (9)
  { slug: "nebulizer", label: "雾化", cat: "health" },
  { slug: "thermometer", label: "体温", cat: "health" },
  { slug: "fluid", label: "皮下补液", cat: "health" },
  { slug: "eyedrop", label: "滴眼液", cat: "health" },
  { slug: "eardrop", label: "洗耳液", cat: "health" },
  { slug: "ointment", label: "软膏", cat: "health" },
  { slug: "scale", label: "健康秤", cat: "health" },
  { slug: "bandage", label: "创可贴", cat: "health" },
  { slug: "pillbox", label: "药盒", cat: "health" },
  // care / cute (9)
  { slug: "paw", label: "爪印", cat: "care" },
  { slug: "bow", label: "美容", cat: "care" },
  { slug: "heart", label: "陪伴", cat: "care" },
  { slug: "star", label: "特别", cat: "care" },
  { slug: "shower", label: "冲洗", cat: "care" },
  { slug: "hairbrush", label: "梳护", cat: "care" },
  { slug: "collar", label: "项圈铃", cat: "care" },
  { slug: "bed", label: "小窝", cat: "care" },
  { slug: "car", label: "乘车", cat: "care" },
];

export const templatesPageContent = {
  updatedDate: "2026-12-31",
  title: "自定义记录模板工坊 — Petter Days",
  description: "挑选精选宠物自定义记录模板，或在线制作带柔和徽章图标、自制彩色徽章或自定义图片的模板，一键发给好友或扫码导入 Petter Days。",
};

export function renderTemplatesPage({ appStoreURL, campaignURL }) {
  const iconButtons = templateIcons
    .map(
      (item) =>
        `<button type="button" class="tpl-icon-btn${item.slug === "nebulizer" ? " is-selected" : ""}" data-icon-slug="${item.slug}" data-icon-cat="${item.cat}" aria-label="${item.label}" title="${item.label}"${item.cat === "health" ? "" : " hidden"}><img src="/assets/template-icons/${item.slug}.svg" width="38" height="38" alt=""></button>`
    )
    .join("");

  const paletteSwatches = [
    ["amber", "暖黄"],
    ["peach", "桃橘"],
    ["mint", "薄荷"],
    ["sky", "晴空"],
    ["lavender", "丁香"],
    ["rose", "玫瑰"],
    ["coral", "珊瑚"],
    ["sage", "鼠尾草"],
  ]
    .map(
      ([key, label], i) =>
        `<button type="button" class="tpl-swatch${i === 0 ? " is-selected" : ""}" data-badge-palette="${key}" aria-label="${label}" title="${label}"></button>`
    )
    .join("");

  return `
<header class="legal-hero tpl-hero">
  <p class="eyebrow">模板工坊</p>
  <h1>自定义记录模板工坊</h1>
  <p>挑一份现成模板直接用，或自己搭配填写项和图标——口令、扫码、文件都能导入 Petter Days。</p>
  <div class="tpl-hero-actions">
    <a class="button" href="#builder">自己制作模板</a>
    <a class="button secondary" href="${campaignURL("guide/content")}">下载 Petter Days ↗</a>
  </div>
</header>

<main class="tpl-shell">
  <nav class="tpl-inapp-tabs" id="tpl-inapp-tabs" aria-label="快捷切换" hidden>
    <a class="tpl-inapp-tab is-active" href="#library">精选模板</a>
    <a class="tpl-inapp-tab" href="#builder">自己制作</a>
  </nav>

  <section class="tpl-section" id="library">
    <div class="tpl-section-head">
      <h2>模板库</h2>
      <p id="tpl-library-sub">点击复制口令、扫码，或下载文件发给好友。</p>
    </div>
    <div class="tpl-grid" id="tpl-library-grid"></div>
  </section>

  <section class="tpl-section" id="builder">
    <div class="tpl-section-head">
      <h2>模板制作器</h2>
      <p>全程在本地处理，不会上传任何图片或记录内容。</p>
    </div>
    <div class="tpl-builder-layout">
      <div class="tpl-panel tpl-form-panel">
        <div class="tpl-field-row">
          <label class="tpl-label" for="tpl-name">模板名称 <span class="tpl-req">*</span></label>
          <input id="tpl-name" class="tpl-input" type="text" maxlength="40" placeholder="如：雾化护理、皮下补液、训犬打卡" value="雾化护理">
        </div>

        <div class="tpl-field-row">
          <span class="tpl-label">所属分组</span>
          <div class="tpl-seg" role="radiogroup" aria-label="所属分组">
            <button type="button" class="tpl-seg-btn" data-group="daily">日常</button>
            <button type="button" class="tpl-seg-btn" data-group="health">健康</button>
            <button type="button" class="tpl-seg-btn is-active" data-group="care">护理</button>
          </div>
        </div>

        <div class="tpl-field-row">
          <span class="tpl-label">模板图标</span>
          <div class="tpl-seg tpl-icon-tabs" role="tablist" aria-label="图标类型">
            <button type="button" class="tpl-seg-btn is-active" data-icon-tab="builtin">精选图标</button>
            <button type="button" class="tpl-seg-btn" data-icon-tab="badge">自制徽章</button>
            <button type="button" class="tpl-seg-btn" data-icon-tab="custom">自定义图片</button>
          </div>

          <div class="tpl-icon-pane" data-pane="builtin">
            <div class="tpl-cat-pills" role="tablist" aria-label="图标分类">
              <button type="button" class="tpl-cat-pill" data-cat-filter="play">玩耍</button>
              <button type="button" class="tpl-cat-pill" data-cat-filter="food">饮食</button>
              <button type="button" class="tpl-cat-pill is-active" data-cat-filter="health">健康</button>
              <button type="button" class="tpl-cat-pill" data-cat-filter="care">洗护</button>
            </div>
            <div class="tpl-icon-grid">${iconButtons}</div>
          </div>

          <div class="tpl-icon-pane" data-pane="badge" hidden>
            <div class="tpl-swatch-row">${paletteSwatches}</div>
            <div class="tpl-badge-input-row">
              <input id="tpl-badge-text" class="tpl-input tpl-emoji-input" type="text" maxlength="4" placeholder="输入 1–2 个字或一个 Emoji，如 雾 / 💊" value="雾">
            </div>
            <p class="tpl-help">柔和底色搭配任意单字或 Emoji，同样支持复制口令和扫码分享。</p>
          </div>

          <div class="tpl-icon-pane" data-pane="custom" hidden>
            <label class="tpl-upload-box" for="tpl-icon-file">
              <span class="tpl-upload-title">选择图片（PNG / JPG / WebP）</span>
              <span class="tpl-upload-sub">本地自动裁成圆角图标，不会上传</span>
              <input id="tpl-icon-file" type="file" accept="image/png,image/jpeg,image/webp" hidden>
            </label>
            <div class="tpl-custom-status" id="tpl-custom-status" hidden>
              <img id="tpl-custom-thumb" width="44" height="44" alt="">
              <span id="tpl-custom-meta"></span>
              <button type="button" class="tpl-link-btn" id="tpl-custom-clear">移除</button>
            </div>
            <p class="tpl-help">含自定义图片时，推荐下载文件发给好友，导入后自动同步到家庭与小组件。</p>
          </div>
        </div>

        <div class="tpl-field-row">
          <div class="tpl-row-head">
            <span class="tpl-label">记录内容（不填即为一键打卡）</span>
            <button type="button" class="tpl-add-btn" id="tpl-add-field">+ 添加一项</button>
          </div>
          <div class="tpl-fields-list" id="tpl-fields-list"></div>
        </div>
      </div>

      <aside class="tpl-panel tpl-preview-panel">
        <div class="tpl-preview-eyebrow">App 效果预览</div>
        <div class="tpl-app-card">
          <div class="tpl-app-card-head">
            <div class="tpl-app-badge" id="tpl-preview-icon"></div>
            <div>
              <div class="tpl-app-name" id="tpl-preview-name">雾化护理</div>
              <div class="tpl-app-meta" id="tpl-preview-meta">护理 · 3 项</div>
            </div>
          </div>
          <div class="tpl-app-fields" id="tpl-preview-fields"></div>
          <div class="tpl-app-footer">
            <span>Petter Days</span>
            <span>记录模板</span>
          </div>
        </div>

        <div class="tpl-export-actions">
          <button type="button" class="tpl-btn-primary" id="tpl-import-app" hidden>导入到 App</button>
          <button type="button" class="tpl-btn-primary" id="tpl-download-txt">下载文件</button>
          <button type="button" class="tpl-btn-soft" id="tpl-copy-code">复制口令</button>
          <button type="button" class="tpl-btn-outline" id="tpl-show-qr">扫码导入</button>
        </div>
        <p class="tpl-export-note" id="tpl-export-note"></p>

        <details class="tpl-json-details">
          <summary>开发者选项</summary>
          <pre class="tpl-json-pre" id="tpl-json-output"></pre>
          <button type="button" class="tpl-btn-outline tpl-btn-sm" id="tpl-copy-json">复制原始配置</button>
        </details>
      </aside>
    </div>
  </section>

  <section class="tpl-section tpl-ai-section" id="ai">
    <div class="tpl-ai-card">
      <div>
        <p class="eyebrow">AI 辅助</p>
        <h2>让 AI 帮你设计专属模板</h2>
        <p>1. 复制提示词发给豆包、DeepSeek 或 ChatGPT → 2. 告诉它想记什么 → 3. 复制整段回复，粘贴到 Petter Days「自定义记录」即可。</p>
      </div>
      <div class="tpl-ai-actions">
        <button type="button" class="tpl-btn-primary" id="tpl-copy-ai-prompt">复制 AI 提示词</button>
        <a class="tpl-btn-outline" href="${appStoreURL}">前往 App Store</a>
      </div>
    </div>
  </section>
</main>

<div class="tpl-modal" id="tpl-qr-modal" hidden>
  <div class="tpl-modal-backdrop" data-close-modal="1"></div>
  <div class="tpl-modal-card" role="dialog" aria-modal="true" aria-labelledby="tpl-qr-title">
    <button type="button" class="tpl-modal-close" data-close-modal="1" aria-label="关闭">×</button>
    <h3 id="tpl-qr-title">扫码导入模板</h3>
    <div class="tpl-qr-box" id="tpl-qr-box"></div>
    <p class="tpl-qr-hint">打开 Petter Days → 新增记录 → 自定义记录 → 扫码导入</p>
  </div>
</div>

<div class="tpl-toast" id="tpl-toast" hidden></div>
`;
}
