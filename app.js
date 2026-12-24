"use strict";

const field = (label, type = "text", options = {}) => ({ label, type, ...options });
const note = (label, hint) => field(label, "textarea", { hint });
const choice = (label, values, options) => field(label, "select", { values, ...options });
const number = (label, options) => field(label, "number", options);
const date = label => field(label, "date");
const yes = label => choice(label, ["是", "否"]);
const block = (title, fields, guide) => ({ title, fields, guide });
const repeat = (title, fields, options = {}) => ({ title, fields, repeat: true, ...options });
const ref = (title, lines) => ({ title, lines });
const section = (id, name, pages, intro, blocks, short = name) => ({ id, name, pages, intro, blocks, short });

const topics = ["養生保健", "家庭與人際關係", "老年生活規劃與生命意義", "生活新知與社會發展", "環保與人文", "休閒生活與興趣"];
const topic = () => choice("學習主題類別", topics);
const groupName = () => field("團體名稱");
const duration = () => [date("開始日期"), date("結束日期")];
const signature = label => field(label + "（模擬簽章）");
const contacts = () => [field("聯絡電話"), field("手機"), field("E-mail"), field("聯絡地址")];
const participantCounts = prefix => ["男", "女", "合計"].map(label => number(prefix + label));
const activityFields = () => [
  field("日期與時間", "text", { hint: "例如 115/4/6，09:00–12:00" }), field("活動主題"),
  note("活動內容", "分項寫出流程與分鐘數。"), note("設計理念", "逐項說明安排的用意。"),
  field("帶領人／講師"), field("活動地點／備註")
];

