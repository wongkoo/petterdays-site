import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { townPaths } from "../town/paths.mjs";
import { optimizeAssets } from "./optimize-assets.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { homeContent } from "./home-content.mjs";
import { stickerPage, stickerGuideDate, stickerShelfImage, stickerPouchImage } from "./sticker-guide.mjs";
import { choosingPage, choosingGuideDate } from "./choosing-guide.mjs";
import { productHome, escape } from "./home-render.mjs";
import { product as productIdentity, appClipURL, appStoreURL } from "./product.mjs";
import { guideContent, guidePages, guideLocales, guideUpdatedDate } from "./guides.mjs";
import { supportContent } from "./support-content.mjs";
import { productGuide, developerStory, illustrationDate } from "./guide-render.mjs";
import { downloadCopy, storeLink, downloadBar, downloadCard } from "./download-render.mjs";
import { campaignURL } from "./product.mjs";
import { storyContent } from "./story-content.mjs";
import { siteOrigin, searchUpdatedDate, pageMarkdown, writeSearchContent } from "./search-content.mjs";
import { renderTemplatesPage, templatesPageContent } from "./templates-page.mjs";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const out = join(root, "dist");
const origin = siteOrigin;
const effectiveDate = "2026-08-19";
const updatedDate = "2026-10-23";
const homeUpdatedDate = "2026-12-25";
const privacyUpdatedDate = "2026-12-25";
const townUpdatedDate = "2026-12-25";
const issueURL = "https://github.com/wongkoo/petterdays-site/issues/new/choose";
const supportEmail = "petterdays.app@gmail.com";
const supportURL = `mailto:${supportEmail}`;

