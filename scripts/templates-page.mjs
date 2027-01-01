const iconLabels = {
  "zh-Hans": {
    play: "逗猫棒", ball: "玩具球", sun: "晒太阳", sleep: "睡觉", timer: "计时", training: "训犬", camera: "拍照", mood: "情绪", travel: "出行",
    treat: "零食", fish: "罐头鱼", milk: "喂奶", bone: "大骨头", catnip: "猫薄荷", bowl: "加餐碗", egg: "蛋黄", apple: "果蔬", waterdrop: "营养水",
    nebulizer: "雾化", thermometer: "体温", fluid: "皮下补液", eyedrop: "滴眼液", eardrop: "洗耳液", ointment: "软膏", scale: "健康秤", bandage: "创可贴", pillbox: "药盒",
    paw: "爪印", bow: "美容", heart: "陪伴", star: "特别", shower: "冲洗", hairbrush: "梳护", collar: "项圈铃", bed: "小窝", car: "乘车",
  },
  "zh-Hant": {
    play: "逗貓棒", ball: "玩具球", sun: "曬太陽", sleep: "睡覺", timer: "計時", training: "訓犬", camera: "拍照", mood: "情緒", travel: "出行",
    treat: "零食", fish: "罐頭魚", milk: "餵奶", bone: "大骨頭", catnip: "貓薄荷", bowl: "加餐碗", egg: "蛋黃", apple: "果蔬", waterdrop: "營養水",
    nebulizer: "霧化", thermometer: "體溫", fluid: "皮下補液", eyedrop: "滴眼液", eardrop: "洗耳液", ointment: "軟膏", scale: "健康秤", bandage: "OK繃", pillbox: "藥盒",
    paw: "爪印", bow: "美容", heart: "陪伴", star: "特別", shower: "沖洗", hairbrush: "梳護", collar: "項圈鈴", bed: "小窩", car: "乘車",
  },
  en: {
    play: "Wand Toy", ball: "Ball Toy", sun: "Sunbathe", sleep: "Sleep", timer: "Timer", training: "Training", camera: "Photo", mood: "Mood", travel: "Outing",
    treat: "Treat", fish: "Fish", milk: "Bottle", bone: "Bone", catnip: "Catnip", bowl: "Bowl", egg: "Egg Yolk", apple: "Produce", waterdrop: "Hydration",
    nebulizer: "Nebulizer", thermometer: "Temp", fluid: "Sub-Q Fluids", eyedrop: "Eye Drops", eardrop: "Ear Drops", ointment: "Ointment", scale: "Scale", bandage: "Bandage", pillbox: "Pill Box",
    paw: "Paw", bow: "Grooming", heart: "Care", star: "Check-in", shower: "Rinse", hairbrush: "Brushing", collar: "Collar Bell", bed: "Bed", car: "Car Ride",
  },
  ja: {
    play: "ねこじゃらし", ball: "ボール", sun: "ひなたぼっこ", sleep: "おやすみ", timer: "タイマー", training: "トレーニング", camera: "写真", mood: "きぶん", travel: "おでかけ",
    treat: "おやつ", fish: "おさかな", milk: "哺乳瓶", bone: "ホネ", catnip: "またたび", bowl: "ごはん皿", egg: "卵黄", apple: "フルーツ", waterdrop: "水分",
    nebulizer: "ネブライザー", thermometer: "体温", fluid: "皮下点滴", eyedrop: "目薬", eardrop: "耳薬", ointment: "軟膏", scale: "体重計", bandage: "ばんそうこう", pillbox: "お薬ケース",
    paw: "にくきゅう", bow: "トリミング", heart: "ハート", star: "スタンプ", shower: "シャンプー", hairbrush: "ブラッシング", collar: "首輪の鈴", bed: "ベッド", car: "ドライブ",
  },
  ko: {
    play: "낚싯대", ball: "공 장난감", sun: "일광욕", sleep: "수면", timer: "타이머", training: "훈련", camera: "사진", mood: "기분", travel: "외출",
    treat: "간식", fish: "물고기", milk: "젖병", bone: "뼈다귀", catnip: "캣닙", bowl: "밥그릇", egg: "노른자", apple: "과일·채소", waterdrop: "수분",
    nebulizer: "네블라이저", thermometer: "체온", fluid: "피하수액", eyedrop: "안약", eardrop: "귀약", ointment: "연고", scale: "체중계", bandage: "밴드", pillbox: "약통",
    paw: "발자국", bow: "미용", heart: "하트", star: "체크인", shower: "목욕", hairbrush: "빗질", collar: "목줄 방울", bed: "침대", car: "차량 이동",
  },
};

