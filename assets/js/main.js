/* ─── YouTube Technical Knowledge Videos ─── */
const knowledgeVideos = [
  /* ── Neware 系統操作 ── */
  {
    id: "O3x8pn_M7To",
    category: "Neware 系統操作",
    title: "How to Use Neware Battery Testing System",
    desc: "完整介紹如何使用 Neware 電池測試系統對鋰電池進行充放電測試。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=O3x8pn_M7To"
  },
  {
    id: "8nkJdrmjuuI",
    category: "Neware 系統操作",
    title: "使用 Neware 測試單節鋰電池教學（中文）",
    desc: "中文示範如何以 Neware 系統對單節鋰電池進行充放電循環測試。",
    lang: "ZH",
    link: "https://www.youtube.com/watch?v=8nkJdrmjuuI"
  },
  {
    id: "2unOLq75K1k",
    category: "Neware 系統操作",
    title: "Neware BTS4000 循環壽命測試設定教學",
    desc: "逐步說明如何在 Neware BTS4000 上設定並執行電池循環壽命（Cycle Life）測試。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=2unOLq75K1k"
  },
  {
    id: "68fjHoWsV2M",
    category: "Neware 系統操作",
    title: "Neware BTS-6000 系統完整介紹",
    desc: "Neware BTS-6000 電池測試系統的功能架構、軟體介面與操作說明。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=68fjHoWsV2M"
  },
  {
    id: "S32FOMBnB6I",
    category: "Neware 系統操作",
    title: "NEWARE 電池測試系統全系列介紹",
    desc: "新威 Neware 全系列電池測試系統架構介紹，涵蓋主要功能與適用場景說明。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=S32FOMBnB6I"
  },
  {
    id: "-4vzQNn_5ew",
    category: "Neware 系統操作",
    title: "Neware mA 小電流測試系統介紹",
    desc: "Neware 毫安電流電池測試系統介紹，精度 0.05%FS，適用扣式電池研發。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=-4vzQNn_5ew"
  },

  /* ── 化成分容製程 ── */
  {
    id: "XMaLPU4ezg4",
    category: "化成分容製程",
    title: "方形鋰電池化成與分容整體解決方案",
    desc: "方形鋰電池化成、老化與分容測試的完整製程方案介紹，能效較業界標準提升 15%。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=XMaLPU4ezg4"
  },
  {
    id: "SC3cAX_kEiA",
    category: "化成分容製程",
    title: "鋰電池化成分容設備製程示範",
    desc: "鋰電池製造化成與容量分容設備的功能與主要製程步驟說明。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=SC3cAX_kEiA"
  },
  {
    id: "oJSEUIL8BS0",
    category: "化成分容製程",
    title: "鋰電池電芯容量測試與分容系統",
    desc: "電芯容量測試與分容系統架構介紹，適用產線品管與研發評估。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=oJSEUIL8BS0"
  },

  /* ── LFP / NCM / 固態電池 ── */
  {
    id: "Xr9nXFAQGNw",
    category: "LFP · NCM · 固態電池",
    title: "LFP vs NMC Batteries: The Truth About EV Tech in 2025",
    desc: "深度比較 LFP（磷酸鋰鐵）與 NMC（鎳錳鈷）電池的能量密度、壽命、安全性與成本差異，以 2025 電動車市場為背景。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=Xr9nXFAQGNw"
  },
  {
    id: "4v892XDMjUs",
    category: "LFP · NCM · 固態電池",
    title: "LFP or NCM? The EV Battery Choice That Changes Everything",
    desc: "分析 LFP 與 NCM 電池在應用場景、充電速度、低溫性能與循環壽命上的關鍵差異。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=4v892XDMjUs"
  },
  {
    id: "UX1Y_Tzoj88",
    category: "LFP · NCM · 固態電池",
    title: "Solid-State Batteries in 2025: Finally Real, or Still Just Hype?",
    desc: "2025 年固態電池最新進展：技術路線（聚合物、氧化物、硫化物）、量產挑戰與商業化時程分析。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=UX1Y_Tzoj88"
  },
  {
    id: "nKN3lSkEmuc",
    category: "LFP · NCM · 固態電池",
    title: "輝能固態鋰電池安全性試驗（ProLogium）",
    desc: "台灣輝能科技固態鋰電池安全測試：針刺、切割、撞擊、鹽水浸泡測試完整紀錄，與液態電解質電池比較。",
    lang: "ZH",
    link: "https://www.youtube.com/watch?v=nKN3lSkEmuc"
  },
  {
    id: "DjpoB7cpiiY",
    category: "LFP · NCM · 固態電池",
    title: "固態電池 vs 傳統鋰電池安全測試比較",
    desc: "固態電池與傳統液態電解質鋰電池的釘刺安全性對比測試，視覺化呈現固態電解質的安全優勢。",
    lang: "ZH",
    link: "https://www.youtube.com/watch?v=DjpoB7cpiiY"
  },
  {
    id: "LLJkiE5fUgw",
    category: "LFP · NCM · 固態電池",
    title: "LFP vs NMC Battery Chemistry for EVs",
    desc: "從電動車市場角度詳細分析 LFP 與 NMC 電池化學的技術差異、充電行為與長期使用表現。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=LLJkiE5fUgw"
  },

  /* ── 電極材料與學術研究 ── */
  {
    id: "j_rNjiIiBKE",
    category: "電極材料與研究",
    title: "Battery 101: The Fundamentals of How A Lithium-Ion Battery Works",
    desc: "從基礎原理講解鋰離子電池運作機制：正極、負極、電解質、SEI 膜與充放電過程。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=j_rNjiIiBKE"
  },
  {
    id: "nm9M0srCbnw",
    category: "電極材料與研究",
    title: "What's Inside a Lithium-Ion Battery? Cathode Materials Explained",
    desc: "深入解析鋰電池正極材料：NMC → LFP 市場轉型背景、材料結構、能量密度與成本分析。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=nm9M0srCbnw"
  },
  {
    id: "tyIpPkmQQNI",
    category: "電極材料與研究",
    title: "High-performing Cathodes for Lithium-ion Batteries",
    desc: "NMC 正極材料性能提升研究：晶體結構、摻雜改性、表面塗層技術與下一代高性能正極方向。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=tyIpPkmQQNI"
  },
  {
    id: "2wB-L41ukbg",
    category: "電極材料與研究",
    title: "Cathode Selection for Lithium-ion Batteries",
    desc: "各類正極材料（LFP、NMC、NCA、LMFP）的選型比較：能量密度、安全性、成本與應用場景。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=2wB-L41ukbg"
  },
  {
    id: "ZPwzOqz9yik",
    category: "電極材料與研究",
    title: "EV Battery Breakthroughs: Cathode & Anode Material Choices",
    desc: "分析成本壓力如何重塑正負極材料選擇：矽基負極、LMFP、無負極結構等新興技術方向。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=ZPwzOqz9yik"
  },

  /* ── EIS 阻抗分析 ── */
  {
    id: "kexDd0kFAK8",
    category: "EIS 阻抗分析",
    title: "Introduction to Electrochemical Impedance Spectroscopy (EIS) for Battery Research",
    desc: "電化學阻抗譜（EIS）基礎入門：UCSB 材料博士課程，講解 Nyquist 圖、等效電路模型與電池應用。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=kexDd0kFAK8"
  },
  {
    id: "ZhdlK85p7rw",
    category: "EIS 阻抗分析",
    title: "Exploring EIS Mode in Battery Testing (2025)",
    desc: "電池測試中的 EIS 模式實作：阻抗頻譜採集、數據解讀與在電池表徵研究中的應用。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=ZhdlK85p7rw"
  },
  {
    id: "56ePojnC44c",
    category: "EIS 阻抗分析",
    title: "EIS for Lithium-Ion Cells | Decibels Lab",
    desc: "Decibels Lab 實驗室 EIS 測試示範：Hioki IM3590 阻抗分析儀在鋰電池 R&D 中的實際應用。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=56ePojnC44c"
  },
  {
    id: "lKd42kz-XhQ",
    category: "EIS 阻抗分析",
    title: "EIS Battery State-of-Health (SoH) Analysis",
    desc: "利用 EIS 量測電池健康狀態（SoH）：從阻抗變化追蹤老化機制，適用研發與壽命預測研究。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=lKd42kz-XhQ"
  },
  {
    id: "A_3Bj9LWA38",
    category: "EIS 阻抗分析",
    title: "Cyclic Voltammetry (CV) & Linear Sweep Voltammetry (LSV) Tutorial",
    desc: "使用電化學工作站操作循環伏安法（CV）與線性掃描伏安法（LSV）的基礎實作教學。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=A_3Bj9LWA38"
  },
  {
    id: "mNBskbkUSsk",
    category: "EIS 阻抗分析",
    title: "Electrochemistry Foundations for Next-Gen Batteries",
    desc: "Decibels Lab 免費認證課程：涵蓋電池研發所需電化學核心知識，包含熱力學、動力學與阻抗分析。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=mNBskbkUSsk"
  },
  {
    id: "pS2Ql8Bqm_g",
    category: "EIS 阻抗分析",
    title: "AC Impedance Analysis for Cell & Pack Level Battery Testing",
    desc: "電芯與 PACK 級交流阻抗分析實作，探討阻抗對電池效能衰退與老化診斷的應用。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=pS2Ql8Bqm_g"
  },

  /* ── 設備選型參考 ── */
  {
    id: "0yV6JyGgDQQ",
    category: "設備選型參考",
    title: "What Is a Battery Cycler? Battery Testing & Electrochemistry Basics",
    desc: "從電化學角度說明電池充放電測試機的原理、功能架構與選型重點，適合採購前參考。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=0yV6JyGgDQQ"
  },
  {
    id: "wevYW9aJ0_4",
    category: "設備選型參考",
    title: "Neware 電池測試機開箱實測",
    desc: "第一視角開箱 Neware 電池測試機，實際操作展示、測試精度驗證與使用心得。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=wevYW9aJ0_4"
  },

  /* ── 液流電池研究 ── */
  {
    id: "TSsqCazP1V0",
    category: "液流電池研究",
    title: "How a Vanadium Redox Flow Battery Works | Sumitomo Electric",
    desc: "住友電工動畫解說釩液流電池工作原理：正負極電解液、離子交換膜與充放電過程完整呈現。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=TSsqCazP1V0"
  },
  {
    id: "qQEbJQhADTU",
    category: "液流電池研究",
    title: "How Vanadium Redox Flow Battery (VRFB) Works",
    desc: "釩液流電池（VRFB）工作原理動畫：電解液循環、氧化還原反應與儲能機制詳解。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=qQEbJQhADTU"
  },
  {
    id: "A0uGst-Vnqg",
    category: "液流電池研究",
    title: "The Basics and Introduction to Vanadium Redox Flow Batteries",
    desc: "釩液流電池基礎入門：從電化學原理到系統架構，涵蓋材料選擇、電解液配方與研究應用場景。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=A0uGst-Vnqg"
  },
  {
    id: "O6qvs6NKM8o",
    category: "液流電池研究",
    title: "Why Vanadium Redox Flow Battery Technology Will Change EVERYTHING",
    desc: "深度分析釩液流電池為何成為大型儲能首選：壽命、安全性、可擴展性與 Lithium 電池的關鍵差異。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=O6qvs6NKM8o"
  },
  {
    id: "nWdoaT_zPGA",
    category: "液流電池研究",
    title: "Vanadium Redox Flow Battery VRFB Energy Storage in China",
    desc: "2024 年中國釩液流電池儲能發展現況與前景：GW 級項目案例、技術路線與市場趨勢分析。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=nWdoaT_zPGA"
  },
  {
    id: "xgZjmr8XMxg",
    category: "液流電池研究",
    title: "Vanadium Flow Batteries: The Future of Energy Storage",
    desc: "液流電池為何能支撐城市級儲能：長壽命（25 年+）、獨立功率/容量設計與電網調峰應用分析。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=xgZjmr8XMxg"
  },

  /* ── PEMFC 燃料電池 ── */
  {
    id: "_MsG9REFN3s",
    category: "PEMFC 燃料電池",
    title: "PEM Fuel Cell: How It Works",
    desc: "質子交換膜燃料電池（PEMFC）工作原理動畫：氫氣氧化、質子傳遞、電子迴路與水生成完整流程。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=_MsG9REFN3s"
  },
  {
    id: "C08x6ey06zI",
    category: "PEMFC 燃料電池",
    title: "PEM Fuel Cell Testing",
    desc: "PEMFC 測試實驗示範：極化曲線量測、功率密度分析與燃料電池性能表徵標準流程介紹。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=C08x6ey06zI"
  },
  {
    id: "RaQhGjeLL0Y",
    category: "PEMFC 燃料電池",
    title: "Membrane Electrode Assembly (MEA) Preparation and Testing",
    desc: "MEA 製備與測試完整流程：催化劑漿料塗布、熱壓組裝、電化學性能評估，適合研究人員參考。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=RaQhGjeLL0Y"
  },
  {
    id: "qkC7JI55yNA",
    category: "PEMFC 燃料電池",
    title: "Exploring Membrane Electrode Assemblies (MEAs) in PEM Devices",
    desc: "MEA 在燃料電池與電解槽中的核心角色：結構設計、界面優化與 MEA 評估方法系統性說明。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=qkC7JI55yNA"
  },
  {
    id: "xeHYUOcGGLk",
    category: "PEMFC 燃料電池",
    title: "PEMFC Stack Testing Procedures in EU Project StackTest",
    desc: "歐盟 StackTest 計畫標準化 PEMFC Stack 測試程序：耐久性試驗、老化評估與跨機構測試數據比較。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=xeHYUOcGGLk"
  },
  {
    id: "onk7-C2_HPE",
    category: "PEMFC 燃料電池",
    title: "Building a Mini Fuel Cell Test Bench (PEMFC) – The Test",
    desc: "自製 PEMFC 測試台第二集：完整測試過程記錄，包含氣體流量控制、數據採集與性能分析。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=onk7-C2_HPE"
  },

  /* ── 電解水制氫 ── */
  {
    id: "HFoDbOBS05U",
    category: "電解水制氫",
    title: "Green H2 Production: Alkaline (AEL) & AEM Electrolysis Compared",
    desc: "學術課程：系統比較鹼性電解水（AEL）與 AEM 電解水制氫原理、效率、成本與技術成熟度。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=HFoDbOBS05U"
  },
  {
    id: "KCeM8yFPA1I",
    category: "電解水制氫",
    title: "Green Hydrogen Using Anion Exchange Membrane (AEM) Electrolysis",
    desc: "AEM 電解水制氫完整介紹：陰離子交換膜工作原理、系統架構與綠氫生產應用場景。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=KCeM8yFPA1I"
  },
  {
    id: "f_IFJBmrnGk",
    category: "電解水制氫",
    title: "HYDGEN Electrolyzer: 3D Breakdown of Green Hydrogen Production",
    desc: "2025 年 AEM 電解槽 3D 動畫詳解：電極、膜材、流道設計與制氫系統整體架構視覺化呈現。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=f_IFJBmrnGk"
  },
  {
    id: "Zr_YOXh9l8c",
    category: "電解水制氫",
    title: "AEM Electrolysis Technology | Evonik",
    desc: "贏創（Evonik）AEM 電解技術介紹：膜材料研發、電解槽設計與綠氫生產效率提升方向。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=Zr_YOXh9l8c"
  },
  {
    id: "kMra3UMw5gk",
    category: "電解水制氫",
    title: "The AEM Flex 120 Electrolyser: Trial Green Hydrogen Production",
    desc: "Enapter AEM Flex 120 電解槽產品展示：快速安裝、彈性擴充與現場制氫應用示範。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=kMra3UMw5gk"
  },
  {
    id: "Hj557UUQx3E",
    category: "電解水制氫",
    title: "AEM Multi-Core Electrolysers: MW-Scale Green Hydrogen | Enapter",
    desc: "Enapter AEM Nexus MW 級電解槽技術解說：模組化架構如何實現百千瓦到兆瓦級綠氫制備。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=Hj557UUQx3E"
  },

  /* ── 離子交換膜 ── */
  {
    id: "AS7uxAgWw8s",
    category: "離子交換膜",
    title: "Advancing the Performance of Nafion™ Membranes | Chemours",
    desc: "科慕（Chemours）Nafion 膜性能提升研究：電導率、化學穩定性、薄膜化與燃料電池耐久性進展。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=AS7uxAgWw8s"
  },
  {
    id: "gsCPm15eBt8",
    category: "離子交換膜",
    title: "Nafion™ Ion Exchange Membranes at Hydrogen Europe Flagship Event",
    desc: "Nafion 離子交換膜在氫能應用中的角色：PEMFC、PEM 電解槽與氯鹼工業最新應用案例展示。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=gsCPm15eBt8"
  },
  {
    id: "lR3MMU17Xlo",
    category: "離子交換膜",
    title: "Proton Exchange Membrane Fuel Cells | UPV Academic Course",
    desc: "瓦倫西亞理工大學學術課程：PEM 燃料電池膜材料特性、質子傳遞機制與膜電極界面分析。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=lR3MMU17Xlo"
  },
  {
    id: "7HQqDS1bV9U",
    category: "離子交換膜",
    title: "Modeling a Proton Exchange Membrane (PEM) Fuel Cell",
    desc: "PEM 燃料電池計算模型建立教學：膜傳質、電化學反應與電流分佈模擬，適合研究人員參考。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=7HQqDS1bV9U"
  },
  {
    id: "mNw5JF0JOMI",
    category: "離子交換膜",
    title: "Make a Nafion Divided Membrane Cell for Electrolysis",
    desc: "實驗示範：使用 Nafion 膜組裝雙室電解槽，用於電化學合成與選擇性離子傳輸應用。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=mNw5JF0JOMI"
  },
  {
    id: "tiMt4tIced8",
    category: "離子交換膜",
    title: "How to Produce DIY Ion Exchange Membranes for Electrochemistry",
    desc: "自製離子交換膜教學：材料選擇、澆鑄成型與化學穩定性測試，適合實驗室自行製備研究膜材。",
    lang: "EN",
    link: "https://www.youtube.com/watch?v=tiMt4tIced8"
  }
];

