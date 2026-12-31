const GROUP_LABELS = { daily: "日常", health: "健康", care: "护理" };
const TYPE_LABELS = {
  shortText: "短文本",
  longText: "多行文本",
  number: "数值",
  duration: "时长计时",
  date: "日期",
  dateTime: "日期时间",
  singleChoice: "单选",
  multipleChoice: "多选",
  boolean: "开关",
};

const BADGE_PALETTES = {
  amber:    { bg: "#FCEFD4", fg: "#C97D16" },
  peach:    { bg: "#FFE6DC", fg: "#D6653B" },
  mint:     { bg: "#DFF5E8", fg: "#2F965D" },
  sky:      { bg: "#DFF1FC", fg: "#2D7FC4" },
  lavender: { bg: "#EFE5FA", fg: "#7D56C4" },
  rose:     { bg: "#FDE4EC", fg: "#CA547C" },
  coral:    { bg: "#FFE8E5", fg: "#CC4B37" },
  sage:     { bg: "#E2F2EC", fg: "#2E8A78" },
};

const BUILTIN_ICONS = [
  ["play", "逗猫棒"], ["ball", "玩具球"], ["sun", "晒太阳"],
  ["sleep", "睡觉"], ["timer", "计时"], ["training", "训犬"],
  ["camera", "拍照"], ["mood", "情绪"], ["travel", "出行"],
  ["treat", "零食"], ["fish", "罐头鱼"], ["milk", "喂奶"],
  ["bone", "大骨头"], ["catnip", "猫薄荷"], ["bowl", "加餐碗"],
  ["egg", "蛋黄"], ["apple", "果蔬"], ["waterdrop", "营养水"],
  ["nebulizer", "雾化"], ["thermometer", "体温"], ["fluid", "皮下补液"],
  ["eyedrop", "滴眼液"], ["eardrop", "洗耳液"], ["ointment", "软膏"],
  ["scale", "健康秤"], ["bandage", "创可贴"], ["pillbox", "药盒"],
  ["paw", "爪印"], ["bow", "美容"], ["heart", "陪伴"],
  ["star", "特别"], ["shower", "冲洗"], ["hairbrush", "梳护"],
  ["collar", "项圈铃"], ["bed", "小窝"], ["car", "乘车"],
];

const CURATED_TEMPLATES = [
  {
    format: "petterdays.template.v1",
    name: "雾化护理",
    group: "care",
    icon: "builtin:nebulizer",
    desc: "适合哮喘或呼吸道护理家庭，记录药物、雾化时长与配合度。",
    fields: [
      { name: "药物名称", type: "shortText", required: true },
      { name: "雾化时长", type: "duration", required: true },
      { name: "配合度", type: "singleChoice", options: ["很配合", "一般", "抗拒"] },
    ],
  },
  {
    format: "petterdays.template.v1",
    name: "皮下补液",
    group: "health",
    icon: "builtin:fluid",
    desc: "老年肾衰护理高频模板，记录补液量、位置与耗时。",
    fields: [
      { name: "补液量", type: "number", required: true, unit: "ml" },
      { name: "注射部位", type: "singleChoice", options: ["左侧肩胛", "右侧肩胛", "背部"] },
      { name: "补液耗时", type: "duration" },
      { name: "漏液", type: "boolean" },
    ],
  },
  {
    format: "petterdays.template.v1",
    name: "幼宠喂奶",
    group: "daily",
    icon: "builtin:milk",
    desc: "适合奶猫奶狗家庭，快速记录奶量、精神状态和是否排便。",
    fields: [
      { name: "奶量", type: "number", required: true, unit: "ml" },
      { name: "状态", type: "singleChoice", options: ["很积极", "一般", "不肯喝"] },
      { name: "顺便排便", type: "boolean" },
    ],
  },
  {
    format: "petterdays.template.v1",
    name: "居家体温",
    group: "health",
    icon: "builtin:thermometer",
    desc: "发烧或术后观察，记录体温数值与测量部位。",
    fields: [
      { name: "体温", type: "number", required: true, unit: "°C" },
      { name: "部位", type: "singleChoice", options: ["耳温", "肛温"] },
    ],
  },
  {
    format: "petterdays.template.v1",
    name: "训犬打卡",
    group: "daily",
    icon: "builtin:training",
    desc: "记录训练科目、专注时长与掌握度。",
    fields: [
      { name: "训练科目", type: "shortText", required: true },
      { name: "训练时长", type: "duration", required: true },
      { name: "掌握度", type: "singleChoice", options: ["已掌握", "练习中", "待加强"] },
    ],
  },
  {
    format: "petterdays.template.v1",
    name: "外出社交",
    group: "daily",
    icon: "builtin:car",
    desc: "记录带出门玩耍、乘车或聚会的地点、时长与反应。",
    fields: [
      { name: "地点", type: "shortText" },
      { name: "耗时", type: "duration" },
      { name: "状态", type: "multipleChoice", options: ["开心", "紧张", "犯困"] },
    ],
  },
];