const budgetTypes = ["外聘專家學者鐘點費", "外聘講師鐘點費", "內聘講師鐘點費", "工作費", "材料費", "講義資料費", "印刷費", "外部場地租用費", "場地布置費", "器材租借費", "交通費", "保險費", "機關補充保費", "雜支"];
const budgetFields = [
  choice("經費項目", budgetTypes), field("品名／單位"), number("單價（元）"),
  number("數量", { step: "0.01" }), field("總價（元）", "product"),
  note("說明", "寫出講師姓名、使用的活動、計價依據或用途。"),
  number("核定計畫經費（元）", { review: true }), field("核定說明", "text", { review: true })
];
const budgetHeader = () => [field("申請單位"), field("計畫名稱"), ...duration(), number("計畫經費總額（元）"), number("向教育部申請補助金額（元）"), number("自籌款（元）"), yes("是否另向其他機關或民間團體申請補助")];
const funding = () => repeat("其他補助來源", [field("機關或團體"), field("補助項目"), number("金額（元）")], { table: true, item: "來源" });
const budgetSettings = () => [
  choice("補助方式", ["全額補助", "部分補助", "酌予補助"]),
  yes("是否為指定項目補助"), number("補助比率（%）", { max: 100, step: "0.01" }),
  choice("地方政府經費辦理方式", ["納入預算", "代收代付", "非屬地方政府"]),
  choice("餘款繳回方式", ["繳回", "依核撥結報作業要點辦理"]),
  field("彈性經費額度", "text", { hint: "原表註記為無彈性經費。" })
];
const topicLines = [
  "養生保健｜身體律動、平衡訓練、高齡營養、睡眠品質與情緒管理。",
  "家庭與人際關係｜社會互動、家人關係、代間互動與性別平等。",
  "老年生活規劃與生命意義｜退休規劃、生命繪本、生命回顧與志願服務。",
  "生活新知與社會發展｜手機應用、防災、媒體素養、預防詐騙與居家安全。",
  "環保與人文｜環境永續、垃圾減量、文化傳承、認識社區與社區參與。",
  "休閒生活與興趣｜繪畫、攝影、園藝、語文、手作與烹飪。"
];
const feeLines = [
  "外聘專家學者每節最高 2,000 元，外聘講師每節 1,200 元；原表要求檢附適用的資格證明。",
  "內聘講師每節 800 元，適用於團內帶領人、幹部或學員。原表說明，具有大專校院助理教授以上證明的內聘人員，可適用外聘講師標準。",
  "50 分鐘為 1 節；滿 25 分鐘、未滿 50 分鐘以半節計，未滿 25 分鐘不計且不得累計。每次運作最高核定 3 節。",
  "原表以團內成員授課為主，外聘授課時數原則不超過總時數 25%。"
];
const sections = [
  section("1", "籌組及運作自主學習團體申請表", "12", "先說明團體要服務誰、由誰帶領，以及想達成什麼。", [
    block("團體基本資料", [groupName(), field("執行團體地址"), yes("同地點同時段是否辦理其他高齡相關活動"), field("其他活動名稱"), date("成立日期"), field("預期主要活動場所")]),
    block("帶領人", [field("帶領人姓名"), ...contacts(), field("帶領人證明文件名稱")]),
    block("協同帶領人", [field("協同帶領人姓名"), ...contacts(), field("樂齡教育專業人員培訓資格")]),
    block("聯合提案與核心成員", [yes("是否申請聯合提案"), field("聯合提案團體名稱"), field("聯合提案人"), field("文書"), field("出納"), field("其他庶務工作者")], "聯合提案情境請接續練習附件 5。"),
    block("參與學員與招募", [number("學員總人數"), ...["中低收入戶", "原住民族", "新住民", "身心障礙", "高高齡者"].map(label => number(label + "人數")), field("離島地區"), field("偏遠地區"), field("招募文宣／籌組資料名稱")]),
    block("辦理經驗與宗旨", [yes("往年是否有辦理自主學習團體"), field("往年辦理期程"), note("團體宗旨", "簡述成立目的與預期成效。"), field("章程／組織資料名稱"), signature("帶領人"), date("填表日期")], "有往年辦理經驗的情境可接續練習附件 1-2。")
  ], "團體申請表"),
  section("1-1", "學員名冊", "13", "用虛構資料練習建置名冊。", [
    repeat("學員名冊", [field("姓名"), number("年齡"), field("性別"), field("聯絡方式"), yes("曾參與本帶領人的團體"), field("身分類別代號")], { count: 15, table: true, item: "學員" }),
    ref("身分類別代號", ["1 中低收入戶、2 原住民族、3 新住民、4 身心障礙者、5 高高齡者（80 歲以上）。", "原表提醒應避免招收其他同類型補助場域之學員。"])
  ]),
  section("1-2", "最近一次計畫執行成效表", "14", "假設團體曾辦理計畫，練習整理過去的執行成效。", [
    repeat("計畫執行紀錄", [groupName(), ...duration(), number("參與團體總人數"), choice("學習週次", ["12 週", "13 週", "14 週", "15 週", "16 週"]), field("學習主題名稱"), topic(), yes("計畫是否提前終止"), note("終止原因"), note("團體的特色與影響")], { item: "計畫", guide: "原表註明，同一年度有兩個計畫時，分別填寫一份。" })
  ], "前次執行成效"),
  section("2", "申請活動規劃表", "15", "用一頁規劃摘要交代主題、活動、分工與成果。", [
    block("", [groupName(), topic(), field("本計畫學習主題名稱"), note("活動目的", "把學員需求與想達到的改變連起來。"), note("組織與分工"), note("活動設計", "說明各次主題、進行方式、時間及地點，細節可接續附件 3-1。"), yes("有無融入政策性宣導議題"), field("融入議題名稱"), number("融入次數"), number("參與人數"), number("學習總時數（小時）", { step: "0.5" }), note("資源結合"), note("活動預期成果", "寫出可觀察的成果，以及如何判斷是否達成。"), field("連絡電話"), field("傳真"), field("E-mail"), signature("帶領人"), signature("協同帶領人")])
  ], "活動規劃表"),
  section("3", "運作規劃書", "16", "把活動摘要寫成完整計畫。先分析需求，再交代方案如何執行。", [
    block("團體與需求", [field("壹、團體名稱"), note("貳、情境分析", "描述目標學員、社區背景、學習需求與可用資源。"), note("參、團體運作的緣起", "為何要組團？成員如何聚在一起？"), note("肆、團體運作的目的"), note("伍、團體運作的架構", "說明內部分工及外部資源如何連結。")]),
    block("陸、團體運作的內容", [field("學習主題"), topic(), number("學員總數"), number("男性學員數"), number("女性學員數"), number("特殊身分人數"), number("首次參與人數"), ...duration(), field("每週運作時間"), note("運作地點、設備與設施"), note("活動設計與時間分配", "逐次安排請填附件 3-1。")]),
    block("執行與評估", [note("柒、人力規劃"), note("捌、行銷方式"), note("玖、經費申請摘要", "經費項目及各筆金額請填附件 4。"), note("拾、執行進度"), note("拾壹、預期效益｜認知"), note("拾壹、預期效益｜情意"), note("拾壹、預期效益｜技能"), note("拾貳、相關附件")])
  ]),
  section("3-1", "活動設計表", "17", "把主題拆成 16 次相互連貫的活動。", [
    block("", [field("學習主題名稱")]),
    repeat("逐次活動", activityFields(), { count: 16, item: "活動", compact: true, keyField: 1 }),
    ref("時間分配與原表範例", ["每次活動合計 180 分鐘，主題學習原則至少 120 分鐘，融入活動最多 60 分鐘。", "政策性宣導至少融入總次數的三分之一。", "原表以健康飲食為例，安排認識彼此 10 分鐘、公約 20 分鐘、交通安全 30 分鐘、健康飲食 120 分鐘，並逐項對應設計理念。"])
  ]),
  section("4", "經費申請表", "18–19", "練習把計畫所需資源換算成經費，並分列補助與自籌款。", [
    block("簡表", budgetHeader()), funding(),
    block("補助金額與簽章", [number("業務費申請金額（元）"), number("申請合計（元）"), note("業務費支用說明"), number("核定計畫金額（元）", { review: true }), number("核定補助金額（元）", { review: true }), number("核定計畫金額合計（元）", { review: true }), number("核定補助金額合計（元）", { review: true }), field("教育部承辦人", "text", { review: true }), field("教育部單位主管", "text", { review: true }), signature("團體負責人")]),
    block("補助方式與餘款", budgetSettings())
  ]),
  section("4-detail", "詳細經費規劃表", "20–21", "逐筆填入單價與數量，網頁會試算各筆小計及合計。", [
    block("計畫資料", budgetHeader()), funding(),
    repeat("經費明細", budgetFields, { item: "經費", table: true, budget: true }),
    block("補助方式與餘款", budgetSettings()),
    ref("原表編列提醒", ["材料費按品項拆列，合計上限 15,000 元；外部場地租用上限 10,000 元、場地布置 2,000 元、器材租借 4,000 元。", "工作費總時數不超過 55 小時，以整數時數編列。機關補充保費依原表為鐘點費與工作費合計之 2.11%。", "原表列有講義、印刷、交通、保險與雜支等支用說明，可由目錄下方查閱。"])
  ]),
  section("5", "聯合提案切結書", "22", "以兩位帶領人共同提案的情境練習填寫。", [
    block("", [groupName(), field("帶領人姓名"), field("協同帶領人姓名"), signature("帶領人"), signature("協同帶領人"), date("具結日期")]),
    ref("切結內容摘要", ["兩位提案人共同討論及撰寫申請規劃書，自願提供資料供參考，無抄襲情形；執行地點、執行對象均無重複。完整切結文字請查閱原表。"])
  ], "聯合提案切結書"),
  section("6", "學習主題類別", "23", "六類學習主題與舉例，可搭配附件 2、3、3-1 使用。", [
    ref("六類學習主題", topicLines),
    block("選題練習", [topic(), field("擬定的學習主題"), note("這個主題如何回應學員的需求？")])
  ]),
  section("7", "講師鐘點費說明", "24", "搭配詳細經費規劃表查閱鐘點費標準。", [
    ref("鐘點費支給標準及注意事項", feeLines),
    block("鐘點費練習", [choice("講師類型", budgetTypes.slice(0, 3)), number("授課分鐘數"), note("試算說明", "寫出節數、每節費用及計算結果。")])
  ]),
  section("8", "成果報告", "25–26", "完成成果報告封面，再填寫附件 8-1 至 8-4。", [
    block("成果報告封面", [field("縣市"), field("帶領人"), groupName()]),
    ref("成果報告目次", ["壹、成果報告表（8-1）", "貳、活動設計表（8-2）", "參、簽到表（8-3）", "肆、實施表（8-4）"])
  ], "成果報告封面"),
  section("8-1", "成果報告表", "27–28", "假設計畫已執行，練習用人數、觀察與學員回饋整理成果。", [
    block("團體資料", [groupName(), field("團體運作地點"), field("帶領人姓名"), number("補助總金額（元）"), choice("帶領人年齡", ["55 歲以下", "56–64 歲", "65 歲以上"]), choice("帶領人職業", ["軍公教", "民間公司在職人員", "退休人員", "自由業", "家管", "其他"]), choice("帶領人最高學歷", ["國小", "國中", "高中（職）", "大學（專）", "碩士", "博士"]), topic(), ...duration(), number("男性核心幹部"), number("女性核心幹部")]),
    block("學員人數", [...participantCounts("第一次參與｜"), ...participantCounts("非第一次參與｜"), number("兩者合計參與總人數")]),
    block("成果與檢討", [note("團體的特色與優點"), note("檢討與建議"), note("團體的影響與幫助"), note("團隊成員滿意度及心得回饋"), note("其他"), signature("帶領人"), field("聯絡電話"), date("填表日期")])
  ]),
  section("8-2", "成果報告用活動設計表", "29", "記錄實際辦理的活動內容與調整。", [
    block("", [field("學習主題名稱")]), repeat("逐次活動", activityFields(), { count: 16, item: "活動", compact: true, keyField: 1 })
  ], "成果活動設計"),
  section("8-3", "簽到表", "30–33", "共 16 次活動，每四次一張簽到表。以虛構簽名練習。", [
    block("", [groupName()]),
    ...Array.from({ length: 4 }, (_, group) => {
      const sessions = Array.from({ length: 4 }, (_, index) => group * 4 + index + 1);
      return [
        block("第 " + sessions[0] + " 至 " + sessions[3] + " 次日期", sessions.map(index => date("第 " + index + " 次日期"))),
        repeat("第 " + sessions[0] + " 至 " + sessions[3] + " 次簽到", [field("姓名"), ...sessions.map(index => field("第 " + index + " 次簽名")), field("備註")], { count: 16, table: true, item: "學員" })
      ];
    }).flat()
  ]),
  section("8-4", "團體運作實施表", "34", "依原表每兩週記錄一次，可加入課堂示意照片及說明。", [
    block("", [groupName()]),
    repeat("每兩週實施紀錄", [
      number("第一場｜運作次數"), date("第一場｜日期"), number("第二場｜運作次數"), date("第二場｜日期"),
      field("團體執行地點"), note("活動主題及重點"), note("融入政策議題"),
      note("帶領活動的心得、感想或建議", "可從學習成效、過程變化與心情三方面記錄。"),
      field("照片一", "photo"), field("照片二", "photo"), note("照片一說明"), note("照片二說明")
    ], { item: "紀錄" })
  ], "實施表"),
  section("9", "收據格式", "35", "以虛構資料練習填寫支領費用。", [
    block("給付資訊", [date("收據日期"), field("發給單位"), field("費用名稱"), field("日期時間"), field("地點"), number("單價（元）"), number("數量", { step: "0.01" }), field("計量單位（時數、字數或件數）"), number("新臺幣金額（元）"), field("新臺幣大寫金額")]),
    block("領款資訊", [field("服務單位"), signature("領款人"), field("戶籍地址"), field("身分證字號（虛構）"), field("郵局局號（虛構）"), field("郵局帳號（虛構）"), field("匯款銀行與分行"), field("銀行帳號（虛構）")])
  ], "收據"),
  section("10", "計畫終止申請表", "36", "練習用具體事實說明計畫無法繼續執行的原因。", [
    block("", [date("申請日期"), field("帶領人名稱"), field("核定補助團體名稱"), field("聯絡人姓名"), field("聯絡人電話"), ...duration(), date("申請終止時間"), note("申請計畫終止之具體事由"), signature("帶領人")])
  ], "終止申請"),
  section("11", "公職人員及關係人身分關係揭露表", "37–40", "以假設案例練習判斷需要填寫的欄位。", [
    block("事前揭露基本資料", [field("參與補助案件名稱"), field("案號"), yes("申請人是否屬公職人員或其關係人")], "依原表，選否可略過表 1 及表 2，接續練習簽名及日期。"),
    block("表 1｜本案補助對象", [choice("補助對象身分", ["公職人員", "公職人員之關係人"]), field("公職人員姓名"), field("服務機關團體"), field("職稱")], "補助對象為公職人員之關係人時，接續表 2。"),
    block("表 2｜公職人員與關係人資料", [field("公職人員姓名"), field("服務機關團體"), field("職稱"), field("關係人（自然人）姓名"), field("關係事業／法人／團體名稱"), field("統一編號（虛構）"), field("代表人或管理人姓名")]),
    block("表 2｜身分關係", [
      choice("關係類型", ["第 1 款｜配偶或共同生活之家屬", "第 2 款｜二親等以內親屬", "第 3 款｜信託財產受託人", "第 4 款｜事業或團體任職關係", "第 5 款｜機要人員", "第 6 款｜民意代表助理"]),
      field("第 2 款｜稱謂"), field("第 3 款｜受託人名稱"),
      choice("第 4 款 a｜關係人類別", ["營利事業", "非營利法人", "非法人團體"]),
      choice("第 4 款 b｜擔任職務者", ["公職人員本人", "配偶或共同生活之家屬", "二親等以內親屬"]),
      field("第 4 款 b｜親屬稱謂"), field("第 4 款 b｜姓名"),
      choice("第 4 款 c｜職務名稱", ["負責人", "董事", "獨立董事", "監察人", "經理人", "相類似職務"]),
      field("第 4 款 c｜相類似職務名稱"), field("第 5 款｜機要人員服務機關"), field("第 5 款｜職稱"), field("第 6 款｜助理服務機關"), field("第 6 款｜職稱")
    ]),
    block("備註及簽章", [note("備註"), signature("填表人"), signature("事業法人團體"), signature("負責人"), date("填表日期")]),
    ref("原表相關說明", ["原表第 37–38 頁說明公職人員及其關係人的範圍，第 39 頁列填表說明，第 40 頁收錄相關法條節錄。可查閱原始附件 PDF。"])
  ], "身分關係揭露表")
];