const locales = {
  "zh-Hans": {
    prefix: "",
    language: "简体中文",
    nav: { home: "首页", privacy: "隐私", terms: "条款", support: "支持", language: "语言" },
    common: {
      product: "Petter Days",
      owner: "发布者：ZhenHui Wang",
      effective: `生效日期：${effectiveDate}`,
      updated: `更新日期：${updatedDate}`,
      medical: "Petter Days 是宠物照护记录与辅助观察工具，不提供医疗诊断，也不能替代专业兽医意见。",
      openApp: "打开 Petter Days",
      learn: "了解隐私设计",
    },
    privacy: {
      "eyebrow": "隐私政策",
      "title": "你的记录，首先属于你。",
      "intro": "本政策说明 Petter Days 的宠物资料处理、设备权限、匿名使用统计、崩溃诊断、主动反馈，以及备份和删除方式。",
      "sections": [
        [
          "1. 适用范围与账号",
          [
            "Petter Days 处理你主动创建的宠物资料、健康记录、照护计划、用品库存、附件、备份和手动静息呼吸记录。无需注册 Petter Days 账号，也不使用邮箱、手机号或密码登录。"
          ]
        ],
        [
          "2. 本机保存与家庭共享",
          [
            "免费使用时，资料保存在设备上的本地资料库，不启用 CloudKit 同步。",
            "Petter Days Pro 生效且本机已有资料库后，App 会自动尝试启用 iCloud 同步。从备份恢复到本机的资料库仍需手动启用。启用成功后，记录和附件通过 Apple CloudKit 保存在你自己的私人或共享 iCloud 数据库，并占用你的 iCloud 空间。开发者不建立宠物健康数据后端，也不从私人 CloudKit 读取这些资料。",
            "共享以整个家庭为范围，包含当前及以后新增的全部宠物、记录、计划、附件和用品资料。主人为成员设置只读或可编辑权限；不能只共享某一只宠物。每位共同照护者均需独立订阅 Pro。"
          ]
        ],
        [
          "3. 设备权限",
          [
            "定位：仅在你主动开始遛弯后，用于计算路线、距离和时间；活动期间可在后台继续，结束或放弃后停止。精确路线保存在资料库和你创建的完整备份中，可随已启用的 iCloud 家庭共享同步；兽医资料包和宠物分享图片不包含精确路线坐标。",
            "照片：系统照片选择器只交付你选中的图片或附件视频，用于头像、贴纸、记录和资料附件及用品图片；App 不浏览整个照片库。你主动将宠物资料卡、贴纸或冲印视频保存到相册时，才请求仅添加照片的权限。",
            "相机和麦克风：仅在你主动拍照或录制附件视频时请求相机权限；麦克风仅在你主动录制附件视频时使用。确认使用的照片或视频保存在本机并可随对应资料同步或备份，拍摄时不会自动写入系统相册。",
            "文件：通过系统文件选择器导入你选中的材料，或导出资料、创建和恢复备份。通知：仅在你开启照护提醒后申请，用于系统本地通知。",
            "NFC：仅在你主动读取、写入或核验标签时开启系统扫描会话。系统后台识别标签后，你也可以点击通知打开 App。"
          ]
        ],
        [
          "4. 购买、备份与删除",
          [
            "购买、续费、恢复、退款和权益验证由 Apple App Store 与 StoreKit 处理。Petter Days 不取得支付卡信息；价格和周期以购买页面为准。",
            "你可创建包含记录和附件的完整备份，并自行选择保存位置或接收方。备份含有私人资料，应保存在你掌控的位置。",
            "订阅到期会暂停新的 CloudKit 读写和共享管理，不删除已下载的本地资料、云端区域或仍有效的共享关系。查看、备份、恢复和导出仍然可用。",
            "普通记录删除后可在 90 天内恢复，导入备份不会重置原删除时间；永久删除整个家庭需要另行确认。退出共享或被移除后，CloudKit 按权限规则清理参与者的共享副本，主人的原资料不会因此删除。App 无法远程删除你已导出的备份或分享副本。"
          ]
        ],
        [
          "5. 静息呼吸与健康信息",
          [
            "当前提供人工录入和默认 30 秒的手动点击计数。你观察一次完整胸腹起伏并点击，App 根据点击次数和时间换算频率；提前完成的结果标为估算。结果回填表单后，仍由你确认保存。",
            "点击与计时在本机处理，不使用相机、麦克风或运动传感器进行自动测量。历史自动测量记录继续保留原来源和复核信息。手动记录、估算和兽医结论不是同一种证据。",
            "这些工具只辅助观察，不提供医疗诊断。出现呼吸困难等紧急情况，或对宠物健康有疑问时，请联系兽医。"
          ]
        ],
        [
          "6. NFC 标签与系统功能",
          [
            "标签可包含记录类型、宠物识别信息，以及你选择写入的预填值；预填值可能包含健康信息。标签内容不是加密数据，其他设备可以读取和复制。标签不含账号凭证或共享权限，也不会授权他人访问你的资料库。",
            "快捷配置保存在家庭资料库，可随已启用的 iCloud 同步并进入完整备份。标签核验信息、打开次数和最近打开时间只保存在本设备，不进入 iCloud 或完整备份，也不用于开发者分析；次数不等同于已保存记录数。永久删除家庭时清理对应设备统计。",
            "在浏览器打开标签链接时，网站托管及 CDN 服务会接触完整链接，其中可能包含标签预填值。回退页面在本机解析，不为解析额外发送数据请求；健康详情需主动展开，成功解析后从地址栏移除载荷。请仅在可信设备上打开和展示标签详情。",
            "使用 Siri、快捷指令或系统搜索时，App 仅在设备本地提供必要的宠物名称与快捷记录入口，不向开发者发送宠物资料或健康记录；相关系统功能按 Apple 规则处理。"
          ]
        ],
        [
          "7. 匿名统计与崩溃诊断",
          [
            "为改进体验并排查崩溃或卡顿，Petter Days 会向开发者自有服务器发送匿名的使用统计与崩溃、性能诊断信息。",
            "这些信息仅使用随机生成的本机设备标识，不关联你的个人身份，不跨设备同步，也不用于广告或跨 App／网站追踪；仅涵盖基础使用情况、设备与版本环境、订阅状态及基础数量汇总，不包含宠物名称、健康数值、备注、照片或附件内容。",
            "当前 App 不含第三方分析或广告 SDK。Apple 按其自身政策处理 StoreKit、CloudKit、MapKit 地图等系统服务数据。"
          ]
        ],
        [
          "8. 主动反馈与诊断信息",
          [
            "当你在 App 内主动提交反馈或联系支持时，我们会收到你填写的问题描述、选填的联系方式，以及你选择附带的近期运行诊断信息与基础设备版本信息，仅用于排查问题和回复你。",
            "运行诊断信息不包含宠物记录、照片内容、账号凭据或精确位置，也不会与上述匿名设备标识关联；提交前你可以选择不附带诊断信息，或改用邮件联系。反馈内容在处理完成后及时删除，不用于广告或追踪。"
          ]
        ],
        [
          "9. 网站统计、儿童、更新与联系",
          [
            "本网站的公开内容页面使用 Cloudflare Web Analytics，统计访问量、页面浏览、访问来源及页面加载性能。该服务不使用 Cookie，也不跨网站追踪个人。NFC 链接回退页和错误页不运行访问统计。网站不提供广告或第三方字体服务。宠物小镇不运行访问统计。照片、名字、年龄和尺寸留在本机，分享图片前请检查画面内容。分享链接可能包含报价、成绩或案号。宠物法庭在两个站点共用案号、预设案由和匿名票数，立案 24 小时后失效。浏览器在本地记住投票选择，用来提醒你已经投过票。第一方脚本根据浏览器语言选择首页，仅在你主动切换语言时将偏好保存在浏览器本地。下载链接包含页面来源标记，供 Apple 汇总衡量官网带来的商店访问与下载；本网站不为此保存访客标识。NFC 网页处理方式见第 6 节。",
            "Petter Days 面向宠物照护，不主动收集年龄或身份证明。功能或数据处理方式变化时，我们会更新本政策及页面日期。",
            `隐私或支持问题请发邮件至 <a href="${supportURL}">${supportEmail}</a>。一般问题也可通过 <a href="${issueURL}">GitHub Issues</a> 提交；该渠道公开，请勿发布病历、联系方式、备份、精确位置或其他私人资料。`
          ]
        ]
      ]
    },
    choices: {
      eyebrow: "隐私选择与数据管理",
      title: "查看、带走、恢复或删除你的资料。",
      intro: "这些核心数据能力不受订阅限制。进行不可逆操作前，请先创建一份经过验证的完整备份。",
      sections: [
        ["备份与兽医资料包", ["在“档案 → 数据与备份 → 导入与导出”中导出完整备份；也可按宠物生成包含趋势图、明细表格和所选附件的兽医资料包。"]],
        ["创建完整备份", ["可创建包含记录、删除状态和附件的 .petterdaysbackup。该文件包含私人资料，请保存到由你掌控的位置，并完成一次恢复演练。"]],
        ["恢复备份", ["恢复会完整检查备份结构和数据关系。免费用户也可以恢复包含超过两只宠物的备份：所有数据都会恢复，最多两只宠物可继续编辑，其余保持可查看、可导出但只读；订阅后恢复编辑。"]],
        ["删除与恢复记录", ["普通删除进入“最近删除”，可在保留期内恢复；修改、删除和恢复均保留审计信息。永久删除整个家庭资料是独立的高风险操作，确认后从当前资料库移除。"]],
        ["iCloud 与共享", ["Petter Days Pro 生效且本机已有资料库时，App 会自动尝试启用 iCloud 同步；从备份恢复到本机的资料库需手动启用。只有启用成功后才会同步。可在共享管理中查看成员与权限、退出共享或由主人移除成员。关闭订阅会暂停新的同步与共享操作，不会自动删除云端资料或 CKShare 关系。"]],
        ["需要帮助", [`打开 <a href="${supportURL}">${supportEmail}</a> 描述问题和 App 版本。不要公开提交备份、病历、精确位置或其他私人资料；我们会说明安全的后续处理方式。`]],
      ],
    },
    terms: {
      eyebrow: "使用条款",
      title: "清楚的边界，安心的记录。",
      intro: "使用 Petter Days 即表示你同意以下条款。若不同意，请停止使用 App。",
      sections: [
        ["1. 服务范围", ["Petter Days 提供宠物健康与照护记录、提醒、趋势、附件、备份、手动静息呼吸记录、库存及可选 iCloud 家庭协作能力。服务可能随版本调整，并以 App 内实际功能为准。"]],
        ["2. 非医疗服务", ["Petter Days 不是医疗器械，不进行诊断、预防或治疗，也不替代兽医意见。用户应自行判断何时寻求专业帮助；紧急或持续异常情况应立即联系兽医。"]],
        ["3. 用户责任", ["用户应确保录入内容、附件、共享对象和权限合法、准确且适当，并妥善保管设备、Apple Account 和备份文件。未经许可不得上传或分享他人的私人资料。"]],
        ["4. 订阅", ["Petter Days Pro 是通过 Apple App Store 提供的自动续期订阅。价格、周期、试用、续期、取消、退款和税费以购买页面及 Apple 条款为准。每位 CloudKit 共享参与者需拥有自己的有效订阅。"]],
        ["5. 数据与可用性", ["核心功能按本地优先设计，但设备故障、存储空间、系统服务、网络、iCloud 状态、误操作或不可抗力仍可能影响数据。用户应定期创建并验证完整备份。我们不会以“绝不会丢失”或“永久保管”作保证。"]],
        ["6. 可接受使用", ["不得利用 Petter Days 侵犯他人权益、传播恶意内容、绕过订阅或权限限制、干扰服务、逆向攻击共享机制，或从事违法活动。"]],
        ["7. 变更与终止", ["我们可能为安全、合规、系统兼容或产品改进更新 App 与条款。若用户不再使用，可导出资料、取消订阅并删除本机数据。订阅取消按 Apple 的订阅管理规则生效。"]],
        ["8. 联系", [`条款或支持问题请使用 <a href="${supportURL}">${supportEmail}</a>。请勿在公开问题中提交私人健康资料或备份文件。`]],
      ],
    },

  },
  "zh-Hant": {
    prefix: "/zh-Hant",
    language: "繁體中文",
    nav: { home: "首頁", privacy: "私隱", terms: "條款", support: "支援", language: "語言" },
    common: { product: "Petter Days", owner: "發佈者：ZhenHui Wang", effective: `生效日期：${effectiveDate}`, updated: `更新日期：${updatedDate}`, medical: "Petter Days 是寵物照護記錄與輔助觀察工具，不提供醫療診斷，也不能取代專業獸醫意見。", openApp: "開啟 Petter Days", learn: "了解私隱設計" },
    privacy: {
      "eyebrow": "私隱政策",
      "title": "你的記錄，首先屬於你。",
      "intro": "本政策說明 Petter Days 的寵物資料處理、裝置權限、匿名使用統計、崩潰診斷、主動回饋，以及備份和刪除方式。",
      "sections": [
        [
          "1. 適用範圍與帳戶",
          [
            "Petter Days 處理你主動建立的寵物資料、健康記錄、照護計劃、用品庫存、附件、備份及手動靜息呼吸記錄。無需註冊 Petter Days 帳戶，也不使用電郵、電話號碼或密碼登入。"
          ]
        ],
        [
          "2. 本機儲存與家庭共享",
          [
            "免費使用時，資料儲存在裝置的本機資料庫，不會啟用 CloudKit 同步。",
            "Petter Days Pro 生效且本機已有資料庫後，App 會自動嘗試啟用 iCloud 同步。從備份還原到此裝置的資料庫，仍須手動啟用。啟用成功後，記錄及附件透過 Apple CloudKit 儲存在你自己的私人或共享 iCloud 資料庫，並佔用你的 iCloud 空間。開發者不建立寵物健康資料後端，也不從私人 CloudKit 讀取這些資料。",
            "共享範圍是整個家庭，涵蓋目前及日後新增的所有寵物、記錄、計劃、附件和用品資料。主人可為成員設定唯讀或可編輯權限；不能只分享其中一隻寵物。每位共同照護者均須各自訂閱 Pro。"
          ]
        ],
        [
          "3. 裝置權限",
          [
            "位置：只在你主動開始散步後，用於計算路線、距離及時間；活動期間可在背景繼續，結束或放棄後停止。精確路線儲存在資料庫及你建立的完整備份中，可隨已啟用的 iCloud 家庭共享同步；獸醫資料包及寵物分享圖片不包含精確路線座標。",
            "照片：系統照片選擇器只提供你選取的圖片或附件影片，用於頭像、貼紙、記錄與資料附件及用品圖片；App 不會瀏覽整個照片圖庫。只有當你主動將寵物資料卡、貼紙或沖印影片儲存至相簿時，才會要求僅新增照片的權限。",
            "相機與麥克風：只在你主動拍照或錄製附件影片時要求相機權限；麥克風只在你主動錄製附件影片時使用。確認使用的照片或影片儲存在本機，並可隨對應資料同步或備份，拍攝時不會自動寫入系統相簿。",
            "檔案：透過系統檔案選擇器匯入你選取的材料，或匯出資料、建立及還原備份。通知：只在你啟用照護提醒後申請，用於系統本機通知。",
            "NFC：只在你主動讀取、寫入或驗證標籤時啟動系統掃描。系統在背景識別標籤後，你亦可點選通知開啟 App。"
          ]
        ],
        [
          "4. 購買、備份與刪除",
          [
            "購買、續訂、恢復購買、退款及資格驗證由 Apple App Store 與 StoreKit 處理。Petter Days 不取得支付卡資料；價格與週期以購買頁面為準。",
            "你可建立包含記錄及附件的完整備份，自行選擇儲存位置或接收者。備份含有私人資料，應儲存在你掌控的位置。",
            "訂閱到期會暫停新的 CloudKit 讀寫及共享管理，不會刪除已下載的本機資料、雲端區域或仍有效的共享關係。檢視、備份、還原及匯出仍可使用。",
            "一般紀錄刪除後可在 90 天內還原，匯入備份不會重設原刪除時間；永久刪除整個家庭須另行確認。退出共享或被移除後，CloudKit 依權限規則清理參與者的共享副本，不會因此刪除主人的原始資料。App 無法遠端刪除你已匯出或分享的副本。"
          ]
        ],
        [
          "5. 靜息呼吸與健康資訊",
          [
            "目前提供人工輸入及預設 30 秒的手動點按計數。每觀察到一次完整胸腹起伏，你點按一次，App 按次數與時間換算頻率；提前完成的結果會標示為估算。結果填回表單後，仍須由你確認儲存。",
            "點按與計時在本機處理，不使用相機、麥克風或運動感測器自動測量。歷史自動測量記錄保留原有來源及複核資訊。手動記錄、估算與獸醫結論屬不同證據。",
            "這些工具只輔助觀察，不提供醫療診斷。如有呼吸困難等緊急情況，或對寵物健康有疑問，請聯絡獸醫。"
          ]
        ],
        [
          "6. NFC 標籤與系統功能",
          [
            "標籤可包含記錄類型、寵物識別資訊，以及你選擇寫入的預填值；預填值可能包含健康資訊。標籤內容並未加密，其他裝置可以讀取及複製。標籤不含帳戶憑證或共享權限，也不授權他人存取你的資料庫。",
            "快捷設定儲存在家庭資料庫，可隨已啟用的 iCloud 同步並納入完整備份。標籤驗證資訊、開啟次數及最近開啟時間只儲存在本裝置，不納入 iCloud 或完整備份，也不用於開發者分析；次數不等於已儲存的記錄數。永久刪除家庭時，亦會清理對應裝置統計。",
            "以瀏覽器開啟標籤連結時，網站託管及 CDN 服務會接觸完整連結，其中可能含有標籤預填值。備援頁面在本機解析，不會為解析額外傳送資料請求；健康詳情須主動展開，成功解析後會從網址列移除載荷。請只在可信任的裝置上開啟及展示標籤詳情。",
            "使用 Siri、捷徑或系統搜尋時，App 僅在裝置本機提供必要的寵物名稱與快捷記錄入口，不會向開發者傳送寵物資料或健康記錄；相關系統功能依 Apple 規則處理。"
          ]
        ],
        [
          "7. 匿名統計與崩潰診斷",
          [
            "為改進體驗並排查崩潰或卡頓，Petter Days 會向開發者自有伺服器傳送匿名的使用統計與崩潰、效能診斷資訊。",
            "這些資訊僅使用隨機產生的本機裝置識別碼，不關聯你的個人身分，不跨裝置同步，也不用於廣告或跨 App／網站追蹤；僅涵蓋基礎使用情況、裝置與版本環境、訂閱狀態及基礎數量彙總，不包含寵物名稱、健康數值、備註、照片或附件內容。",
            "目前 App 不包含第三方分析或廣告 SDK。Apple 依自身政策處理 StoreKit、CloudKit、MapKit 地圖等系統服務資料。"
          ]
        ],
        [
          "8. 主動回饋與診斷資訊",
          [
            "當你在 App 內主動提交回饋或聯絡支援時，我們會收到你填寫的問題描述、選填的聯絡方式，以及你選擇附帶的近期執行診斷資訊與基礎裝置版本資訊，僅用於排查問題及回覆你。",
            "執行診斷資訊不包含寵物記錄、照片內容、帳戶憑證或精確位置，也不會與上述匿名裝置識別碼關聯；提交前你可以選擇不附帶診斷資訊，或改以電郵聯絡。回饋內容在處理完成後及時刪除，不用於廣告或追蹤。"
          ]
        ],
        [
          "9. 網站統計、兒童、更新與聯絡",
          [
            "本網站的公開內容頁面使用 Cloudflare Web Analytics，統計造訪次數、頁面瀏覽、流量來源及頁面載入效能。此服務不使用 Cookie，也不跨網站追蹤個人。NFC 連結備援頁面和錯誤頁面不執行流量統計。網站不提供廣告或第三方字型服務。寵物小鎮不執行流量統計。照片、名字、年齡和尺寸只在本機處理，分享前請檢查圖片。分享連結可能包含報價、成績或案號。寵物法庭在兩站共用案號、預設案由與匿名票數，立案 24 小時後失效。瀏覽器在本機記住投票選擇，以提醒你已投票。第一方腳本按瀏覽器語言選擇首頁，只有當你主動切換語言時，才將偏好儲存在瀏覽器本機。下載連結包含頁面來源標記，供 Apple 彙總衡量官網帶來的商店瀏覽與下載；本網站不為此儲存訪客識別碼。NFC 網頁的處理方式見第 6 節。",
            "Petter Days 用於寵物照護，不主動收集年齡或身分證明。功能或資料處理方式變更時，我們會更新本政策及頁面日期。",
            `私隱或支援問題請電郵至 <a href="${supportURL}">${supportEmail}</a>。一般問題亦可透過 <a href="${issueURL}">GitHub Issues</a> 提交；該渠道公開，請勿發佈病歷、聯絡方式、備份、精確位置或其他私人資料。`
          ]
        ]
      ]
    },
    choices: { eyebrow: "私隱選擇與資料管理", title: "檢視、帶走、還原或刪除資料。", intro: "這些核心能力不受訂閱限制。不可逆操作前請先建立並驗證完整備份。", sections: [["備份與獸醫資料包", ["在「檔案 → 資料與備份 → 匯入與匯出」匯出完整備份，或按寵物產生含趨勢圖、明細表和所選附件的獸醫資料包。"]], ["完整備份與還原", ["可建立包含紀錄、刪除狀態與附件的 .petterdaysbackup。檔案包含私人資料，請只儲存在你掌控的位置。免費用戶也可完整還原超過兩隻寵物的備份；超出兩隻的寵物保持可檢視和匯出但唯讀。"]], ["刪除與共享", ["一般刪除可在最近刪除中還原；永久刪除整個家庭資料是獨立高風險操作。CKShare 成員可按權限退出或被移除，取消訂閱不等於自動刪除分享關係。"]], ["需要協助", [`使用 <a href="${supportURL}">${supportEmail}</a>，但不要公開私人資料或備份。`]]]},
    terms: { eyebrow: "使用條款", title: "清楚的邊界，安心的記錄。", intro: "使用 Petter Days 即表示同意以下條款。", sections: [["服務與醫療邊界", ["Petter Days 提供寵物記錄、提醒、趨勢、附件、備份、手動靜息呼吸記錄、庫存及可選 iCloud 家庭協作。它不是醫療器械，不診斷、預防或治療疾病，也不取代獸醫。"]], ["用戶責任", ["用戶應確保內容與共享合法適當，並妥善保管裝置、Apple Account 及備份檔案。"]], ["訂閱", ["Petter Days Pro 經 Apple App Store 自動續訂；價格、取消、退款及稅項以 Apple 購買頁面和條款為準。每位共享參與者需各自訂閱。"]], ["資料與可用性", ["裝置、儲存空間、網絡、iCloud、誤操作等可能影響資料。請定期建立並驗證備份；我們不作永不遺失或永久保管承諾。"]], ["聯絡", [`條款或支援問題請使用 <a href="${supportURL}">${supportEmail}</a>，不要公開私人健康資料。`]]]},

  },
  en: {
    prefix: "/en",
    language: "English",
    nav: { home: "Home", privacy: "Privacy", terms: "Terms", support: "Support", language: "Language" },
    common: { product: "Petter Days", owner: "Publisher: ZhenHui Wang", effective: `Effective: ${effectiveDate}`, updated: `Updated: ${updatedDate}`, medical: "Petter Days is a pet-care record and observation tool. It does not provide a medical diagnosis or replace professional veterinary advice.", openApp: "Open Petter Days", learn: "How privacy works" },
    privacy: {
      "eyebrow": "Privacy Policy",
      "title": "Your records belong to you first.",
      "intro": "This policy explains how Petter Days handles pet data, device permissions, anonymous usage analytics, crash diagnostics, voluntary feedback, backups, and deletion.",
      "sections": [
        [
          "1. Scope and accounts",
          [
            "Petter Days handles the pet profiles, health records, care plans, supplies, attachments, backups, and manual resting respiratory records you choose to create. No Petter Days account, email, phone number, or password is required to sign in."
          ]
        ],
        [
          "2. On-device storage and household sharing",
          [
            "On the Free plan, data stays in the local database on your device and CloudKit sync is not enabled.",
            "Once Petter Days Pro is active and a local library is available, the App automatically attempts to enable iCloud sync. After restoring a backup to this device, you need to enable sync manually. After sync is enabled, records and attachments are stored through Apple CloudKit in your own private or shared iCloud database and use your iCloud storage. The developer does not operate a pet-health data backend or read these records from your private CloudKit database.",
            "Sharing covers the entire household, including all current and future pets, records, plans, attachments, and supply data. The owner assigns view-only or editing permission to each member. Sharing cannot be restricted to one pet. Each collaborator needs their own Pro subscription."
          ]
        ],
        [
          "3. Device permissions",
          [
            "Location: used only after you start a walk, to calculate its route, distance, and duration. Tracking can continue in the background during the walk and stops when you finish or abandon it. Precise routes stay in the library and complete backups you create; they can also sync through enabled iCloud household sharing. Veterinary briefs and pet share images do not include precise route coordinates.",
            "Photos: the system photo picker provides only images or attachment videos you select for avatars, stickers, record or document attachments, and supply images; the App does not browse your entire library. Add-only photo permission is requested when you choose to save a pet profile card, sticker, or developed video to Photos.",
            "Camera and microphone: camera permission is requested only when you take a photo or record an attachment video, and the microphone is used only when recording an attachment video. Media you choose to keep stays on device and may sync or back up with its associated record; captures are not saved automatically to Photos.",
            "Files: system pickers let you import selected material, export data, and create or restore backups. Notifications: permission is requested only after you enable care reminders, which use local system notifications.",
            "NFC: a system scanning session starts when you choose to read, write, or verify a tag. You can also open the App by tapping a notification after the system detects a tag in the background."
          ]
        ],
        [
          "4. Purchases, backups, and deletion",
          [
            "Apple App Store and StoreKit handle purchases, renewals, restoration, refunds, and entitlement checks. Petter Days does not receive payment-card details. Prices and billing periods are shown on the purchase screen.",
            "You can create complete backups containing records and attachments, and choose where to save them or whom to share them with. Backups contain private information; keep them somewhere you control.",
            "When a subscription expires, new CloudKit reads, writes, and sharing management pause. Downloaded local data, cloud zones, and valid sharing relationships are not deleted. Viewing, backup, restore, and export remain available.",
            "Individual records can be restored within 90 days of deletion. Importing a backup does not restart the original recovery period. Permanently deleting an entire household requires separate confirmation. When you leave a share or are removed, CloudKit cleans up the participant copy according to its access rules without deleting the owner’s source data. The App cannot remotely delete copies you have already exported or shared."
          ]
        ],
        [
          "5. Resting respiration and health information",
          [
            "The current tools support manual entry and a tap counter that runs for 30 seconds by default. You tap once for each complete rise and fall of the chest or abdomen; the App converts your taps and timing into a rate. Results completed early are marked as estimates. A result fills the form for you to review and save.",
            "Taps and timing are processed on device. The tools do not use the camera, microphone, or motion sensors to measure breathing automatically. Historical automated measurements retain their original source and review information. Manual observations, estimates, and veterinary conclusions remain distinct.",
            "These tools support observation and do not provide a medical diagnosis. Contact a veterinarian for breathing difficulties, another emergency, or concerns about your pet’s health."
          ]
        ],
        [
          "6. NFC tags and system features",
          [
            "Tags can contain a record type, pet identification information, and prefilled values you choose to write. Those values may include health information. Tag contents are not encrypted and can be read or copied by other devices. A tag contains no account credentials or sharing permissions and does not give others access to your library.",
            "Shortcut configurations are stored in the household library and can be included in enabled iCloud sync and complete backups. Tag verification information, open counts, and last-opened times stay on this device, outside iCloud and complete backups, and are not used for developer analytics. Open counts do not represent saved records. Permanently deleting a household also clears its device statistics.",
            "Opening a tag link in a browser sends the complete link to the website’s hosting and CDN services, potentially including its prefilled values. The fallback page decodes it on device without additional data requests. Health details appear only when you choose to reveal them, and the payload is removed from the address bar after successful decoding. Open and reveal tag details only on a trusted device.",
            "When you use Siri, Shortcuts, or system search, the App provides only the necessary pet names and quick-record shortcuts locally on your device and does not send pet data or health records to the developer. Those system features are governed by Apple’s policies."
          ]
        ],
        [
          "7. Anonymous analytics and crash diagnostics",
          [
            "To improve the experience and investigate crashes or freezes, Petter Days sends anonymous usage statistics and crash and performance diagnostics to the developer’s own server.",
            "This uses only a randomly generated on-device identifier that is not linked to your identity, does not sync across devices, and is not used for advertising or cross-app/site tracking. It covers only basic usage, device and version context, subscription status, and aggregate counts—never pet names, health values, notes, photos, or attachment contents.",
            "The current App includes no third-party analytics or advertising SDKs. Apple processes StoreKit, CloudKit, MapKit maps, and other system-service data under its own policies."
          ]
        ],
        [
          "8. Voluntary feedback and diagnostic info",
          [
            "When you submit feedback or contact support in the App, we receive your message, optional contact details, and—if you choose to include it—recent runtime diagnostic info along with basic device and version details, used solely to investigate the issue and reply to you.",
            "Diagnostic info excludes pet records, photo contents, account credentials, and precise location, and is never linked to the anonymous device identifier above. You can opt out of attaching diagnostics before submitting, or reach out by email instead. Feedback is deleted promptly after handling and is never used for advertising or tracking."
          ]
        ],
        [
          "9. Website analytics, children, updates, and contact",
          [
            "Public content pages on this website use Cloudflare Web Analytics to measure visits, page views, traffic sources, and page loading performance. The service does not use cookies or track individuals across websites. Analytics does not run on NFC link fallback pages or error pages. This website has no ads or third-party font services. Pet Town runs without analytics. Photos, names, ages and measurements are processed locally. Review images before sharing. Links may include prices, scores or a case ID. Both sites share Pet Court case IDs, preset scenarios and anonymous vote counts. Cases expire after 24 hours. Your browser remembers your choice locally to remind you that you have voted. A first-party script selects the home page using your browser language and saves a language preference locally in your browser only when you explicitly change languages. Download links include page-source campaign tags so Apple can report aggregate App Store visits and downloads from this website. This website does not store visitor identifiers for this purpose. NFC page handling is described in Section 6.",
            "Petter Days is designed for pet care and does not actively collect age or identity documents. We will update this policy and its dates when features or data handling change.",
            `For privacy or support questions, email <a href="${supportURL}">${supportEmail}</a>. You can also report general issues through <a href="${issueURL}">GitHub Issues</a>. That channel is public: do not post medical records, contact details, backups, precise locations, or other private information.`
          ]
        ]
      ]
    },
    choices: { eyebrow: "Privacy Choices & Data Management", title: "View, carry, restore, or delete your data.", intro: "These core data tools are not subscription-gated. Before an irreversible action, create and test a complete backup.", sections: [["Backup and veterinary brief", ["Export a complete backup from Profile → Data & Backups → Import & Export, or create a per-pet veterinary brief with trend charts, detail tables, and selected attachments."]], ["Complete backup", ["Create a .petterdaysbackup containing records, deletion status, and attachments. It contains private information, so save it only to a location you control."]], ["Restore", ["Restore validates the package and its relationships. Free users can restore backups with more than two pets without losing data: up to two remain editable and the rest remain visible and exportable in read-only mode until subscribed."]], ["Delete and recover", ["Ordinary deletion goes to Recently Deleted and can be restored during its retention period. Permanently deleting a household is a separate high-risk action that removes it from the current library after confirmation."]], ["iCloud and sharing", ["With an active Petter Days Pro subscription and an existing local library, the App automatically attempts to enable iCloud sync. After restoring a backup to this device, you need to enable sync manually. Sync starts only after enablement succeeds. Sharing management shows members and permissions. Expiring a subscription pauses new cloud operations; it does not claim to remove cloud data or CKShare participation automatically."]], ["Get help", [`Email <a href="${supportURL}">${supportEmail}</a> with the App version and a description of the issue. Do not post backups, medical records, or precise locations.`]]]},
    terms: { eyebrow: "Terms of Use", title: "Clear boundaries for dependable records.", intro: "By using Petter Days, you agree to these terms. If you do not agree, stop using the App.", sections: [["1. Service", ["Petter Days provides pet-care records, reminders, trends, attachments, backups, observation tools, inventory, and optional iCloud collaboration. Features may change with future versions."]], ["2. Not medical care", ["Petter Days is not a medical device and does not diagnose, prevent, monitor, or treat disease. It does not replace a veterinarian. Seek professional help for urgent, persistent, or concerning symptoms."]], ["3. Your responsibilities", ["You are responsible for the legality and accuracy of content, attachments, recipients, and permissions, and for protecting your device, Apple Account, and backup files. Do not upload or share another person’s private data without authority."]], ["4. Subscription", ["Petter Days Pro is an auto-renewable subscription sold through Apple App Store. Price, term, trial, renewal, cancellation, refund, and taxes follow the purchase screen and Apple’s terms. Each shared participant needs a separate subscription."]], ["5. Data and availability", ["A device failure, storage limits, network or iCloud state, user action, or events outside reasonable control may affect data. Keep and test complete backups. We do not promise that data can never be lost or will be stored forever."]], ["6. Acceptable use and changes", ["Do not use Petter Days to violate rights or law, distribute malware, bypass subscription or permission controls, or interfere with service. We may update the App and these terms for security, compliance, compatibility, or product improvements."]], ["7. Contact", [`Email <a href="${supportURL}">${supportEmail}</a> for terms or support questions. Never post private health data or backups publicly.`]]]},

  },
  ja: {
    prefix: "/ja",
    language: "日本語",
    nav: { home: "ホーム", privacy: "プライバシー", terms: "利用規約", support: "サポート", language: "言語" },
    common: { product: "Petter Days", owner: "提供者：ZhenHui Wang", effective: `発効日：${effectiveDate}`, updated: `更新日：${updatedDate}`, medical: "Petter Days はペットケアの記録と観察を補助するツールです。医療診断を行わず、獣医師の助言に代わるものではありません。", openApp: "Petter Daysを開く", learn: "プライバシーについて" },
    privacy: {
      "eyebrow": "プライバシーポリシー",
      "title": "記録の持ち主は、まずあなたです。",
      "intro": "Petter Days におけるペット情報の扱い、端末の権限、匿名の利用統計、クラッシュ診断、任意のフィードバック、バックアップと削除について説明します。",
      "sections": [
        [
          "1. 対象とアカウント",
          [
            "Petter Days は、利用者が作成するペット情報、健康記録、ケアプラン、用品、添付ファイル、バックアップ、手動の安静時呼吸数記録を扱います。Petter Days 独自のアカウント登録や、メールアドレス・電話番号・パスワードによるログインは不要です。"
          ]
        ],
        [
          "2. 端末への保存と家族との共有",
          [
            "無料版のデータは端末内のデータベースに保存され、CloudKit 同期は有効になりません。",
            "Petter Days Pro が有効で、端末に既存のライブラリがある場合、App は iCloud 同期の有効化を自動で試みます。バックアップからこの端末に復元した場合は、手動で同期を有効にする必要があります。有効になると、記録と添付ファイルは Apple CloudKit を通じて利用者自身の非公開または共有 iCloud データベースに保存され、そのストレージを使用します。開発者はペットの健康データ用サーバーを運営せず、個人の CloudKit からこれらの記録を読み取りません。",
            "共有対象は家庭全体です。現在のペットに加え、今後追加するすべてのペット、記録、プラン、添付ファイル、用品情報が含まれます。オーナーがメンバーごとに閲覧のみ、または編集可能の権限を設定します。特定のペットだけを共有することはできません。参加者にはそれぞれ Pro の購読が必要です。"
          ]
        ],
        [
          "3. 端末の権限",
          [
            "位置情報：利用者が散歩を開始した後に、経路・距離・時間の計算に使用します。散歩中はバックグラウンドでも継続でき、終了または中止すると停止します。正確な経路はライブラリと利用者が作成した完全バックアップに保存され、有効にした iCloud の家庭共有でも同期されます。獣医師向け資料とペットの共有画像には正確な経路座標を含めません。",
            "写真：システムの写真選択画面で選んだ画像や添付動画だけを、アバター、ステッカー、記録や資料の添付、用品の画像に使用します。写真ライブラリ全体を閲覧することはありません。ペットのプロフィールカード、ステッカー、または現像動画を「写真」に保存するときだけ、写真の追加権限を求めます。",
            "カメラとマイク：写真撮影や添付動画の録画を始めたときだけカメラ権限を求め、マイクは添付動画の録画時のみ使用します。残すことを選んだ写真や動画は端末内で処理し、関連する記録とともに同期またはバックアップされます。撮影時に自動で「写真」へ保存されることはありません。",
            "ファイル：システムの選択画面から選んだ資料を取り込み、データの書き出しやバックアップの作成・復元を行います。通知：ケアのリマインダーを有効にした後に権限を求め、端末のローカル通知を使用します。",
            "NFC：利用者がタグの読み取り、書き込み、確認を選ぶとシステムのスキャンを開始します。システムがバックグラウンドでタグを検出した場合は、通知をタップして App を開くこともできます。"
          ]
        ],
        [
          "4. 購入、バックアップ、削除",
          [
            "購入、更新、購入の復元、返金、利用資格の確認は Apple App Store と StoreKit が処理します。Petter Days は支払いカード情報を取得しません。価格と期間は購入画面に表示されます。",
            "記録と添付ファイルを含む完全バックアップを作成し、保存先や共有相手を選べます。個人情報を含むため、自分で管理できる場所に保管してください。",
            "購読が終了すると、新たな CloudKit の読み書きと共有管理を一時停止します。ダウンロード済みの端末データ、クラウド領域、有効な共有関係は削除しません。閲覧、バックアップ、復元、書き出しは引き続き利用できます。",
            "通常の記録は削除から90日以内であれば復元できます。バックアップを読み込んでも元の復元期限は延長されません。家庭全体の完全削除には別途確認が必要です。共有から退出した場合や削除された場合、CloudKit は権限に従って参加者側のコピーを削除しますが、オーナーの元データは削除しません。書き出し済み、または共有済みのコピーを App が遠隔で削除することはできません。"
          ]
        ],
        [
          "5. 安静時呼吸数と健康情報",
          [
            "現在は手動入力と、標準で 30 秒間のタップカウンターを提供しています。胸やお腹が一度上下するたびにタップすると、回数と時間から呼吸数を換算します。途中で完了した結果には推定値と表示します。結果がフォームに反映された後、利用者が確認して保存します。",
            "タップと時間の処理は端末内で行い、カメラ、マイク、モーションセンサーによる自動測定は行いません。過去の自動測定記録には元の情報源と確認情報を残します。手動の観察、推定値、獣医師の判断は区別して扱います。",
            "これらの機能は観察の補助であり、医療診断ではありません。呼吸困難などの緊急症状や健康上の不安がある場合は、獣医師に相談してください。"
          ]
        ],
        [
          "6. NFC タグとシステム機能",
          [
            "タグには記録の種類、ペットの識別情報、利用者が書き込みを選んだ入力済みの値が含まれる場合があります。値には健康情報が含まれることがあります。タグの内容は暗号化されず、ほかの端末でも読み取りや複製が可能です。アカウントの認証情報や共有権限は含まれず、タグによって他者がライブラリにアクセスできるようになることはありません。",
            "ショートカット設定は家庭のライブラリに保存され、有効にした iCloud 同期や完全バックアップの対象となります。タグの確認情報、開いた回数、最後に開いた日時はこの端末だけに保存し、iCloud や完全バックアップには含めず、開発者の分析にも使用しません。開いた回数は保存した記録数ではありません。家庭を完全に削除すると、その端末内の利用状況も削除します。",
            "タグのリンクをブラウザで開くと、入力済みの値を含む可能性のある完全なリンクが、ウェブサイトのホスティング・CDN サービスに送信されます。案内ページは追加のデータ通信をせず端末内で解析します。健康情報の詳細は利用者が選んだ場合だけ表示し、解析が成功するとアドレスバーからデータ部分を除きます。タグの詳細は信頼できる端末でのみ開いてください。",
            "Siri、ショートカット、システム検索を利用する際、App は必要なペット名とクイック記録の入口のみを端末内で提供し、ペット情報や健康記録を開発者へ送信しません。これらのシステム機能には Apple のルールが適用されます。"
          ]
        ],
        [
          "7. 匿名統計とクラッシュ診断",
          [
            "体験の改善とクラッシュやフリーズの調査のため、Petter Days は匿名の利用統計とクラッシュ・性能診断情報を開発者の独自サーバーへ送信します。",
            "これには端末内でランダムに生成される識別子のみを使用し、個人との紐付けや他端末との同期は行わず、広告や App／サイトをまたぐ追跡にも使いません。送信対象は基本的な利用状況、端末・バージョン環境、購読状態、および基本的な件数集計のみで、ペット名、健康値、メモ、写真、添付内容は含みません。",
            "現在の App には第三者による分析や広告 SDK は含まれません。Apple は StoreKit、CloudKit、MapKit の地図などのシステムサービスのデータを自社の方針に従って処理します。"
          ]
        ],
        [
          "8. 任意のフィードバックと診断情報",
          [
            "App 内からフィードバックやサポート連絡を送信すると、入力内容、任意の連絡先、および添付を選んだ場合は直近の動作診断情報と基本的な端末・バージョン情報を受け取ります。これらは不具合調査と返信のみに使用します。",
            "診断情報にはペットの記録、写真の内容、アカウント認証情報、正確な位置情報は含まれず、上記の匿名識別子とも紐付けません。送信前に添付を外すことや、メールで連絡することもできます。フィードバック内容は対応完了後に速やかに削除し、広告や追跡には使用しません。"
          ]
        ],
        [
          "9. ウェブサイトの解析、子ども、更新、お問い合わせ",
          [
            "このサイトの公開コンテンツページでは、Cloudflare Web Analytics を使って訪問数、ページの閲覧数、流入元、ページの読み込み速度を把握しています。このサービスは Cookie を使用せず、サイトをまたいで個人を追跡しません。NFC リンクの案内ページとエラーページではアクセス解析を行いません。広告や外部フォントサービスは使用しません。ペットタウンではアクセス解析を行いません。写真、名前、年齢、採寸結果は端末内で処理します。共有前に画像をご確認ください。リンクには価格、得点、事件番号が含まれる場合があります。ペット裁判所では両サイトで事件番号、定型の事件内容、匿名の得票数を共有し、事件は24時間後に期限切れになります。投票済みと表示するために選択をブラウザに保存します。自サイトのスクリプトがブラウザの言語に合わせてホームページを選び、利用者が言語を切り替えた場合だけ、その設定をブラウザ内に保存します。ダウンロードリンクには流入元ページを示すキャンペーンタグが含まれ、Apple がサイト経由の App Store 閲覧数やダウンロード数を集計します。この目的で当サイトが訪問者の識別子を保存することはありません。NFC ページの扱いは第 6 項のとおりです。",
            "Petter Days はペットのケアを目的としており、年齢や身分証明書を積極的に収集しません。機能やデータの扱いが変わる場合は、本ポリシーと日付を更新します。",
            `プライバシーや使い方については、<a href="${supportURL}">${supportEmail}</a> へメールでお問い合わせください。一般的な不具合は <a href="${issueURL}">GitHub Issues</a> でも報告できます。公開の窓口ですので、診療記録、連絡先、バックアップ、正確な位置情報などの個人情報は投稿しないでください。`
          ]
        ]
      ]
    },
    choices: { eyebrow: "プライバシー設定とデータ管理", title: "表示、持ち出し、復元、削除。", intro: "これらの基本機能は購読に依存しません。不可逆操作の前に完全バックアップを作成し、確認してください。", sections: [["バックアップと獣医向け資料", ["「プロフィール → データとバックアップ → 読み込みと書き出し」から完全バックアップを書き出すか、傾向グラフ、明細表、選択した添付を含む獣医向け資料を作成します。"]], ["バックアップと復元", ["記録、削除状態、添付ファイルを含む .petterdaysbackup を作成できます。個人情報を含むため、自分で管理できる場所にのみ保存してください。無料版でも3匹以上を失わず復元でき、2匹を超える分は購読まで閲覧・書き出し可能な読み取り専用になります。"]], ["削除と共有", ["通常の削除は「最近削除した項目」から復元可能です。世帯全体の完全削除は別の高リスク操作です。購読終了は CKShare 関係の自動削除を意味しません。"]], ["サポート", [`<a href="${supportURL}">${supportEmail}</a> を利用し、公開ページに個人データやバックアップを投稿しないでください。`]]]},
    terms: { eyebrow: "利用規約", title: "明確な境界で、安心して記録。", intro: "Petter Days の利用により、本規約に同意したものとみなされます。", sections: [["サービスと医療上の境界", ["Petter Days は記録、通知、傾向、添付、バックアップ、観察補助、在庫、任意の iCloud 連携を提供します。医療機器ではなく、診断・予防・治療を行いません。"]], ["利用者の責任", ["内容と共有の適法性、端末、Apple Account、バックアップファイルの管理は利用者の責任です。"]], ["購読", ["Petter Days Pro は Apple App Store の自動更新購読です。価格、期間、解約、返金、税は Apple の購入画面と規約に従います。各共有参加者に個別購読が必要です。"]], ["データと可用性", ["端末故障、容量、ネットワーク、iCloud、誤操作などでデータが影響を受ける場合があります。完全バックアップを定期的に作成・検証してください。永久保存や絶対に失われないことを保証しません。"]], ["連絡", [`<a href="${supportURL}">${supportEmail}</a> を利用し、個人の健康情報を公開しないでください。`]]]},

  },
  ko: {
    prefix: "/ko",
    language: "한국어",
    nav: { home: "홈", privacy: "개인정보", terms: "이용 약관", support: "지원", language: "언어" },
    common: { product: "Petter Days", owner: "게시자: ZhenHui Wang", effective: `시행일: ${effectiveDate}`, updated: `업데이트: ${updatedDate}`, medical: "Petter Days는 반려동물 돌봄 기록과 관찰을 돕는 도구입니다. 의료 진단을 제공하거나 수의사의 조언을 대신하지 않습니다.", openApp: "Petter Days 열기", learn: "개인정보 보호 방식" },
    privacy: {
      "eyebrow": "개인정보 처리방침",
      "title": "기록의 주인은 사용자입니다.",
      "intro": "Petter Days의 반려동물 데이터 처리, 기기 권한, 익명 사용 통계, 충돌 진단, 자발적 피드백, 백업 및 삭제 방식을 설명합니다.",
      "sections": [
        [
          "1. 적용 범위와 계정",
          [
            "Petter Days는 사용자가 직접 만드는 반려동물 정보, 건강 기록, 돌봄 계획, 용품 재고, 첨부 파일, 백업 및 수동 안정 시 호흡수 기록을 처리합니다. 별도의 Petter Days 계정이나 이메일·전화번호·비밀번호를 이용한 로그인이 필요하지 않습니다."
          ]
        ],
        [
          "2. 기기 저장과 가족 공유",
          [
            "무료 버전에서는 데이터를 기기의 로컬 데이터베이스에 저장하며 CloudKit 동기화를 활성화하지 않습니다.",
            "Petter Days Pro가 활성화되어 있고 기기에 기존 자료가 있으면 App이 iCloud 동기화 활성화를 자동으로 시도합니다. 백업을 이 기기로 복원한 경우에는 동기화를 직접 켜야 합니다. 동기화가 켜지면 기록과 첨부 파일이 Apple CloudKit을 통해 사용자의 비공개 또는 공유 iCloud 데이터베이스에 저장되며 사용자의 저장 공간을 사용합니다. 개발자는 반려동물 건강 데이터 서버를 운영하거나 개인 CloudKit에서 이러한 기록을 읽지 않습니다.",
            "공유 범위는 가족 자료 전체입니다. 현재 및 이후에 추가하는 모든 반려동물, 기록, 계획, 첨부 파일과 용품 정보가 포함됩니다. 소유자가 구성원별로 읽기 전용 또는 편집 권한을 지정하며, 특정 반려동물만 따로 공유할 수는 없습니다. 함께 돌보는 사람마다 각자의 Pro 구독이 필요합니다."
          ]
        ],
        [
          "3. 기기 권한",
          [
            "위치: 사용자가 산책을 시작한 뒤 경로·거리·시간을 계산하는 데 사용합니다. 산책 중에는 백그라운드에서도 계속될 수 있으며, 종료하거나 취소하면 중지합니다. 정확한 경로는 자료와 사용자가 만든 전체 백업에 저장되며, 활성화한 iCloud 가족 공유를 통해 동기화될 수 있습니다. 수의사 상담용 자료와 반려동물 공유 이미지에는 정확한 경로 좌표를 포함하지 않습니다.",
            "사진: 시스템 사진 선택기는 아바타, 스티커, 기록이나 자료의 첨부 파일, 용품 이미지로 사용할 목적으로 선택한 이미지나 첨부 동영상만 전달합니다. App은 사진 보관함 전체를 탐색하지 않습니다. 반려동물 프로필 카드, 스티커 또는 현상 동영상을 사진에 저장하기로 선택할 때만 사진 추가 권한을 요청합니다.",
            "카메라 및 마이크: 사진을 찍거나 첨부 동영상을 녹화할 때만 카메라 권한을 요청하며, 마이크는 첨부 동영상을 녹화할 때만 사용합니다. 보관하기로 선택한 사진이나 동영상은 기기에서 처리되어 관련 기록과 함께 동기화하거나 백업할 수 있으며, 촬영 시 사진 보관함에 자동으로 저장되지 않습니다.",
            "파일: 시스템 선택기를 통해 선택한 자료를 가져오거나, 데이터를 내보내고 백업을 생성·복원합니다. 알림: 돌봄 알림을 켠 뒤에만 권한을 요청하며 기기의 로컬 알림을 사용합니다.",
            "NFC: 사용자가 태그 읽기·쓰기·확인을 선택하면 시스템 스캔을 시작합니다. 시스템이 백그라운드에서 태그를 감지한 뒤 알림을 누르면 App을 열 수도 있습니다."
          ]
        ],
        [
          "4. 구매, 백업과 삭제",
          [
            "구매, 갱신, 구매 복원, 환불과 이용 자격 확인은 Apple App Store와 StoreKit이 처리합니다. Petter Days는 결제 카드 정보를 받지 않습니다. 가격과 결제 주기는 구매 화면에 표시됩니다.",
            "기록과 첨부 파일을 포함한 전체 백업을 만들고, 저장 위치나 공유할 상대를 직접 선택할 수 있습니다. 백업에는 개인정보가 포함되므로 직접 관리하는 위치에 보관하세요.",
            "구독이 만료되면 새로운 CloudKit 읽기·쓰기와 공유 관리를 일시 중지합니다. 이미 내려받은 기기 데이터, 클라우드 영역과 유효한 공유 관계는 삭제하지 않습니다. 보기, 백업, 복원과 내보내기는 계속 사용할 수 있습니다.",
            "일반 기록은 삭제 후 90일 이내에 복원할 수 있습니다. 백업을 가져와도 원래 복원 기한은 연장되지 않습니다. 가족 자료 전체를 영구 삭제하려면 별도 확인이 필요합니다. 공유에서 나가거나 제외되면 CloudKit이 권한 규칙에 따라 참여자의 공유 사본을 정리하며, 소유자의 원본은 삭제하지 않습니다. App은 이미 내보내거나 공유한 사본을 원격으로 삭제할 수 없습니다."
          ]
        ],
        [
          "5. 안정 시 호흡수와 건강 정보",
          [
            "현재는 직접 입력과 기본 30초의 수동 탭 카운터를 제공합니다. 가슴이나 배가 한 번 오르내릴 때마다 누르면 횟수와 시간으로 호흡수를 환산합니다. 일찍 완료한 결과는 추정값으로 표시됩니다. 결과가 입력 양식에 반영된 후 사용자가 확인하고 저장합니다.",
            "탭과 시간은 기기에서 처리하며 카메라, 마이크 또는 동작 센서로 자동 측정하지 않습니다. 과거 자동 측정 기록에는 원래 출처와 검토 정보를 유지합니다. 수동 관찰, 추정값과 수의사의 판단은 구분하여 취급합니다.",
            "이 도구는 관찰을 도울 뿐 의료 진단을 제공하지 않습니다. 호흡 곤란 등 응급 증상이 있거나 건강이 걱정되면 수의사에게 문의하세요."
          ]
        ],
        [
          "6. NFC 태그 및 시스템 기능",
          [
            "태그에는 기록 종류, 반려동물 식별 정보와 사용자가 쓰기로 선택한 미리 입력된 값이 포함될 수 있습니다. 이 값에는 건강 정보가 포함될 수 있습니다. 태그 내용은 암호화되지 않아 다른 기기에서 읽거나 복사할 수 있습니다. 계정 인증 정보나 공유 권한은 포함하지 않으며, 태그가 다른 사람에게 자료 접근 권한을 부여하지 않습니다.",
            "바로가기 설정은 가족 자료에 저장되며 활성화한 iCloud 동기화와 전체 백업에 포함될 수 있습니다. 태그 확인 정보, 연 횟수와 마지막으로 연 시간은 이 기기에만 저장되고 iCloud나 전체 백업에는 포함되지 않으며 개발자 분석에도 사용하지 않습니다. 연 횟수는 저장한 기록 수를 뜻하지 않습니다. 가족 자료를 영구 삭제하면 해당 기기 통계도 정리합니다.",
            "태그 링크를 브라우저에서 열면 미리 입력된 값이 포함될 수 있는 전체 링크가 웹사이트 호스팅 및 CDN 서비스에 전달됩니다. 안내 페이지는 추가 데이터 요청 없이 기기에서 해석합니다. 건강 정보의 상세 내용은 사용자가 펼칠 때만 표시하고, 해석에 성공하면 주소창에서 해당 데이터를 제거합니다. 태그 상세 내용은 신뢰할 수 있는 기기에서만 열어 보세요.",
            "Siri, 단축어 또는 시스템 검색을 사용할 때 App은 필요한 반려동물 이름과 빠른 기록 진입점만 기기에서 제공하며, 반려동물 정보나 건강 기록을 개발자에게 전송하지 않습니다. 관련 시스템 기능은 Apple의 정책을 따릅니다."
          ]
        ],
        [
          "7. 익명 통계 및 충돌 진단",
          [
            "사용 경험 개선과 충돌 또는 멈춤 현상 파악을 위해 Petter Days는 익명 사용 통계와 충돌·성능 진단 정보를 개발자 자체 서버로 전송합니다.",
            "이는 기기에서 무작위로 생성된 식별자만 사용하며 개인 신원과 연결하거나 다른 기기와 동기화하지 않고, 광고나 앱·사이트 간 추적에도 사용하지 않습니다. 기본 사용 현황, 기기 및 버전 환경, 구독 상태와 기본 개수 집계만 포함하며, 반려동물 이름, 건강 수치, 메모, 사진, 첨부 내용은 포함하지 않습니다.",
            "현재 App에는 제3자 분석이나 광고 SDK가 없습니다. Apple은 StoreKit, CloudKit, MapKit 지도 등 시스템 서비스 데이터를 자체 정책에 따라 처리합니다."
          ]
        ],
        [
          "8. 자발적 피드백 및 진단 정보",
          [
            "App 내에서 피드백을 보내거나 지원을 요청하면 입력한 내용, 선택 연락처, 그리고 첨부를 선택한 경우 최근 실행 진단 정보와 기본 기기·버전 정보를 수신하며, 이는 문제 해결과 회신에만 사용합니다.",
            "진단 정보에는 반려동물 기록, 사진 내용, 계정 인증 정보나 정확한 위치가 포함되지 않으며 위의 익명 식별자와도 연결되지 않습니다. 제출 전 진단 정보 첨부를 해제하거나 이메일로 문의할 수 있습니다. 피드백 내용은 처리 완료 후 신속히 삭제하며 광고나 추적에 사용하지 않습니다."
          ]
        ],
        [
          "9. 웹사이트 통계, 아동, 변경과 문의",
          [
            "이 웹사이트의 공개 콘텐츠 페이지에서는 Cloudflare Web Analytics로 방문 수, 페이지 조회 수, 유입 경로와 페이지 로딩 성능을 파악합니다. 이 서비스는 쿠키를 사용하거나 여러 웹사이트에 걸쳐 개인을 추적하지 않습니다. NFC 링크 안내 페이지와 오류 페이지에서는 방문 통계를 수집하지 않습니다. 광고나 타사 글꼴 서비스를 사용하지 않습니다. 반려동물 마을에서는 방문 통계를 수집하지 않습니다. 사진, 이름, 나이, 치수는 기기에서만 처리합니다. 공유 전에 이미지를 확인하세요. 링크에는 가격, 점수 또는 사건 번호가 포함될 수 있습니다. 두 사이트의 반려동물 법정은 사건 번호, 미리 정해진 사건 유형, 익명 투표 수를 공유하며 사건은 24시간 후 만료됩니다. 투표 여부를 알리기 위해 선택을 브라우저에 저장합니다. 자체 스크립트가 브라우저 언어에 맞춰 첫 페이지를 선택하며, 사용자가 언어를 직접 바꿀 때만 그 설정을 브라우저에 저장합니다. 다운로드 링크에는 페이지 출처를 나타내는 캠페인 태그가 포함되어 Apple이 웹사이트를 통한 App Store 방문과 다운로드를 집계합니다. 이 목적으로 웹사이트에 방문자 식별자를 저장하지 않습니다. NFC 페이지의 처리 방식은 제6항을 참고하세요.",
            "Petter Days는 반려동물 돌봄을 위한 App이며 나이나 신분증을 적극적으로 수집하지 않습니다. 기능이나 데이터 처리 방식이 바뀌면 이 방침과 날짜를 업데이트합니다.",
            `개인정보 또는 이용 관련 문의는 <a href="${supportURL}">${supportEmail}</a>으로 이메일을 보내 주세요. 일반적인 문제는 <a href="${issueURL}">GitHub Issues</a>에서도 신고할 수 있습니다. 공개 채널이므로 진료 기록, 연락처, 백업, 정확한 위치 등 개인정보는 게시하지 마세요.`
          ]
        ]
      ]
    },
    choices: { eyebrow: "개인정보 선택 및 데이터 관리", title: "보고, 가져가고, 복원하거나 삭제하세요.", intro: "이 핵심 기능은 구독과 무관합니다. 되돌릴 수 없는 작업 전에 전체 백업을 만들고 검증하세요.", sections: [["백업과 수의사용 자료", ["「프로필 → 데이터 및 백업 → 가져오기 및 내보내기」에서 전체 백업을 내보내거나 추세 차트, 상세 표와 선택한 첨부파일이 있는 수의사용 자료를 만듭니다."]], ["백업과 복원", ["기록, 삭제 상태와 첨부 파일이 포함된 .petterdaysbackup을 만들 수 있습니다. 개인 정보가 포함되므로 직접 관리하는 위치에만 저장하세요. 무료 사용자도 세 마리 이상이 포함된 백업을 모두 복원할 수 있으며 두 마리를 넘는 데이터는 구독 전까지 보기와 내보내기가 가능한 읽기 전용입니다."]], ["삭제와 공유", ["일반 삭제는 최근 삭제에서 복원할 수 있습니다. 가정 전체 영구 삭제는 별도의 고위험 작업입니다. 구독 종료가 CKShare 관계를 자동 삭제한다는 뜻은 아닙니다."]], ["도움말", [`<a href="${supportURL}">${supportEmail}</a>을 사용하되 공개 페이지에 개인정보나 백업을 올리지 마세요.`]]]},
    terms: { eyebrow: "이용 약관", title: "명확한 경계로 안심할 수 있는 기록.", intro: "Petter Days를 사용하면 이 약관에 동의하는 것입니다.", sections: [["서비스와 의료 한계", ["Petter Days는 기록, 알림, 추세, 첨부파일, 백업, 관찰 도구, 재고와 선택적 iCloud 협업을 제공합니다. 의료기기가 아니며 질병을 진단·예방·치료하지 않습니다."]], ["사용자 책임", ["콘텐츠와 공유의 적법성, 기기, Apple Account, 백업 파일 보호는 사용자의 책임입니다."]], ["구독", ["Petter Days Pro는 Apple App Store 자동 갱신 구독입니다. 가격, 기간, 취소, 환불과 세금은 Apple 구매 화면과 약관을 따릅니다. 각 공유 참여자에게 별도 구독이 필요합니다."]], ["데이터와 가용성", ["기기 고장, 저장 용량, 네트워크, iCloud, 오작동이 데이터에 영향을 줄 수 있습니다. 전체 백업을 정기적으로 만들고 검증하세요. 영구 보관이나 절대 손실되지 않음을 보장하지 않습니다."]], ["문의", [`<a href="${supportURL}">${supportEmail}</a>을 이용하고 비공개 건강 정보를 공개하지 마세요.`]]]},

  },
};

