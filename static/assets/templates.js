const ACTIVE_LOCALE = (() => {
  const lang = (document.documentElement.lang || "zh-Hans").toLowerCase();
  if (lang === "zh-hant" || lang === "zh-tw" || lang === "zh-hk" || lang === "zh-mo") return "zh-Hant";
  if (lang.startsWith("ja")) return "ja";
  if (lang.startsWith("ko")) return "ko";
  if (lang.startsWith("en")) return "en";
  return "zh-Hans";
})();

const I18N = {
  "zh-Hans": {
    groups: { daily: "日常", health: "健康", care: "护理" },
    types: { shortText: "短文本", longText: "多行文本", number: "数值", duration: "时长计时", date: "日期", dateTime: "日期时间", singleChoice: "单选", multipleChoice: "多选", boolean: "开关" },
    icons: {
      play: "逗猫棒", ball: "玩具球", sun: "晒太阳", sleep: "睡觉", timer: "计时", training: "训犬", camera: "拍照", mood: "情绪", travel: "出行",
      treat: "零食", fish: "罐头鱼", milk: "喂奶", bone: "大骨头", catnip: "猫薄荷", bowl: "加餐碗", egg: "蛋黄", apple: "果蔬", waterdrop: "营养水",
      nebulizer: "雾化", thermometer: "体温", fluid: "皮下补液", eyedrop: "滴眼液", eardrop: "洗耳液", ointment: "软膏", scale: "健康秤", bandage: "创可贴", pillbox: "药盒",
      paw: "爪印", bow: "美容", heart: "陪伴", star: "特别", shower: "冲洗", hairbrush: "梳护", collar: "项圈铃", bed: "小窝", car: "乘车",
    },
    curated: [
      {
        name: "雾化护理", group: "care", icon: "builtin:nebulizer",
        desc: "适合哮喘或呼吸道护理家庭，记录药物、雾化时长与配合度。",
        fields: [
          { name: "药物名称", type: "shortText", required: true },
          { name: "雾化时长", type: "duration", required: true },
          { name: "配合度", type: "singleChoice", options: ["很配合", "一般", "抗拒"] },
        ],
      },
      {
        name: "皮下补液", group: "health", icon: "builtin:fluid",
        desc: "老年肾衰护理高频模板，记录补液量、位置与耗时。",
        fields: [
          { name: "补液量", type: "number", required: true, unit: "ml" },
          { name: "注射部位", type: "singleChoice", options: ["左侧肩胛", "右侧肩胛", "背部"] },
          { name: "补液耗时", type: "duration" },
          { name: "漏液", type: "boolean" },
        ],
      },
      {
        name: "幼宠喂奶", group: "daily", icon: "builtin:milk",
        desc: "适合奶猫奶狗家庭，快速记录奶量、精神状态和是否排便。",
        fields: [
          { name: "奶量", type: "number", required: true, unit: "ml" },
          { name: "状态", type: "singleChoice", options: ["很积极", "一般", "不肯喝"] },
          { name: "顺便排便", type: "boolean" },
        ],
      },
      {
        name: "居家体温", group: "health", icon: "builtin:thermometer",
        desc: "发烧或术后观察，记录体温数值与测量部位。",
        fields: [
          { name: "体温", type: "number", required: true, unit: "°C" },
          { name: "部位", type: "singleChoice", options: ["耳温", "肛温"] },
        ],
      },
      {
        name: "训犬打卡", group: "daily", icon: "builtin:training",
        desc: "记录训练科目、专注时长与掌握度。",
        fields: [
          { name: "训练科目", type: "shortText", required: true },
          { name: "训练时长", type: "duration", required: true },
          { name: "掌握度", type: "singleChoice", options: ["已掌握", "练习中", "待加强"] },
        ],
      },
      {
        name: "外出社交", group: "daily", icon: "builtin:car",
        desc: "记录带出门玩耍、乘车或聚会的地点、时长与反应。",
        fields: [
          { name: "地点", type: "shortText" },
          { name: "耗时", type: "duration" },
          { name: "状态", type: "multipleChoice", options: ["开心", "紧张", "犯困"] },
        ],
      },
    ],
    tooLongDownload: "模板内容较长，请先点击「下载文件」再导入",
    copyFail: "复制失败，请长按手动复制",
    inAppSub: "点一下即可预览添加，导入后随时可改",
    importToApp: "导入到 App",
    openInApp: "在 App 中导入",
    unnamed: "未命名模板",
    fileSuffix: "PetterDays模板",
    downloaded: "已下载模板文件",
    qrTitle: "扫码导入模板",
    qrTitleFmt: (n) => `扫码导入：${n}`,
    checkIn: "一键打卡",
    countFmt: (n) => `${n} 项`,
    loadedFmt: (n) => `已载入「${n}」到制作器`,
    importBtn: "导入模板",
    editBtn: "编辑",
    copyCodeBtn: "复制口令",
    copiedCodeFmt: (n) => `已复制「${n}」口令`,
    copiedCode: "已复制模板口令",
    copiedJSON: "已复制原始配置",
    copiedPrompt: "已复制 AI 提示词",
    emptyChoiceOptions: "请先为单选/多选字段填写至少一个选项",
    qrBtn: "扫码",
    downloadBtn: "下载",
    useDownloadHint: "请直接点击「下载文件」发给好友",
    fieldPlaceholder: "项目名称",
    deleteFieldAria: "删除这一项",
    required: "必填",
    unitPlaceholder: "单位，如 ml",
    optionsPlaceholder: "输入选项，用逗号或换行分隔（如：很配合, 一般, 抗拒）",
    emptyFieldsPreview: "零填写一键打卡，点一下就能记录",
    noteInApp: "点上方按钮即可预览并添加到 Petter Days。",
    noteWeb: "支持下载文件、复制口令或扫码分享。",
    maxFields: "最多支持 20 项",
    aiPrompt: (icons) => `请帮我设计一个 Petter Days 宠物 App 的自定义记录模板，并严格只输出一个符合以下 JSON 格式的代码块（不要加多余字段）：\n\n格式说明：\n- format: 固定 "petterdays.template.v1"\n- name: 模板名称（1–40 字）\n- group: 建议分组，仅可选 "daily" / "health" / "care"\n- icon: 从下方内置图标中选一个，或直接写一个 Emoji（例如 "emoji:💊"）\n- fields: 0–20 个字段数组（纯打卡可为空数组 []），每个字段包含：\n  - name: 字段名（1–40 字）\n  - type: 仅可选 "shortText" / "longText" / "number" / "duration" / "date" / "dateTime" / "singleChoice" / "multipleChoice" / "boolean"\n  - required: 可选，true 或 false\n  - unit: 可选，仅 type 为 "number" 时填写单位\n  - options: 仅 type 为 "singleChoice" 或 "multipleChoice" 时必填（字符串数组）\n\n可用内置图标：\n${icons}\n\n我想记录的是：【在这里描述你的需求】`,
  },
  "zh-Hant": {
    groups: { daily: "日常", health: "健康", care: "護理" },
    types: { shortText: "短文字", longText: "多行文字", number: "數值", duration: "時長計時", date: "日期", dateTime: "日期時間", singleChoice: "單選", multipleChoice: "多選", boolean: "開關" },
    icons: {
      play: "逗貓棒", ball: "玩具球", sun: "曬太陽", sleep: "睡覺", timer: "計時", training: "訓犬", camera: "拍照", mood: "情緒", travel: "出行",
      treat: "零食", fish: "罐頭魚", milk: "餵奶", bone: "大骨頭", catnip: "貓薄荷", bowl: "加餐碗", egg: "蛋黃", apple: "果蔬", waterdrop: "營養水",
      nebulizer: "霧化", thermometer: "體溫", fluid: "皮下補液", eyedrop: "滴眼液", eardrop: "洗耳液", ointment: "軟膏", scale: "健康秤", bandage: "OK繃", pillbox: "藥盒",
      paw: "爪印", bow: "美容", heart: "陪伴", star: "特別", shower: "沖洗", hairbrush: "梳護", collar: "項圈鈴", bed: "小窩", car: "乘車",
    },
    curated: [
      {
        name: "霧化護理", group: "care", icon: "builtin:nebulizer",
        desc: "適合氣喘或呼吸道護理家庭，記錄藥物、霧化時長與配合度。",
        fields: [
          { name: "藥物名稱", type: "shortText", required: true },
          { name: "霧化時長", type: "duration", required: true },
          { name: "配合度", type: "singleChoice", options: ["很配合", "一般", "抗拒"] },
        ],
      },
      {
        name: "皮下補液", group: "health", icon: "builtin:fluid",
        desc: "高齡腎病護理高頻模板，記錄補液量、部位與耗時。",
        fields: [
          { name: "補液量", type: "number", required: true, unit: "ml" },
          { name: "注射部位", type: "singleChoice", options: ["左側肩胛", "右側肩胛", "背部"] },
          { name: "補液耗時", type: "duration" },
          { name: "漏液", type: "boolean" },
        ],
      },
      {
        name: "幼寵餵奶", group: "daily", icon: "builtin:milk",
        desc: "適合奶貓奶狗家庭，快速記錄奶量、精神狀態與是否排便。",
        fields: [
          { name: "奶量", type: "number", required: true, unit: "ml" },
          { name: "狀態", type: "singleChoice", options: ["很積極", "一般", "不肯喝"] },
          { name: "順便排便", type: "boolean" },
        ],
      },
      {
        name: "居家體溫", group: "health", icon: "builtin:thermometer",
        desc: "發燒或術後觀察，記錄體溫數值與測量部位。",
        fields: [
          { name: "體溫", type: "number", required: true, unit: "°C" },
          { name: "部位", type: "singleChoice", options: ["耳溫", "肛溫"] },
        ],
      },
      {
        name: "訓犬打卡", group: "daily", icon: "builtin:training",
        desc: "記錄訓練科目、專注時長與掌握度。",
        fields: [
          { name: "訓練科目", type: "shortText", required: true },
          { name: "訓練時長", type: "duration", required: true },
          { name: "掌握度", type: "singleChoice", options: ["已掌握", "練習中", "待加強"] },
        ],
      },
      {
        name: "外出社交", group: "daily", icon: "builtin:car",
        desc: "記錄出門玩耍、乘車或聚會的地點、時長與反應。",
        fields: [
          { name: "地點", type: "shortText" },
          { name: "耗時", type: "duration" },
          { name: "狀態", type: "multipleChoice", options: ["開心", "緊張", "想睡"] },
        ],
      },
    ],
    tooLongDownload: "模板內容較長，請先點擊「下載檔案」再匯入",
    copyFail: "複製失敗，請長按手動複製",
    inAppSub: "點一下即可預覽新增，匯入後隨時可改",
    importToApp: "匯入到 App",
    openInApp: "在 App 中匯入",
    unnamed: "未命名模板",
    fileSuffix: "PetterDays模板",
    downloaded: "已下載模板檔案",
    qrTitle: "掃碼匯入模板",
    qrTitleFmt: (n) => `掃碼匯入：${n}`,
    checkIn: "一鍵打卡",
    countFmt: (n) => `${n} 項`,
    loadedFmt: (n) => `已載入「${n}」到製作器`,
    importBtn: "匯入模板",
    editBtn: "編輯",
    copyCodeBtn: "複製口令",
    copiedCodeFmt: (n) => `已複製「${n}」口令`,
    copiedCode: "已複製模板口令",
    copiedJSON: "已複製原始設定",
    copiedPrompt: "已複製 AI 提示詞",
    emptyChoiceOptions: "請先為單選／多選欄位填寫至少一個選項",
    qrBtn: "掃碼",
    downloadBtn: "下載",
    useDownloadHint: "請直接點擊「下載檔案」傳給好友",
    fieldPlaceholder: "項目名稱",
    deleteFieldAria: "刪除此項",
    required: "必填",
    unitPlaceholder: "單位，如 ml",
    optionsPlaceholder: "輸入選項，以逗號或換行分隔（如：很配合, 一般, 抗拒）",
    emptyFieldsPreview: "零填寫一鍵打卡，點一下即可記錄",
    noteInApp: "點上方按鈕即可預覽並新增至 Petter Days。",
    noteWeb: "支援下載檔案、複製口令或掃碼分享。",
    maxFields: "最多支援 20 項",
    aiPrompt: (icons) => `請幫我設計一個 Petter Days 寵物 App 的自訂記錄模板，並嚴格只輸出一個符合以下 JSON 格式的程式碼區塊（不要加多餘欄位）：\n\n格式說明：\n- format: 固定 "petterdays.template.v1"\n- name: 模板名稱（1–40 字）\n- group: 建議分組，僅可選 "daily" / "health" / "care"\n- icon: 從下方內建圖示中選一個，或直接寫一個 Emoji（例如 "emoji:💊"）\n- fields: 0–20 個欄位陣列（純打卡可為空陣列 []），每個欄位包含：\n  - name: 欄位名（1–40 字）\n  - type: 僅可選 "shortText" / "longText" / "number" / "duration" / "date" / "dateTime" / "singleChoice" / "multipleChoice" / "boolean"\n  - required: 選填，true 或 false\n  - unit: 選填，僅 type 為 "number" 時填寫單位\n  - options: 僅 type 為 "singleChoice" 或 "multipleChoice" 時必填（字串陣列）\n\n可用內建圖示：\n${icons}\n\n我想記錄的是：【在這裡描述你的需求】`,
  },
  en: {
    groups: { daily: "Daily", health: "Health", care: "Care" },
    types: { shortText: "Short text", longText: "Long text", number: "Number", duration: "Duration", date: "Date", dateTime: "Date & time", singleChoice: "Single choice", multipleChoice: "Multi-select", boolean: "Toggle" },
    icons: {
      play: "Wand Toy", ball: "Ball Toy", sun: "Sunbathe", sleep: "Sleep", timer: "Timer", training: "Training", camera: "Photo", mood: "Mood", travel: "Outing",
      treat: "Treat", fish: "Fish", milk: "Bottle", bone: "Bone", catnip: "Catnip", bowl: "Bowl", egg: "Egg Yolk", apple: "Produce", waterdrop: "Hydration",
      nebulizer: "Nebulizer", thermometer: "Temp", fluid: "Sub-Q Fluids", eyedrop: "Eye Drops", eardrop: "Ear Drops", ointment: "Ointment", scale: "Scale", bandage: "Bandage", pillbox: "Pill Box",
      paw: "Paw", bow: "Grooming", heart: "Care", star: "Check-in", shower: "Rinse", hairbrush: "Brushing", collar: "Collar Bell", bed: "Bed", car: "Car Ride",
    },
    curated: [
      {
        name: "Nebulizer Care", group: "care", icon: "builtin:nebulizer",
        desc: "Great for asthma or respiratory care—log medication, duration, and cooperation.",
        fields: [
          { name: "Medication", type: "shortText", required: true },
          { name: "Duration", type: "duration", required: true },
          { name: "Cooperation", type: "singleChoice", options: ["Calm", "Okay", "Restless"] },
        ],
      },
      {
        name: "Sub-Q Fluids", group: "health", icon: "builtin:fluid",
        desc: "Track fluid volume, injection site, duration, and any leakage for CKD care.",
        fields: [
          { name: "Volume", type: "number", required: true, unit: "ml" },
          { name: "Site", type: "singleChoice", options: ["Left shoulder", "Right shoulder", "Back"] },
          { name: "Duration", type: "duration" },
          { name: "Leakage", type: "boolean" },
        ],
      },
      {
        name: "Bottle Feeding", group: "daily", icon: "builtin:milk",
        desc: "Quickly log intake volume, appetite, and potty check for kittens or puppies.",
        fields: [
          { name: "Volume", type: "number", required: true, unit: "ml" },
          { name: "Appetite", type: "singleChoice", options: ["Eager", "Okay", "Refused"] },
          { name: "Potty too", type: "boolean" },
        ],
      },
      {
        name: "Home Temperature", group: "health", icon: "builtin:thermometer",
        desc: "Monitor fever or post-op recovery with reading and measurement site.",
        fields: [
          { name: "Temperature", type: "number", required: true, unit: "°C" },
          { name: "Method", type: "singleChoice", options: ["Ear", "Rectal"] },
        ],
      },
      {
        name: "Training Check-in", group: "daily", icon: "builtin:training",
        desc: "Log training cue, focus duration, and progress level.",
        fields: [
          { name: "Skill", type: "shortText", required: true },
          { name: "Duration", type: "duration", required: true },
          { name: "Mastery", type: "singleChoice", options: ["Mastered", "Practicing", "Needs work"] },
        ],
      },
      {
        name: "Outing & Social", group: "daily", icon: "builtin:car",
        desc: "Record park visits, car rides, or meetups with mood tags.",
        fields: [
          { name: "Place", type: "shortText" },
          { name: "Duration", type: "duration" },
          { name: "Mood", type: "multipleChoice", options: ["Happy", "Nervous", "Sleepy"] },
        ],
      },
    ],
    tooLongDownload: "Template is too long for a quick link—download the file to import",
    copyFail: "Copy failed—please select and copy manually",
    inAppSub: "Tap to preview and add — customize anytime after importing",
    importToApp: "Import to App",
    openInApp: "Open in App",
    unnamed: "Untitled Template",
    fileSuffix: "PetterDays-Template",
    downloaded: "Template file downloaded",
    qrTitle: "Scan to import",
    qrTitleFmt: (n) => `Scan to import: ${n}`,
    checkIn: "One-tap",
    countFmt: (n) => `${n} ${n === 1 ? "field" : "fields"}`,
    loadedFmt: (n) => `Loaded “${n}” into builder`,
    importBtn: "Import",
    editBtn: "Edit",
    copyCodeBtn: "Copy code",
    copiedCodeFmt: (n) => `Copied code for “${n}”`,
    copiedCode: "Template code copied",
    copiedJSON: "Raw JSON copied",
    copiedPrompt: "AI prompt copied",
    emptyChoiceOptions: "Add at least one option for choice fields first",
    qrBtn: "QR",
    downloadBtn: "Download",
    useDownloadHint: "Please use Download file to share",
    fieldPlaceholder: "Field name",
    deleteFieldAria: "Remove field",
    required: "Required",
    unitPlaceholder: "Unit, e.g. ml",
    optionsPlaceholder: "Options separated by commas or new lines (e.g. Calm, Okay, Restless)",
    emptyFieldsPreview: "Zero-field check-in—one tap to log",
    noteInApp: "Tap above to preview and add to Petter Days.",
    noteWeb: "Download file, copy code, or share via QR.",
    maxFields: "Maximum 20 fields",
    aiPrompt: (icons) => `Please design a custom record template for the Petter Days pet app and output ONLY a single JSON code block following this schema (no extra keys):\n\n- format: must be "petterdays.template.v1"\n- name: template name (1-40 chars)\n- group: "daily", "health", or "care"\n- icon: one built-in icon below, or an emoji like "emoji:💊"\n- fields: 0-20 items (empty [] for check-in only), each with:\n  - name: field name (1-40 chars)\n  - type: "shortText", "longText", "number", "duration", "date", "dateTime", "singleChoice", "multipleChoice", or "boolean"\n  - required: optional boolean\n  - unit: optional string (for "number" only)\n  - options: required string array (for "singleChoice" / "multipleChoice" only)\n\nAvailable built-in icons:\n${icons}\n\nWhat I want to track: [describe your need here]`,
  },
  ja: {
    groups: { daily: "日常", health: "健康", care: "ケア" },
    types: { shortText: "短文", longText: "長文", number: "数値", duration: "時間計測", date: "日付", dateTime: "日時", singleChoice: "単一選択", multipleChoice: "複数選択", boolean: "スイッチ" },
    icons: {
      play: "ねこじゃらし", ball: "ボール", sun: "ひなたぼっこ", sleep: "おやすみ", timer: "タイマー", training: "トレーニング", camera: "写真", mood: "きぶん", travel: "おでかけ",
      treat: "おやつ", fish: "おさかな", milk: "哺乳瓶", bone: "ホネ", catnip: "またたび", bowl: "ごはん皿", egg: "卵黄", apple: "フルーツ", waterdrop: "水分",
      nebulizer: "ネブライザー", thermometer: "体温", fluid: "皮下点滴", eyedrop: "目薬", eardrop: "耳薬", ointment: "軟膏", scale: "体重計", bandage: "ばんそうこう", pillbox: "お薬ケース",
      paw: "にくきゅう", bow: "トリミング", heart: "ハート", star: "スタンプ", shower: "シャンプー", hairbrush: "ブラッシング", collar: "首輪の鈴", bed: "ベッド", car: "ドライブ",
    },
    curated: [
      {
        name: "ネブライザーケア", group: "care", icon: "builtin:nebulizer",
        desc: "喘息や呼吸器ケアに。お薬名・時間・ごきげんを記録できます。",
        fields: [
          { name: "お薬名", type: "shortText", required: true },
          { name: "時間", type: "duration", required: true },
          { name: "協力度", type: "singleChoice", options: ["お利口", "ふつう", "いやがる"] },
        ],
      },
      {
        name: "皮下点滴", group: "health", icon: "builtin:fluid",
        desc: "腎臓ケアでよく使う定番テンプレート。量・部位・時間・漏れを記録。",
        fields: [
          { name: "点滴量", type: "number", required: true, unit: "ml" },
          { name: "部位", type: "singleChoice", options: ["左肩", "右肩", "背中"] },
          { name: "所要時間", type: "duration" },
          { name: "液漏れ", type: "boolean" },
        ],
      },
      {
        name: "ミルク記録", group: "daily", icon: "builtin:milk",
        desc: "子猫・子犬の授乳量や飲みっぷり、排泄チェックに。",
        fields: [
          { name: "ミルク量", type: "number", required: true, unit: "ml" },
          { name: "様子", type: "singleChoice", options: ["よく飲む", "ふつう", "飲まない"] },
          { name: "排泄あり", type: "boolean" },
        ],
      },
      {
        name: "おうち体温", group: "health", icon: "builtin:thermometer",
        desc: "発熱や術後の経過観察に。数値と測定部位を記録。",
        fields: [
          { name: "体温", type: "number", required: true, unit: "°C" },
          { name: "部位", type: "singleChoice", options: ["耳", "直腸"] },
        ],
      },
      {
        name: "トレーニング", group: "daily", icon: "builtin:training",
        desc: "種目・集中時間・習得度を記録できます。",
        fields: [
          { name: "種目", type: "shortText", required: true },
          { name: "時間", type: "duration", required: true },
          { name: "習得度", type: "singleChoice", options: ["習得", "練習中", "要復習"] },
        ],
      },
      {
        name: "おでかけ", group: "daily", icon: "builtin:car",
        desc: "お散歩やドライブ、交流会の場所と様子を記録。",
        fields: [
          { name: "場所", type: "shortText" },
          { name: "時間", type: "duration" },
          { name: "様子", type: "multipleChoice", options: ["たのしい", "緊張", "ねむい"] },
        ],
      },
    ],
    tooLongDownload: "内容が長いため、先にファイルを保存してから取り込んでください",
    copyFail: "コピーに失敗しました。長押しでコピーしてください",
    inAppSub: "タップでプレビューして追加、取り込み後もいつでも編集できます",
    importToApp: "アプリに取り込む",
    openInApp: "アプリで開く",
    unnamed: "無題テンプレート",
    fileSuffix: "PetterDays-Template",
    downloaded: "テンプレートを保存しました",
    qrTitle: "QR を読み取って取り込み",
    qrTitleFmt: (n) => `QR 取り込み：${n}`,
    checkIn: "ワンタップ",
    countFmt: (n) => `${n} 項目`,
    loadedFmt: (n) => `「${n}」を編集欄に読み込みました`,
    importBtn: "取り込む",
    editBtn: "編集",
    copyCodeBtn: "コードコピー",
    copiedCodeFmt: (n) => `「${n}」のコードをコピーしました`,
    copiedCode: "コードをコピーしました",
    copiedJSON: "JSON をコピーしました",
    copiedPrompt: "AI プロンプトをコピーしました",
    emptyChoiceOptions: "選択フィールドには少なくとも1つの選択肢を入力してください",
    qrBtn: "QR",
    downloadBtn: "保存",
    useDownloadHint: "「ファイル保存」で共有してください",
    fieldPlaceholder: "項目名",
    deleteFieldAria: "項目を削除",
    required: "必須",
    unitPlaceholder: "単位（例：ml）",
    optionsPlaceholder: "選択肢をカンマまたは改行区切りで入力",
    emptyFieldsPreview: "項目なし・ワンタップで記録できます",
    noteInApp: "上のボタンから Petter Days に追加できます。",
    noteWeb: "ファイル保存・コード・QR で共有できます。",
    maxFields: "最大 20 項目まで",
    aiPrompt: (icons) => `Petter Days ペットアプリのカスタム記録テンプレートを作成してください。以下のスキーマに従い、余計なキーを含めず JSON コードブロック 1 つだけを出力してください。\n\n仕様：\n- format: 固定 "petterdays.template.v1"\n- name: テンプレート名（1〜40 文字）\n- group: おすすめグループ（"daily" / "health" / "care" のいずれか）\n- icon: 下の内蔵アイコンから 1 つ選択、または絵文字（例: "emoji:💊"）\n- fields: 0〜20 項目の配列（チェックのみなら空配列 []）。各項目：\n  - name: 項目名（1〜40 文字）\n  - type: "shortText" / "longText" / "number" / "duration" / "date" / "dateTime" / "singleChoice" / "multipleChoice" / "boolean" のいずれか\n  - required: 任意（true または false）\n  - unit: 任意（type が "number" のときのみ単位）\n  - options: 必須文字列配列（type が "singleChoice" または "multipleChoice" のときのみ）\n\n使用できる内蔵アイコン：\n${icons}\n\n記録したい内容：【ここに希望する記録内容を入力】`,
  },
  ko: {
    groups: { daily: "일상", health: "건강", care: "케어" },
    types: { shortText: "짧은 텍스트", longText: "긴 텍스트", number: "숫자", duration: "시간(타이머)", date: "날짜", dateTime: "날짜·시간", singleChoice: "단일 선택", multipleChoice: "다중 선택", boolean: "스위치" },
    icons: {
      play: "낚싯대", ball: "공 장난감", sun: "일광욕", sleep: "수면", timer: "타이머", training: "훈련", camera: "사진", mood: "기분", travel: "외출",
      treat: "간식", fish: "물고기", milk: "젖병", bone: "뼈다귀", catnip: "캣닙", bowl: "밥그릇", egg: "노른자", apple: "과일·채소", waterdrop: "수분",
      nebulizer: "네블라이저", thermometer: "체온", fluid: "피하수액", eyedrop: "안약", eardrop: "귀약", ointment: "연고", scale: "체중계", bandage: "밴드", pillbox: "약통",
      paw: "발자국", bow: "미용", heart: "하트", star: "체크인", shower: "목욕", hairbrush: "빗질", collar: "목줄 방울", bed: "침대", car: "차량 이동",
    },
    curated: [
      {
        name: "네블라이저 케어", group: "care", icon: "builtin:nebulizer",
        desc: "천식·호흡기 케어에 유용해요. 약품, 시간, 협조도를 기록하세요.",
        fields: [
          { name: "약품명", type: "shortText", required: true },
          { name: "시간", type: "duration", required: true },
          { name: "협조도", type: "singleChoice", options: ["잘 협조함", "보통", "거부"] },
        ],
      },
      {
        name: "피하수액", group: "health", icon: "builtin:fluid",
        desc: "신장 케어에 자주 쓰는 템플릿. 용량, 부위, 시간, 누수 여부를 기록하세요.",
        fields: [
          { name: "용량", type: "number", required: true, unit: "ml" },
          { name: "부위", type: "singleChoice", options: ["왼쪽 어깨", "오른쪽 어깨", "등"] },
          { name: "소요 시간", type: "duration" },
          { name: "누수", type: "boolean" },
        ],
      },
      {
        name: "분유 급여", group: "daily", icon: "builtin:milk",
        desc: "아기 고양이·강아지의 수유량, 컨디션, 배변 여부를 빠르게 기록하세요.",
        fields: [
          { name: "수유량", type: "number", required: true, unit: "ml" },
          { name: "반응", type: "singleChoice", options: ["잘 먹음", "보통", "거부"] },
          { name: "배변 함께", type: "boolean" },
        ],
      },
      {
        name: "가정 체온", group: "health", icon: "builtin:thermometer",
        desc: "발열·수술 후 관찰용으로 체온과 측정 부위를 기록하세요.",
        fields: [
          { name: "체온", type: "number", required: true, unit: "°C" },
          { name: "측정 부위", type: "singleChoice", options: ["귀", "항문"] },
        ],
      },
      {
        name: "훈련 체크", group: "daily", icon: "builtin:training",
        desc: "훈련 항목, 집중 시간, 숙련도를 기록하세요.",
        fields: [
          { name: "훈련 항목", type: "shortText", required: true },
          { name: "시간", type: "duration", required: true },
          { name: "숙련도", type: "singleChoice", options: ["완료", "연습 중", "보완 필요"] },
        ],
      },
      {
        name: "외출·사회화", group: "daily", icon: "builtin:car",
        desc: "산책, 드라이브, 모임 장소와 반응을 기록하세요.",
        fields: [
          { name: "장소", type: "shortText" },
          { name: "소요 시간", type: "duration" },
          { name: "컨디션", type: "multipleChoice", options: ["행복", "긴장", "졸림"] },
        ],
      },
    ],
    tooLongDownload: "내용이 길어 파일로 다운로드한 뒤 가져와 주세요",
    copyFail: "복사에 실패했습니다. 길게 눌러 복사해 주세요",
    inAppSub: "탭해서 미리 보고 바로 추가하세요. 가져온 뒤 언제든 수정할 수 있어요",
    importToApp: "앱으로 가져오기",
    openInApp: "앱에서 열기",
    unnamed: "제목 없는 템플릿",
    fileSuffix: "PetterDays-Template",
    downloaded: "템플릿 파일을 다운로드했어요",
    qrTitle: "QR 스캔으로 가져오기",
    qrTitleFmt: (n) => `QR 가져오기: ${n}`,
    checkIn: "원탭 체크",
    countFmt: (n) => `${n}개 항목`,
    loadedFmt: (n) => `‘${n}’을(를) 빌더에 불러왔어요`,
    importBtn: "가져오기",
    editBtn: "편집",
    copyCodeBtn: "코드 복사",
    copiedCodeFmt: (n) => `‘${n}’ 코드를 복사했어요`,
    copiedCode: "템플릿 코드를 복사했어요",
    copiedJSON: "원본 JSON을 복사했어요",
    copiedPrompt: "AI 프롬프트를 복사했어요",
    emptyChoiceOptions: "선택 항목 필드에는 옵션을 1개 이상 입력해 주세요",
    qrBtn: "QR",
    downloadBtn: "다운로드",
    useDownloadHint: "‘파일 다운로드’로 공유해 주세요",
    fieldPlaceholder: "항목 이름",
    deleteFieldAria: "항목 삭제",
    required: "필수",
    unitPlaceholder: "단위 (예: ml)",
    optionsPlaceholder: "쉼표나 줄바꿈으로 선택지를 구분해 입력하세요",
    emptyFieldsPreview: "항목 없음 · 한 번 탭해서 체크인",
    noteInApp: "위 버튼을 눌러 Petter Days에 미리 보고 추가하세요.",
    noteWeb: "파일 다운로드, 코드 복사, QR 공유를 지원합니다.",
    maxFields: "최대 20개 항목까지 지원",
    aiPrompt: (icons) => `Petter Days 반려동물 앱용 커스텀 기록 템플릿을 설계해 주세요. 아래 스키마에 맞춰 추가 키 없이 JSON 코드 블록 하나만 출력해 주세요.\n\n형식 안내:\n- format: 고정 "petterdays.template.v1"\n- name: 템플릿 이름 (1–40자)\n- group: 추천 그룹 ("daily" / "health" / "care" 중 선택)\n- icon: 아래 기본 아이콘 중 하나 선택 또는 이모지 (예: "emoji:💊")\n- fields: 0–20개 필드 배열 (체크인 전용이면 빈 배열 []), 각 필드:\n  - name: 필드 이름 (1–40자)\n  - type: "shortText" / "longText" / "number" / "duration" / "date" / "dateTime" / "singleChoice" / "multipleChoice" / "boolean" 중 선택\n  - required: 선택 사항 (true 또는 false)\n  - unit: 선택 사항 (type이 "number"일 때만 단위)\n  - options: 필수 문자열 배열 (type이 "singleChoice" 또는 "multipleChoice"일 때만)\n\n사용 가능한 기본 아이콘:\n${icons}\n\n기록하고 싶은 내용: [여기에 필요한 내용을 적어주세요]`,
  },
};

