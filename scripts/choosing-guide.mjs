// Neutral comparison, Free vs Pro scope, and vet/AI visit-brief preparation across all 5 locales.
export const choosingPage = "guide/choosing-pet-tracker";
export const choosingGuideDate = "2026-12-28";

export const choosingGuides = {
  "zh-Hans": {
    label: "选型与免费范围",
    title: "选宠物记录 App 前，先看清楚边界与取舍",
    searchTitle: "如何选择宠物健康记录 App：本地优先对比、免费与 Pro 范围及就诊资料整理",
    intro: "不用注册账号、离线可用、资料留在本机——这篇指南用公开事实对比本地优先方案与常见云账号 App，列明 Petter Days 免费版与 Pro 的清晰边界，也说明如何整理记录用于兽医复诊或 AI 辅助梳理。",
    sections: [
      {
        id: "compare",
        title: "本地优先 vs 常见云端账号型宠物 App",
        paragraphs: ["不同家庭看重的点不一样。如果你更在意跨系统（含 Android / 网页端）随时登录，云账号 App 更顺手；如果你希望免注册、离线可用、数据先存在自己手里并能完整导出，本地优先工具会更省心。"],
        table: {
          headers: ["对比维度", "Petter Days（本地优先）", "常见云账号型宠物 App"],
          rows: [
            ["账号与登录", "无需注册账号、不收集手机号或邮箱", "通常需手机号/邮箱注册登录"],
            ["离线记录", "核心记录完全离线可用，存在本机", "依赖网络或登录后同步"],
            ["完整备份与导出", "免费支持完整备份、恢复与兽医资料包导出", "部分仅存云端或限会员导出"],
            ["NFC 快捷记录", "支持兼容 iPhone 写入并碰触直达记录", "较少内置原生 NFC 标签记录"],
            ["家庭多人协作", "通过 Apple iCloud 家庭共享（可选 Pro）", "通过自家服务器账号共享"],
            ["支持平台", "仅支持 iPhone / iPad（iOS / iPadOS 18+）", "部分同时提供 Android 或网页版"],
          ],
        },
      },
      {
        id: "free-vs-pro",
        title: "免费版与 Petter Days Pro 的清晰边界",
        paragraphs: ["核心日常记录、贴纸制作和数据自主权均不设订阅门槛；iCloud 同步与家庭共享等扩展能力归入可选订阅。具体价格和订阅周期以 Apple App Store 当地商店页面显示为准。"],
        table: {
          headers: ["能力项目", "免费版", "Petter Days Pro（可选）"],
          rows: [
            ["记录吃喝、体重、用药、护理与自定义字段", "包含（最多 2 只宠物可编辑）", "包含（不限可编辑宠物数量）"],
            ["照护计划提醒、用品库存与 NFC 快捷入口", "包含", "包含"],
            ["宠物照片做贴纸、按宠物归类与贴纸袋分享", "免费且不限总数", "免费且不限总数"],
            ["完整备份、恢复与兽医资料包导出", "包含（免费版亦可完整恢复多宠备份，超出 2 只为只读可导出）", "包含（全部宠物可继续编辑）"],
            ["Apple iCloud 跨设备同步与家庭共享", "不含（资料仅存本机）", "包含（共享涵盖整个家庭；每位共同照护者需独立订阅 Pro）"],
          ],
        },
        pathLink: ["查看隐私选择与数据管理", "/privacy/choices/"],
      },
      {
        id: "vet-and-ai",
        title: "看兽医前或整理情况给 AI 参考时，准备这四项",
        paragraphs: ["无论是带宠物去医院复诊，还是先把零散日常理清楚再请专业人士参考，带着带时间戳的原始记录，远比凭记忆回忆更可靠。请记住：任何工具或 AI 都不能替代执业兽医的面对面检查与诊断。"],
        steps: [
          "整理近 7–30 天的时间线：包含饮水、进食变化、排泄频率、呕吐或异常精神状态的具体发生时间。",
          "附上基础基线数据：近期体重变化（注明是否同一台秤）以及熟睡时的静息呼吸频率观察值。",
          "列出正在使用的药物、保健品、驱虫记录与饮食品牌变更，写明实际执行时间与剂量。",
          "在 Petter Days 中按宠物导出兽医资料包（含趋势图、明细表与关键附件），就诊时直接出示给兽医。",
        ],
        link: ["查看日常记录指南", "guide/pet-care-records"],
      },
      {
        id: "limits",
        title: "坦诚说明：哪些场景不适合 Petter Days",
        paragraphs: ["为了帮你更快判断，以下需求目前 Petter Days 并不提供："],
        bullets: [
          "需要 Android 手机或浏览器网页端直接记账/同步（目前仅支持 iOS 18 / iPadOS 18 及以上设备）。",
          "需要远程自动监控饮水量或佩戴式医疗监测（NFC 标签只负责快速打开记录，不会自动测量水量或健康指标）。",
          "需要自动疾病诊断或处方建议（本应用是照护记录与观察工具，出现急症请立即就医）。",
        ],
      },
    ],
    faq: [
      ["Petter Days 一定要注册账号才能用吗？", "不需要。安装即可离线在本地开始记录，无需手机号、邮箱或密码。"],
      ["免费版够日常使用吗？以后不续费数据会丢吗？", "单宠或双宠家庭的日常记录、照护计划、用品库存、无限宠物贴纸、完整备份与兽医资料包导出均可免费使用。订阅到期不会删除本机或已下载的数据，查看与导出始终可用。"],
      ["家里两个人一起照护宠物，需要买几份 Pro？", "iCloud 家庭共享覆盖整个家庭的全部宠物与记录，每位参与共享的共同照护者都需要各自有效的 Pro 订阅。"],
      ["支持把记录导出给兽医看吗？", "支持。在「档案 → 数据与备份 → 导入与导出」里可按宠物生成包含趋势图、明细表与所选附件的兽医资料包，该功能不受订阅限制。"],
    ],
  },
  "zh-Hant": {
    label: "選型與免費範圍",
    title: "挑選寵物紀錄 App 前，先看清邊界與取捨",
    searchTitle: "如何挑選寵物健康紀錄 App：本機優先對比、免費與 Pro 範圍及就診資料整理",
    intro: "無需註冊帳戶、離線可用、資料留在本機——本指南以公開事實比較本機優先方案與常見雲端帳戶 App，列出 Petter Days 免費版與 Pro 的清楚邊界，並說明就診前如何整理觀察紀錄。",
    sections: [
      {
        id: "compare",
        title: "本機優先 vs 常見雲端帳戶型寵物 App",
        paragraphs: ["不同家庭在意的重點不同。若你需要跨 Android 或網頁端登入，雲端帳戶 App 較合適；若你希望免註冊、離線記錄、資料自主保存與匯出，本機優先設計會更單純。"],
        table: {
          headers: ["比較項目", "Petter Days（本機優先）", "常見雲端帳戶型 App"],
          rows: [
            ["帳戶與登入", "無需註冊帳戶，不要求電話或電郵", "通常須以電郵或手機註冊登入"],
            ["離線記錄", "核心紀錄完全離線可用，存於本機", "多數依賴連線或登入同步"],
            ["完整備份與匯出", "免費提供完整備份、還原與獸醫資料包匯出", "部分僅存雲端或限訂閱匯出"],
            ["NFC 快捷紀錄", "支援相容 iPhone 寫入標籤並輕觸開啟", "較少內建原生 NFC 標籤功能"],
            ["家庭協作", "透過 Apple iCloud 家庭共享（可選 Pro）", "透過開發者伺服器帳戶共享"],
            ["支援平台", "僅支援 iPhone / iPad（iOS / iPadOS 18+）", "部分提供 Android 或網頁版"],
          ],
        },
      },
      {
        id: "free-vs-pro",
        title: "免費版與 Petter Days Pro 的清楚邊界",
        paragraphs: ["核心照護紀錄、貼紙製作與資料攜出皆不設訂閱門檻；iCloud 同步與家庭共享屬於可選 Pro 訂閱。實際價格與週期以 Apple App Store 當地商店顯示為準。"],
        table: {
          headers: ["功能項目", "免費版", "Petter Days Pro（可選）"],
          rows: [
            ["吃喝、體重、用藥、護理與自訂欄位", "包含（最多 2 隻寵物可編輯）", "包含（不限可編輯寵物數量）"],
            ["照護計畫提醒、用品庫存與 NFC 快捷入口", "包含", "包含"],
            ["寵物照片做貼紙、依寵物分類與貼紙袋分享", "免費且不限總數", "免費且不限總數"],
            ["完整備份、還原與獸醫資料包匯出", "包含（超過 2 隻的還原資料維持唯讀可匯出）", "包含（全部寵物皆可持續編輯）"],
            ["Apple iCloud 同步與家庭共享", "不含（資料僅存本機）", "包含（涵蓋整個家庭；每位共同照護者須各自訂閱 Pro）"],
          ],
        },
        pathLink: ["了解私隱選擇與資料管理", "/zh-Hant/privacy/choices/"],
      },
      {
        id: "vet-and-ai",
        title: "就診前或整理資料參考時，先準備這四項",
        paragraphs: ["不論是帶寵物看獸醫，或是整理近況讓專業人士快速了解，具時間戳記的原始觀察都比臨時回憶更準確。請記住，任何工具與 AI 都不能取代獸醫的親自檢查與診斷。"],
        steps: [
          "整理近 7–30 天時間軸：包含飲水、食量、排泄變化與異常狀況的實際發生時間。",
          "附上基準數據：近期體重變化（標註是否同一台秤）與熟睡時的靜息呼吸觀察紀錄。",
          "列出用藥、保健品、驅蟲紀錄與換糧時間，寫明實際執行時間與劑量。",
          "在 Petter Days 依寵物匯出獸醫資料包（含趨勢圖、明細表與所選附件），看診時直接提供給獸醫。",
        ],
        link: ["查看日常紀錄指南", "guide/pet-care-records"],
      },
      {
        id: "limits",
        title: "坦誠說明：哪些情況不適合 Petter Days",
        paragraphs: ["為了協助你快速評估，以下需求目前並不提供："],
        bullets: [
          "需要 Android 手機或瀏覽器網頁端同步使用（目前僅支援 iOS 18 / iPadOS 18 以上）。",
          "需要自動硬體感測喝水量或醫療監測（NFC 標籤僅開啟紀錄表單，不會自動測量數值）。",
          "需要疾病診斷或醫療處方（本工具僅供照護紀錄與觀察，遇緊急症狀請立即就醫）。",
        ],
      },
    ],
    faq: [
      ["Petter Days 需要註冊帳戶才能開始嗎？", "不需要。下載後即可在本機離線記錄，不需電郵、電話或密碼。"],
      ["訂閱到期後，原本的紀錄會被刪除嗎？", "不會。到期僅暫停新的 iCloud 同步與共享管理，已下載的本機資料仍可檢視、備份與匯出。"],
      ["家人一起照顧寵物，需要幾份 Pro？", "家庭共享涵蓋整個家庭，每位參與共享的照護者皆須擁有各自有效的 Pro 訂閱。"],
      ["免費版也能匯出獸醫資料包嗎？", "可以。完整備份、還原與按寵物產生的獸醫資料包皆不受訂閱限制。"],
    ],
  },
  en: {
    label: "Choosing & Free vs Pro",
    title: "Local-first pet tracking: trade-offs, Free vs Pro, and vet-visit prep",
    searchTitle: "How to choose a pet care tracker: local-first comparison, Free vs Pro scope, and vet visit brief",
    intro: "No account required, offline-first storage, and full backups you control. This guide compares local-first tracking with typical cloud-account apps, outlines what stays free versus Petter Days Pro, and shows how to prepare clear records for a veterinarian.",
    sections: [
      {
        id: "compare",
        title: "Local-first vs cloud-account pet care apps",
        paragraphs: ["Different households prioritize different things. If you need Android or web access from any browser, a cloud-account app may fit better. If you want an iPhone and iPad journal with no login wall, offline reliability, and full local exports, a local-first tool keeps your data under your control."],
        table: {
          headers: ["Dimension", "Petter Days (local-first)", "Typical cloud-account pet app"],
          rows: [
            ["Account & login", "No Petter Days account, email, or phone required", "Usually requires email/phone account"],
            ["Offline use", "Core records work offline on device first", "Often requires sign-in or connectivity"],
            ["Backup & export", "Free complete backup, restore, and vet brief export", "Often cloud-locked or paid-only export"],
            ["NFC quick logging", "Built-in writable NFC shortcuts on compatible iPhone", "Rarely built in natively"],
            ["Household sharing", "Optional Apple iCloud household sharing (Pro)", "Shared via vendor cloud accounts"],
            ["Platforms", "iPhone & iPad only (iOS / iPadOS 18+)", "Some offer Android or web clients"],
          ],
        },
      },
      {
        id: "free-vs-pro",
        title: "What is free vs what requires Petter Days Pro",
        paragraphs: ["Everyday tracking, pet stickers, and data portability are never locked behind a subscription. Optional Pro adds iCloud sync, household sharing, and editing beyond two pets. Prices and billing terms are shown by Apple for your storefront."],
        table: {
          headers: ["Capability", "Free", "Petter Days Pro (optional)"],
          rows: [
            ["Water, meals, weight, meds, grooming & custom fields", "Included (up to 2 editable pets)", "Included (unlimited editable pets)"],
            ["Care plans, supply inventory & iPhone NFC shortcuts", "Included", "Included"],
            ["Pet photo stickers, per-pet sorting & pouch sharing", "Free with no total limit", "Free with no total limit"],
            ["Complete backup, restore & veterinary brief export", "Included (backups with 3+ pets restore read-only & exportable)", "Included (all pets remain editable)"],
            ["Apple iCloud sync & whole-household sharing", "Not included (stays on device)", "Included (each caregiver needs a separate Pro subscription)"],
          ],
        },
        pathLink: ["Read Privacy Choices & Data Management", "/en/privacy/choices/"],
      },
      {
        id: "vet-and-ai",
        title: "Four things to prepare before a vet visit (or when organizing notes)",
        paragraphs: ["Structured, timestamped observations help veterinarians—and any planning checklist you organize beforehand—spot real trends instead of relying on memory. No app or AI tool replaces an in-person veterinary examination."],
        steps: [
          "Gather a 7–30 day timeline covering water intake, meals, bathroom changes, and when any unusual symptom began.",
          "Include baseline context: recent weight entries (noting if you changed scales) and calm sleeping respiratory rate checks.",
          "List current medications, supplements, parasite prevention dates, and any recent food brand changes with actual times given.",
          "Export a per-pet veterinary brief from Petter Days with trend charts, detail tables, and chosen attachments to share at the clinic.",
        ],
        link: ["Read the daily care records guide", "guide/pet-care-records"],
      },
      {
        id: "limits",
        title: "Honest boundaries: when Petter Days is not the right fit",
        paragraphs: ["To save you time, Petter Days intentionally does not cover the following:"],
        bullets: [
          "Android phones or browser-based cloud editing (requires iOS 18 or iPadOS 18 or later).",
          "Automated hardware measurement of water or vitals (NFC tags open a record shortcut; they do not measure health).",
          "Veterinary diagnosis or treatment recommendations (always contact a veterinarian for urgent or concerning symptoms).",
        ],
      },
    ],
    faq: [
      ["Do I need to create an account to use Petter Days?", "No. You can start tracking offline on your iPhone or iPad immediately without an email address, phone number, or password."],
      ["What happens to my data if a Pro subscription expires?", "Your local data is never deleted. New iCloud sync and sharing changes pause, while viewing, complete backup, restore, and export remain available."],
      ["Does household sharing cover one pet or the whole household?", "Sharing covers the entire household—all current and future pets, records, plans, attachments, and supplies. Each participating caregiver needs their own active Pro subscription."],
      ["Can free users export a veterinary brief and full backups?", "Yes. Complete backups, restore, and per-pet veterinary briefs are core data tools and are not subscription-gated."],
    ],
  },
  ja: {
    label: "選び方と無料・Pro の違い",
    title: "ペット記録アプリを選ぶ前に、仕組みと境界を確認する",
    searchTitle: "ペット健康記録アプリの選び方：端末保存の比較、無料と Pro の違い、受診前メモの整理",
    intro: "アカウント登録不要・オフライン対応・端末優先保存。このガイドでは端末優先アプリと一般的なクラウド型アプリの違い、無料版と Petter Days Pro の範囲、獣医師への相談前に整理しておきたい記録をまとめます。",
    sections: [
      {
        id: "compare",
        title: "端末優先 vs 一般的なクラウドアカウント型アプリ",
        paragraphs: ["Android やブラウザからのアクセスを重視する場合はクラウド型が向いています。ログイン不要でオフラインでも確実に記録し、自分の手元で完全バックアップを持ちたい場合は端末優先設計が適しています。"],
        table: {
          headers: ["比較項目", "Petter Days（端末優先）", "一般的なクラウド型アプリ"],
          rows: [
            ["アカウント登録", "不要（メール・電話番号の登録なし）", "メールや電話番号での登録が必要"],
            ["オフライン記録", "基本記録はオフラインで完結、端末保存", "通信やログイン同期を前提とする場合が多い"],
            ["バックアップと書き出し", "完全バックアップ・復元・獣医向け資料が無料", "クラウド限定や有料プラン限定の場合あり"],
            ["NFC クイック記録", "対応 iPhone でタグ作成とワンタップ記録に対応", "標準搭載は少ない"],
            ["家族との共有", "任意の Apple iCloud ファミリー共有（Pro）", "独自サーバーのアカウント経由で共有"],
            ["対応環境", "iPhone / iPad 専用（iOS / iPadOS 18 以降）", "Android や Web 版を提供する場合あり"],
          ],
        },
      },
      {
        id: "free-vs-pro",
        title: "無料版と Petter Days Pro の違い",
        paragraphs: ["日々の記録、ペット写真ステッカー、データ持ち出しは無料です。iCloud 同期や家族共有などの拡張機能は任意の Pro 購読で提供されます。料金と期間は地域の App Store 画面をご確認ください。"],
        table: {
          headers: ["機能", "無料版", "Petter Days Pro（任意）"],
          rows: [
            ["水分・食事・体重・投薬・ケア・カスタム項目", "利用可能（編集は 2 匹まで）", "利用可能（匹数の編集制限なし）"],
            ["ケアプラン通知・用品在庫・iPhone NFC 入口", "利用可能", "利用可能"],
            ["ペット写真ステッカー作成・分類・パック共有", "無料・保存枚数の上限なし", "無料・保存枚数の上限なし"],
            ["完全バックアップ・復元・獣医師向け資料書き出し", "利用可能（3 匹以上の復元は閲覧・書き出し可能）", "利用可能（全頭を継続編集可能）"],
            ["Apple iCloud 同期と家庭全体の共有", "対象外（端末内のみ）", "利用可能（参加する各介護者に個別の Pro 購読が必要）"],
          ],
        },
        pathLink: ["プライバシー設定とデータ管理を見る", "/ja/privacy/choices/"],
      },
      {
        id: "vet-and-ai",
        title: "動物病院への受診前や相談メモ整理でそろえる 4 項目",
        paragraphs: ["日時つきの正確な記録があると、記憶に頼らず変化を伝えられます。なお、アプリや AI は獣医師による診察・診断の代わりにはなりません。"],
        steps: [
          "直近 7〜30 日のタイムライン：飲水・食欲・排泄の変化や気になる症状が始まった時刻を整理する。",
          "普段の基準値：最近の体重推移（体重計を変えた場合はメモ）と安静時呼吸数の観察記録を添える。",
          "投薬・サプリ・予防薬・フード変更の履歴と、実際に与えた時刻・量を一覧にする。",
          "Petter Days からペット別に獣医師向け資料（傾向グラフ・明細表・添付）を書き出して持参する。",
        ],
        link: ["日々の記録ガイドを読む", "guide/pet-care-records"],
      },
      {
        id: "limits",
        title: "正直な境界：Petter Days が向かないケース",
        paragraphs: ["判断の目安として、以下の用途には対応していません。"],
        bullets: [
          "Android 端末や Web ブラウザでの利用（iOS 18 / iPadOS 18 以降の iPhone・iPad 専用です）。",
          "飲水量や健康指標の自動センサー計測（NFC タグは記録画面を開くだけで測定は行いません）。",
          "病気の診断や治療方針の判断（緊急症状や不安がある場合はすぐ獣医師にご相談ください）。",
        ],
      },
    ],
    faq: [
      ["Petter Days を使うのに会員登録は必要ですか？", "不要です。メールアドレスや電話番号なしで、インストール後すぐにオフラインで記録を始められます。"],
      ["Pro の購読をやめると記録は消えますか？", "消えません。新たな iCloud 同期と共有管理が一時停止されるだけで、端末内データの閲覧・バックアップ・書き出しは引き続き使えます。"],
      ["家族 2 人で共有する場合、Pro は何人分必要ですか？", "共有対象は家庭全体となり、参加する介護者それぞれに有効な Pro 購読が必要です。"],
      ["無料版でも獣医師向け資料や完全バックアップは使えますか？", "はい。完全バックアップ、復元、ペット別の獣医師向け資料書き出しは購読に関係なく利用できます。"],
    ],
  },
  ko: {
    label: "선택 가이드 및 무료·Pro 차이",
    title: "반려동물 기록 앱 선택 전, 구조와 경계 먼저 보기",
    searchTitle: "반려동물 건강 기록 앱 선택 방법: 로컬 우선 비교, 무료와 Pro 범위, 수의사 상담 자료 정리",
    intro: "계정 없이 오프라인으로 기기에 먼저 저장하고 전체 백업을 직접 보관합니다. 로컬 우선 방식과 클라우드 계정형 앱의 차이, 무료와 Petter Days Pro의 경계, 병원 방문 전 기록 정리법을 사실 그대로 정리했습니다.",
    sections: [
      {
        id: "compare",
        title: "로컬 우선 vs 일반 클라우드 계정형 반려동물 앱",
        paragraphs: ["Android나 웹 브라우저 접속이 꼭 필요하다면 클라우드 계정형 앱이 적합합니다. 로그인 없이 오프라인으로 안정적으로 기록하고 데이터를 내 기기에 보관·내보내기 하려면 로컬 우선 방식이 알맞습니다."],
        table: {
          headers: ["비교 항목", "Petter Days (로컬 우선)", "일반 클라우드 계정형 앱"],
          rows: [
            ["계정 및 로그인", "계정·이메일·전화번호 불필요", "보통 이메일 또는 전화번호 가입 필요"],
            ["오프라인 기록", "핵심 기록 오프라인 완벽 지원, 기기 저장", "네트워크 연결 및 로그인 동기화 의존"],
            ["전체 백업 및 내보내기", "전체 백업·복원·수의사 상담 자료 무료", "클라우드 종속 또는 유료 전용인 경우 많음"],
            ["NFC 빠른 기록", "호환 iPhone에서 태그 쓰기 및 바로 열기 지원", "기본 내장 사례 드묾"],
            ["가족 공동 돌봄", "선택적 Apple iCloud 가족 공유(Pro)", "자체 서버 계정 기반 공유"],
            ["지원 플랫폼", "iPhone · iPad 전용 (iOS / iPadOS 18 이상)", "일부 Android 또는 웹 제공"],
          ],
        },
      },
      {
        id: "free-vs-pro",
        title: "무료 기능과 Petter Days Pro의 명확한 경계",
        paragraphs: ["일상 기록, 반려동물 사진 스티커, 데이터 백업 및 내보내기는 구독 없이 무료입니다. iCloud 동기화와 가족 공유 등 확장 기능은 선택형 Pro 구독에 포함되며, 가격과 주기는 지역별 App Store 화면을 따릅니다."],
        table: {
          headers: ["기능", "무료 버전", "Petter Days Pro (선택)"],
          rows: [
            ["수분·식사·체중·투약·돌봄 및 사용자 지정 항목", "포함 (최대 2마리 편집)", "포함 (편집 마릿수 제한 없음)"],
            ["돌봄 계획 알림, 용품 재고 및 iPhone NFC 바로가기", "포함", "포함"],
            ["반려동물 사진 스티커 만들기·분류·팩 공유", "무료 및 총 개수 제한 없음", "무료 및 총 개수 제한 없음"],
            ["전체 백업, 복원 및 수의사 상담 자료 내보내기", "포함 (3마리 이상 복원 시 읽기 전용·내보내기 가능)", "포함 (모든 반려동물 계속 편집 가능)"],
            ["Apple iCloud 동기화 및 가족 전체 공유", "미포함 (기기에만 저장)", "포함 (함께 돌보는 각 구성원마다 별도 Pro 구독 필요)"],
          ],
        },
        pathLink: ["개인정보 선택 및 데이터 관리 보기", "/ko/privacy/choices/"],
      },
      {
        id: "vet-and-ai",
        title: "동물병원 방문 전이나 기록 정리 시 준비할 4가지",
        paragraphs: ["시간이 남은 기록을 정리해 가면 기억에 의존하지 않고 변화를 정확히 전달할 수 있습니다. 어떤 앱이나 AI도 수의사의 직접 진료와 진단을 대신할 수 없습니다."],
        steps: [
          "최근 7~30일 타임라인: 음수량, 식욕, 배변 변화와 이상 증상이 시작된 정확한 시각 정리하기.",
          "평소 기준치 첨부: 최근 체중 추이(체중계 변경 시 메모)와 수면 시 안정 호흡수 관찰 기록 준비하기.",
          "복용 중인 약, 영양제, 구충 이력, 사료 변경 시점과 실제 투여 시간·용량 정리하기.",
          "Petter Days에서 반려동물별 수의사 상담용 자료(추세 차트·상세 표·첨부파일)를 내보내 진료 시 보여 주기.",
        ],
        link: ["일상 돌봄 기록 가이드 보기", "guide/pet-care-records"],
      },
      {
        id: "limits",
        title: "솔직한 안내: Petter Days가 맞지 않는 경우",
        paragraphs: ["빠른 판단을 위해 아래 기능은 제공하지 않음을 분명히 밝힙니다."],
        bullets: [
          "Android 스마트폰이나 웹 브라우저에서의 기록·동기화 (iOS 18 / iPadOS 18 이상 전용).",
          "음수량이나 생체 신호의 자동 하드웨어 측정 (NFC 태그는 기록 화면을 열 뿐 건강을 측정하지 않습니다).",
          "질병 진단이나 치료 처방 (응급하거나 걱정되는 증상이 있으면 즉시 수의사와 상담하세요).",
        ],
      },
    ],
    faq: [
      ["Petter Days를 쓰려면 회원 가입이 필요한가요?", "아니요. 이메일이나 전화번호 없이 설치 즉시 오프라인으로 기록을 시작할 수 있습니다."],
      ["Pro 구독이 만료되면 기록이 삭제되나요?", "삭제되지 않습니다. 새 iCloud 동기화와 공유 관리만 일시 중지되며, 기기 데이터 보기·백업·내보내기는 계속 가능합니다."],
      ["가족이 함께 공유하려면 Pro를 몇 개 구독해야 하나요?", "가족 공유는 가족 전체를 대상으로 하며, 공유에 참여하는 돌봄 구성원마다 각자의 유효한 Pro 구독이 필요합니다."],
      ["무료 사용자도 수의사 상담 자료와 전체 백업을 쓸 수 있나요?", "네. 전체 백업, 복원 및 반려동물별 수의사 상담용 자료 내보내기는 구독과 무관하게 제공됩니다."],
    ],
  },
};