const byId = id => document.getElementById(id);
const element = (tag, className, content) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
};
const storageKey = "high-age-learning-plan-115-v1";
const emptyDraft = () => ({ values: {}, rows: {} });
let draft = emptyDraft();
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved?.values && saved?.rows) draft = saved;
} catch {
  byId("save-state").textContent = "此瀏覽器無法讀取草稿，請先另存 PDF";
}
const currentSection = () => sections.find(item => "#" + item.id === location.hash) ?? sections[0];
const blockKey = (item, index) => item.id + "/" + index;
const fieldKey = (key, row, column) => key + "/" + row + "/" + column;
const initialRows = count => Array.from({ length: count ?? 1 }, (_, index) => index + 1);
const rowsFor = (key, group) => group.repeat ? draft.rows[key] ?? initialRows(group.count) : [1];
const valueAt = (key, row, column) => draft.values[fieldKey(key, row, column)] ?? "";
const formatMoney = number => Number(number.toFixed(2)).toString();

function readValue(key, row, column, group) {
  const spec = group.fields[column];
  if (spec.type === "product") {
    const [price, quantity] = [2, 3].map(index => valueAt(key, row, index));
    return price !== "" && quantity !== "" && Number.isFinite(Number(price) * Number(quantity))
      ? formatMoney(Number(price) * Number(quantity)) : "";
  }
  return valueAt(key, row, column);
}