/* ─── DOM references ─── */
const categories          = window.catalogProducts || [];
const productTabsEl       = document.querySelector("[data-product-tabs]");
const productCategoryDesc = document.querySelector("[data-product-category-desc]");
const productGrid         = document.querySelector("[data-product-grid]");
const procFilterBtns      = document.querySelectorAll("[data-proc-filter]");
const appFilterBtns       = document.querySelectorAll("[data-app-filter]");
const catalogModeBtns     = document.querySelectorAll("[data-catalog-mode]");
const knowledgeGrid       = document.querySelector("[data-knowledge-grid]");
const knowledgeFilterBtns = document.querySelectorAll("[data-knowledge-filter]");
const knowledgeMeta       = document.querySelector("[data-knowledge-meta]");
const knowledgeEmpty      = document.querySelector("[data-knowledge-empty]");
const menuToggle          = document.querySelector("[data-menu-toggle]");
const siteNav             = document.querySelector("[data-site-nav]");
const contactForm         = document.querySelector("[data-contact-form]");
const formStatus          = document.querySelector("[data-form-status]");

let activeProductCategory = categories[0]?.id ?? "tester";
let activeCatalogMode     = "process"; // "process" | "app"
let activeProcessFilter   = "all";
let activeAppFilter       = "all";
let activeVideoCategory   = "all";