const iconCats = [
  ["play", "play"], ["ball", "play"], ["sun", "play"], ["sleep", "play"], ["timer", "play"], ["training", "play"], ["camera", "play"], ["mood", "play"], ["travel", "play"],
  ["treat", "food"], ["fish", "food"], ["milk", "food"], ["bone", "food"], ["catnip", "food"], ["bowl", "food"], ["egg", "food"], ["apple", "food"], ["waterdrop", "food"],
  ["nebulizer", "health"], ["thermometer", "health"], ["fluid", "health"], ["eyedrop", "health"], ["eardrop", "health"], ["ointment", "health"], ["scale", "health"], ["bandage", "health"], ["pillbox", "health"],
  ["paw", "care"], ["bow", "care"], ["heart", "care"], ["star", "care"], ["shower", "care"], ["hairbrush", "care"], ["collar", "care"], ["bed", "care"], ["car", "care"],
];

export const templateIcons = iconCats.map(([slug, cat]) => ({ slug, label: iconLabels["zh-Hans"][slug], cat }));

const localizedTemplatesUI = {
  "zh-Hans": {
    footerLabel: "模板工坊",
    title: "自定义记录模板工坊",
    description: "挑选精选宠物自定义记录模板，或在线制作带柔和图标或 Emoji 的模板，一键发给好友或扫码导入 Petter Days。",
    eyebrow: "模板工坊",
    heroTitle: "自定义记录模板工坊",
    heroLead: "挑一份现成模板直接用，或自己搭配填写项和图标——口令、扫码、文件都能导入 Petter Days。",
    ctaBuild: "自己制作模板",
    ctaDownload: "下载 Petter Days ↗",
    tabsAria: "快捷切换",
    tabLibrary: "精选模板",
    tabBuilder: "自己制作",
    libHeading: "模板库",
    libSub: "点击复制口令、扫码，或下载文件发给好友。",
    builderHeading: "模板制作器",
    builderSub: "全程在本地处理，不会上传任何记录内容。",
    nameLabel: "模板名称",
    namePlaceholder: "如：雾化护理、皮下补液、训犬打卡",
    defaultName: "雾化护理",
    groupLabel: "所属分组",
    groups: { daily: "日常", health: "健康", care: "护理" },
    iconLabel: "模板图标",
    iconCatAria: "图标分类",
    cats: { play: "玩耍", food: "饮食", health: "健康", care: "洗护" },
    emojiLabel: "或用 Emoji",
    emojiPlaceholder: "如 💊 / 🦎",
    fieldsLabel: "记录内容（不填即为一键打卡）",
    addField: "+ 添加一项",
    previewEyebrow: "App 效果预览",
    previewMeta: "护理 · 3 项",
    previewBadge: "记录模板",
    btnImportApp: "导入到 App",
    btnDownload: "下载文件",
    btnCopyCode: "复制口令",
    btnShowQR: "扫码导入",
    devSummary: "开发者选项",
    btnCopyJSON: "复制原始配置",
    aiEyebrow: "AI 辅助",
    aiHeading: "让 AI 帮你设计专属模板",
    aiBody: "1. 复制提示词发给豆包、DeepSeek 或 ChatGPT → 2. 告诉它想记什么 → 3. 复制整段回复，粘贴到 Petter Days「自定义记录」即可。",
    aiCopyBtn: "复制 AI 提示词",
    aiStoreBtn: "前往 App Store",
    qrCloseAria: "关闭",
    qrTitle: "扫码导入模板",
    qrHint: "打开 Petter Days → 新增记录 → 自定义记录 → 扫码导入",
  },
  "zh-Hant": {
    footerLabel: "模板工坊",
    title: "自訂記錄模板工坊",
    description: "挑選精選寵物自訂記錄模板，或線上製作帶柔和圖示或 Emoji 的模板，一鍵分享給好友或掃碼匯入 Petter Days。",
    eyebrow: "模板工坊",
    heroTitle: "自訂記錄模板工坊",
    heroLead: "選一份現成模板直接使用，或自行搭配填寫項目與圖示——口令、掃碼、檔案都能匯入 Petter Days。",
    ctaBuild: "自己製作模板",
    ctaDownload: "下載 Petter Days ↗",
    tabsAria: "快速切換",
    tabLibrary: "精選模板",
    tabBuilder: "自己製作",
    libHeading: "模板庫",
    libSub: "點擊複製口令、掃碼，或下載檔案傳給好友。",
    builderHeading: "模板製作器",
    builderSub: "全程在本機處理，不會上傳任何記錄內容。",
    nameLabel: "模板名稱",
    namePlaceholder: "如：霧化護理、皮下補液、訓犬打卡",
    defaultName: "霧化護理",
    groupLabel: "所屬分組",
    groups: { daily: "日常", health: "健康", care: "護理" },
    iconLabel: "模板圖示",
    iconCatAria: "圖示分類",
    cats: { play: "玩耍", food: "飲食", health: "健康", care: "洗護" },
    emojiLabel: "或用 Emoji",
    emojiPlaceholder: "如 💊 / 🦎",
    fieldsLabel: "記錄內容（留空即為一鍵打卡）",
    addField: "+ 新增一項",
    previewEyebrow: "App 效果預覽",
    previewMeta: "護理 · 3 項",
    previewBadge: "記錄模板",
    btnImportApp: "匯入到 App",
    btnDownload: "下載檔案",
    btnCopyCode: "複製口令",
    btnShowQR: "掃碼匯入",
    devSummary: "開發者選項",
    btnCopyJSON: "複製原始設定",
    aiEyebrow: "AI 輔助",
    aiHeading: "讓 AI 幫你設計專屬模板",
    aiBody: "1. 複製提示詞傳給 ChatGPT、Claude 或其他 AI → 2. 告訴它想記錄什麼 → 3. 複製整段回覆，貼到 Petter Days「自訂記錄」即可。",
    aiCopyBtn: "複製 AI 提示詞",
    aiStoreBtn: "前往 App Store",
    qrCloseAria: "關閉",
    qrTitle: "掃碼匯入模板",
    qrHint: "打開 Petter Days → 新增記錄 → 自訂記錄 → 掃碼匯入",
  },
  en: {
    footerLabel: "Templates",
    title: "Custom Template Gallery",
    description: "Pick curated pet care templates or build your own with soft icons or emoji, then share or import directly into Petter Days.",
    eyebrow: "Template Gallery",
    heroTitle: "Custom Template Gallery",
    heroLead: "Start with a ready-made template or design your own fields and icon—import via code, QR scan, or file.",
    ctaBuild: "Build a template",
    ctaDownload: "Get Petter Days ↗",
    tabsAria: "Quick switch",
    tabLibrary: "Curated",
    tabBuilder: "Build",
    libHeading: "Curated Library",
    libSub: "Copy a share code, show a QR code, or download a file to share with friends.",
    builderHeading: "Template Builder",
    builderSub: "Everything runs locally in your browser—no pet records are uploaded.",
    nameLabel: "Template name",
    namePlaceholder: "e.g. Nebulizer, Sub-Q Fluids, Training",
    defaultName: "Nebulizer Care",
    groupLabel: "Group",
    groups: { daily: "Daily", health: "Health", care: "Care" },
    iconLabel: "Icon",
    iconCatAria: "Icon category",
    cats: { play: "Play", food: "Food", health: "Health", care: "Care" },
    emojiLabel: "Or use an Emoji",
    emojiPlaceholder: "e.g. 💊 / 🦎",
    fieldsLabel: "Fields (leave empty for one-tap check-in)",
    addField: "+ Add field",
    previewEyebrow: "In-app preview",
    previewMeta: "Care · 3 fields",
    previewBadge: "Template",
    btnImportApp: "Import to App",
    btnDownload: "Download file",
    btnCopyCode: "Copy code",
    btnShowQR: "Show QR",
    devSummary: "Developer options",
    btnCopyJSON: "Copy raw JSON",
    aiEyebrow: "AI Helper",
    aiHeading: "Design a template with AI",
    aiBody: "1. Copy the prompt into ChatGPT, Claude, or any AI → 2. Describe what you want to track → 3. Paste the reply into Petter Days → Custom Records.",
    aiCopyBtn: "Copy AI prompt",
    aiStoreBtn: "Open App Store",
    qrCloseAria: "Close",
    qrTitle: "Scan to import",
    qrHint: "Open Petter Days → Add Record → Custom Records → Scan QR",
  },
  ja: {
    footerLabel: "テンプレート工房",
    title: "カスタム記録テンプレート工房",
    description: "厳選されたペット記録テンプレートを選ぶか、やさしいアイコンや絵文字で自作して Petter Days に直接取り込めます。",
    eyebrow: "テンプレート工房",
    heroTitle: "カスタム記録テンプレート工房",
    heroLead: "定番テンプレートをそのまま使うか、項目とアイコンを自由に組み合わせてコード・QR・ファイルで取り込めます。",
    ctaBuild: "テンプレートを作る",
    ctaDownload: "Petter Days を入手 ↗",
    tabsAria: "クイック切替",
    tabLibrary: "厳選テンプレート",
    tabBuilder: "自分で作成",
    libHeading: "テンプレート一覧",
    libSub: "コードのコピー、QR 表示、ファイルダウンロードで友だちと共有できます。",
    builderHeading: "テンプレート作成",
    builderSub: "処理はすべてお使いの端末内で完結し、記録内容は送信されません。",
    nameLabel: "テンプレート名",
    namePlaceholder: "例：ネブライザー、皮下点滴、トレーニング",
    defaultName: "ネブライザーケア",
    groupLabel: "グループ",
    groups: { daily: "日常", health: "健康", care: "ケア" },
    iconLabel: "アイコン",
    iconCatAria: "アイコン分類",
    cats: { play: "あそび", food: "ごはん", health: "健康", care: "ケア" },
    emojiLabel: "または絵文字",
    emojiPlaceholder: "例：💊 / 🦎",
    fieldsLabel: "記録項目（空欄ならワンタップ記録）",
    addField: "+ 項目を追加",
    previewEyebrow: "アプリ内プレビュー",
    previewMeta: "ケア · 3 項目",
    previewBadge: "テンプレート",
    btnImportApp: "アプリに取り込む",
    btnDownload: "ファイル保存",
    btnCopyCode: "コードをコピー",
    btnShowQR: "QR で取り込む",
    devSummary: "開発者向け",
    btnCopyJSON: "JSON をコピー",
    aiEyebrow: "AI アシスト",
    aiHeading: "AI にテンプレートを作ってもらう",
    aiBody: "1. プロンプトをコピーして ChatGPT などに送信 → 2. 記録したい内容を伝える → 3. 返答を Petter Days「カスタム記録」に貼り付け。",
    aiCopyBtn: "AI プロンプトをコピー",
    aiStoreBtn: "App Store を開く",
    qrCloseAria: "閉じる",
    qrTitle: "QR を読み取って取り込み",
    qrHint: "Petter Days → 記録を追加 → カスタム記録 → QR 読み取り",
  },
  ko: {
    footerLabel: "템플릿 갤러리",
    title: "커스텀 기록 템플릿 갤러리",
    description: "엄선된 반려동물 기록 템플릿을 고르거나 부드러운 아이콘·이모지로 직접 만들어 Petter Days로 바로 가져오세요.",
    eyebrow: "템플릿 갤러리",
    heroTitle: "커스텀 기록 템플릿 갤러리",
    heroLead: "준비된 템플릿을 바로 쓰거나 항목과 아이콘을 직접 조합해 코드·QR·파일로 가져올 수 있어요.",
    ctaBuild: "직접 만들기",
    ctaDownload: "Petter Days 받기 ↗",
    tabsAria: "빠른 전환",
    tabLibrary: "추천 템플릿",
    tabBuilder: "직접 만들기",
    libHeading: "템플릿 라이브러리",
    libSub: "코드 복사, QR 코드, 파일 다운로드로 친구와 쉽게 공유하세요.",
    builderHeading: "템플릿 빌더",
    builderSub: "모든 작업은 브라우저 안에서만 처리되며 어떤 기록도 업로드되지 않습니다.",
    nameLabel: "템플릿 이름",
    namePlaceholder: "예: 네블라이저, 피하수액, 훈련 체크",
    defaultName: "네블라이저 케어",
    groupLabel: "그룹",
    groups: { daily: "일상", health: "건강", care: "케어" },
    iconLabel: "아이콘",
    iconCatAria: "아이콘 분류",
    cats: { play: "놀이", food: "식사", health: "건강", care: "케어" },
    emojiLabel: "또는 이모지",
    emojiPlaceholder: "예: 💊 / 🦎",
    fieldsLabel: "기록 항목 (비워두면 원탭 체크인)",
    addField: "+ 항목 추가",
    previewEyebrow: "앱 미리보기",
    previewMeta: "케어 · 3개 항목",
    previewBadge: "템플릿",
    btnImportApp: "앱으로 가져오기",
    btnDownload: "파일 다운로드",
    btnCopyCode: "코드 복사",
    btnShowQR: "QR로 가져오기",
    devSummary: "개발자 옵션",
    btnCopyJSON: "원본 JSON 복사",
    aiEyebrow: "AI 도우미",
    aiHeading: "AI와 함께 맞춤 템플릿 만들기",
    aiBody: "1. 프롬프트를 복사해 ChatGPT 등에 보내기 → 2. 기록하고 싶은 내용 설명 → 3. 답변을 Petter Days ‘커스텀 기록’에 붙여넣기.",
    aiCopyBtn: "AI 프롬프트 복사",
    aiStoreBtn: "App Store 열기",
    qrCloseAria: "닫기",
    qrTitle: "QR 스캔으로 가져오기",
    qrHint: "Petter Days → 기록 추가 → 커스텀 기록 → QR 스캔",
  },
};