const pages = ["home", "privacy", "choices", "terms", "support"];

function pathFor(locale, page) {
  const prefix = locales[locale].prefix;
  if (page === "home") return `${prefix || ""}/`;
  if (page === "choices") return `${prefix}/privacy/choices/` || "/privacy/choices/";
  return `${prefix}/${page}/` || `/${page}/`;
}

function absolutePath(locale, page) {
  const path = pathFor(locale, page).replace(/\/+/g, "/");
  return `${origin}${path}`;
}

function langLinks(page, current) {
  return pageLocales(page).map((code) => `<a href="${pathFor(code, page)}?lang=${code}" hreflang="${code}"${code === current ? ' aria-current="page"' : ""}>${locales[code].language}</a>`).join("");
}

function pageLocales(page) {
  return guidePages.includes(page) ? guideLocales : Object.keys(locales);
}

function header(locale, page, marketing = false) {
  const c = locales[locale];
  const labels = locale === "zh-Hans"
    ? { home: "初次见面", product: "探索功能", support: "需要帮忙？" }
    : { home: c.nav.home, product: guideContent[locale].label, support: c.nav.support };
  const items = [
    { key: "home", label: labels.home, href: pathFor(locale, "home") },
    { key: "guide", label: labels.product, href: pathFor(locale, "guide") },
    { key: "guide/our-story", label: storyContent[locale].label, href: pathFor(locale, "guide/our-story") },
    { key: "support", label: labels.support, href: pathFor(locale, "support") },
  ];
  const links = items.map(({ key, label, href }) => `<a href="${href}"${page === key ? ' aria-current="page"' : key === "guide" && guidePages.includes(page) && page !== "guide/our-story" ? ' aria-current="location"' : ""}>${escape(label)}</a>`).join("");
  return `<a class="skip-link" href="#content">${homeContent[locale].skip}</a>
  <header class="site-header"><nav class="nav site-nav" aria-label="${c.nav.home}">
    <a class="brand" href="${pathFor(locale, "home")}"><img class="brand-icon" src="${productIdentity.icon}" alt=""><span>Petter Days</span></a>
    <div class="nav-links site-tabs">${links}</div>
    ${marketing ? `<a class="nav-download" href="${storeLink(page)}">${escape(downloadCopy[locale].short)} <span aria-hidden="true">↗</span></a>` : ""}
    <details class="lang"><summary>${c.nav.language} ▾</summary><div class="lang-menu">${langLinks(page, locale)}</div></details>
  </nav></header>`;
}