function saveDraft() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(draft));
    byId("save-state").textContent = "草稿已儲存在這個瀏覽器";
  } catch {
    byId("save-state").textContent = "瀏覽器儲存失敗，請先另存 PDF";
  }
  updateProgress();
}

function hasValues(item) {
  return Object.entries(draft.values).some(([key, value]) => key.startsWith(item.id + "/") && value.trim() !== "");
}

function updateProgress() {
  let started = 0;
  for (const item of sections) {
    const filled = hasValues(item);
    byId("done-" + item.id).textContent = filled ? "✓" : "";
    if (filled) started++;
  }
  byId("progress").max = sections.length;
  byId("progress").value = started;
  byId("progress-count").textContent = started + " / " + sections.length + " 已開始";
}

function createMenu() {
  const menu = byId("menu");
  const groupLabels = { "1": "計畫申請", "6": "編寫參考", "8": "成果與行政表件" };
  for (const item of sections) {
    if (groupLabels[item.id]) menu.append(element("p", "nav-group", groupLabels[item.id]));
    const link = element("a", "nav-item");
    link.href = "#" + item.id;
    const status = element("span");
    status.id = "done-" + item.id;
    status.setAttribute("aria-hidden", "true");
    link.append(element("span", "", item.id.replace("-detail", " 明細")), element("span", "", item.short), status);
    menu.append(link);
  }
}