const state = {
  name: "雾化护理",
  group: "care",
  iconTab: "builtin",
  catFilter: "health",
  builtinSlug: "nebulizer",
  badgePalette: "amber",
  badgeText: "雾",
  customPngBase64: null,
  customBytes: 0,
  fields: [
    { name: "药物名称", type: "shortText", required: true, unit: "", optionsText: "" },
    { name: "雾化时长", type: "duration", required: true, unit: "", optionsText: "" },
    { name: "配合度", type: "singleChoice", required: false, unit: "", optionsText: "很配合, 一般, 抗拒" },
  ],
};

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("tpl-toast");
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
}

function hasNativeImportBridge() {
  return Boolean(window.webkit?.messageHandlers?.petterDaysTemplateImport?.postMessage);
}

function isInAppMode() {
  return hasNativeImportBridge() || new URLSearchParams(window.location.search).get("inapp") === "1";
}

function isLikelyIOSBrowser() {
  return /iPhone|iPad|iPod/i.test(navigator.userAgent)
    || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

function postToNativeApp(payload) {
  window.webkit.messageHandlers.petterDaysTemplateImport.postMessage(JSON.stringify(payload));
}

async function openInExternalApp(payload) {
  const code = await encodeShortCode(payload);
  if (!code) {
    showToast("含自定义图片，请先点击「下载文件」再导入");
    return;
  }
  window.location.href = `petterdays://import-template?code=${encodeURIComponent(code)}`;
}

function initHostMode() {
  const importBtn = document.getElementById("tpl-import-app");
  const downloadBtn = document.getElementById("tpl-download-txt");
  const qrBtn = document.getElementById("tpl-show-qr");
  const tabs = document.getElementById("tpl-inapp-tabs");
  const libSub = document.getElementById("tpl-library-sub");

  if (isInAppMode()) {
    document.body.classList.add("tpl-in-app");
    if (tabs) tabs.hidden = false;
    if (libSub) libSub.textContent = "点一下即可预览添加，也能先编辑再用";
    if (importBtn) {
      importBtn.hidden = false;
      importBtn.textContent = "导入到 App";
    }
    if (downloadBtn) {
      downloadBtn.classList.remove("tpl-btn-primary");
      downloadBtn.classList.add("tpl-btn-soft");
    }
    if (qrBtn) qrBtn.hidden = true;
  } else if (isLikelyIOSBrowser() && importBtn) {
    importBtn.hidden = false;
    importBtn.textContent = "在 App 中导入";
    if (downloadBtn) {
      downloadBtn.classList.remove("tpl-btn-primary");
      downloadBtn.classList.add("tpl-btn-soft");
    }
  }
}

function base64UrlEncode(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

function canonicalStringify(value) {
  if (Array.isArray(value)) return `[${value.map(canonicalStringify).join(",")}]`;
  if (value && typeof value === "object") {
    const keys = Object.keys(value).filter((k) => value[k] !== undefined && value[k] !== null).sort();
    return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalStringify(value[k])}`).join(",")}}`;
  }
  return JSON.stringify(value);
}

async function encodeShortCode(payload) {
  if (payload.iconPngBase64) return null;
  if (typeof CompressionStream === "undefined") return null;
  const compact = canonicalStringify(payload);
  const cs = new CompressionStream("deflate-raw");
  const writer = cs.writable.getWriter();
  writer.write(new TextEncoder().encode(compact));
  writer.close();
  const buf = await new Response(cs.readable).arrayBuffer();
  const token = `PD1:${base64UrlEncode(new Uint8Array(buf))}`;
  return token.length <= 2000 ? token : null;
}

function isLikelyEmoji(str) {
  return /\p{Extended_Pictographic}/u.test(str);
}

function buildPayload() {
  const fields = state.fields
    .map((f) => {
      const name = f.name.trim();
      if (!name) return null;
      const item = { name, type: f.type };
      if (f.required) item.required = true;
      if (f.type === "number" && f.unit.trim()) item.unit = f.unit.trim();
      if (f.type === "singleChoice" || f.type === "multipleChoice") {
        const opts = f.optionsText.split(/[,，、\n]/).map((s) => s.trim()).filter(Boolean);
        item.options = Array.from(new Set(opts)).slice(0, 30);
      }
      return item;
    })
    .filter(Boolean);

  const payload = {
    format: "petterdays.template.v1",
    name: state.name.trim() || "未命名模板",
    group: state.group,
    fields,
  };
  if (state.iconTab === "builtin") {
    payload.icon = `builtin:${state.builtinSlug}`;
  } else if (state.iconTab === "badge" && state.badgeText.trim()) {
    const clean = state.badgeText.trim().slice(0, 2);
    const kind = isLikelyEmoji(clean) ? "emoji" : "text";
    payload.icon = `badge:${state.badgePalette}:${kind}:${clean}`;
  } else if (state.iconTab === "custom" && state.customPngBase64) {
    payload.iconPngBase64 = state.customPngBase64;
  } else {
    payload.icon = `builtin:${state.builtinSlug}`;
  }
  return payload;
}

function renderIconElement(container, payload) {
  container.textContent = "";
  container.style.background = "";
  container.style.color = "";
  if (payload.iconPngBase64) {
    const img = document.createElement("img");
    img.src = `data:image/png;base64,${payload.iconPngBase64}`;
    img.alt = "";
    container.appendChild(img);
  } else if (payload.icon && payload.icon.startsWith("badge:")) {
    const parts = payload.icon.split(":");
    const pal = BADGE_PALETTES[parts[1]] || BADGE_PALETTES.amber;
    const val = parts.slice(3).join(":");
    container.style.background = pal.bg;
    container.style.color = pal.fg;
    const span = document.createElement("span");
    span.className = "tpl-badge-glyph";
    span.textContent = val;
    container.appendChild(span);
  } else if (payload.icon && payload.icon.startsWith("emoji:")) {
    container.textContent = payload.icon.slice(6);
  } else if (payload.icon && payload.icon.startsWith("builtin:")) {
    const slug = payload.icon.slice(8);
    const img = document.createElement("img");
    img.src = `/assets/template-icons/${slug}.svg`;
    img.alt = "";
    container.appendChild(img);
  } else {
    container.textContent = "🐾";
  }
}

function downloadTemplateFile(payload) {
  const safeName = payload.name.replace(/[\\/:*?"<>|]/g, "-").slice(0, 40) || "Template";
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${safeName}-PetterDays模板.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast("已下载模板文件");
}

function openQRModal(text, title) {
  const modal = document.getElementById("tpl-qr-modal");
  const box = document.getElementById("tpl-qr-box");
  const heading = document.getElementById("tpl-qr-title");
  if (!modal || !box || typeof window.qrcode !== "function") return;
  heading.textContent = title || "扫码导入模板";
  const qr = window.qrcode(0, "M");
  qr.addData(text);
  qr.make();
  box.innerHTML = qr.createSvgTag(4, 2);
  modal.hidden = false;
}

function aiPromptText() {
  const icons = BUILTIN_ICONS.map(([slug, label]) => `- builtin:${slug}（${label}）`).join("\n");
  return `请帮我设计一个 Petter Days 宠物 App 的自定义记录模板，并严格只输出一个符合以下 JSON 格式的代码块（不要加多余字段，也不要生成 iconPngBase64）：

格式说明：
- format: 固定 "petterdays.template.v1"
- name: 模板名称（1–40 字）
- group: 建议分组，仅可选 "daily"（日常）/ "health"（健康）/ "care"（护理）
- icon: 从下方内置图标中选一个，或用 "badge:amber:text:雾" 这样的柔和徽章（配色可选 amber/peach/mint/sky/lavender/rose/coral/sage），或 "emoji:💊"
- fields: 0–20 个字段数组（纯打卡可为空数组 []），每个字段包含：
  - name: 字段名（1–40 字）
  - type: 仅可选 "shortText"（短文本）/ "longText"（多行文本）/ "number"（数值）/ "duration"（时长计时）/ "date"（日期）/ "dateTime"（日期时间）/ "singleChoice"（单选）/ "multipleChoice"（多选）/ "boolean"（开关）
  - required: 可选，true 或 false
  - unit: 可选，仅 type 为 "number" 时填写单位
  - options: 仅 type 为 "singleChoice" 或 "multipleChoice" 时必填（字符串数组）

可用内置图标：
${icons}

我想记录的是：【在这里描述你的需求】`;
}

function renderLibrary() {
  const grid = document.getElementById("tpl-library-grid");
  if (!grid) return;
  grid.textContent = "";
  for (const tpl of CURATED_TEMPLATES) {
    const cleanPayload = {
      format: tpl.format,
      name: tpl.name,
      group: tpl.group,
      icon: tpl.icon,
      fields: tpl.fields,
    };
    const card = document.createElement("article");
    card.className = "tpl-card";

    const head = document.createElement("div");
    head.className = "tpl-card-head";
    const icon = document.createElement("div");
    icon.className = "tpl-card-icon";
    renderIconElement(icon, cleanPayload);
    const metaWrap = document.createElement("div");
    const title = document.createElement("div");
    title.className = "tpl-card-title";
    title.textContent = tpl.name;
    const meta = document.createElement("div");
    meta.className = "tpl-card-meta";
    meta.textContent = `${GROUP_LABELS[tpl.group] || "日常"} · ${tpl.fields.length === 0 ? "一键打卡" : `${tpl.fields.length} 项`}`;
    metaWrap.append(title, meta);
    head.append(icon, metaWrap);

    const desc = document.createElement("p");
    desc.className = "tpl-card-desc";
    desc.textContent = tpl.desc;

    const tags = document.createElement("div");
    tags.className = "tpl-tags";
    if (tpl.fields.length === 0) {
      const span = document.createElement("span");
      span.className = "tpl-tag";
      span.textContent = "一键打卡";
      tags.appendChild(span);
    } else {
      for (const f of tpl.fields) {
        const span = document.createElement("span");
        span.className = "tpl-tag";
        span.textContent = f.name;
        tags.appendChild(span);
      }
    }

    const actions = document.createElement("div");
    actions.className = "tpl-card-actions";

    const loadIntoBuilder = () => {
      state.name = tpl.name;
      state.group = tpl.group;
      state.iconTab = "builtin";
      state.builtinSlug = tpl.icon.replace("builtin:", "");
      const matched = document.querySelector(`[data-icon-slug="${state.builtinSlug}"]`);
      if (matched?.dataset.iconCat) state.catFilter = matched.dataset.iconCat;
      state.customPngBase64 = null;
      state.fields = tpl.fields.map((f) => ({
        name: f.name,
        type: f.type,
        required: Boolean(f.required),
        unit: f.unit || "",
        optionsText: (f.options || []).join(", "),
      }));
      syncBuilderControls();
      document.getElementById("builder")?.scrollIntoView({ behavior: "smooth" });
      showToast(`已载入「${tpl.name}」到制作器`);
    };

    if (hasNativeImportBridge()) {
      const btnImport = document.createElement("button");
      btnImport.type = "button";
      btnImport.className = "tpl-chip-btn is-primary";
      btnImport.dataset.importTemplate = tpl.name;
      btnImport.textContent = "导入模板";
      btnImport.addEventListener("click", () => {
        postToNativeApp(cleanPayload);
      });

      const btnTweak = document.createElement("button");
      btnTweak.type = "button";
      btnTweak.className = "tpl-chip-btn";
      btnTweak.textContent = "编辑";
      btnTweak.addEventListener("click", loadIntoBuilder);

      actions.append(btnImport, btnTweak);
    } else {
      if (isLikelyIOSBrowser()) {
        const btnOpenApp = document.createElement("button");
        btnOpenApp.type = "button";
        btnOpenApp.className = "tpl-chip-btn is-primary";
        btnOpenApp.textContent = "在 App 中导入";
        btnOpenApp.addEventListener("click", () => openInExternalApp(cleanPayload));
        actions.append(btnOpenApp);
      }

      const btnCode = document.createElement("button");
      btnCode.type = "button";
      btnCode.className = isLikelyIOSBrowser() ? "tpl-chip-btn" : "tpl-chip-btn is-primary";
      btnCode.textContent = "复制口令";
      btnCode.addEventListener("click", async () => {
        const code = await encodeShortCode(cleanPayload);
        await navigator.clipboard.writeText(code || JSON.stringify(cleanPayload, null, 2));
        showToast(`已复制「${tpl.name}」口令`);
      });

      const btnQR = document.createElement("button");
      btnQR.type = "button";
      btnQR.className = "tpl-chip-btn";
      btnQR.textContent = "扫码";
      btnQR.addEventListener("click", async () => {
        const code = await encodeShortCode(cleanPayload);
        if (code) openQRModal(code, `扫码导入：${tpl.name}`);
        else showToast("请直接点击「下载文件」发给好友");
      });

      const btnTxt = document.createElement("button");
      btnTxt.type = "button";
      btnTxt.className = "tpl-chip-btn";
      btnTxt.textContent = "下载";
      btnTxt.addEventListener("click", () => downloadTemplateFile(cleanPayload));

      const btnEdit = document.createElement("button");
      btnEdit.type = "button";
      btnEdit.className = "tpl-chip-btn";
      btnEdit.textContent = "编辑";
      btnEdit.addEventListener("click", loadIntoBuilder);

      actions.append(btnCode, btnQR, btnTxt, btnEdit);
    }
    card.append(head, desc, tags, actions);
    grid.appendChild(card);
  }
}

function renderFieldsEditor() {
  const list = document.getElementById("tpl-fields-list");
  if (!list) return;
  list.textContent = "";
  state.fields.forEach((field, index) => {
    const card = document.createElement("div");
    card.className = "tpl-field-card";

    const top = document.createElement("div");
    top.className = "tpl-field-card-top";
    const nameInput = document.createElement("input");
    nameInput.className = "tpl-input";
    nameInput.placeholder = "项目名称";
    nameInput.maxLength = 40;
    nameInput.value = field.name;
    nameInput.addEventListener("input", () => {
      field.name = nameInput.value;
      updatePreview();
    });

    const select = document.createElement("select");
    select.className = "tpl-select";
    for (const [value, label] of Object.entries(TYPE_LABELS)) {
      const opt = document.createElement("option");
      opt.value = value;
      opt.textContent = label;
      if (value === field.type) opt.selected = true;
      select.appendChild(opt);
    }
    select.addEventListener("change", () => {
      field.type = select.value;
      renderFieldsEditor();
      updatePreview();
    });

    const del = document.createElement("button");
    del.type = "button";
    del.className = "tpl-icon-del";
    del.textContent = "×";
    del.setAttribute("aria-label", "删除这一项");
    del.addEventListener("click", () => {
      state.fields.splice(index, 1);
      renderFieldsEditor();
      updatePreview();
    });
    top.append(nameInput, select, del);

    const bottom = document.createElement("div");
    bottom.className = "tpl-field-card-bottom";
    const reqLabel = document.createElement("label");
    const reqCheck = document.createElement("input");
    reqCheck.type = "checkbox";
    reqCheck.checked = field.required;
    reqCheck.addEventListener("change", () => {
      field.required = reqCheck.checked;
      updatePreview();
    });
    reqLabel.append(reqCheck, " 必填");
    bottom.appendChild(reqLabel);

    if (field.type === "number") {
      const unitInput = document.createElement("input");
      unitInput.className = "tpl-input tpl-field-unit";
      unitInput.placeholder = "单位，如 ml";
      unitInput.maxLength = 16;
      unitInput.value = field.unit;
      unitInput.addEventListener("input", () => {
        field.unit = unitInput.value;
        updatePreview();
      });
      bottom.appendChild(unitInput);
    }

    card.append(top, bottom);

    if (field.type === "singleChoice" || field.type === "multipleChoice") {
      const optArea = document.createElement("textarea");
      optArea.className = "tpl-textarea";
      optArea.placeholder = "输入选项，用逗号或换行分隔（如：很配合, 一般, 抗拒）";
      optArea.value = field.optionsText;
      optArea.addEventListener("input", () => {
        field.optionsText = optArea.value;
        updatePreview();
      });
      card.appendChild(optArea);
    }

    list.appendChild(card);
  });
}

function updatePreview() {
  const payload = buildPayload();
  const iconBox = document.getElementById("tpl-preview-icon");
  const nameBox = document.getElementById("tpl-preview-name");
  const metaBox = document.getElementById("tpl-preview-meta");
  const fieldsBox = document.getElementById("tpl-preview-fields");
  const jsonBox = document.getElementById("tpl-json-output");
  const btnCode = document.getElementById("tpl-copy-code");
  const btnQR = document.getElementById("tpl-show-qr");
  const note = document.getElementById("tpl-export-note");

  if (iconBox) renderIconElement(iconBox, payload);
  if (nameBox) nameBox.textContent = payload.name;
  if (metaBox) metaBox.textContent = `${GROUP_LABELS[payload.group] || "日常"} · ${payload.fields.length === 0 ? "一键打卡" : `${payload.fields.length} 项`}`;

  if (fieldsBox) {
    fieldsBox.textContent = "";
    if (payload.fields.length === 0) {
      const empty = document.createElement("div");
      empty.className = "tpl-app-field-item";
      empty.textContent = "零填写一键打卡，点一下就能记录";
      fieldsBox.appendChild(empty);
    } else {
      for (const f of payload.fields) {
        const item = document.createElement("div");
        item.className = "tpl-app-field-item";
        const left = document.createElement("span");
        left.textContent = f.required ? `${f.name} *` : f.name;
        const right = document.createElement("span");
        right.className = "tpl-tag";
        right.textContent = f.unit ? `${TYPE_LABELS[f.type]} · ${f.unit}` : TYPE_LABELS[f.type];
        item.append(left, right);
        fieldsBox.appendChild(item);
      }
    }
  }

  const hasCustomPng = Boolean(payload.iconPngBase64);
  const btnImportApp = document.getElementById("tpl-import-app");
  if (btnImportApp) {
    btnImportApp.disabled = !hasNativeImportBridge() && hasCustomPng;
  }
  if (btnCode) btnCode.disabled = hasCustomPng;
  if (btnQR) btnQR.disabled = hasCustomPng;
  if (note) {
    if (hasNativeImportBridge()) {
      note.textContent = hasCustomPng
        ? "已选自定义图片，点上方按钮即可导入。"
        : "点上方按钮即可预览并添加到 Petter Days。";
    } else {
      note.textContent = hasCustomPng
        ? "含自定义图片，建议点击「下载文件」发给好友。"
        : "支持下载文件、复制口令或扫码分享。";
    }
  }

  if (jsonBox) {
    const displayObj = hasCustomPng
      ? { ...payload, iconPngBase64: `<${payload.iconPngBase64.length} chars PNG base64>` }
      : payload;
    jsonBox.textContent = JSON.stringify(displayObj, null, 2);
  }
}

function syncBuilderControls() {
  const nameInput = document.getElementById("tpl-name");
  if (nameInput) nameInput.value = state.name;
  document.querySelectorAll("[data-group]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.group === state.group);
  });
  document.querySelectorAll("[data-icon-tab]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.iconTab === state.iconTab);
  });
  document.querySelectorAll("[data-pane]").forEach((pane) => {
    pane.hidden = pane.dataset.pane !== state.iconTab;
  });
  document.querySelectorAll("[data-cat-filter]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.catFilter === state.catFilter);
  });
  document.querySelectorAll("[data-icon-slug]").forEach((btn) => {
    btn.hidden = btn.dataset.iconCat !== state.catFilter;
    btn.classList.toggle("is-selected", btn.dataset.iconSlug === state.builtinSlug);
  });
  document.querySelectorAll("[data-badge-palette]").forEach((btn) => {
    btn.classList.toggle("is-selected", btn.dataset.badgePalette === state.badgePalette);
  });
  renderFieldsEditor();
  updatePreview();
}