/* ─── Product Tabs ─── */
function renderProductTabs() {
  if (!productTabsEl || categories.length === 0) return;

  let visibleCats;
  if (activeCatalogMode === "process") {
    visibleCats = activeProcessFilter === "all"
      ? categories
      : categories.filter((c) => c.process === activeProcessFilter);
  } else {
    visibleCats = activeAppFilter === "all"
      ? categories
      : categories.filter((c) => c.appTags && c.appTags.includes(activeAppFilter));
  }
  if (visibleCats.length === 0) visibleCats = categories;

  if (!visibleCats.find((c) => c.id === activeProductCategory)) {
    activeProductCategory = visibleCats[0]?.id ?? categories[0].id;
  }

  productTabsEl.innerHTML = visibleCats.map((cat) => `
    <button
      class="product-tab-btn${cat.id === activeProductCategory ? " active" : ""}"
      type="button"
      role="tab"
      aria-selected="${cat.id === activeProductCategory}"
      data-cat-id="${cat.id}">
      ${cat.label}
    </button>
  `).join("");

  productTabsEl.querySelectorAll("[data-cat-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeProductCategory = btn.dataset.catId;
      renderProductTabs();
      openProductModal();
    });
  });
}

/* ─── Catalog Mode Toggle ─── */
function _setCatalogMode(mode) {
  activeCatalogMode = mode;
  catalogModeBtns.forEach((b) => b.classList.toggle("active", b.dataset.catalogMode === mode));
  const procRow = document.getElementById("proc-filter-row");
  const appRow  = document.getElementById("app-filter-row");
  if (procRow) procRow.hidden = mode !== "process";
  if (appRow)  appRow.hidden  = mode !== "app";
}
catalogModeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    _setCatalogMode(btn.dataset.catalogMode);
    renderProductTabs();
    renderProducts();
  });
});

