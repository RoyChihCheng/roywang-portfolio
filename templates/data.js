// Shared content for all template mockups (copied from ../index.html, Chinese version).
window.SITE = {
  name: "王智城", nameEn: "Roy Wang",
  title: "應用語言學實務研究者｜中英雙語教師",
  titleEn: "Applied Linguist · Bilingual Educator · Researcher",
  photo: "../images/profile.jpg",
  intro: "英國愛丁堡大學應用語言學碩士（Merit），專長語料庫語言學、社會語言學與二語習得。七年中英語教學經驗，橫跨企業多益、雅思與華語教學，並參與 EMI 課程研究；具 SSCI 期刊發表的研究訓練，並獨立開發 20+ 個 AI 語言教學工具。擅長以研究與數據為基礎設計課程，將語言學理論轉化為看得見成效的教學實踐與學習產品。",
  stats: [
    ["10,000+", "每月 AI 工具使用人數"], ["500+", "教導學生數"], ["20+", "語言教學軟體"],
    ["7 年", "教學經驗"], ["990", "TOEIC"], ["8.0", "IELTS"]
  ],
  philosophy: [
    "全心投入語言教學及研究的華語和英語老師。英語教學經驗七年，教學對象涵蓋國中到成人；內容從基礎文法到學術寫作到證照考試；除現場教學亦參與編撰題目、教學軟體 SaaS 設計、AI 融入語言教／學。教學注重互動及口說，並自編文法生詞整理教材。",
    "我希望將最適合學生的語言學理論與教學方法結合，為學生提供高效且有趣的學習體驗。今年於中央大學探索英文為授課語言（EMI）與問題導向學習（PBL）的結合；於臺灣師範大學研究 AI 融入語言教學以及電腦輔助語言教學（CALL）。"
  ],
  expertise: ["語料庫語言學", "電腦輔助語言教學 (CALL)", "社會語言學與語言意識形態", "二語語法對比與習得", "英文為授課語言 (EMI)"],
  strengths: [
    ["三棲稀缺組合", "7 年語言教學實務（累計 500+ 名學生）＋ 愛丁堡大學應用語言學碩士研究訓練（SSCI 期刊發表）＋ 20+ 個 AI 語言學習工具開發。"],
    ["把教學問題轉化為產品", "從學習者需求分析、課程與評量設計，到 AI 工具實作與雲端部署，具備端到端交付能力；工具每月服務 10,000+ 名學習者。"],
    ["量化驗證能力", "TOEIC 990、IELTS 8.0；能以 R 執行多層次模型（MLM）與變異數分析，用實證數據檢驗教學介入成效。"],
    ["中英雙軌、跨文化即戰力", "中文母語、英文 C2、西班牙文 A2；持教育部對外華語教學能力證書，曾赴西班牙交換。"],
    ["研究與實務並進", "SSCI 期刊論文 1 篇、國際研討會論文 4 篇、媒體評論 2 篇；研究直接回饋到課程設計與教材編寫。"]
  ],
  experience: [
    { date: "2025 – 今", org: "教育部教學實踐研究計畫", role: "外部諮詢專家",
      points: ["融入問題導向教學（PBL）於 EMI 課程「線性系統」，提升學生英語學術口說與自信。", "負責撰寫計畫之研究設計、文獻探討與研究分析。", "專案經費 NT$500,000（進行中）。"] },
    { date: "2025/06 – 2025/10", org: "台灣蒙地拿股份有限公司", role: "企業多益約聘教師",
      points: ["負責 3 個月、10 人班的多益商業英語衝刺課程（目標 700 分），學生成績平均進步約 120 分。", "為期 1 個月的口語課程，負責 8 人小班商務英語會話練習。"] },
    { date: "2025/04 – 今", org: "菁英語言教育中心 & 半熟語言所", role: "英語教師（正式）",
      points: ["線上／實體整合式英文課程，單場線上最多 80 人、實體 30 人同步；自編整合式教材。", "授課：進階文法、雅思寫作 & 閱讀、多益文法、進階閱讀、新聞英文。"] },
    { date: "2025/04 – 今", org: "國立臺灣師範大學", role: "酷英平台碩士級專任助理", tag: "AI in Education",
      points: ["設計、建置與維護國教署酷英（CoolEnglish）大專部課程，並編輯教材。", "撰寫研究計畫與論文。", "端到端蒐集學習軟體用戶回饋，迭代 20+ 個 AI 語言教學工具，每月服務 10,000+ 名學習者。"] },
    { date: "2025/03 – 今", org: "TKB Taiwan Knowledge Bank", role: "洋碩美語正式教師",
      points: ["1v1–1v5 英語口說課程；針對學生需求設計證照家教課程。"] },
    { date: "2022/08 – 2023/08", org: "中央大學文學院", role: "網路語言研究助理",
      points: ["收集並建立網路流行語語料，分析其語意演變與跨語文化風格展演。"] },
    { date: "2022 – 2024", org: "中央大學語言中心", role: "華語教師／助教（Project Go）",
      points: ["暑期日本學生華語密集課；依學習者母語背景調整講解方式。"] },
    { date: "2021/11 – 2023/08", org: "逗點教室 & 向品私人補習班", role: "英語教師",
      points: ["國高中一對一／團班課程；批改模擬考作文並提供具體修改回饋。"] }
  ],
  education: [
    { date: "2023/09 – 2024/08", org: "The University of Edinburgh, UK", role: "應用語言學碩士 MSc Applied Linguistics",
      points: ["畢業等級：優良（Merit）", "論文：台灣 2030 雙語政策的語言意識形態研究（獲高度評價畢業論文獎）", "專修：語料庫輔助論述分析、社會語言學、二語習得"] },
    { date: "2022/09 – 2023/02", org: "La Universidad de Deusto, Spain", role: "現代語言學位交換",
      points: ["西班牙語言與文化研習；西班牙文 A2"] },
    { date: "2019/09 – 2023/06", org: "國立中央大學", role: "英美語文學系學士",
      points: ["GPA 4.25/4.3（全系第一畢業；書卷獎 ×6）", "雙專長：華語文教學學分學程（教育部對外華語教學能力證書）", "斐陶斐榮譽學會會員（Phi Tau Phi）"] }
  ],
  tools: [
    { name: "CoolTutor AI", img: "../images/cooltutor-ai-demo.png", url: "https://cooltutor-ai-j75ecywwya-de.a.run.app", desc: "面向英語學習者的 AI 家教工具，支援語法說明、學習引導與互動練習。", tags: ["AI Tutor", "Interactive Feedback"] },
    { name: "Qgen AI", img: "../images/qgen-ai-demo.png", url: "https://qgenai-v3-j75ecywwya-de.a.run.app", desc: "協助教師從閱讀文本快速生成題目、選項與教學活動，降低備課負擔。", tags: ["Question Generation", "Assessment"] },
    { name: "ESL Material Studio", img: "../images/esl-material-studio-demo.png", url: "https://esl-material-studio-j75ecywwya-de.a.run.app", desc: "AI 教材產生器，可由檔案或主題生成課堂講義、練習活動與教師可編輯素材。", tags: ["Material Design", "Lesson Planning"] },
    { name: "Essay Marking", img: "../images/essay-marking-demo.png", url: "https://essay-marking-j75ecywwya-de.a.run.app", desc: "支援手寫作文、PDF、Word 與直接輸入，提供 AI 作文診斷與中英雙語回饋。", tags: ["Writing Feedback", "Bilingual Comments"] },
    { name: "TTS Gemini Studio", img: "../images/tts-gemini-studio-demo.png", url: "https://tts-gemini-studio-j75ecywwya-de.a.run.app", desc: "使用 Gemini Flash TTS 生成英語語音，支援多種聲線、客製化語音與對話生成。", tags: ["Text-to-Speech", "Listening"] },
    { name: "LexiCollocate", img: "../images/lexicollocate-demo.png", url: "https://lexicollocate-j75ecywwya-de.a.run.app", desc: "學術詞彙與搭配詞查詢工具，協助學習者探索詞彙用法與寫作搭配。", tags: ["Collocation", "Corpus-informed"] }
  ],
  paper: { cite: "Liang, M.-Y., Wang, C.-C., & Lee, S. (2026). Styles and stereotypes: English and translingual practices in the neoliberal era.", journal: "Applied Linguistics Review", url: "https://doi.org/10.1515/applirev-2024-0193" },
  talks: [
    ["Language Ideologies toward Taiwan's 2030 Bilingual Policy: Online Perception and Realities on the Ground", "Bilingual Matters Symposium 2025, University of Edinburgh (Virtual)", "2025"],
    ["Japanese and English L1 Learners' Acquisition of Chinese Connective Device yinwei", "14th World Conference on Chinese Language Teaching, Taitung", "2024"],
    ["Jing-Jing Style: Playful Stylization and Translingual Politics in Digital Discourse", "EUROCALL 2024, Trnava, Slovakia (Virtual)", "2024"],
    ["The Indexicality of Deference: The Chinese Second Person Pronoun Nin", "7th ISCLD, Singapore", "2024"]
  ],
  media: [
    ["訪談：2030 雙語政策的理想目標，九位第一線教師眼中的骨感現實", "The News Lens 關鍵評論網", "2024", "https://www.thenewslens.com/article/205087"],
    ["【投書】怎樣講英文才對？談語言焦慮、語言歧視和語言自信", "獨立評論@天下", "2023", "https://opinion.cw.com.tw/blog/profile/52/article/14067"]
  ],
  awards: [["學海飛鷹獎學金（教育部）", "NT$96,000"], ["朱順一合勤獎學金", "NT$100,000"], ["書卷獎 ×6", "NT$30,000"]],
  skills: [["中文", "母語"], ["英文", "C2"], ["西班牙文", "A2"], ["R / 統計", "Advanced"], ["LancsBox / AntConc", "Advanced"], ["MLM / ANOVA", "Proficient"]],
  gallery: ["../images/Pic_2.jpg", "../images/Pic_6.jpg", "../images/Pic_7.jpg", "../images/Pic_3.jpg"],
  phone: "0966-726-858", email: "c.wanglanguage@outlook.com", email2: "roy.chihchengwang@gmail.com"
};
// tiny helper: escape-free since all content above is trusted, hand-written text
window.h = (strings, ...vals) => strings.reduce((a, s, i) => a + s + (i < vals.length ? (Array.isArray(vals[i]) ? vals[i].join("") : vals[i]) : ""), "");