function updateValue(key, value) {
  if (value === "") delete draft.values[key];
  else draft.values[key] = value;
  saveDraft();
}

function imageFrom(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      try {
        const ratio = Math.min(1, 1000 / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.naturalWidth * ratio));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * ratio));
        const context = canvas.getContext("2d");
        context.fillStyle = "white";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.76));
      } catch (error) {
        reject(error);
      }
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("無法讀取照片"));
    };
    image.src = url;
  });
}

function displayPhoto(value, label) {
  const photo = element("img", "photo");
  photo.alt = label;
  if (/^data:image\/jpeg;base64,/.test(value)) photo.src = value;
  else photo.hidden = true;
  return photo;
}

function photoField(wrapper, spec, key, value) {
  const input = element("input");
  input.type = "file";
  input.accept = "image/*";
  input.setAttribute("aria-label", spec.label);
  const photo = displayPhoto(value, spec.label);
  const remove = element("button", "", "移除" + spec.label);
  remove.type = "button";
  remove.hidden = photo.hidden;
  const status = element("small");
  status.setAttribute("role", "status");
  let version = 0;
  input.addEventListener("change", async () => {
    const file = input.files[0];
    if (!file) return;
    const selection = ++version;
    status.textContent = "";
    try {
      const url = await imageFrom(file);
      if (selection !== version || !wrapper.isConnected) return;
      updateValue(key, url);
      photo.src = url;
      photo.hidden = remove.hidden = false;
    } catch {
      if (selection === version) status.textContent = "照片讀取失敗，請試用 JPG 或 PNG。";
    } finally {
      if (selection === version) input.value = "";
    }
  });
  remove.addEventListener("click", () => {
    version++;
    input.value = "";
    photo.removeAttribute("src");
    photo.hidden = remove.hidden = true;
    updateValue(key, "");
    input.focus();
  });
  wrapper.append(input, photo, remove, status);
}

