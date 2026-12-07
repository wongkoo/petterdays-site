// UI labels follow the public 1.7.1 release. The same guide generates HTML and Markdown.
export const stickerPage = "guide/pet-stickers";
export const stickerGuideDate = "2026-12-07";
export const stickerPouchImage = (locale) => `/assets/guide/stickers/pouch-${locale}.webp`;
export const stickerShelfImage = (locale) => `/assets/guide/stickers/${locale}.webp`;

export const stickerGuides = {
  "zh-Hans": {
    label: "宠物照片做贴纸", title: "把两只猫的表情收成一袋贴纸",
    searchTitle: "怎么把猫狗照片做成贴纸，按宠物收好再分享？",
    intro: "一只猫打哈欠，另一只猫歪着头。用 iPhone 或 iPad 把这两张照片做成贴纸，各自收好，也能一起装成一袋发给朋友。",
    sections: [
      { id: "make", title: "给第一只猫做一张贴纸", paragraphs: ["第一次用，先给两只猫各建一份宠物档案。这样做贴纸时，就能选它的名字。"], steps: ["打开「贴纸」，点制作贴纸的按钮，从相册选一张照片。已有贴纸时，点右上角的加号。", "选中照片里想留下的猫，按喜好调整描边。", "在「所属宠物」选这只猫，点「完成」。"] },
      { id: "sort", title: "第二只猫的贴纸收在哪里？", paragraphs: ["给第二只猫重复一次，保存前换成它的名字。回到「贴纸」，点上方带宠物名字的合集，就能单独看它的贴纸。「全部贴纸」里则能看到两只猫。"], imageAlt: "贴纸页上方是 Mochi 和 Biscuit 各自的合集，下方是全部贴纸。", caption: "贴纸册里的两个宠物合集" },
      { id: "share", title: "挑几张，装成一袋发给朋友", steps: ["在「全部贴纸」旁点「选择」，各挑一张喜欢的表情。", "点「导出」，在分享预览中选「贴纸袋」。", "点「分享」，选要发送的聊天应用。朋友收到的是一张图片，可以直接看。"], imageAlt: "App 排好的贴纸袋，几张猫咪贴纸装在同一个袋子里。", caption: "从 App 导出的成品，朋友会收到这样一张图" },
    ],
    faq: [["制作和分享贴纸要付费吗？", "制作、按宠物自动归类和分享贴纸都免费。免费版和 Pro 都不限贴纸总数。"], ["一次能装几张？", "一次最多选 15 张。如果想分享更多，可以分成几袋。"]],
  },
  "zh-Hant": {
    label: "用寵物照片做貼紙", title: "把兩隻貓的表情裝成一袋貼紙",
    searchTitle: "如何把貓狗照片做成貼紙，依寵物整理再分享？",
    intro: "一隻貓打呵欠，另一隻歪著頭。用 iPhone 或 iPad 把這兩張照片做成貼紙，分別收藏，也能裝進同一袋送給朋友。",
    sections: [
      { id: "make", title: "幫第一隻貓做一張貼紙", paragraphs: ["第一次使用，先為兩隻貓各建一份寵物檔案。這樣製作貼紙時就能選牠的名字。"], steps: ["打開「貼紙」，點製作貼紙的按鈕，從相簿選一張照片。已有貼紙時，點右上角的加號。", "選取想留下的貓，依喜好調整外框。", "在「所屬寵物」選這隻貓，點「完成」。"] },
      { id: "sort", title: "第二隻貓的貼紙收在哪裡？", paragraphs: ["為第二隻貓重做一次，儲存前選牠的名字。回到「貼紙」，點上方以寵物命名的合集，就能單獨看牠的貼紙。「全部貼紙」裡可以看到兩隻貓。"], imageAlt: "貼紙頁上方是 Mochi 和 Biscuit 各自的合集，下方是全部貼紙。", caption: "貼紙冊裡的兩個寵物合集" },
      { id: "share", title: "挑幾張，裝成一袋送給朋友", steps: ["點「全部貼紙」旁的「選擇」，各挑一張喜歡的表情。", "點「匯出」，在分享預覽中選「貼紙袋」。", "點「分享」，選擇聊天 App。朋友收到的是一張圖片，點開就能看。"], imageAlt: "App 排好的貼紙袋，幾張貓咪貼紙裝在同一袋裡。", caption: "從 App 匯出的成品，朋友會收到這樣一張圖" },
    ],
    faq: [["製作和分享貼紙需要付費嗎？", "製作、依寵物自動歸類和分享都免費。免費版和 Pro 都不限貼紙總數。"], ["一袋可以裝幾張？", "一次最多選 15 張。想分享更多，可以分成幾袋。"]],
  },
  en: {
    label: "Make pet photo stickers", title: "Two cats, one sticker pouch",
    searchTitle: "How to make pet photo stickers, sort them by pet and share a pouch",
    intro: "One cat is yawning. The other is tilting her head. Turn each photo into a sticker on iPhone or iPad, keep them in their own collections, then send both to a friend.",
    sections: [
      { id: "make", title: "Make the first cat’s sticker", paragraphs: ["If you’re new to Petter Days, add a profile for each cat first. Their names will appear in the sticker editor."], steps: ["Open Stickers, start a new sticker and choose a photo from your library. If you already have stickers, use the plus button at the top right.", "Select the cat you want to keep and adjust the outline to your liking.", "Under Pet, select the cat in the photo and tap Done."] },
      { id: "sort", title: "Find each cat’s collection", paragraphs: ["Repeat with your second cat, choosing their name before you save. In Stickers, tap a pet’s name at the top to see just their collection. All Stickers shows both cats together."], imageAlt: "The Stickers screen shows separate collections for Mochi and Biscuit above All Stickers.", caption: "Two pets, each with their own collection" },
      { id: "share", title: "Send your friend a pouch of favorites", steps: ["Tap Select beside All Stickers and pick a favorite expression from each cat.", "Tap Export and choose Sticker Pouch in the share preview.", "Tap Share and choose a messaging app. Your friend receives a single image they can open in the chat."], imageAlt: "Several cat stickers arranged together in an actual sticker pouch from the app.", caption: "The finished image your friend receives" },
    ],
    faq: [["Do I need Pro to make or share stickers?", "Making stickers, sorting them automatically by pet and sharing them are free. Both free and Pro users can keep an unlimited number of stickers."], ["How many fit in one pouch?", "Select up to 15 stickers at a time. To send more, make a second pouch."]],
  },
  ja: {
    label: "ペットの写真でステッカーを作る", title: "2匹の猫の表情をひとつのパックに",
    searchTitle: "犬や猫の写真からステッカーを作り、ペット別に整理して共有する方法",
    intro: "あくびをする猫と、首をかしげる猫。iPhone や iPad でそれぞれの写真をステッカーにして、猫ごとに整理できます。お気に入りだけをひとつのパックにまとめて、友達に送ってみましょう。",
    sections: [
      { id: "make", title: "1匹目のステッカーを作る", paragraphs: ["初めて使うときは、先に2匹のプロフィールを作ります。ステッカーを作るときに、それぞれの名前を選べます。"], steps: ["「ステッカー」を開き、作成ボタンから写真を選びます。すでにステッカーがある場合は、右上のプラスボタンを使います。", "切り抜きたい猫を選び、好みに合わせて縁取りを調整します。", "「ペット」で写真に写っている猫を選び、「完了」をタップします。"] },
      { id: "sort", title: "猫ごとにステッカーを見る", paragraphs: ["2匹目も同じ手順で作り、保存前にその猫の名前を選びます。「ステッカー」画面の上部で名前をタップすると、その子のコレクションが開きます。「すべてのステッカー」では2匹分を一緒に見られます。"], imageAlt: "Mochi と Biscuit のコレクションの下に、すべてのステッカーが並んでいる画面。", caption: "ペットごとにまとまったコレクション" },
      { id: "share", title: "お気に入りをパックにして送る", steps: ["「すべてのステッカー」の横にある「選択」をタップし、2匹から好きな表情を1枚ずつ選びます。", "「書き出す」をタップし、共有プレビューで「ステッカーパック」を選びます。", "「共有」をタップしてメッセージアプリを選びます。届くのは1枚の画像なので、友達はトーク画面でそのまま見られます。"], imageAlt: "猫の写真から作った3枚のステッカーがひとつのパックに入った画像。", caption: "アプリから書き出した、友達に届く1枚" },
    ],
    faq: [["ステッカーの作成や共有に料金はかかりますか？", "作成、ペット別の自動整理、共有は無料です。無料版でも Pro でも保存枚数に上限はありません。"], ["一度に何枚まで送れますか？", "1つのパックに最大15枚まで選べます。もっと送りたいときは、パックを分けてください。"]],
  },
  ko: {
    label: "반려동물 사진으로 스티커 만들기", title: "두 고양이의 표정을 스티커 한 팩에",
    searchTitle: "반려동물 사진으로 스티커를 만들고 동물별로 모아 공유하는 방법",
    intro: "한 마리는 하품하고, 다른 한 마리는 고개를 갸웃하네요. iPhone이나 iPad에서 두 사진을 스티커로 만들어 각자의 컬렉션에 모으고, 마음에 드는 표정을 한 팩에 담아 친구에게 보내 보세요.",
    sections: [
      { id: "make", title: "첫 번째 고양이 스티커 만들기", paragraphs: ["처음 사용한다면 고양이마다 프로필을 하나씩 만들어 주세요. 스티커를 만들 때 각 고양이의 이름을 고를 수 있어요."], steps: ["‘스티커’를 열고 만들기 버튼에서 사진을 고르세요. 이미 스티커가 있다면 오른쪽 위의 더하기 버튼을 누르세요.", "스티커로 만들 고양이를 선택하고 테두리를 조절하세요.", "‘반려동물’에서 사진 속 고양이를 선택하고 ‘완료’를 누르세요."] },
      { id: "sort", title: "고양이별로 모아 보기", paragraphs: ["두 번째 고양이도 같은 방법으로 만들고, 저장하기 전에 그 고양이의 이름을 고르세요. ‘스티커’ 화면 위쪽에서 이름을 누르면 그 고양이의 컬렉션이 열립니다. ‘모든 스티커’에서는 두 고양이를 함께 볼 수 있어요."], imageAlt: "‘모든 스티커’ 위에 Mochi와 Biscuit의 컬렉션이 나란히 보이는 화면.", caption: "두 반려동물의 스티커 컬렉션" },
      { id: "share", title: "좋아하는 표정을 한 팩에 담아 보내기", steps: ["‘모든 스티커’ 옆의 ‘선택’을 누르고 두 고양이의 표정을 한 장씩 고르세요.", "‘내보내기’를 누르고 공유 미리보기에서 ‘스티커 팩’을 선택하세요.", "‘공유’를 누른 뒤 보낼 메신저를 고르세요. 친구는 채팅방에서 이미지 한 장으로 받아 볼 수 있어요."], imageAlt: "고양이 사진으로 만든 스티커 세 장을 한 팩에 담은 모습.", caption: "앱에서 내보낸 사진 한 장이 친구에게 도착해요" },
    ],
    faq: [["스티커를 만들거나 공유하려면 Pro가 필요한가요?", "스티커 만들기와 반려동물별 자동 분류, 공유는 무료예요. 무료 버전과 Pro 모두 보관할 수 있는 스티커 수에 제한이 없어요."], ["한 팩에 몇 장까지 담을 수 있나요?", "한 번에 최대 15장을 고를 수 있어요. 더 보내고 싶다면 여러 팩으로 나눠 보내세요."]],
  },
};