const T = I18N[ACTIVE_LOCALE] || I18N["zh-Hans"];
const GROUP_LABELS = T.groups;
const TYPE_LABELS = T.types;
const BUILTIN_ICONS = Object.entries(T.icons);
const CURATED_TEMPLATES = T.curated.map((item) => ({ format: "petterdays.template.v1", ...item }));

const initial = CURATED_TEMPLATES[0];
const state = {
  name: initial.name,
  group: initial.group,
  catFilter: "health",
  builtinSlug: "nebulizer",
  emoji: "",
  fields: initial.fields.map((f) => ({
    name: f.name,
    type: f.type,
    required: Boolean(f.required),
    unit: f.unit || "",
    optionsText: (f.options || []).join(", "),
  })),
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
    showToast(T.tooLongDownload);
    return;
  }
  window.location.href = `petterdays://import-template?code=${encodeURIComponent(code)}`;
}

async function copyTextSafely(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    showToast(T.copyFail);
  }
}

function initHostMode() {
  const importBtn = document.getElementById("tpl-import-app");
  const downloadBtn = document.getElementById("tpl-download-txt");
  const qrBtn = document.getElementById("tpl-show-qr");
  const libSub = document.getElementById("tpl-library-sub");
  const builder = document.getElementById("builder");

  if (isInAppMode()) {
    document.body.classList.add("tpl-in-app");
    if (builder) builder.hidden = true;
    if (libSub) libSub.textContent = T.inAppSub;
    if (importBtn) {
      importBtn.hidden = false;
      importBtn.textContent = T.importToApp;
    }
    if (downloadBtn) downloadBtn.hidden = true;
    if (qrBtn) qrBtn.hidden = true;
  } else if (isLikelyIOSBrowser() && importBtn) {
    importBtn.hidden = false;
    importBtn.textContent = T.openInApp;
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
  if (typeof CompressionStream === "undefined") return null;
  try {
    const compact = canonicalStringify(payload);
    const cs = new CompressionStream("deflate-raw");
    const writer = cs.writable.getWriter();
    writer.write(new TextEncoder().encode(compact));
    writer.close();
    const buf = await new Response(cs.readable).arrayBuffer();
    const token = `PD1:${base64UrlEncode(new Uint8Array(buf))}`;
    return token.length <= 2000 ? token : null;
  } catch {
    return null;
  }
}

function extractFirstEmoji(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  const segments = typeof Intl !== "undefined" && Intl.Segmenter
    ? Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(trimmed), (s) => s.segment)
    : Array.from(trimmed);
  for (const seg of segments) {
    if (/\p{Extended_Pictographic}/u.test(seg)) return seg;
  }
  return "";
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
    name: state.name.trim() || T.unnamed,
    group: state.group,
    fields,
  };
  payload.icon = state.emoji ? `emoji:${state.emoji}` : `builtin:${state.builtinSlug}`;
  return payload;
}