/* ─── Process Filter Buttons ─── */
procFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    procFilterBtns.forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-selected","false"); });
    btn.classList.add("active");
    btn.setAttribute("aria-selected","true");
    activeProcessFilter = btn.dataset.procFilter || "all";
    renderProductTabs();
    renderProducts();
  });
});

/* ─── App Filter Buttons ─── */
appFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    appFilterBtns.forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-selected","false"); });
    btn.classList.add("active");
    btn.setAttribute("aria-selected","true");
    activeAppFilter = btn.dataset.appFilter || "all";
    renderProductTabs();
    renderProducts();
  });
});

/* ─── Solution Card CTAs → jump to catalog with filter ─── */
const _solJumpMap = {
  battery:     { mode: "process", filter: "charge-discharge",  isProc: true  },
  flow:        { mode: "app",     filter: "flow",              isProc: false },
  hydrogen:    { mode: "app",     filter: "hydrogen",          isProc: false },
  fuel:        { mode: "app",     filter: "fuel",              isProc: false },
  membrane:    { mode: "process", filter: "materials",         isProc: true  },
  instruments: { mode: "process", filter: "analysis",          isProc: true  },
  storage:     { mode: "app",     filter: "storage",           isProc: false },
};
document.querySelectorAll("[data-sol-jump]").forEach((link) => {
  link.addEventListener("click", () => {
    const target = _solJumpMap[link.dataset.solJump] ?? { mode:"process", filter:"all", isProc:true };
    _setCatalogMode(target.mode);
    if (target.isProc) {
      activeProcessFilter = target.filter;
      procFilterBtns.forEach((b) => {
        const hit = b.dataset.procFilter === target.filter;
        b.classList.toggle("active", hit);
        b.setAttribute("aria-selected", String(hit));
      });
    } else {
      activeAppFilter = target.filter;
      appFilterBtns.forEach((b) => {
        const hit = b.dataset.appFilter === target.filter;
        b.classList.toggle("active", hit);
        b.setAttribute("aria-selected", String(hit));
      });
    }
    renderProductTabs();
    // Open product modal after page scrolls to section
    setTimeout(() => openProductModal(), 420);
  });
});