function footer(locale, product = false) {
  const c = locales[locale];
  const h = homeContent[locale];
  const note = product ? `${escape(h.demo)}<br>${escape(h.medical)}` : c.common.medical;
  const guideLink = guideContent[locale] ? `<a href="${pathFor(locale, "guide")}">${guideContent[locale].label}</a><a href="${pathFor(locale, "guide/our-story")}">${escape(storyContent[locale].label)}</a>` : "";
  const templatesLink = `<a href="${pathFor(locale, "templates")}">${escape(templatesPageContent.locales[locale].footerLabel)}</a>`;
  return `<footer class="site-footer"><div class="footer-inner"><div><a class="brand" href="${pathFor(locale, "home")}"><img class="brand-icon" src="${productIdentity.icon}" alt=""><span>Petter Days</span></a><p class="footer-note">${note}<br>© 2026 ZhenHui Wang</p></div><nav class="footer-links" aria-label="${c.nav.support}">${guideLink}${templatesLink}<a href="${pathFor(locale, "privacy")}">${c.nav.privacy}</a><a href="${pathFor(locale, "choices")}">${h.data}</a><a href="${pathFor(locale, "terms")}">${c.nav.terms}</a><a href="${pathFor(locale, "support")}">${c.nav.support}</a></nav></div></footer>`;
}

