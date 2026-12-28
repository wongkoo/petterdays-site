import { guideTranslations } from "./guide-translations.mjs";
import { stickerGuides, stickerPage } from "./sticker-guide.mjs";
import { choosingGuides, choosingPage } from "./choosing-guide.mjs";
import { storyContent } from "./story-content.mjs";

// Public product facts and practical examples; no private pet data or invented results.
export const guideUpdatedDate = "2026-11-04";
export const guideContent = {
  ...guideTranslations,
  "zh-Hans": {
    "label": "产品介绍",
    explore: "探索功能", practice: "动手试试看", faq: "常见问题", faqShort: "常见问题",
    relatedRecords: "记下第一份照护日常", relatedNFC: "设置 NFC 快捷入口",
    "updated": "更新于",
    "contents": "本页内容",
    "more": "继续了解",
    "download": "App Store 下载",
    "pages": {
      "guide": {
        "title": "把照护理顺，把时间留给陪伴。",
        "searchTitle": "多宠物记录、照护计划、用品与 NFC 功能",
        "intro": "Petter Days 为每只宠物整理日常，让记录、计划和用品各就各位。",
        "sections": [
          {
            "id": "records",
            "title": "每只宠物，都有自己的日常。",
            "paragraphs": [
              "饮水、进食、体重、用药与护理，按宠物分别记录。自定义字段、选项和单位，让记录适合你的习惯。"
            ]
          },
          {
            "id": "care",
            "title": "要做的事，提前安排好。",
            "paragraphs": [
              "用照护计划安排重复任务，查看待办与完成情况。梳毛、刷牙和日常护理，不再全靠临时想起。"
            ]
          },
          {
            "id": "supplies",
            "title": "小小库存，心里有数。",
            "paragraphs": [
              "用品库存、到期日和采购记录放在一起，方便查看家里还有什么、接下来需要补什么。"
            ]
          },
          {
            "id": "nfc",
            "title": "碰一下，打开常用记录。",
            "paragraphs": [
              "把 NFC 快捷入口放在顺手的位置。填写后保存模式让你先核对再保存；直接保存模式从 NFC 标签进入 App 后，按预设内容和当下时间记录。", "需使用兼容 iPhone，并另备可写入的兼容标签。"
            ]
          },
          {
            "id": "data",
            "title": "离线记录，自主备份。",
            "paragraphs": [
              "无需注册 Petter Days 账号，核心记录离线可用。资料首先保存在本机，完整备份可导出到你选择的位置。"
            ]
          },
          {
            "id": "sharing",
            "title": "一起照护，接上彼此的记录。",
            "paragraphs": [
              "可选 iCloud 家庭共享支持只读或可编辑权限。共享涵盖整个家庭；每位共同照护者需独立订阅 Pro，并开启相应功能。"
            ]
          }
        ],
        "facts": [
          "适用于 iPhone 与 iPad · iOS / iPadOS 18 起",
          "支持简中、繁中、英语、日语和韩语"
        ]
      },
      "guide/pet-care-records": {
        "title": "今天的小记录，是明天的好线索。",
        "searchTitle": "如何记录宠物饮水、体重、用药与日常照护",
        "intro": "把值得回看的事情及时记下。用 Petter Days 为每只宠物整理日常记录，让下次查找更从容。",
        "sections": [
          {
            "id": "start",
            "title": "先从你最需要回看的几件事开始。",
            "paragraphs": [
              "不用一开始就记录所有事情。可以先选饮食、体重和正在执行的照护安排，再根据实际需要增加项目。多宠物家庭每次录入前，都先确认当前宠物。"
            ],
            "steps": [
              "选择要记录的宠物和记录类型。",
              "填写实际发生时间与已知信息；需要时添加备注或附件。",
              "检查内容并保存，之后在对应宠物的记录中回看。"
            ]
          },
          {
            "id": "water",
            "title": "饮水和进食：让数字带着上下文。",
            "paragraphs": [
              "记录时说明数值代表什么，例如添加的水量、观察到的饮水情况或本次喂食量。多只宠物共用水碗时，不要把水碗的总变化直接当成某一只宠物的饮水量。",
              "不确定的情况可以写在备注里。记录的价值在于保留当时的信息，不需要为了填满表单而猜一个精确数字。"
            ]
          },
          {
            "id": "weight",
            "title": "体重：记下数值，也记下条件。",
            "paragraphs": [
              "选择体重记录，填写称重时间、数值和单位。尽量使用一致的称重方法；如果换了秤或称重条件不同，可以补充备注，方便以后理解变化。",
              "这些记录可以帮助整理观察结果，但单个数值或一条趋势并不能代替兽医判断。"
            ]
          },
          {
            "id": "medication",
            "title": "用药与护理：区分计划和已完成。",
            "paragraphs": [
              "照护计划用于安排接下来要做的事，实际记录用于保留已经发生的事。按兽医给出的方案执行后，再记录对应时间和信息。",
              "不要把收到提醒当成已经完成，也不要仅凭记录工具自行调整药物、剂量或治疗安排。"
            ]
          },
          {
            "id": "custom",
            "title": "习惯不同，记录也可以不同。",
            "paragraphs": [
              "如果现有记录类型不适合你的流程，可以自定义记录字段、选项和单位。为反复需要填写的信息建立固定格式，比每次重新组织一段文字更容易保持一致。",
              "需要更顺手的入口时，还可以使用 NFC 快速打开常用记录。"
            ],
            "link": [
              "把常用记录放到 NFC 标签上",
              "guide/nfc"
            ]
          },
          {
            "id": "backup",
            "title": "把资料留好，回看才有依据。",
            "paragraphs": [
              "重要操作前，先导出完整备份并妥善保存。完整备份包含私人资料，不适合上传到公开论坛或作为产品演示素材。",
              "需要与兽医沟通时，可以使用 App 的导出功能整理资料。导出的记录仍是用户观察与录入信息，不是自动生成的诊断。"
            ],
            "pathLink": [
              "查看数据管理说明",
              "/privacy/choices/"
            ]
          }
        ]
      },
      "guide/nfc": {
        "title": "照护到哪里，入口就在哪里。",
        "searchTitle": "iPhone NFC 宠物记录指南：标签、配置与使用",
        "intro": "用 Petter Days 把常用记录入口放到顺手的位置。可选择填写后保存，或从 NFC 标签进入 App 后，按预设内容和当下时间直接保存。",
        "sections": [
          {
            "id": "prepare",
            "title": "开始前，准备这三样。",
            "bullets": [
              "已安装 Petter Days、支持 NFC 的兼容 iPhone。",
              "可写入且与 App 兼容的 NFC 标签；购买前确认兼容性。",
              "你想快速打开的宠物与记录类型。"
            ],
            "paragraphs": [
              "NFC 标签需要另行准备。iPad 可以使用 Petter Days 的记录功能，但本指南的标签操作针对兼容 iPhone。"
            ]
          },
          {
            "id": "setup",
            "title": "先配置，再核验，最后放到常用位置。",
            "steps": [
              "在 App 的 NFC 功能中选择宠物、记录类型与保存模式；写入前核对宠物和预设内容。",
              "按照 App 提示写入标签，再使用核验功能确认内容。",
              "先实际读取一次，在 App 中确认打开的表单或保存的记录符合预期，再放到常用位置。",
              "填写后保存模式：每次核对宠物、时间和数值后保存。直接保存模式：按预设内容和当下时间记录，可在 App 中查看结果。"
            ],
            "paragraphs": [
              "例如，可以在饮水用品旁放一个饮水记录入口。预填值不是测量值；需要每次调整时，选择填写后保存模式。使用直接保存前，先确认预设符合实际照护。"
            ]
          },
          {
            "id": "expectations",
            "title": "保存方式取决于模式，照护由你确认。",
            "paragraphs": [
              "标签不会检测水量，也不会判断宠物有没有吃药。读取成功、打开 App 和成功保存记录，是三个不同的步骤。", "直接保存需要从 NFC 标签进入 App，且 App 能在当前资料库中确定标签所选宠物、你有编辑权限。普通链接和 App 内“试一试”只打开预填表单；遛弯仅支持填写后保存模式。",
              "系统可能先显示通知，需要点击后才进入 App；实际行为取决于设备、系统状态和标签内容。没有 NFC 标签时，仍可从 App 内进入记录。"
            ]
          },
          {
            "id": "privacy",
            "title": "只写入你愿意留在标签里的内容。",
            "paragraphs": [
              "标签内容未加密，其他设备可能读取或复制；读取标签不会获得你的资料库权限。写入前，请了解哪些资料会留在标签和回退链接里。"
            ],
            "pathLink": [
              "了解 NFC 与隐私",
              "/privacy/"
            ]
          }
        ]
      }
    }
  },
  "en": {
    "label": "Product",
    explore: "Explore features", practice: "Put it into practice", faq: "Frequently asked questions", faqShort: "FAQ",
    relatedRecords: "Start a care journal", relatedNFC: "Set up an NFC shortcut",
    "updated": "Updated",
    "contents": "On this page",
    "more": "Keep exploring",
    "download": "Download on the App Store",
    "pages": {
      "guide": {
        "title": "Less to keep in your head. More time together.",
        "searchTitle": "Pet records, care plans, supplies and NFC features",
        "intro": "Petter Days gives each pet a care history, with records, routines and supplies all in their place.",
        "sections": [
          {
            "id": "records",
            "title": "A care history for every pet.",
            "paragraphs": [
              "Keep water, meals, weight, medication and grooming records organized by pet. Customize fields, choices and units to suit your routine."
            ]
          },
          {
            "id": "care",
            "title": "Make room for a routine.",
            "paragraphs": [
              "Plan recurring care and see what is due or complete. Keep brushing, grooming and other everyday tasks in a plan you can follow."
            ]
          },
          {
            "id": "supplies",
            "title": "Know what is in the cupboard.",
            "paragraphs": [
              "Keep stock, expiry dates and purchase records together, so you can check what you have and what needs replenishing."
            ]
          },
          {
            "id": "nfc",
            "title": "A tap to your usual record.",
            "paragraphs": [
              "Place an NFC shortcut somewhere convenient. “Fill in and save” lets you review before saving. “Save directly” records the preset with the current time when you open the app from an NFC tag.", "Use a compatible iPhone and a separately obtained compatible writable tag."
            ]
          },
          {
            "id": "data",
            "title": "Record offline. Keep your own backup.",
            "paragraphs": [
              "No Petter Days account is required. Core records work offline and are stored on your device first. Export a complete backup to a location you choose."
            ]
          },
          {
            "id": "sharing",
            "title": "Keep care connected.",
            "paragraphs": [
              "Optional iCloud household sharing offers viewing or editing access across the whole household. Each caregiver needs their own Pro subscription and must enable the relevant features."
            ]
          }
        ],
        "facts": [
          "For iPhone and iPad · iOS / iPadOS 18 or later",
          "Available in Chinese (Simplified and Traditional), English, Japanese and Korean"
        ]
      },
      "guide/pet-care-records": {
        "title": "Small records today. Useful context tomorrow.",
        "searchTitle": "How to track pet water, weight, medication and daily care",
        "intro": "Keep the details you will want to look back on. Petter Days helps you organize a care history for each pet, one record at a time.",
        "sections": [
          {
            "id": "start",
            "title": "Start with the details that matter to you.",
            "paragraphs": [
              "You do not need to track everything at once. Start with meals, weight and any care routine you already follow, then add other records as needed. If you have several pets, check which pet is selected before each entry."
            ],
            "steps": [
              "Choose the pet and record type.",
              "Enter when it happened and the information you know. Add notes or attachments when useful.",
              "Review and save the entry, then find it in that pet’s records later."
            ]
          },
          {
            "id": "water",
            "title": "Water and meals: give the numbers context.",
            "paragraphs": [
              "Make clear what a quantity represents: water added to a bowl, observed drinking or food served. If several pets share a bowl, the total change is not necessarily one pet’s intake.",
              "Use notes to explain uncertainty. A useful record preserves what you know; it does not need a guessed number to look complete."
            ]
          },
          {
            "id": "weight",
            "title": "Weight: keep the measurement and its context.",
            "paragraphs": [
              "Choose a weight record and enter the time, value and unit. Use a consistent weighing method where possible, and note a different scale or changed conditions so you can interpret the history later.",
              "Records help organize observations. A single value or trend does not replace a veterinarian’s assessment."
            ]
          },
          {
            "id": "medication",
            "title": "Separate planned care from care already given.",
            "paragraphs": [
              "Use care plans for upcoming tasks and records for what actually happened. After following your veterinarian’s instructions, record the relevant time and details.",
              "A reminder does not mean a task is complete. Do not use a record-keeping tool alone to change a medication, dose or treatment plan."
            ]
          },
          {
            "id": "custom",
            "title": "Make room for your own routine.",
            "paragraphs": [
              "Create custom fields, choices and units when existing record types do not fit. A repeatable format can make regular entries more consistent than starting a new free-form note each time.",
              "For a convenient shortcut to a frequently used record, you can also set up an NFC tag."
            ],
            "link": [
              "Set up an NFC record shortcut",
              "guide/nfc"
            ]
          },
          {
            "id": "backup",
            "title": "Keep a copy you control.",
            "paragraphs": [
              "Export and safely store a complete backup before important library operations. Backups contain private information and should not be uploaded to public forums or used as product demonstrations.",
              "Use the app’s export tools to organize information for a veterinary visit. Exported records remain user-entered observations, not automatically generated diagnoses."
            ],
            "pathLink": [
              "Read about data management",
              "/en/privacy/choices/"
            ]
          }
        ]
      },
      "guide/nfc": {
        "title": "A shortcut, right where care happens.",
        "searchTitle": "NFC pet care records on iPhone: tags, setup and use",
        "intro": "Put a Petter Days record shortcut within easy reach. Choose “Fill in and save”, or open the app from an NFC tag to save the preset with the current time.",
        "sections": [
          {
            "id": "prepare",
            "title": "What you need.",
            "bullets": [
              "A compatible NFC-capable iPhone with Petter Days installed.",
              "A writable NFC tag supported by the app. Check compatibility before buying.",
              "The pet and record type you want the shortcut to open."
            ],
            "paragraphs": [
              "NFC tags are obtained separately. Petter Days also supports record-keeping on iPad, but the tag operations in this guide require a compatible iPhone."
            ]
          },
          {
            "id": "setup",
            "title": "Configure it, verify it, then put it to use.",
            "steps": [
              "In the app’s NFC tools, choose the pet, record type and saving mode. Check the pet and preset before writing.",
              "Follow the app’s instructions to write the tag, then verify its contents.",
              "Read the tag once and check the opened form or saved record in the app before placing it where you will use it.",
              "“Fill in and save”: check the pet, time and values before each save. “Save directly”: record the preset with the current time, then view the result in the app."
            ],
            "paragraphs": [
              "For example, place a water-record shortcut near drinking supplies. Presets are not measurements. Choose “Fill in and save” if values need changing each time; before using “Save directly”, check that the preset matches the care actually given."
            ]
          },
          {
            "id": "expectations",
            "title": "Choose how to save. Confirm the care yourself.",
            "paragraphs": [
              "A tag does not measure water or know whether medication was given. Reading a tag, opening the app and successfully saving a record are separate steps.", "Direct saving requires opening the app from an NFC tag. The app must be able to identify the selected pet in your current library, and you need permission to edit. Ordinary links and the in-app “Try it” action only open a prefilled form. Walks support “Fill in and save” only.",
              "Your iPhone may show a notification that you need to tap. Behavior depends on the device, system state and tag contents. You can still open records inside the app without a tag."
            ]
          },
          {
            "id": "privacy",
            "title": "Choose carefully what goes on a tag.",
            "paragraphs": [
              "Tag contents are not encrypted and may be read or copied. Reading a tag does not grant library access. Before writing, review what information is included in tags and fallback links."
            ],
            "pathLink": [
              "Read the NFC privacy details",
              "/en/privacy/"
            ]
          }
        ]
      }
    }
  }
};

for (const [locale, story] of Object.entries(storyContent)) {
  guideContent[locale].pages["guide/our-story"] = story.page;
  guideContent[locale].pages[stickerPage] = stickerGuides[locale];
  guideContent[locale].pages[choosingPage] = choosingGuides[locale];
}
export const guidePages = Object.keys(guideContent.en.pages);
export const guideLocales = ["zh-Hans", "zh-Hant", "en", "ja", "ko"];