/* ─── Build Product Card HTML ─── */
function buildProductCard(p) {
  const specRows = (p.specDetails || []).map(s =>
    `<tr><th>${s.label}</th><td>${s.value}</td></tr>`
  ).join("");
  return `
  <article class="product-card">
    <div class="product-image" role="img" aria-label="${p.name} 設備圖">
      <img src="${p.image}" alt="${p.model} ${p.name}" loading="lazy"
        onerror="this.closest('.product-image').classList.add('no-image'); this.remove();" />
      <span class="product-image-fallback">${p.model}</span>
    </div>
    <div class="product-body">
      <span class="product-model-tag">${p.model}</span>
      <h3>${p.name}</h3>
      <p class="product-spec-line">${p.spec}</p>
      <p class="product-desc">${p.desc}</p>
      ${specRows ? `
      <div class="spec-expand" hidden>
        <table class="spec-table"><tbody>${specRows}</tbody></table>
      </div>
      <button class="spec-toggle" type="button" data-spec-toggle>查看完整規格 ↓</button>
      ` : ""}
      <a href="#contact" class="product-inquiry-link modal-close-on-click">詢問報價</a>
    </div>
  </article>`;
}

/* ─── Open Product Modal ─── */
function openProductModal() {
  const cat = categories.find((c) => c.id === activeProductCategory);
  if (!cat) return;
  const cardsHtml = cat.products.map(buildProductCard).join("");
  uniModal.open(
    cat.label,
    `<p class="product-category-desc modal-cat-desc">${cat.description}</p>
     <div class="product-grid modal-product-grid">${cardsHtml}</div>
     <div class="modal-bottom-cta">
       <a class="button primary" href="#contact" data-prefill-need="電池測試設備">取得初步選型建議</a>
     </div>`
  );
}