function createField(key, row, column, group, onChange) {
  const spec = group.fields[column];
  const controlKey = fieldKey(key, row, column);
  const wrapper = element(spec.type === "photo" ? "div" : "label", "field");
  if (spec.type === "textarea") wrapper.classList.add("full");
  const title = spec.review ? spec.label + "（審查角色）" : spec.label;
  wrapper.append(element("span", "", title));
  if (spec.hint) wrapper.append(element("small", "", spec.hint));
  const value = readValue(key, row, column, group);
  if (spec.type === "photo") {
    photoField(wrapper, spec, controlKey, value);
    return wrapper;
  }
  const tag = { textarea: "textarea", select: "select", product: "output" }[spec.type] ?? "input";
  const control = element(tag);
  if (tag === "input") control.type = spec.type;
  if (tag === "select") {
    control.add(new Option("請選擇", ""));
    for (const option of spec.values) control.add(new Option(option, option));
  }
  if (spec.type === "number") {
    control.min = "0";
    control.step = spec.step ?? "1";
    if (spec.max) control.max = spec.max;
  }
  if (tag === "output") control.dataset.product = "";
  control.value = value;
  control.name = controlKey;
  if (tag !== "output") control.addEventListener("input", () => {
    updateValue(controlKey, control.value);
    onChange?.();
  });
  wrapper.append(control);
  return wrapper;
}

function rowHasValues(key, row, group) {
  return group.fields.some((_, index) => valueAt(key, row, index).trim() !== "");
}

function budgetTotal(key, group) {
  const total = rowsFor(key, group).reduce((sum, row) => sum + Number(readValue(key, row, 4, group)), 0);
  return "明細合計（元） " + formatMoney(total);
}