export const templatesPageContent = {
  updatedDate: "2027-01-01",
  locales: localizedTemplatesUI,
  title: localizedTemplatesUI["zh-Hans"].title,
  description: localizedTemplatesUI["zh-Hans"].description,
};

export function renderTemplatesPage({ locale = "zh-Hans", appStoreURL, campaignURL }) {
  const t = localizedTemplatesUI[locale] || localizedTemplatesUI["zh-Hans"];
  const labels = iconLabels[locale] || iconLabels["zh-Hans"];
  const iconButtons = iconCats
    .map(([slug, cat]) => {
      const label = labels[slug];
      return `<button type="button" class="tpl-icon-btn${slug === "nebulizer" ? " is-selected" : ""}" data-icon-slug="${slug}" data-icon-cat="${cat}" aria-label="${label}" title="${label}"${cat === "health" ? "" : " hidden"}><img src="/assets/template-icons/${slug}.svg" width="38" height="38" alt=""></button>`;
    })
    .join("");

  return `
<header class="legal-hero tpl-hero">
  <p class="eyebrow">${t.eyebrow}</p>
  <h1>${t.heroTitle}</h1>
  <p>${t.heroLead}</p>
  <div class="tpl-hero-actions">
    <a class="button" href="#builder">${t.ctaBuild}</a>
    <a class="button secondary" href="${campaignURL("guide/content")}">${t.ctaDownload}</a>
  </div>
</header>

<main class="tpl-shell">
  <nav class="tpl-inapp-tabs" id="tpl-inapp-tabs" aria-label="${t.tabsAria}" hidden>
    <a class="tpl-inapp-tab is-active" href="#library">${t.tabLibrary}</a>
    <a class="tpl-inapp-tab" href="#builder">${t.tabBuilder}</a>
  </nav>

  <section class="tpl-section" id="library">
    <div class="tpl-section-head">
      <h2>${t.libHeading}</h2>
      <p id="tpl-library-sub">${t.libSub}</p>
    </div>
    <div class="tpl-grid" id="tpl-library-grid"></div>
  </section>

  <section class="tpl-section" id="builder">
    <div class="tpl-section-head">
      <h2>${t.builderHeading}</h2>
      <p>${t.builderSub}</p>
    </div>
    <div class="tpl-builder-layout">
      <div class="tpl-panel tpl-form-panel">
        <div class="tpl-field-row">
          <label class="tpl-label" for="tpl-name">${t.nameLabel} <span class="tpl-req">*</span></label>
          <input id="tpl-name" class="tpl-input" type="text" maxlength="40" placeholder="${t.namePlaceholder}" value="${t.defaultName}">
        </div>

        <div class="tpl-field-row">
          <span class="tpl-label">${t.groupLabel}</span>
          <div class="tpl-seg" role="radiogroup" aria-label="${t.groupLabel}">
            <button type="button" class="tpl-seg-btn" data-group="daily">${t.groups.daily}</button>
            <button type="button" class="tpl-seg-btn" data-group="health">${t.groups.health}</button>
            <button type="button" class="tpl-seg-btn is-active" data-group="care">${t.groups.care}</button>
          </div>
        </div>

        <div class="tpl-field-row">
          <span class="tpl-label">${t.iconLabel}</span>
          <div class="tpl-icon-pane">
            <div class="tpl-cat-pills" role="tablist" aria-label="${t.iconCatAria}">
              <button type="button" class="tpl-cat-pill" data-cat-filter="play">${t.cats.play}</button>
              <button type="button" class="tpl-cat-pill" data-cat-filter="food">${t.cats.food}</button>
              <button type="button" class="tpl-cat-pill is-active" data-cat-filter="health">${t.cats.health}</button>
              <button type="button" class="tpl-cat-pill" data-cat-filter="care">${t.cats.care}</button>
            </div>
            <div class="tpl-icon-grid">${iconButtons}</div>
          </div>
          <div class="tpl-emoji-row">
            <label class="tpl-emoji-label" for="tpl-emoji-input">${t.emojiLabel}</label>
            <input id="tpl-emoji-input" class="tpl-input tpl-emoji-input" type="text" maxlength="8" placeholder="${t.emojiPlaceholder}" value="">
          </div>
        </div>

        <div class="tpl-field-row">
          <div class="tpl-row-head">
            <span class="tpl-label">${t.fieldsLabel}</span>
            <button type="button" class="tpl-add-btn" id="tpl-add-field">${t.addField}</button>
          </div>
          <div class="tpl-fields-list" id="tpl-fields-list"></div>
        </div>
      </div>

      <aside class="tpl-panel tpl-preview-panel">
        <div class="tpl-preview-eyebrow">${t.previewEyebrow}</div>
        <div class="tpl-app-card">
          <div class="tpl-app-card-head">
            <div class="tpl-app-badge" id="tpl-preview-icon"></div>
            <div>
              <div class="tpl-app-name" id="tpl-preview-name">${t.defaultName}</div>
              <div class="tpl-app-meta" id="tpl-preview-meta">${t.previewMeta}</div>
            </div>
          </div>
          <div class="tpl-app-fields" id="tpl-preview-fields"></div>
          <div class="tpl-app-footer">
            <span>Petter Days</span>
            <span>${t.previewBadge}</span>
          </div>
        </div>

        <div class="tpl-export-actions">
          <button type="button" class="tpl-btn-primary" id="tpl-import-app" hidden>${t.btnImportApp}</button>
          <button type="button" class="tpl-btn-primary" id="tpl-download-txt">${t.btnDownload}</button>
          <button type="button" class="tpl-btn-soft" id="tpl-copy-code">${t.btnCopyCode}</button>
          <button type="button" class="tpl-btn-outline" id="tpl-show-qr">${t.btnShowQR}</button>
        </div>
        <p class="tpl-export-note" id="tpl-export-note"></p>

        <details class="tpl-json-details">
          <summary>${t.devSummary}</summary>
          <pre class="tpl-json-pre" id="tpl-json-output"></pre>
          <button type="button" class="tpl-btn-outline tpl-btn-sm" id="tpl-copy-json">${t.btnCopyJSON}</button>
        </details>
      </aside>
    </div>
  </section>

  <section class="tpl-section tpl-ai-section" id="ai">
    <div class="tpl-ai-card">
      <div>
        <p class="eyebrow">${t.aiEyebrow}</p>
        <h2>${t.aiHeading}</h2>
        <p>${t.aiBody}</p>
      </div>
      <div class="tpl-ai-actions">
        <button type="button" class="tpl-btn-primary" id="tpl-copy-ai-prompt">${t.aiCopyBtn}</button>
        <a class="tpl-btn-outline" href="${appStoreURL}">${t.aiStoreBtn}</a>
      </div>
    </div>
  </section>
</main>

<div class="tpl-modal" id="tpl-qr-modal" hidden>
  <div class="tpl-modal-backdrop" data-close-modal="1"></div>
  <div class="tpl-modal-card" role="dialog" aria-modal="true" aria-labelledby="tpl-qr-title">
    <button type="button" class="tpl-modal-close" data-close-modal="1" aria-label="${t.qrCloseAria}">×</button>
    <h3 id="tpl-qr-title">${t.qrTitle}</h3>
    <div class="tpl-qr-box" id="tpl-qr-box"></div>
    <p class="tpl-qr-hint">${t.qrHint}</p>
  </div>
</div>

<div class="tpl-toast" id="tpl-toast" hidden></div>
`;
}