function validateBuilderPayload(payload) {
  const invalidChoice = payload.fields.some(
    (f) => (f.type === "singleChoice" || f.type === "multipleChoice") && (!f.options || f.options.length === 0)
  );
  if (invalidChoice) {
    showToast(T.emptyChoiceOptions);
    return false;
  }
  return true;
}

function renderIconElement(container, payload) {
  container.textContent = "";
  container.style.background = "";
  container.style.color = "";
  if (payload.icon && payload.icon.startsWith("emoji:")) {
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
  a.download = `${safeName}-${T.fileSuffix}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast(T.downloaded);
}

function openQRModal(text, title) {
  const modal = document.getElementById("tpl-qr-modal");
  const box = document.getElementById("tpl-qr-box");
  const heading = document.getElementById("tpl-qr-title");
  if (!modal || !box || typeof window.qrcode !== "function") return;
  heading.textContent = title || T.qrTitle;
  const qr = window.qrcode(0, "M");
  qr.addData(text);
  qr.make();
  box.innerHTML = qr.createSvgTag(4, 2);
  modal.hidden = false;
}

function aiPromptText() {
  const icons = BUILTIN_ICONS.map(([slug, label]) => `- builtin:${slug} (${label})`).join("\n");
  return T.aiPrompt(icons);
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
    meta.textContent = `${GROUP_LABELS[tpl.group] || GROUP_LABELS.daily} · ${tpl.fields.length === 0 ? T.checkIn : T.countFmt(tpl.fields.length)}`;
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
      span.textContent = T.checkIn;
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
      state.builtinSlug = tpl.icon.replace("builtin:", "");
      state.emoji = "";
      const matched = document.querySelector(`[data-icon-slug="${state.builtinSlug}"]`);
      if (matched?.dataset.iconCat) state.catFilter = matched.dataset.iconCat;
      state.fields = tpl.fields.map((f) => ({
        name: f.name,
        type: f.type,
        required: Boolean(f.required),
        unit: f.unit || "",
        optionsText: (f.options || []).join(", "),
      }));
      syncBuilderControls();
      document.getElementById("builder")?.scrollIntoView({ behavior: "smooth" });
      showToast(T.loadedFmt(tpl.name));
    };

    if (hasNativeImportBridge()) {
      const btnImport = document.createElement("button");
      btnImport.type = "button";
      btnImport.className = "tpl-chip-btn is-primary";
      btnImport.dataset.importTemplate = tpl.name;
      btnImport.textContent = T.importBtn;
      btnImport.addEventListener("click", () => postToNativeApp(cleanPayload));

      actions.append(btnImport);
    } else if (isInAppMode()) {
      const btnImport = document.createElement("button");
      btnImport.type = "button";
      btnImport.className = "tpl-chip-btn is-primary";
      btnImport.dataset.importTemplate = tpl.name;
      btnImport.textContent = T.importBtn;
      btnImport.addEventListener("click", () => openInExternalApp(cleanPayload));

      actions.append(btnImport);
    } else {
      if (isLikelyIOSBrowser()) {
        const btnOpenApp = document.createElement("button");
        btnOpenApp.type = "button";
        btnOpenApp.className = "tpl-chip-btn is-primary";
        btnOpenApp.textContent = T.openInApp;
        btnOpenApp.addEventListener("click", () => openInExternalApp(cleanPayload));
        actions.append(btnOpenApp);
      }

      const btnCode = document.createElement("button");
      btnCode.type = "button";
      btnCode.className = isLikelyIOSBrowser() ? "tpl-chip-btn" : "tpl-chip-btn is-primary";
      btnCode.textContent = T.copyCodeBtn;
      btnCode.addEventListener("click", async () => {
        const code = await encodeShortCode(cleanPayload);
        await copyTextSafely(code || JSON.stringify(cleanPayload, null, 2), T.copiedCodeFmt(tpl.name));
      });

      const btnQR = document.createElement("button");
      btnQR.type = "button";
      btnQR.className = "tpl-chip-btn";
      btnQR.textContent = T.qrBtn;
      btnQR.addEventListener("click", async () => {
        const code = await encodeShortCode(cleanPayload);
        if (code) openQRModal(code, T.qrTitleFmt(tpl.name));
        else showToast(T.useDownloadHint);
      });

      const btnTxt = document.createElement("button");
      btnTxt.type = "button";
      btnTxt.className = "tpl-chip-btn";
      btnTxt.textContent = T.downloadBtn;
      btnTxt.addEventListener("click", () => downloadTemplateFile(cleanPayload));

      const btnEdit = document.createElement("button");
      btnEdit.type = "button";
      btnEdit.className = "tpl-chip-btn";
      btnEdit.textContent = T.editBtn;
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
    nameInput.placeholder = T.fieldPlaceholder;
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
    del.setAttribute("aria-label", T.deleteFieldAria);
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
    reqLabel.append(reqCheck, ` ${T.required}`);
    bottom.appendChild(reqLabel);

    if (field.type === "number") {
      const unitInput = document.createElement("input");
      unitInput.className = "tpl-input tpl-field-unit";
      unitInput.placeholder = T.unitPlaceholder;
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
      optArea.placeholder = T.optionsPlaceholder;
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
  if (metaBox) metaBox.textContent = `${GROUP_LABELS[payload.group] || GROUP_LABELS.daily} · ${payload.fields.length === 0 ? T.checkIn : T.countFmt(payload.fields.length)}`;

  if (fieldsBox) {
    fieldsBox.textContent = "";
    if (payload.fields.length === 0) {
      const empty = document.createElement("div");
      empty.className = "tpl-app-field-item";
      empty.textContent = T.emptyFieldsPreview;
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

  const btnImportApp = document.getElementById("tpl-import-app");
  if (btnImportApp) btnImportApp.disabled = false;
  if (btnCode) btnCode.disabled = false;
  if (btnQR) btnQR.disabled = false;
  if (note) note.textContent = hasNativeImportBridge() ? T.noteInApp : T.noteWeb;
  if (jsonBox) jsonBox.textContent = JSON.stringify(payload, null, 2);
}

function syncBuilderControls() {
  const nameInput = document.getElementById("tpl-name");
  if (nameInput) nameInput.value = state.name;
  const emojiInput = document.getElementById("tpl-emoji-input");
  if (emojiInput && emojiInput.value !== state.emoji) emojiInput.value = state.emoji;
  document.querySelectorAll("[data-group]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.group === state.group);
  });
  document.querySelectorAll("[data-cat-filter]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.catFilter === state.catFilter);
  });
  document.querySelectorAll("[data-icon-slug]").forEach((btn) => {
    btn.hidden = btn.dataset.iconCat !== state.catFilter;
    btn.classList.toggle("is-selected", !state.emoji && btn.dataset.iconSlug === state.builtinSlug);
  });
  renderFieldsEditor();
  updatePreview();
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

  document.querySelectorAll("[data-cat-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.catFilter = btn.dataset.catFilter;
      syncBuilderControls();
    });
  });

  document.querySelectorAll("[data-icon-slug]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.builtinSlug = btn.dataset.iconSlug;
      state.emoji = "";
      syncBuilderControls();
    });
  });

  document.getElementById("tpl-emoji-input")?.addEventListener("input", (e) => {
    const emoji = extractFirstEmoji(e.target.value);
    state.emoji = emoji;
    if (e.target.value.trim() && emoji && e.target.value !== emoji) {
      e.target.value = emoji;
    }
    document.querySelectorAll("[data-icon-slug]").forEach((btn) => {
      btn.classList.toggle("is-selected", !state.emoji && btn.dataset.iconSlug === state.builtinSlug);
    });
    updatePreview();
  });

  document.getElementById("tpl-add-field")?.addEventListener("click", () => {
    if (state.fields.length >= 20) {
      showToast(T.maxFields);
      return;
    }
    state.fields.push({ name: "", type: "shortText", required: false, unit: "", optionsText: "" });
    renderFieldsEditor();
    updatePreview();
  });

  document.getElementById("tpl-import-app")?.addEventListener("click", async () => {
    const payload = buildPayload();
    if (!validateBuilderPayload(payload)) return;
    if (hasNativeImportBridge()) postToNativeApp(payload);
    else await openInExternalApp(payload);
  });

  document.getElementById("tpl-download-txt")?.addEventListener("click", () => {
    const payload = buildPayload();
    if (!validateBuilderPayload(payload)) return;
    downloadTemplateFile(payload);
  });

  document.getElementById("tpl-copy-code")?.addEventListener("click", async () => {
    const payload = buildPayload();
    if (!validateBuilderPayload(payload)) return;
    const code = await encodeShortCode(payload);
    if (!code) {
      showToast(T.useDownloadHint);
      return;
    }
    await copyTextSafely(code, T.copiedCode);
  });

  document.getElementById("tpl-show-qr")?.addEventListener("click", async () => {
    const payload = buildPayload();
    if (!validateBuilderPayload(payload)) return;
    const code = await encodeShortCode(payload);
    if (!code) {
      showToast(T.useDownloadHint);
      return;
    }
    openQRModal(code, T.qrTitleFmt(payload.name));
  });

  document.getElementById("tpl-copy-json")?.addEventListener("click", async () => {
    const payload = buildPayload();
    if (!validateBuilderPayload(payload)) return;
    await copyTextSafely(JSON.stringify(payload, null, 2), T.copiedJSON);
  });

  document.getElementById("tpl-copy-ai-prompt")?.addEventListener("click", async () => {
    await copyTextSafely(aiPromptText(), T.copiedPrompt);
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