const developerSiteOrigin = "https://wongkoo.group";
const developerGitHubURL = "https://github.com/wongkoo";

const appFeatureList = {
  "zh-Hans": [
    "多宠物日常记录（饮水、进食、体重、用药与护理）",
    "自定义记录字段、选项与单位",
    "重复照护计划与本地提醒",
    "用品库存、保质期与采购记录",
    "iPhone NFC 标签快捷记录入口",
    "宠物照片贴纸与贴纸袋分享",
    "离线本地存储、完整备份与兽医资料包导出",
    "可选 iCloud 家庭共享",
  ],
  "zh-Hant": [
    "多寵物日常紀錄（飲水、進食、體重、用藥與護理）",
    "自訂紀錄欄位、選項與單位",
    "重複照護計畫與本機提醒",
    "用品庫存、保存期限與採購紀錄",
    "iPhone NFC 標籤快捷紀錄入口",
    "寵物照片貼紙與貼紙袋分享",
    "離線本機儲存、完整備份與獸醫資料包匯出",
    "可選 iCloud 家庭共享",
  ],
  en: [
    "Multi-pet daily records for water, meals, weight, medication and grooming",
    "Custom record fields, options and units",
    "Recurring care plans and local reminders",
    "Pet supply inventory, expiry dates and purchase history",
    "iPhone NFC tag quick-record shortcuts",
    "Pet photo stickers organized by pet and shared as sticker pouches",
    "Offline on-device storage, complete backups and veterinary brief export",
    "Optional iCloud household sharing",
  ],
  ja: [
    "複数ペットの日々の記録（水分、食事、体重、投薬、ケア）",
    "記録項目・選択肢・単位のカスタマイズ",
    "繰り返しのケアプランとローカル通知",
    "ペット用品の在庫・消費期限・購入履歴管理",
    "iPhone の NFC タグによるクイック記録",
    "ペット写真ステッカーの作成とパック共有",
    "オフライン端末保存・完全バックアップ・獣医師向け資料書き出し",
    "任意の iCloud ファミリー共有",
  ],
  ko: [
    "다반려동물 일상 기록(수분, 식사, 체중, 투약 및 돌봄)",
    "사용자 지정 기록 항목, 선택지 및 단위",
    "반복 돌봄 계획과 로컬 알림",
    "반려동물 용품 재고, 유통기한 및 구매 이력 관리",
    "iPhone NFC 태그 빠른 기록 바로가기",
    "반려동물 사진 스티커 제작 및 스티커 팩 공유",
    "오프라인 기기 저장, 전체 백업 및 수의사 상담용 자료 내보내기",
    "선택적 iCloud 가족 공유",
  ],
};