function createRepeat(key, group) {
  const container = element("div", "repeat");
  const records = element("div");
  const add = element("button", "", "＋ 新增" + group.item);
  const total = element("p", "guidance");
  add.type = "button";
  const updateTotal = () => {
    if (group.budget) total.textContent = budgetTotal(key, group);
  };

  function addRecord(row, index, open) {
    const record = element("details", "record");
    record.open = open;
    const summary = element("summary");
    const body = element("div", "record-body");
    const fields = element("div", "fields");
    const remove = element("button", "", "移除此筆" + group.item);
    remove.type = "button";

    function updateRecord() {
      const value = valueAt(key, row, group.keyField ?? 0).trim();
      summary.textContent = "第 " + (index + 1) + " 筆" + group.item + (value ? " · " + value : "");
      if (group.budget) {
        fields.querySelector("[data-product]").value = readValue(key, row, 4, group);
        updateTotal();
      }
    }
    group.fields.forEach((_, column) => fields.append(createField(key, row, column, group, updateRecord)));
    remove.addEventListener("click", () => {
      if (rowHasValues(key, row, group) && !window.confirm("移除這筆已填寫的" + group.item + "？")) return;
      draft.rows[key] = rowsFor(key, group).filter(id => id !== row);
      group.fields.forEach((_, column) => delete draft.values[fieldKey(key, row, column)]);
      saveDraft();
      drawRecords();
      add.focus();
    });
    body.append(fields, remove);
    record.append(summary, body);
    records.append(record);
    updateRecord();
    return record;
  }

  function drawRecords() {
    records.replaceChildren();
    rowsFor(key, group).forEach((row, index) => addRecord(row, index, index === 0));
    updateTotal();
  }
  add.addEventListener("click", () => {
    const rows = rowsFor(key, group);
    const row = Math.max(0, ...rows) + 1;
    draft.rows[key] = [...rows, row];
    saveDraft();
    const record = addRecord(row, rows.length, true);
    record.querySelector("input, select, textarea")?.focus();
  });
  drawRecords();
  container.append(records, add);
  if (group.budget) container.append(total);
  return container;
}

function originalLink(item) {
  const anchor = element("a", "", "原表第 " + item.pages + " 頁 ↗");
  anchor.href = "appendices.pdf#page=" + (Number(item.pages.split("–")[0]) - 11);
  anchor.target = "_blank";
  anchor.rel = "noopener";
  return anchor;
}