/* ─── Product Cards (legacy stub – not used for inline render) ─── */
function renderProducts() { /* products now open in modal */ }

/* ─── Build Video Card HTML ─── */
function buildVideoCard(v) {
  return `
  <article class="video-card">
    <a class="video-thumb" href="${v.link}" target="_blank" rel="noopener noreferrer"
       aria-label="前往 YouTube 觀看：${v.title}">
      <img src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg"
        alt="${v.title} 影片縮圖" loading="lazy" />
      <span class="play-icon" aria-hidden="true">▶</span>
      <span class="video-lang-badge">${v.lang}</span>
    </a>
    <div class="video-body">
      <span class="video-category-tag">${v.category}</span>
      <h3 class="video-title">${v.title}</h3>
      <p class="video-desc">${v.desc}</p>
      <a class="video-cta" href="${v.link}" target="_blank" rel="noopener noreferrer">前往觀看 →</a>
    </div>
  </article>`;
}

/* ─── Open Video Modal ─── */
function openVideoModal() {
  const filtered = activeVideoCategory === "all"
    ? knowledgeVideos
    : knowledgeVideos.filter((v) => v.category === activeVideoCategory);
  const label = activeVideoCategory === "all" ? "全部技術影片" : activeVideoCategory;

  if (filtered.length === 0) {
    uniModal.open(label,
      `<p style="padding:24px;color:var(--muted)">如需相關技術討論，歡迎直接<a href="#contact" class="modal-close-on-click">聯絡我們</a>。</p>`
    );
    return;
  }
  uniModal.open(
    `${label}（${filtered.length} 部）`,
    `<div class="video-grid modal-video-grid">${filtered.map(buildVideoCard).join("")}</div>
     <p class="modal-video-note">影片來源：YouTube 公開影片，點擊後前往 YouTube 觀看。版權歸原作者所有。</p>`
  );
}

/* ─── Video Cards (legacy stub) ─── */
function renderVideos() { /* videos now open in modal */ }

/* ─── Knowledge Filter Buttons ─── */
knowledgeFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    knowledgeFilterBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    activeVideoCategory = btn.dataset.knowledgeFilter || "all";
    openVideoModal();
  });
});

/* ─── Mobile Menu ─── */
menuToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav?.addEventListener("click", (e) => {
  if (e.target instanceof HTMLAnchorElement && window.innerWidth <= 1060) {
    siteNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }
});

/* ─── Contact Form — Web3Forms ─── */
// Access key obtained from web3forms.com for fushingti@gmail.com
const W3F_KEY = "891dbbd5-366f-4587-87de-07f17e9c5586";

contactForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!contactForm.checkValidity()) {
    formStatus.textContent = "請確認必填欄位與 Email 格式。";
    formStatus.classList.add("error");
    contactForm.reportValidity();
    return;
  }

  // Fallback if key not yet configured
  if (W3F_KEY === "PENDING_WEB3FORMS_ACCESS_KEY") {
    formStatus.classList.remove("error");
    formStatus.textContent = "表單尚未啟用，請直接以 Email 聯繫 fushingti@gmail.com。";
    return;
  }

  const submitBtn = contactForm.querySelector("[type=submit]");
  const origText  = submitBtn ? submitBtn.textContent : "";
  if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "傳送中…"; }
  formStatus.classList.remove("error");
  formStatus.textContent = "";

  try {
    const fd = new FormData(contactForm);
    const payload = {
      access_key:    W3F_KEY,
      subject:       "【福盛科技官網詢價】" + (fd.get("company") || "") + " — " + (fd.get("name") || ""),
      from_name:     (fd.get("name") || "") + "（" + (fd.get("company") || "") + "）",
      replyto:       fd.get("email") || "",
      "公司名稱":    fd.get("company") || "",
      "聯絡人":      fd.get("name") || "",
      "Email":       fd.get("email") || "",
      "電話":        fd.get("phone") || "",
      "產業別":      fd.get("industry") || "",
      "需求類型":    fd.get("requestType") || "",
      "目標產品":    fd.get("targetProduct") || "",
      "預計用途":    fd.get("useCase") || "",
      "採購時程":    fd.get("timeline") || "",
      "需要協助項目": fd.get("assistance") || "",
      "需求描述":    fd.get("message") || "",
    };

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));
    if (res.ok && data.success) {
      formStatus.textContent = "感謝您的詢問！我們將於 1～2 個工作天內與您聯繫。";
      contactForm.reset();
    } else {
      formStatus.classList.add("error");
      formStatus.textContent = (data.message || "傳送失敗") + "，請改以 Email 直接聯繫 fushingti@gmail.com。";
    }
  } catch {
    formStatus.classList.add("error");
    formStatus.textContent = "網路錯誤，請改用 Email 或電話聯繫。";
  } finally {
    if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = origText; }
  }
});

/* ─── Prefill: data-prefill-need → requestType select ─── */
const requestTypeSelect = document.querySelector("[data-request-type]");