function pageModifiedDate(locale, page) {
  const guideDate = page === "guide/our-story" ? storyContent[locale].updated ?? guideUpdatedDate : guideUpdatedDate;
  const artDate = ["home", "guide", "guide/our-story"].includes(page) ? illustrationDate : "";
  return [
    searchUpdatedDate,
    artDate,
    page === "home" ? homeUpdatedDate : page === choosingPage ? choosingGuideDate : page === stickerPage || page === "guide" ? stickerGuideDate : page === "privacy" ? privacyUpdatedDate : guidePages.includes(page) || page === "support" ? guideDate : updatedDate,
  ].sort().at(-1);
}

// Structured data is inert JSON; inline executable scripts remain blocked by CSP.
function structuredData(locale, page, title, description) {
  const canonical = absolutePath(locale, page);
  const appID = `${origin}/#app`;
  const modified = pageModifiedDate(locale, page);
  const screenshots = ["01-today", "02-record-types", "04-warehouse"].map((name) => `${origin}/assets/home/${locale}/${name}.png`);
  const graph = [
    { "@type": "WebSite", "@id": `${origin}/#website`, url: `${origin}/`, name: "Petter Days", inLanguage: Object.keys(locales), publisher: { "@id": `${origin}/#developer` } },
    { "@type": "Person", "@id": `${origin}/#developer`, name: "ZhenHui Wang", url: `${developerSiteOrigin}/`, sameAs: [developerGitHubURL] },
    { "@type": "MobileApplication", "@id": appID, name: "Petter Days", url: absolutePath(locale, "home"), description: homeContent[locale].description, image: `${origin}${productIdentity.icon}`, screenshot: screenshots, applicationCategory: "LifestyleApplication", operatingSystem: "iOS 18.0 or later; iPadOS 18.0 or later", softwareRequirements: "iOS 18.0 or later, iPadOS 18.0 or later", featureList: appFeatureList[locale], downloadUrl: appStoreURL, sameAs: [appStoreURL], author: { "@id": `${origin}/#developer` }, inLanguage: Object.keys(locales) },
    { "@type": "WebPage", "@id": `${canonical}#webpage`, url: canonical, name: `${title} · Petter Days`, description, inLanguage: locale, dateModified: modified, isPartOf: { "@id": `${origin}/#website` }, about: { "@id": appID }, ...(page !== "home" ? { breadcrumb: { "@id": `${canonical}#breadcrumbs` } } : {}) },
  ];
  if (page !== "home") {
    const crumbs = [{ name: locales[locale].nav.home, item: absolutePath(locale, "home") }];
    if (guidePages.includes(page) && page !== "guide") crumbs.push({ name: guideContent[locale].label, item: absolutePath(locale, "guide") });
    if (page === "choices") crumbs.push({ name: locales[locale].nav.privacy, item: absolutePath(locale, "privacy") });
    crumbs.push({ name: title, item: canonical });
    graph.push({ "@type": "BreadcrumbList", "@id": `${canonical}#breadcrumbs`, itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, ...crumb })) });
  }
  if (page === "support") {
    const s = supportContent[locale];
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      inLanguage: locale,
      mainEntity: s.questions.map(({ title: q, answer: a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }
  if (guidePages.includes(page) && page !== "guide" && page !== "guide/our-story") {
    const data = guideContent[locale].pages[page];
    const steps = [];
    for (const section of data.sections) {
      if (section.steps?.length) {
        for (const text of section.steps) steps.push({ "@type": "HowToStep", name: section.title, text });
      }
    }
    if (steps.length) {
      graph.push({
        "@type": "HowTo",
        "@id": `${canonical}#howto`,
        name: title,
        description,
        inLanguage: locale,
        dateModified: modified,
        step: steps,
      });
    }
    if (data.faq?.length) {
      graph.push({
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        inLanguage: locale,
        mainEntity: data.faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      });
    }
  }
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c");
  return `<script type="application/ld+json">${json}</script>`;
}

function document(locale, page, title, description, content, product = false) {
  const c = locales[locale];
  const canonical = absolutePath(locale, page);
  const alternates = pageLocales(page).map((code) => `<link rel="alternate" hreflang="${code}" href="${absolutePath(code, page)}">`).join("");
  const fontSuffix = { "zh-Hans": "sc", en: "en", "zh-Hant": "tc", ja: "j", ko: "k" }[locale];
  const schema = structuredData(locale, page, title, description);
  const marketing = product || guidePages.includes(page);
  const affiliate = marketing ? `, affiliate-data=${escape(new URL(campaignURL(page)).search.slice(1))}` : "";
  const socialImage = page === "guide/our-story"
    ? "/assets/social/story-cover.jpg"
    : page === stickerPage
      ? "/assets/social/stickers-cover.jpg"
      : "/assets/social/home-cover.jpg";
  const socialAlt = page === stickerPage
    ? guideContent[locale].pages[page].sections.find((section) => section.id === "share").imageAlt
    : `${title} · Petter Days`;
  const discovery = `<meta name="robots" content="index, follow, max-image-preview:large"><link rel="alternate" type="text/markdown" href="${canonical}index.md"><link rel="alternate" type="text/plain" title="llms.txt" href="${origin}/llms.txt">`;
  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#FFFDFA"><title>${escape(title)} · Petter Days</title><meta name="description" content="${escape(description)}">${discovery}<meta name="apple-itunes-app" content="app-id=${productIdentity.appStoreAppleID}${affiliate}"><meta property="og:site_name" content="Petter Days"><meta property="og:title" content="${escape(title)} · Petter Days"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${canonical}"><meta property="og:type" content="website"><meta property="og:image" content="${origin}${socialImage}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${escape(socialAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(title)} · Petter Days"><meta name="twitter:description" content="${escape(description)}"><meta name="twitter:image" content="${origin}${socialImage}">${schema}<link rel="canonical" href="${canonical}">${alternates}<link rel="alternate" hreflang="x-default" href="${absolutePath("en", page)}"><link rel="icon" type="image/png" sizes="32x32" href="${productIdentity.favicon}"><link rel="apple-touch-icon" sizes="180x180" href="${productIdentity.touchIcon}"><link rel="preload" href="/assets/fonts/rounded-${fontSuffix}.woff2" as="font" type="font/woff2" crossorigin><script src="/assets/language.js"></script><link rel="stylesheet" href="/assets/styles.css"><link rel="stylesheet" href="/assets/rounded.css">${product ? '<link rel="stylesheet" href="/assets/home.css"><script src="/assets/home.js" defer></script>' : ''}${marketing ? '<link rel="stylesheet" href="/assets/download.css"><script src="/assets/download.js" defer></script>' : ''}</head><body class="site-page${product ? ' product-page' : ''}${marketing ? ' has-download' : ''}">${header(locale, page, marketing)}<main id="content">${content}</main>${footer(locale, product)}${marketing ? downloadBar(locale, page) : ""}</body></html>`;
}

function home(locale) {
  const h = homeContent[locale];
  return document(locale, "home", h.title, h.description, productHome(locale, h, pathFor(locale, stickerPage)), true);
}

function legalPage(locale, page) {
  const c = locales[locale];
  const data = c[page];
  const pageUpdated = page === "privacy" ? c.common.updated.replace(updatedDate, privacyUpdatedDate) : c.common.updated;
  const sections = data.sections.map(([title, paragraphs]) => `<section><h2>${title}</h2>${paragraphs.map((p) => `<p>${p}</p>`).join("")}</section>`).join("");
  const content = `<header class="legal-hero"><p class="eyebrow">${data.eyebrow}</p><h1>${data.title}</h1><p>${data.intro}</p><div class="meta"><span>${c.common.owner}</span><span>${c.common.effective}</span><span>${pageUpdated}</span></div></header><article class="article">${page === "privacy" ? `<p class="callout">${c.common.medical}</p>` : ""}${sections}</article>`;
  return document(locale, page, data.eyebrow, data.intro, content);
}

function support(locale) {
  const s = supportContent[locale];
  const questions = s.questions.map(({ title, answer, link }) => `<details class="guide-faq"><summary>${escape(title)}</summary><p>${escape(answer)}</p>${link ? `<p><a href="${link[1]}">${escape(link[0])} →</a></p>` : ""}</details>`).join("");
  const content = `<header class="legal-hero support-hero"><p class="eyebrow">${s.eyebrow}</p><h1>${escape(s.title)}</h1><p>${escape(s.intro)}</p></header><article class="article support-article">${questions}<section class="support-contact"><h2>${escape(s.contact)}</h2><a class="contact-email" href="${supportURL}">${supportEmail} ↗</a><p>${escape(s.contactNote)}</p></section></article>`;
  return document(locale, "support", s.eyebrow, s.intro, content);
}

function guidePage(locale, page) {
  const copy = guideContent[locale];
  const data = copy.pages[page];
  if (page === "guide" || page === "guide/our-story") {
    const content = page === "guide" ? productGuide(locale, copy, homeContent[locale], pathFor) : developerStory(locale, pathFor);
    const dialogueCSS = page === "guide/our-story" && storyContent[locale].speakers
      ? '<link rel="stylesheet" href="/assets/story-dialogue.css">' : "";
    return document(locale, page, data.searchTitle, data.intro, content).replace('</head>', `<link rel="stylesheet" href="/assets/guide.css">${dialogueCSS}</head>`);
  }
  const list = (items, tag) => items ? `<${tag}>${items.map((item) => `<li>${escape(item)}</li>`).join("")}</${tag}>` : "";
  const table = (t) => t ? `<div class="guide-table-wrap"><table class="guide-table"><thead><tr>${t.headers.map((h) => `<th scope="col">${escape(h)}</th>`).join("")}</tr></thead><tbody>${t.rows.map((row) => `<tr><th scope="row">${escape(row[0])}</th>${row.slice(1).map((cell) => `<td>${escape(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : "";
  const sections = data.sections.map((s) => {
    const image = s.imageAlt && (s.id === "sort" ? stickerShelfImage(locale) : stickerPouchImage(locale));
    const body = `<h2>${escape(s.title)}</h2>${(s.paragraphs || []).map((p) => `<p>${escape(p)}</p>`).join("")}${table(s.table)}${list(s.steps, "ol")}${list(s.bullets, "ul")}${s.link ? `<p><a href="${pathFor(locale, s.link[1])}">${escape(s.link[0])} →</a></p>` : ""}${s.pathLink ? `<p><a href="${s.pathLink[1]}">${escape(s.pathLink[0])} →</a></p>` : ""}`;
    if (!image) return `<section id="${s.id}">${body}</section>`;
    return `<section class="sticker-guide-step" id="${s.id}"><div>${body}</div><figure><img src="${image}" ${s.id === "sort" ? 'width="660" height="1434"' : 'width="640" height="800"'} alt="${escape(s.imageAlt)}" loading="lazy" decoding="async"><figcaption>${escape(s.caption)}</figcaption></figure></section>`;
  }).join("");
  const faq = data.faq ? `<section id="faq"><h2>${escape(copy.faq)}</h2>${data.faq.map(([q, a]) => `<details class="guide-faq"><summary>${escape(q)}</summary><p>${escape(a)}</p></details>`).join("")}</section>` : "";
  const overview = page === "guide";
  const related = guidePages.filter((key) => key !== page && key !== "guide/our-story").map((key) => `<a class="support-card" href="${pathFor(locale, key)}"><strong>${escape(key === "guide" ? copy.label : key === "guide/nfc" ? copy.relatedNFC : key === stickerPage || key === choosingPage ? copy.pages[key].label : copy.relatedRecords)} →</strong></a>`).join("");
  const toc = overview ? "" : `<nav class="guide-toc" aria-label="${copy.contents}">${data.sections.map((s) => `<a href="#${s.id}">${escape(s.title)}</a>`).join("")}${data.faq ? `<a href="#faq">${escape(copy.faqShort)}</a>` : ""}</nav>`;
  const heading = locale === "zh-Hans" ? data.title.split("，").map((part, i, parts) => `<span>${escape(part)}${i < parts.length - 1 ? "，" : ""}</span>`).join("") : escape(data.title);
  const modified = page === choosingPage ? choosingGuideDate : page === stickerPage ? stickerGuideDate : guideUpdatedDate;
  const facts = data.facts ? `<ul class="product-facts">${data.facts.map((fact) => `<li>${escape(fact)}</li>`).join("")}</ul>` : `<div class="meta"><span>${copy.updated} <time datetime="${modified}">${modified}</time></span></div>`;
  const content = `<header class="legal-hero guide-hero" data-download-start><p class="eyebrow"><a href="${pathFor(locale, "guide")}">${escape(overview ? copy.explore : copy.label)}</a></p><h1>${heading}</h1><p>${escape(data.intro)}</p>${facts}${toc}</header><article class="article guide-article${overview ? ' feature-overview' : ''}">${overview ? `<div class="feature-grid">${sections}</div>` : sections}${faq}</article>${downloadCard(locale, page)}<article class="article guide-article"><section class="related-guides"><h2>${escape(overview ? copy.practice : copy.more)}</h2><div class="support-grid">${related}</div></section></article>`;
  return document(locale, page, data.searchTitle, data.intro, content);
}

function outputFile(locale, page) {
  const prefix = locales[locale].prefix.replace(/^\//, "");
  if (page === "home") return join(out, prefix, "index.html");
  if (page === "choices") return join(out, prefix, "privacy", "choices", "index.html");
  return join(out, prefix, page, "index.html");
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(join(root, "static"), out, { recursive: true });
const linkTemplate = await readFile(join(out, "link/index.html"), "utf8");
await writeFile(join(out, "link/index.html"), linkTemplate
  .replaceAll("{{APP_ICON_URL}}", productIdentity.icon)
  .replaceAll("{{FAVICON_URL}}", productIdentity.favicon)
  .replaceAll("{{TOUCH_ICON_URL}}", productIdentity.touchIcon)
  .replaceAll("{{APP_STORE_URL}}", appStoreURL)
  .replaceAll("{{APP_STORE_ID}}", productIdentity.appStoreAppleID)
  .replaceAll("{{APP_CLIP_URL}}", appClipURL));
await mkdir(join(out, "assets"), { recursive: true });
await cp(join(out, "styles.css"), join(out, "assets", "styles.css"));
await rm(join(out, "styles.css"));
await cp(join(root, "town/public/assets/qr.js"), join(out, "assets", "qr.js"));

const urls = [];
const searchPages = [];
for (const locale of Object.keys(locales)) {
  for (const page of [...pages, ...(guideContent[locale] ? guidePages : [])]) {
    const html = page === "home" ? home(locale) : page === "support" ? support(locale) : guidePages.includes(page) ? guidePage(locale, page) : legalPage(locale, page);
    const file = outputFile(locale, page);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
    const canonical = absolutePath(locale, page);
    searchPages.push({ locale, page, canonical, markdown: `${canonical}index.md`, title: html.match(/<title>(.*?)<\/title>/)[1].replaceAll("&amp;", "&"), markdownContent: pageMarkdown(html, canonical, locale) });
    urls.push({ location: canonical, modified: pageModifiedDate(locale, page) });
  }
}

await writeSearchContent(out, searchPages, appStoreURL);

for (const locale of Object.keys(locales)) {
  const tplCopy = templatesPageContent.locales[locale];
  const tplDir = join(out, locales[locale].prefix.replace(/^\//, ""), "templates");
  await mkdir(tplDir, { recursive: true });
  const tplCanonical = absolutePath(locale, "templates");
  const templatesHTML = document(
    locale,
    "templates",
    tplCopy.title,
    tplCopy.description,
    renderTemplatesPage({ locale, appStoreURL, campaignURL })
  )
    .replace(`<link rel="alternate" type="text/markdown" href="${tplCanonical}index.md">`, "")
    .replace("</head>", '<link rel="stylesheet" href="/assets/templates.css"></head>')
    .replace("</body>", '<script src="/assets/qr.js"></script><script type="module" src="/assets/templates.js"></script></body>');
  await writeFile(join(tplDir, "index.html"), templatesHTML);
  urls.push({ location: tplCanonical, modified: templatesPageContent.updatedDate });
}

for (const path of townPaths) urls.push({location: new URL(path, siteOrigin).href, modified: townUpdatedDate});
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(({ location, modified }) => `  <url><loc>${location}</loc><lastmod>${modified}</lastmod></url>`).join("\n")}\n</urlset>\n`;
await writeFile(join(out, "sitemap.xml"), sitemap);

const notFound = document("zh-Hans", "home", "页面不存在", "找不到这个页面。", `<header class="legal-hero"><p class="eyebrow">404</p><h1>这里没有这份记录。</h1><p>链接可能已经改变。请返回 Petter Days 首页或支持页面。</p><div class="actions"><a class="button" href="/">返回首页</a><a class="button secondary" href="/support/">获取支持</a></div></header>`);
// Unknown URLs can also contain NFC payloads. Block analytics before any script loads.
const fallbackPrivacy = `<meta http-equiv="Content-Security-Policy" content="script-src 'self'; connect-src 'none'"><meta name="referrer" content="no-referrer">`;
await writeFile(join(out, "404.html"), notFound.replace('<meta name="robots" content="index, follow, max-image-preview:large">', '<meta name="robots" content="noindex, follow">').replace(/<link rel="alternate" type="[^>]+>/g, "").replace(/<script type="application\/ld\+json">[^<]*<\/script>/, "").replace('<meta charset="utf-8">', `<meta charset="utf-8">${fallbackPrivacy}`));

await optimizeAssets(out);
// Town's shared asset tree is independent of the brand site's /assets/ manifest.
await cp(join(root, "town/public"), join(out, "town"), {recursive: true});
const generated = await readFile(join(out, "index.html"), "utf8");
if (!generated.includes('class="site-page product-page has-download"') || !generated.includes('id="features"')) throw new Error("Home generation failed");
console.log(`Built ${searchPages.length} localized pages and ${townPaths.length} town pages in ${out}`);