function showSection(moveFocus = false) {
  const item = currentSection();
  const sheet = element("section", "sheet");
  const header = element("header", "sheet-head");
  const tag = element("p", "sheet-tag", item.id === "4-detail" ? "附件 4・經費明細" : "附件 " + item.id);
  const heading = element("h2", "", item.name);
  heading.tabIndex = -1;
  const intro = element("p", "", item.intro + " ");
  intro.append(originalLink(item));
  header.append(tag, heading, intro);
  sheet.append(header);

  item.blocks.forEach((group, index) => {
    const key = blockKey(item, index);
    if (group.lines) {
      const reference = element("details", "reference");
      reference.open = true;
      const list = element("ul");
      group.lines.forEach(line => list.append(element("li", "", line)));
      reference.append(element("summary", "", group.title), list);
      sheet.append(reference);
      return;
    }
    const container = element("div", "block");
    if (group.title) container.append(element("h3", "", group.title));
    if (group.guide) container.append(element("p", "guidance", group.guide));
    if (group.repeat) container.append(createRepeat(key, group));
    else {
      const fields = element("div", "fields");
      group.fields.forEach((_, column) => fields.append(createField(key, 1, column, group)));
      container.append(fields);
    }
    sheet.append(container);
  });

  byId("forms").replaceChildren(sheet);
  const index = sections.indexOf(item);
  byId("previous").disabled = index === 0;
  byId("next").disabled = index === sections.length - 1;
  for (const link of byId("menu").querySelectorAll("a")) {
    if (link.hash === "#" + item.id) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  if (moveFocus) {
    const nav = byId("menu");
    const selected = nav.querySelector("[aria-current]");
    if (nav.scrollWidth > nav.clientWidth) nav.scrollLeft = selected.offsetLeft - nav.offsetLeft;
    heading.focus({ preventScroll: true });
    sheet.scrollIntoView({ block: "start" });
  }
}

function reportGrid(key, row, group) {
  const grid = element("div", "report-grid");
  if (group.fields.some(spec => spec.type === "textarea")) grid.classList.add("long");
  group.fields.forEach((spec, index) => {
    const value = readValue(key, row, index, group);
    const cell = element("div", "report-field");
    if (spec.type === "textarea") cell.classList.add("full");
    cell.append(element("strong", "", spec.review ? spec.label + "（審查）" : spec.label));
    if (spec.type === "photo" && value) cell.append(displayPhoto(value, spec.label));
    else cell.append(element("div", "report-value", value || "＿＿"));
    grid.append(cell);
  });
  return grid;
}

function reportTable(key, group, rows) {
  const table = element("table", "report-table");
  const head = table.createTHead().insertRow();
  for (const label of ["序", ...group.fields.map(spec => spec.review ? spec.label + "（審查）" : spec.label)]) {
    const cell = element("th", "", label);
    cell.scope = "col";
    head.append(cell);
  }
  const body = table.createTBody();
  rows.forEach((row, index) => {
    const tr = body.insertRow();
    tr.insertCell().textContent = index + 1;
    group.fields.forEach((_, column) => {
      tr.insertCell().textContent = readValue(key, row, column, group);
    });
  });
  return table;
}

function buildReport(target, scope) {
  const included = scope === "all" ? sections : scope === "started" ? sections.filter(hasValues) : [currentSection()];
  target.replaceChildren();
  if (!included.length) {
    target.append(element("p", "", "目前沒有已填寫的附件。"));
    return false;
  }
  for (const item of included) {
    const article = element("article", "report-section");
    const head = element("header");
    head.append(
      element("small", "", "115 年高齡自主學習團體計畫・課堂練習"),
      element("h2", "", (item.id === "4-detail" ? "附件 4・" : "附件 " + item.id + "・") + item.name)
    );
    article.append(head);
    item.blocks.forEach((group, index) => {
      const key = blockKey(item, index);
      if (group.title) article.append(element("h3", "", group.title));
      if (group.guide) article.append(element("p", "report-note", group.guide));
      if (group.lines) {
        const list = element("ul", "report-note");
        group.lines.forEach(line => list.append(element("li", "", line)));
        article.append(list);
      } else if (group.table) {
        article.append(reportTable(key, group, rowsFor(key, group)));
        if (group.budget) article.append(element("p", "", budgetTotal(key, group)));
      } else if (group.repeat) {
        const rows = rowsFor(key, group);
        rows.forEach((row, index) => {
          if (group.compact && scope === "started" && !rowHasValues(key, row, group)) return;
          article.append(element("h4", "", "第 " + (index + 1) + " 筆" + group.item), reportGrid(key, row, group));
        });
      } else {
        article.append(reportGrid(key, 1, group));
      }
    });
    target.append(article);
  }
  return true;
}

const dialog = byId("export-dialog");
const scope = byId("scope");
let previewing = false;
let preparedPrint = false;

function refreshExport() {
  const preview = byId("preview-content");
  const hasContent = scope.value !== "started" || sections.some(hasValues);
  byId("print").disabled = !hasContent;
  preview.replaceChildren();
  if (previewing || !hasContent) buildReport(preview, scope.value);
}

function openExport(preview) {
  previewing = preview;
  scope.value = "current";
  byId("dialog-title").textContent = preview ? "預覽 PDF" : "另存 PDF";
  refreshExport();
  dialog.showModal();
}

createMenu();
updateProgress();
showSection();
window.addEventListener("hashchange", () => showSection(true));
byId("previous").addEventListener("click", () => {
  location.hash = sections[sections.indexOf(currentSection()) - 1].id;
});
byId("next").addEventListener("click", () => {
  location.hash = sections[sections.indexOf(currentSection()) + 1].id;
});
byId("preview").addEventListener("click", () => openExport(true));
byId("export").addEventListener("click", () => openExport(false));
scope.addEventListener("change", refreshExport);
byId("print").addEventListener("click", async () => {
  const target = byId("print-content");
  if (!buildReport(target, scope.value)) return;
  dialog.close();
  await Promise.allSettled([...target.querySelectorAll("img[src]")].map(img => img.decode()));
  preparedPrint = true;
  window.print();
});
window.addEventListener("beforeprint", () => {
  if (!preparedPrint) buildReport(byId("print-content"), dialog.open ? scope.value : "current");
});
window.addEventListener("afterprint", () => {
  preparedPrint = false;
  byId("print-content").replaceChildren();
});