async function compressIconTo128Png(file) {
  const bitmap = await createImageBitmap(file);
  for (const side of [128, 96]) {
    const canvas = document.createElement("canvas");
    canvas.width = side;
    canvas.height = side;
    const ctx = canvas.getContext("2d");
    const scale = Math.max(side / bitmap.width, side / bitmap.height);
    const w = bitmap.width * scale;
    const h = bitmap.height * scale;
    ctx.clearRect(0, 0, side, side);
    ctx.beginPath();
    ctx.roundRect(0, 0, side, side, side * 0.25);
    ctx.clip();
    ctx.drawImage(bitmap, (side - w) / 2, (side - h) / 2, w, h);
    const dataUrl = canvas.toDataURL("image/png");
    const base64 = dataUrl.split(",")[1];
    const approxBytes = Math.floor((base64.length * 3) / 4);
    if (approxBytes <= 24 * 1024) {
      return { base64, bytes: approxBytes, side };
    }
  }
  throw new Error("图片太大，请换用更简洁的小图标");
}

function wireEvents() {
  document.getElementById("tpl-name")?.addEventListener("input", (e) => {
    state.name = e.target.value;
    updatePreview();
  });

  document.querySelectorAll("[data-group]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.group = btn.dataset.group;
      syncBuilderControls();
    });
  });

  document.querySelectorAll("[data-icon-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.iconTab = btn.dataset.iconTab;
      syncBuilderControls();
    });
  });

  document.querySelectorAll("[data-cat-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.catFilter = btn.dataset.catFilter;
      syncBuilderControls();
    });
  });

  document.querySelectorAll("[data-icon-slug]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.builtinSlug = btn.dataset.iconSlug;
      state.iconTab = "builtin";
      syncBuilderControls();
    });
  });

  document.querySelectorAll("[data-badge-palette]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.badgePalette = btn.dataset.badgePalette;
      state.iconTab = "badge";
      syncBuilderControls();
    });
  });

  document.getElementById("tpl-badge-text")?.addEventListener("input", (e) => {
    state.badgeText = e.target.value;
    updatePreview();
  });

  document.getElementById("tpl-icon-file")?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const result = await compressIconTo128Png(file);
      state.customPngBase64 = result.base64;
      state.customBytes = result.bytes;
      state.iconTab = "custom";
      const status = document.getElementById("tpl-custom-status");
      const thumb = document.getElementById("tpl-custom-thumb");
      const meta = document.getElementById("tpl-custom-meta");
      if (thumb) thumb.src = `data:image/png;base64,${result.base64}`;
      if (meta) meta.textContent = `${result.side}×${result.side} · ${(result.bytes / 1024).toFixed(1)} KB`;
      if (status) status.hidden = false;
      updatePreview();
      showToast("已生成圆角小图标");
    } catch (err) {
      showToast(err?.message || "图片处理失败");
    }
  });

  document.getElementById("tpl-custom-clear")?.addEventListener("click", () => {
    state.customPngBase64 = null;
    state.customBytes = 0;
    const status = document.getElementById("tpl-custom-status");
    if (status) status.hidden = true;
    const fileInput = document.getElementById("tpl-icon-file");
    if (fileInput) fileInput.value = "";
    updatePreview();
  });

  document.getElementById("tpl-add-field")?.addEventListener("click", () => {
    if (state.fields.length >= 20) {
      showToast("最多支持 20 项");
      return;
    }
    state.fields.push({ name: "", type: "shortText", required: false, unit: "", optionsText: "" });
    renderFieldsEditor();
    updatePreview();
  });

  document.getElementById("tpl-import-app")?.addEventListener("click", async () => {
    const payload = buildPayload();
    if (hasNativeImportBridge()) {
      postToNativeApp(payload);
    } else {
      await openInExternalApp(payload);
    }
  });

  document.getElementById("tpl-download-txt")?.addEventListener("click", () => downloadTemplateFile(buildPayload()));

  document.getElementById("tpl-copy-code")?.addEventListener("click", async () => {
    const code = await encodeShortCode(buildPayload());
    if (!code) {
      showToast("请直接点击「下载文件」发给好友");
      return;
    }
    await navigator.clipboard.writeText(code);
    showToast("已复制模板口令");
  });

  document.getElementById("tpl-show-qr")?.addEventListener("click", async () => {
    const payload = buildPayload();
    const code = await encodeShortCode(payload);
    if (!code) {
      showToast("请直接点击「下载文件」发给好友");
      return;
    }
    openQRModal(code, `扫码导入：${payload.name}`);
  });

  document.getElementById("tpl-copy-json")?.addEventListener("click", async () => {
    await navigator.clipboard.writeText(JSON.stringify(buildPayload(), null, 2));
    showToast("已复制原始配置");
  });

  document.getElementById("tpl-copy-ai-prompt")?.addEventListener("click", async () => {
    await navigator.clipboard.writeText(aiPromptText());
    showToast("已复制 AI 提示词");
  });

  document.querySelectorAll(".tpl-inapp-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tpl-inapp-tab").forEach((item) => item.classList.toggle("is-active", item === tab));
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => {
      const modal = document.getElementById("tpl-qr-modal");
      if (modal) modal.hidden = true;
    });
  });
}

initHostMode();
renderLibrary();
syncBuilderControls();
wireEvents();