document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-prefill-need]");
  if (!trigger) return;

  const need = trigger.getAttribute("data-prefill-need");
  if (requestTypeSelect && need && need !== "selection") {
    // Find exact or partial option match
    const opts = Array.from(requestTypeSelect.options);
    const match = opts.find(o => o.text === need || o.value === need);
    if (match) requestTypeSelect.value = match.value || match.text;
  }
  // Highlight the select briefly after scroll
  if (requestTypeSelect) {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      setTimeout(() => {
        requestTypeSelect.style.transition = "box-shadow 0.3s ease";
        requestTypeSelect.style.boxShadow = "0 0 0 3px rgba(25,169,201,0.40)";
        requestTypeSelect.focus();
        setTimeout(() => { requestTypeSelect.style.boxShadow = ""; }, 1800);
      }, 520);
    }
  }
});

/* ─── Universal Modal System ─── */
const _modalEl = document.createElement("div");
_modalEl.id = "uni-modal";
_modalEl.setAttribute("role", "dialog");
_modalEl.setAttribute("aria-modal", "true");
_modalEl.setAttribute("aria-labelledby", "uni-modal-title");
_modalEl.hidden = true;
_modalEl.innerHTML = `
  <div class="uni-modal-bd"></div>
  <div class="uni-modal-panel">
    <div class="uni-modal-hd">
      <h2 id="uni-modal-title" class="uni-modal-title"></h2>
      <button class="uni-modal-x" type="button" aria-label="關閉">✕</button>
    </div>
    <div class="uni-modal-body"></div>
  </div>`;
document.body.appendChild(_modalEl);

const uniModal = {
  el:      _modalEl,
  titleEl: _modalEl.querySelector(".uni-modal-title"),
  bodyEl:  _modalEl.querySelector(".uni-modal-body"),
  panelEl: _modalEl.querySelector(".uni-modal-panel"),

  open(title, html) {
    this.titleEl.textContent = title;
    this.bodyEl.innerHTML = html;
    this.el.hidden = false;
    this.panelEl.scrollTop = 0;
    document.body.classList.add("modal-open");

    /* Spec accordion */
    this.bodyEl.querySelectorAll("[data-spec-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const panel = btn.closest(".product-card").querySelector(".spec-expand");
        const isOpen = !panel.hidden;
        panel.hidden = isOpen;
        btn.textContent = isOpen ? "查看完整規格 ↓" : "收起規格 ↑";
      });
    });

    /* Close modal + scroll to section when internal anchor clicked */
    this.bodyEl.querySelectorAll("a[href^='#'], .modal-close-on-click").forEach((a) => {
      a.addEventListener("click", () => { this.close(); });
    });
  },

  close() {
    this.el.hidden = true;
    document.body.classList.remove("modal-open");
  }
};

_modalEl.querySelector(".uni-modal-bd").addEventListener("click", () => uniModal.close());
_modalEl.querySelector(".uni-modal-x").addEventListener("click",  () => uniModal.close());
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !_modalEl.hidden) uniModal.close();
});

/* ─── Init ─── */
renderProductTabs();
// Products and videos render inside modal on user click, not inline
// Hide inline containers so they take no space
if (productGrid)        productGrid.hidden = true;
if (productCategoryDesc) productCategoryDesc.hidden = true;
if (knowledgeGrid)      knowledgeGrid.hidden = true;
if (knowledgeMeta)      knowledgeMeta.hidden = true;
if (knowledgeEmpty)     knowledgeEmpty.hidden = true;

/* ═══════════════════════════════════════════
   VISUAL UPGRADE — interactive layer
   ═══════════════════════════════════════════ */

/* ── Floating Inquiry Button (create before onScroll uses it) ── */
const floatingBtn = document.createElement('a');
floatingBtn.className = 'floating-inquiry-btn';
floatingBtn.href = '#contact';
floatingBtn.setAttribute('aria-label', '快速詢價');
floatingBtn.innerHTML =
  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>快速詢價';
document.body.appendChild(floatingBtn);

/* ── Header scroll / floating btn / active nav ── */
const siteHeaderEl = document.querySelector('[data-header]');
const heroSection  = document.querySelector('.hero');

function onScroll() {
  const sy = window.scrollY;

  /* Always dark header */
  siteHeaderEl?.classList.toggle('is-scrolled', sy >= 0);

  /* Show floating button after 60% of hero height */
  const heroBottom = (heroSection?.offsetTop ?? 0) + (heroSection?.offsetHeight ?? 500);
  floatingBtn.classList.toggle('is-visible', sy > heroBottom * 0.6);

  /* Active nav highlight */
  const headerH = siteHeaderEl?.offsetHeight ?? 76;
  let current = '';
  document.querySelectorAll('section[id]').forEach((sec) => {
    if (sec.getBoundingClientRect().top <= headerH + 24) current = sec.id;
  });
  document.querySelectorAll('.site-nav a[href^="#"]').forEach((link) => {
    const id = link.getAttribute('href').slice(1);
    link.classList.toggle('active', !!current && id === current);
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ── Smooth scroll with header offset ── */
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  const href = link.getAttribute('href');
  if (!href || href === '#') { e.preventDefault(); return; }
  const id = href.slice(1);
  if (!id) return;
  const target = document.getElementById(id);
  if (!target) return;
  e.preventDefault();
  const headerH = siteHeaderEl?.offsetHeight ?? 76;
  const top = target.getBoundingClientRect().top + window.scrollY - headerH;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
});

/* ── Scroll Reveal (IntersectionObserver) ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.07, rootMargin: '0px 0px -32px 0px' });

function initReveal() {
  [
    '.section-heading',
    '.service-card-pro',
    '.solution-card',
    '.scenario-card-pro',
    '.industry-list span',
    '.advantage-list > div',
    '.process-step',
    '.contact-form',
    '.contact-note',
  ].forEach((sel) => {
    document.querySelectorAll(sel).forEach((el) => {
      el.classList.add('reveal');
      revealObserver.observe(el);
    });
  });

  /* Observe all .reveal elements already present in HTML (catch-all) */
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  /* Stagger initial product cards (already rendered) */
  productGrid?.querySelectorAll('.product-card').forEach((card, i) => {
    card.style.animationDelay = `${i * 42}ms`;
    card.classList.add('card-appear');
  });

  /* Stagger initial video cards */
  knowledgeGrid?.querySelectorAll('.video-card').forEach((card, i) => {
    card.style.animationDelay = `${i * 30}ms`;
    card.classList.add('card-appear');
  });
}
initReveal();

/* ── Wrap renderProducts for future filter/tab changes ── */
const _origRenderProducts = renderProducts;
renderProducts = function () {
  _origRenderProducts();
  requestAnimationFrame(() => {
    productGrid?.querySelectorAll('.product-card').forEach((card, i) => {
      card.classList.remove('card-appear');
      void card.offsetWidth; /* force reflow */
      card.style.animationDelay = `${i * 42}ms`;
      card.classList.add('card-appear');
    });
  });
};

/* ── Wrap renderVideos for future filter changes ── */
const _origRenderVideos = renderVideos;
renderVideos = function () {
  _origRenderVideos();
  knowledgeGrid?.querySelectorAll('.video-card').forEach((card, i) => {
    card.style.animationDelay = `${i * 30}ms`;
    card.classList.add('card-appear');
  });
};

/* ── Keyword Search ── */
const searchToggleBtn = document.querySelector('[data-search-toggle]');
const searchWrapEl    = document.querySelector('[data-search-wrap]');
const searchInputEl   = document.querySelector('[data-search-input]');
const searchResultsEl = document.querySelector('[data-search-results]');

function doSearch(q) {
  q = (q || '').trim().toLowerCase();
  if (!q) { searchResultsEl.hidden = true; return; }
  const hits = [];
  (window.catalogProducts || []).forEach(cat => {
    (cat.products || []).forEach(p => {
      if ([p.name, p.model, p.spec, p.desc].join(' ').toLowerCase().includes(q)) {
        hits.push({ cat, p });
      }
    });
  });
  if (!hits.length) {
    searchResultsEl.innerHTML = '<li class="search-no-result">無符合結果</li>';
    searchResultsEl.hidden = false;
    return;
  }
  searchResultsEl.innerHTML = hits.slice(0, 8).map(({ cat, p }) =>
    `<li class="search-result-item" data-cat-id="${cat.id}" tabindex="0">
       <span class="sr-model">${p.model}</span>
       <span class="sr-name">${p.name}</span>
       <span class="sr-cat">${cat.label}</span>
     </li>`
  ).join('');
  searchResultsEl.hidden = false;
  searchResultsEl.querySelectorAll('[data-cat-id]').forEach(item => {
    const go = () => {
      closeSearch();
      const tab = document.querySelector(`[data-product-tabs] [data-cat-id="${item.dataset.catId}"]`);
      tab?.click();
      document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' });
    };
    item.addEventListener('click', go);
    item.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
  });
}

function closeSearch() {
  if (searchWrapEl)    searchWrapEl.hidden = true;
  if (searchInputEl)   searchInputEl.value = '';
  if (searchResultsEl) searchResultsEl.hidden = true;
}

searchToggleBtn?.addEventListener('click', () => {
  const isOpen = searchWrapEl && !searchWrapEl.hidden;
  if (isOpen) { closeSearch(); } else { searchWrapEl.hidden = false; searchInputEl?.focus(); }
});
searchInputEl?.addEventListener('input', () => doSearch(searchInputEl.value));
searchInputEl?.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); });
document.addEventListener('click', e => { if (!e.target.closest('.nav-search')) closeSearch(); });

// Insights tab switcher
document.querySelectorAll('[data-insights-tab]').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.insightsTab;
    document.querySelectorAll('[data-insights-tab]').forEach(b => {
      const selected = b === btn;
      b.classList.toggle('active', selected);
      b.setAttribute('aria-selected', selected);
    });
    document.querySelectorAll('[data-insights-panel]').forEach(p => {
      p.hidden = p.dataset.insightsPanel !== target;
    });
  });
});

// FAQ accordion
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', !expanded);
    btn.nextElementSibling.hidden = expanded;
  });
});
