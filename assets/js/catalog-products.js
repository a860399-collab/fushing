/* 福盛科技產品型錄
   規格參數依設備實際性能整理，詳細技術諮詢請洽福盛科技。
   image 欄位：請將設備圖片存至 assets/images/products/ 並依型號命名。 */

window.catalogProducts = [

  /* ─────────────── 混料制漿設備 ─────────────── */
  {
    id: "mixing-slurry",
    solution: "battery",
    process: "mixing-slurry",
    appTags: ["coin","cylindrical","pouch","prismatic","solid-state","supercap"],
    label: "混料制漿設備",
    description: "適用正/負極漿料、固態電解質及超級電容器電極漿料的真空均質混合，確保漿料分散均一、固含量穩定。",
    products: [
      {
        model: "VMX-V10L",
        name: "雙軸真空行星攪拌機（10L）",
        spec: "10L / 雙軸行星 / 真空",
        desc: "公轉加自轉雙軸行星攪拌，配合真空脫泡，有效消除漿料氣泡，適用正負極漿料及固態電解質制備。",
        image: "assets/images/products/cat-mixing.svg",
        specDetails: [
          { label: "容積", value: "10L" },
          { label: "攪拌方式", value: "雙軸行星（公轉+自轉）" },
          { label: "真空度", value: "≤ -0.09 MPa" },
          { label: "公轉轉速", value: "0～60 rpm（變頻調速）" },
          { label: "自轉轉速", value: "0～120 rpm" },
          { label: "溫控", value: "夾套水冷/加熱（可選）" },
          { label: "適用漿料", value: "正/負極漿料、固態電解質漿料、超級電容器電極漿料" }
        ]
      },
      {
        model: "VMX-V30L",
        name: "雙軸真空行星攪拌機（30L）",
        spec: "30L / 雙軸行星 / 真空",
        desc: "30L 中型制漿系統，可處理較大批量漿料，配備溫控夾套，適用試量產階段正負極漿料制備。",
        image: "assets/images/products/cat-mixing.svg",
        specDetails: [
          { label: "容積", value: "30L" },
          { label: "攪拌方式", value: "雙軸行星（公轉+自轉）" },
          { label: "真空度", value: "≤ -0.09 MPa" },
          { label: "公轉轉速", value: "0～45 rpm（變頻調速）" },
          { label: "溫控", value: "夾套水冷+電加熱" },
          { label: "適用", value: "試量產正負極漿料、大批量固態電解質漿料" }
        ]
      },
      {
        model: "VMX-HD2L",
        name: "高速分散攪拌機（2L）",
        spec: "2L / 高速分散 / 0～3000 rpm",
        desc: "高速旋轉分散葉片，快速打散粉體團聚體，適合實驗室小批量漿料初期分散與活化材料處理。",
        image: "assets/images/products/cat-mixing.svg",
        specDetails: [
          { label: "容積", value: "2L" },
          { label: "分散轉速", value: "0～3000 rpm（無段調速）" },
          { label: "葉片類型", value: "高剪切鋸齒型分散盤" },
          { label: "適用", value: "電極漿料初期分散、導電劑/PVDF 分散" }
        ]
      },
      {
        model: "VMX-BM500",
        name: "行星式真空球磨機",
        spec: "500mL×4 罐 / 真空研磨 / 0～600 rpm",
        desc: "四罐行星式球磨機，可抽真空防止材料氧化，適用固態電解質研磨、活性材料粒徑細化及陶瓷漿料制備。",
        image: "assets/images/products/cat-mixing.svg",
        specDetails: [
          { label: "罐數/容積", value: "4 罐 × 500 mL（或 250/100 mL 可選）" },
          { label: "公轉轉速", value: "0～600 rpm（變頻）" },
          { label: "真空度", value: "選配真空罐蓋，≤ -0.08 MPa" },
          { label: "研磨球材質", value: "氧化鋯 / 氧化鋁（依需求）" },
          { label: "適用", value: "固態電解質研磨、電極活性材料粒徑細化、陶瓷漿料制備" }
        ]
      }
    ]
  },

  /* ─────────────── 塗布設備 ─────────────── */
  {
    id: "coating",
    solution: "battery",
    process: "coating",
    appTags: ["coin","pouch","cylindrical","prismatic"],
    label: "塗布設備",
    description: "覆蓋實驗室平板塗布至卷對卷連續塗布，精確控制塗布厚度與均一性，適用正負極電極片制備。",
    products: [
      {
        model: "CB-LAB200",
        name: "實驗室平板塗布機",
        spec: "有效塗布寬 200mm / 刮刀式",
        desc: "刮刀式平板塗布機，塗布厚度可調，適用實驗室少量電極片樣品制備，操作簡便。",
        image: "assets/images/products/cat-coating.svg",
        specDetails: [
          { label: "有效塗布寬度", value: "200 mm" },
          { label: "塗布方式", value: "刮刀式（間隙可調）" },
          { label: "塗布速度", value: "1～30 mm/s" },
          { label: "塗布厚度精度", value: "±2 μm" },
          { label: "基材", value: "銅箔 / 鋁箔（10～20 μm）" },
          { label: "烘乾方式", value: "選配紅外線加熱烘道" },
          { label: "適用", value: "正負極電極片實驗室制樣" }
        ]
      },
      {
        model: "CB-R300",
        name: "卷對卷連續塗布機（300mm）",
        spec: "幅寬 300mm / 卷對卷 / 含烘道",
        desc: "卷對卷連續塗布系統，含拉力控制與烘箱，適用試量產電極片連續生產，塗布均一性優異。",
        image: "assets/images/products/cat-coating.svg",
        specDetails: [
          { label: "有效塗布幅寬", value: "300 mm" },
          { label: "塗布方式", value: "狹縫模頭式（Slot Die）" },
          { label: "塗布速度", value: "0.5～5 m/min" },
          { label: "塗布厚度精度", value: "±2 μm" },
          { label: "烘箱溫度", value: "RT～150°C，分段控溫" },
          { label: "張力控制", value: "磁粉制動器自動張力控制" },
          { label: "適用", value: "試量產正負極電極片連續塗布" }
        ]
      },
      {
        model: "CB-TF100",
        name: "自動薄膜成型機",
        spec: "固態薄膜製備 / 流延成型",
        desc: "流延法固態薄膜成型，適用固態電解質薄膜及隔離膜制備，厚度精密可控。",
        image: "assets/images/products/cat-coating.svg",
        specDetails: [
          { label: "成型方式", value: "流延（Doctor Blade）" },
          { label: "薄膜厚度範圍", value: "10～500 μm（可調）" },
          { label: "烘乾溫度", value: "RT～200°C" },
          { label: "適用", value: "固態電解質薄膜、陶瓷隔膜、固態電池電極薄膜" }
        ]
      }
    ]
  },

  /* ─────────────── 壓片／輥壓設備 ─────────────── */
  {
    id: "pressing",
    solution: "battery",
    process: "pressing",
    appTags: ["coin","pouch","cylindrical","prismatic","solid-state"],
    label: "壓片／輥壓設備",
    description: "電極片輥壓壓實與固態電解質熱壓成型，精確控制壓實密度，提升電芯能量密度與循環壽命。",
    products: [
      {
        model: "RP-200D",
        name: "台式電動輥壓機",
        spec: "最大輥壓力 2T / 輥寬 200mm",
        desc: "電動伺服驅動，間隙精確調控，適用實驗室電極片壓實與厚度標定，操作安全便捷。",
        image: "assets/images/products/cat-pressing.svg",
        specDetails: [
          { label: "最大輥壓力", value: "2 T" },
          { label: "有效輥寬", value: "200 mm" },
          { label: "輥徑", value: "150 mm" },
          { label: "間隙調整精度", value: "1 μm（電動微調）" },
          { label: "輥速", value: "0～1 m/min（可調）" },
          { label: "適用", value: "正負極電極片壓實、厚度均一化" }
        ]
      },
      {
        model: "RP-300H",
        name: "加熱型輥壓機（300mm）",
        spec: "最大輥壓力 5T / 輥寬 300mm / 含加熱",
        desc: "輥筒可加熱，適合固態電解質複合電極的熱壓輥壓，提升界面接觸與壓實效果。",
        image: "assets/images/products/cat-pressing.svg",
        specDetails: [
          { label: "最大輥壓力", value: "5 T" },
          { label: "有效輥寬", value: "300 mm" },
          { label: "輥筒溫度", value: "RT～200°C（電加熱）" },
          { label: "溫度均勻性", value: "±2°C（全幅寬）" },
          { label: "間隙精度", value: "2 μm（伺服電動）" },
          { label: "適用", value: "固態電極熱壓、乾法電極壓延" }
        ]
      },
      {
        model: "HP-150T",
        name: "平板熱壓機",
        spec: "最大壓力 150T / 加熱 RT～350°C",
        desc: "平板液壓熱壓機，均勻面壓力施加，適用固態電解質膜壓合、電極/固態電解質界面壓實及材料燒結前成型。",
        image: "assets/images/products/cat-pressing.svg",
        specDetails: [
          { label: "最大壓力", value: "150 T" },
          { label: "壓板尺寸", value: "300×300 mm" },
          { label: "加熱溫度", value: "RT～350°C（電加熱）" },
          { label: "壓力控制", value: "液壓比例閥自動控制" },
          { label: "適用", value: "固態電解質成型壓合、全固態電芯界面壓實" }
        ]
      },
      {
        model: "CIP-200",
        name: "冷等靜壓機",
        spec: "最大壓力 200MPa / 冷等靜壓",
        desc: "各向同性均勻施壓，消除單向壓片缺陷，大幅提升固態電解質密度與電極材料均一性。",
        image: "assets/images/products/cat-pressing.svg",
        specDetails: [
          { label: "最大工作壓力", value: "200 MPa" },
          { label: "有效腔體尺寸", value: "φ80×200 mm（依型號）" },
          { label: "施壓介質", value: "液態（去離子水或油）" },
          { label: "升壓速率", value: "可調（0.5～10 MPa/s）" },
          { label: "適用", value: "固態電解質冷壓成型、正負極粉末等靜壓" }
        ]
      }
    ]
  },

  /* ─────────────── 分切／裁切設備 ─────────────── */
  {
    id: "cutting",
    solution: "battery",
    process: "cutting",
    appTags: ["pouch","cylindrical","prismatic","coin"],
    label: "分切／裁切設備",
    description: "電極片精密分切、模切及圓片打樣，確保切邊整齊無毛刺，適用各種規格電池的極片制備。",
    products: [
      {
        model: "SC-150",
        name: "連續分切機（150mm 幅寬）",
        spec: "幅寬 150mm / 多刀連續分切",
        desc: "多刀片同步分切，一次完成多道極片裁切，切邊平整無毛刺，適用圓柱與方形電芯極片連續分切。",
        image: "assets/images/products/cat-cutting.svg",
        specDetails: [
          { label: "有效幅寬", value: "150 mm" },
          { label: "分切刀數", value: "1～8 刀（依需求調整）" },
          { label: "分切速度", value: "0～15 m/min" },
          { label: "切邊毛刺高度", value: "≤ 0.5 mm" },
          { label: "適用基材", value: "銅箔 / 鋁箔電極片（8～20 μm 基材）" },
          { label: "適用", value: "圓柱、方形電芯極片分切" }
        ]
      },
      {
        model: "SC-300",
        name: "卷對卷分切機（300mm 幅寬）",
        spec: "幅寬 300mm / 精密分切 / 含收放卷",
        desc: "含主動放卷與收卷控制，張力恆定，分切精度高，適用試量產電極片全幅分切。",
        image: "assets/images/products/cat-cutting.svg",
        specDetails: [
          { label: "有效幅寬", value: "300 mm" },
          { label: "分切精度", value: "±0.1 mm" },
          { label: "分切速度", value: "0～20 m/min（變頻）" },
          { label: "張力控制", value: "放卷/收卷主動張力控制" },
          { label: "適用", value: "軟包、方形極片試量產分切" }
        ]
      },
      {
        model: "DC-2032",
        name: "圓片打樣機（扣式電池）",
        spec: "φ12～φ20mm / 多規格衝刀",
        desc: "適用扣式電池極片圓片打樣，衝切尺寸精準，切邊光滑，支援多種尺寸衝刀快速更換。",
        image: "assets/images/products/cat-cutting.svg",
        specDetails: [
          { label: "打樣直徑", value: "φ10 / 12 / 14 / 16 / 18 / 20 mm（附多規格衝刀）" },
          { label: "適用基材", value: "電極片（含活性層）/ 隔離膜 / 固態電解質膜" },
          { label: "操作方式", value: "手動 / 電動（依型號）" },
          { label: "適用", value: "扣式電池半電池、全電池極片制樣" }
        ]
      },
      {
        model: "MC-PL",
        name: "半自動模切機（軟包極片）",
        spec: "軟包 Pouch Cell 極片模切",
        desc: "半自動模具換刀設計，可快速切換不同軟包電芯極片尺寸，切邊精準，適合研發與試量產。",
        image: "assets/images/products/cat-cutting.svg",
        specDetails: [
          { label: "定位精度", value: "±0.1 mm" },
          { label: "模具更換", value: "快換式，換刀時間 < 5 分鐘" },
          { label: "最大模切尺寸", value: "200×300 mm（可依需求訂製）" },
          { label: "適用", value: "軟包電芯多層極片及隔離膜模切" }
        ]
      }
    ]
  },

  /* ─────────────── 焊接設備 ─────────────── */
  {
    id: "welding",
    solution: "battery",
    process: "welding",
    appTags: ["coin","cylindrical","pouch","prismatic","supercap"],
    label: "焊接設備",
    description: "電阻點焊、超聲波金屬焊接，適用極耳焊接、極柱焊接與匯流排連接，確保焊點牢固低電阻。",
    products: [
      {
        model: "RS-5KW",
        name: "微電腦電阻點焊機",
        spec: "最大焊接能量 5kW / 精密時間控制",
        desc: "微電腦精密控制焊接電流與時間，焊點一致性高，適用電極引線、電池極耳電阻點焊。",
        image: "assets/images/products/cat-welding.svg",
        specDetails: [
          { label: "最大焊接能量", value: "5 kW（交流電阻焊）" },
          { label: "焊接時間控制", value: "1～999 ms（微電腦精控）" },
          { label: "焊接電流調節", value: "0～100%（無段）" },
          { label: "電極形式", value: "雙點焊 / 單點焊（依需求）" },
          { label: "適用材料", value: "鎳帶、銅箔、鋁箔極耳、不鏽鋼帶" },
          { label: "適用", value: "電池極耳連接、保護板引線焊接" }
        ]
      },
      {
        model: "US-2000W",
        name: "超聲波金屬焊接機",
        spec: "2000W / 超聲波振動焊接",
        desc: "超聲波固態焊接，不熔化金屬，適用多層鋁/銅極耳與匯流排之低電阻冷焊，無焊渣無氧化。",
        image: "assets/images/products/cat-welding.svg",
        specDetails: [
          { label: "超聲波輸出功率", value: "2000 W" },
          { label: "工作頻率", value: "20 kHz" },
          { label: "焊接材料", value: "鋁、銅、鎳（多層薄片焊接）" },
          { label: "最大焊接厚度", value: "鋁：3 mm；銅：2 mm（累計）" },
          { label: "焊點電阻", value: "< 0.5 mΩ（典型值）" },
          { label: "適用", value: "軟包電芯多層極耳焊接、PACK 匯流排焊接" }
        ]
      },
      {
        model: "RS-HH200",
        name: "手持式點焊機",
        spec: "攜帶式 / 電容儲能 / 適用組裝",
        desc: "攜帶式電容儲能點焊機，脈衝焊接能量可調，適用圓柱電池組裝及維修場合的鎳帶焊接。",
        image: "assets/images/products/cat-welding.svg",
        specDetails: [
          { label: "焊接方式", value: "電容儲能脈衝焊接" },
          { label: "最大儲能電壓", value: "250V" },
          { label: "焊接探針", value: "雙探針並排式" },
          { label: "適用材料", value: "鎳帶（0.1～0.2 mm）/ 鋁帶" },
          { label: "適用", value: "圓柱電池 PACK 組裝、現場維修焊接" }
        ]
      }
    ]
  },

  /* ─────────────── 卷繞／疊片設備 ─────────────── */
  {
    id: "winding-stacking",
    solution: "battery",
    process: "winding-stacking",
    appTags: ["pouch","cylindrical","prismatic"],
    label: "卷繞／疊片設備",
    description: "圓柱、方形電芯卷繞及軟包電芯疊片，精確控制對齊精度與張力，確保電芯尺寸一致性。",
    products: [
      {
        model: "WD-CYL18",
        name: "半自動圓柱電池卷繞機（18650/21700）",
        spec: "18650 / 21700 / 半自動",
        desc: "適用 18650、21700 等主流圓柱規格，半自動卷針設計，對齊精度高，適合研發與試量產批次組裝。",
        image: "assets/images/products/cat-winding.svg",
        specDetails: [
          { label: "適用規格", value: "φ18650 / φ21700（可切換）" },
          { label: "卷繞方式", value: "卷針式半自動" },
          { label: "對齊精度", value: "±0.3 mm" },
          { label: "卷速", value: "0～50 rpm（可調）" },
          { label: "張力控制", value: "恆張力被動張力控制" },
          { label: "適用", value: "圓柱電池研發組裝、試量產" }
        ]
      },
      {
        model: "WD-PRI100",
        name: "半自動方形電池卷繞機",
        spec: "方形 Prismatic / 扁平卷繞",
        desc: "扁平卷針設計，適用方形硬殼電芯極群卷繞，卷繞張力均勻，尺寸一致性優。",
        image: "assets/images/products/cat-winding.svg",
        specDetails: [
          { label: "卷繞類型", value: "扁平卷繞（方形極群）" },
          { label: "最大卷繞尺寸", value: "60×200×10 mm（依客製）" },
          { label: "對齊精度", value: "±0.3 mm" },
          { label: "卷速", value: "0～30 rpm" },
          { label: "適用", value: "方形硬殼電池極群卷繞" }
        ]
      },
      {
        model: "ST-POU200",
        name: "半自動疊片機（軟包電芯）",
        spec: "Z 字形疊片 / 軟包 Pouch Cell",
        desc: "Z 字形隔離膜折疊疊片，正負極片自動送料，對齊偏差小，適用軟包電芯研發試量產。",
        image: "assets/images/products/cat-winding.svg",
        specDetails: [
          { label: "疊片方式", value: "Z 字形（Z-stacking）" },
          { label: "最大疊片尺寸", value: "200×300 mm（可選）" },
          { label: "對齊精度", value: "±0.2 mm" },
          { label: "疊片速度", value: "≤ 10 片/min（半自動）" },
          { label: "適用", value: "軟包鋰電池極群疊片製程" }
        ]
      }
    ]
  },

  /* ─────────────── 注液／分液設備 ─────────────── */
  {
    id: "liquid-injection",
    solution: "battery",
    process: "liquid-injection",
    appTags: ["pouch","prismatic","cylindrical"],
    label: "注液／分液設備",
    description: "電解液精密定量注入及真空注液封口，確保注液量精準、無殘留氣泡，提升電芯首次充放電效率。",
    products: [
      {
        model: "LI-VAC200",
        name: "真空注液封口一體機（軟包）",
        spec: "真空注液 + 一次封口一體 / 軟包 Pouch",
        desc: "在真空腔體中完成注液與初次封口，防止電解液揮發與空氣混入，適用軟包電芯研發與小批量生產。",
        image: "assets/images/products/cat-liquid.svg",
        specDetails: [
          { label: "注液方式", value: "計量泵定量注液" },
          { label: "注液精度", value: "±0.5%（體積計量）" },
          { label: "真空度", value: "≤ -0.095 MPa" },
          { label: "封口方式", value: "熱封一次封口（同步完成）" },
          { label: "適用電池", value: "軟包電芯（Pouch Cell）" },
          { label: "適用", value: "軟包電池研發、小批量試量產注液" }
        ]
      },
      {
        model: "LI-PRI50",
        name: "方形電池真空注液機",
        spec: "方形硬殼 / 真空注液 / 精密定量",
        desc: "針對方形硬殼電芯注液口設計，真空環境注液確保無氣泡，計量泵精密控制注液量。",
        image: "assets/images/products/cat-liquid.svg",
        specDetails: [
          { label: "注液方式", value: "柱塞泵定量（≥0.1g 可調）" },
          { label: "注液精度", value: "±0.3% FS" },
          { label: "真空度", value: "≤ -0.095 MPa" },
          { label: "注液介面", value: "可適配多種電芯注液口規格" },
          { label: "適用電池", value: "方形硬殼電芯（Prismatic）" }
        ]
      },
      {
        model: "LI-PPD10",
        name: "精密柱塞泵注液設備",
        spec: "精密柱塞泵 / 0.01mL 最小計量",
        desc: "高精度柱塞泵分液，適用實驗室微量電解液配製與計量分液，可與注液機配套使用。",
        image: "assets/images/products/cat-liquid.svg",
        specDetails: [
          { label: "最小計量體積", value: "0.01 mL" },
          { label: "計量精度", value: "±0.5%（全量程）" },
          { label: "流量範圍", value: "0.01～50 mL/次（依換能泵頭）" },
          { label: "材質", value: "PTFE/玻璃耐腐蝕設計" },
          { label: "適用", value: "電解液精密計量、實驗室配液" }
        ]
      }
    ]
  },

  /* ─────────────── 加熱爐設備 ─────────────── */
  {
    id: "heating-furnace",
    solution: "battery",
    process: "heating-furnace",
    appTags: ["solid-state","industrial"],
    label: "加熱爐設備",
    description: "高溫氣氛爐、管式爐與真空爐，用於電極材料燒結、固態電解質合成及前驅體熱處理。",
    products: [
      {
        model: "HF-BOX1200",
        name: "高溫箱式氣氛爐（1200°C）",
        spec: "最高 1200°C / 氣氛保護 / 10L",
        desc: "箱式電阻爐，最高 1200°C，支援 N₂/Ar/H₂ 氣氛保護或空氣燒結，適用正極材料燒結及固態電解質合成。",
        image: "assets/images/products/cat-furnace.svg",
        specDetails: [
          { label: "最高工作溫度", value: "1200°C" },
          { label: "有效容積", value: "10 L（可選 20/40 L）" },
          { label: "溫度均勻性", value: "±5°C（爐膛中部）" },
          { label: "升溫速率", value: "最快 20°C/min" },
          { label: "氣氛", value: "空氣 / N₂ / Ar / H₂（可選）" },
          { label: "適用", value: "正極材料燒結、固態電解質粉末合成" }
        ]
      },
      {
        model: "HF-TUBE1200",
        name: "管式氣氛爐（1200°C）",
        spec: "1200°C / 管式 / 多氣氛",
        desc: "雙溫區或單溫區管式爐，精確控制氣氛與溫度梯度，適用前驅體碳化、材料還原及 CVD 沉積研究。",
        image: "assets/images/products/cat-furnace.svg",
        specDetails: [
          { label: "最高溫度", value: "1200°C（1600°C 高溫型可選）" },
          { label: "管材", value: "剛玉管（Al₂O₃）" },
          { label: "管徑", value: "φ50 / 80 / 100 mm（依型號）" },
          { label: "溫區數", value: "1 區 / 2 區（雙溫區型可選）" },
          { label: "氣氛", value: "Ar / N₂ / H₂ / 真空（選配）" },
          { label: "適用", value: "碳材料碳化、材料還原氣氛處理、CVD 研究" }
        ]
      },
      {
        model: "HF-ROT1100",
        name: "旋轉管式爐",
        spec: "1100°C / 旋轉管 / 連續處理",
        desc: "管體旋轉設計使粉末材料均勻受熱，避免燒結板結，適用正/負極材料連續煅燒。",
        image: "assets/images/products/cat-furnace.svg",
        specDetails: [
          { label: "最高溫度", value: "1100°C" },
          { label: "旋轉轉速", value: "0～10 rpm（可調）" },
          { label: "管傾斜角", value: "0～5°（可調）" },
          { label: "氣氛", value: "Ar / N₂ / Air" },
          { label: "適用", value: "正極材料前驅體連續煅燒、負極材料碳化" }
        ]
      },
      {
        model: "HF-VAC1200",
        name: "真空箱式爐",
        spec: "1200°C / 真空 / 惰性氣氛",
        desc: "高真空或惰性氣氛保護，防止材料氧化，適用固態電解質低氧燒結及金屬鋰電極製備。",
        image: "assets/images/products/cat-furnace.svg",
        specDetails: [
          { label: "最高溫度", value: "1200°C" },
          { label: "真空度", value: "≤ 5×10⁻³ Pa（機械泵 + 擴散泵）" },
          { label: "有效容積", value: "5 L（可選 10/20 L）" },
          { label: "升溫速率", value: "最快 15°C/min" },
          { label: "適用", value: "固態電解質低氧燒結、濺射靶材製備" }
        ]
      }
    ]
  },

  /* ─────────────── 電池安全測試設備 ─────────────── */
  {
    id: "safety",
    solution: "battery",
    process: "safety",
    appTags: ["coin","cylindrical","pouch","prismatic","module"],
    label: "電池安全測試設備",
    description: "針刺、擠壓、短路、高溫及振動衝擊測試，覆蓋 GB/T、IEC、UL 等國際安全標準認證要求。",
    products: [
      {
        model: "ST-NP200",
        name: "針刺擠壓一體試驗機",
        spec: "針刺 + 平板擠壓一體 / 最大擠壓力 200kN",
        desc: "集針刺與平板擠壓於一體，位移精度高，可記錄過程電壓、溫度及力-位移曲線，符合 GB/T 31485 要求。",
        image: "assets/images/products/cat-safety.svg",
        specDetails: [
          { label: "測試功能", value: "針刺 + 平板擠壓（雙功能）" },
          { label: "最大擠壓力", value: "200 kN" },
          { label: "針刺速度", value: "0.1～80 mm/s（可調）" },
          { label: "數據記錄", value: "電壓、溫度（熱電偶 × 4）、力、位移實時記錄" },
          { label: "標準符合", value: "GB/T 31485、IEC 62133" },
          { label: "適用", value: "電芯、模組安全認證測試" }
        ]
      },
      {
        model: "ST-SC100",
        name: "電池外部短路試驗機",
        spec: "外短路 / 電阻可設定 ≤ 5mΩ",
        desc: "精密控制外部短路電阻，監測短路電流、電壓與溫度變化，符合電池外短路安全測試標準。",
        image: "assets/images/products/cat-safety.svg",
        specDetails: [
          { label: "外部短路電阻", value: "≤ 5 mΩ（可設定）" },
          { label: "最大短路電流", value: "1000 A" },
          { label: "監測參數", value: "電流、電壓、溫度（多點）、時間" },
          { label: "安全保護", value: "防爆箱體設計" },
          { label: "適用", value: "電芯、模組外部短路安全測試" }
        ]
      },
      {
        model: "ST-HT120",
        name: "電池高溫試驗箱",
        spec: "最高 130°C / 電池專用安全箱體",
        desc: "電池安全級恆溫試驗箱，防爆設計，監測高溫儲存下電壓與溫度變化，符合 IEC 62133 高溫測試要求。",
        image: "assets/images/products/cat-safety.svg",
        specDetails: [
          { label: "最高溫度", value: "130°C" },
          { label: "溫度均勻性", value: "±2°C" },
          { label: "箱體設計", value: "防爆洩壓、自動滅火系統（選配）" },
          { label: "監測", value: "電壓、溫度（多通道）同步記錄" },
          { label: "標準符合", value: "IEC 62133 / UN38.3 高溫測試" },
          { label: "適用", value: "電芯高溫儲存測試、熱穩定性評估" }
        ]
      },
      {
        model: "ST-VIB100",
        name: "電池振動衝擊試驗機",
        spec: "正弦振動 + 隨機振動 + 衝擊 三合一",
        desc: "電磁式三軸振動台，可執行正弦掃頻、隨機振動及半正弦衝擊，模擬運輸過程中電池受到的機械應力。",
        image: "assets/images/products/cat-safety.svg",
        specDetails: [
          { label: "測試類型", value: "正弦振動 / 隨機振動 / 衝擊" },
          { label: "最大推力", value: "1000 N（電動）" },
          { label: "頻率範圍", value: "5～2000 Hz" },
          { label: "最大加速度", value: "100 g（衝擊）" },
          { label: "標準符合", value: "UN38.3 / IEC 62133 / GB/T 31467" },
          { label: "適用", value: "電芯、模組、PACK 振動及衝擊安全測試" }
        ]
      }
    ]
  },

  {
    id: "tester",
    solution: "battery",
    process: "charge-discharge",
    appTags: ["coin","cylindrical","pouch","prismatic"],
    label: "電池充放電測試系統",
    description: "支援扣式、圓柱、軟包、方形電池，覆蓋研發、化成、分容與品管各測試階段。",
    products: [
      {
        model: "CT-4008Q-50mA",
        name: "扣式電池充放電測試系統",
        spec: "5V / 50mA / 8 通道",
        desc: "專為扣式（Coin Cell）電池設計，四量程小電流高精度量測，支援半電池研究與材料初步評估。",
        image: "assets/images/products/CT-4008Q-50mA.jpg",
        specDetails: [
          { label: "電壓範圍", value: "0 ~ 5V" },
          { label: "電流範圍", value: "0 ~ 50mA（4 量程：0.5 / 5 / 15 / 50mA）" },
          { label: "電流精度", value: "±0.05%FS" },
          { label: "電壓精度", value: "±0.05%FS" },
          { label: "通道數", value: "8 通道" },
          { label: "最小取樣時間", value: "10ms" },
          { label: "測試模式", value: "CC / CV / CP / CR 充放電；GEIS 交流阻抗" },
          { label: "通訊介面", value: "TCP/IP（乙太網路）" },
          { label: "適用電池", value: "CR2032 / CR2016 扣式電池、小型鋰電池、半電池" }
        ]
      },
      {
        model: "CT-8002S-5V100mA",
        name: "六量程扣式電池測試系統",
        spec: "5V / 100mA / 多通道",
        desc: "六量程設計，量程自動切換，廣泛適用扣式與小型電芯研發測試。",
        image: "assets/images/products/CT-8002S-5V100mA.jpg",
        specDetails: [
          { label: "電壓範圍", value: "0 ~ 5V" },
          { label: "電流範圍", value: "0 ~ 100mA（6 量程）" },
          { label: "電流精度", value: "±0.05%FS" },
          { label: "電壓精度", value: "±0.05%FS" },
          { label: "測試模式", value: "CC / CV / CP 充放電" },
          { label: "特色", value: "六量程自動切換，擴大電流量測彈性" },
          { label: "適用電池", value: "扣式電池、小型軟包電芯" }
        ]
      },
      {
        model: "CE-4008Q-5V15A",
        name: "電芯充放電測試系統",
        spec: "5V / 15A / 8 通道",
        desc: "四量程多通道電芯測試系統，支援研發評估、化成與品管測試，精度穩定可靠。",
        image: "assets/images/products/CE-4008Q-5V15A.jpg",
        specDetails: [
          { label: "電壓範圍", value: "0 ~ 5V" },
          { label: "電流範圍", value: "0 ~ 15A（4 量程）" },
          { label: "電流精度", value: "±0.05%FS" },
          { label: "電壓精度", value: "±0.05%FS" },
          { label: "通道數", value: "8 通道" },
          { label: "能量回饋", value: "否" },
          { label: "測試模式", value: "CC / CV / CP / CR 充放電" },
          { label: "通訊介面", value: "TCP/IP（乙太網路）" },
          { label: "適用電池", value: "圓柱、軟包、方形鋰電芯" }
        ]
      },
      {
        model: "CE-4008Q-5V20A",
        name: "電芯充放電測試系統（20A）",
        spec: "5V / 20A / 8 通道",
        desc: "高電流版本，支援中大容量電芯充放電測試，適用研發與試量產評估。",
        image: "assets/images/products/CE-4008Q-5V20A.jpg",
        specDetails: [
          { label: "電壓範圍", value: "0 ~ 5V" },
          { label: "電流範圍", value: "0 ~ 20A（4 量程）" },
          { label: "電流精度", value: "±0.05%FS" },
          { label: "電壓精度", value: "±0.05%FS" },
          { label: "通道數", value: "8 通道" },
          { label: "能量回饋", value: "否" },
          { label: "測試模式", value: "CC / CV / CP / CR 充放電" },
          { label: "適用電池", value: "圓柱、軟包、方形鋰電芯" }
        ]
      },
      {
        model: "CE-6016-Pro-5V300A",
        name: "能量回饋電芯測試系統",
        spec: "5V / 300A / 16 通道",
        desc: "具備能量回饋功能，大幅降低產線能耗，適用大電流電芯化成與分容。",
        image: "assets/images/products/CE-6016-Pro-5V300A.jpg",
        specDetails: [
          { label: "電壓範圍", value: "0 ~ 5V" },
          { label: "電流範圍", value: "0 ~ 300A" },
          { label: "電流精度", value: "±0.05%FS" },
          { label: "電壓精度", value: "±0.05%FS" },
          { label: "通道數", value: "16 通道" },
          { label: "能量回饋", value: "是（效率 ≥92%）" },
          { label: "測試模式", value: "CC / CV / CP 充放電" },
          { label: "適用電池", value: "大容量鋰電芯，化成分容產線" }
        ]
      },
      {
        model: "CT-9008",
        name: "高精度電池測試系統",
        spec: "精度 ±0.02%FS / 8 通道",
        desc: "超高精度測試系統，最小電流可至 µA 級，適用標準驗證、材料精密量測與計量級研究。",
        image: "assets/images/products/CT-9008.jpg",
        specDetails: [
          { label: "電壓範圍", value: "0 ~ 5V" },
          { label: "電流範圍", value: "多量程（最小可至 1µA 量程）" },
          { label: "電流精度", value: "±0.02%FS（超高精度）" },
          { label: "電壓精度", value: "±0.02%FS（超高精度）" },
          { label: "通道數", value: "8 通道" },
          { label: "適用", value: "標準驗證、材料精密研究、計量級測試" }
        ]
      }
    ]
  },
  {
    id: "module",
    solution: "battery",
    process: "module-pack",
    appTags: ["module"],
    label: "模組 / PACK 測試",
    description: "適用電池模組、電池組與系統級 EOL 端線品質驗收測試。",
    products: [
      {
        model: "CE-6008n-100V100A",
        name: "電池模組測試系統",
        spec: "100V / 100A / 8 通道",
        desc: "針對電池模組設計，支援高電壓大電流充放電測試，具備完整安全保護機制與能量回饋功能。",
        image: "assets/images/products/CE-6008n-100V100A.jpg",
        specDetails: [
          { label: "電壓範圍", value: "0 ~ 100V" },
          { label: "電流範圍", value: "0 ~ 100A" },
          { label: "電流精度", value: "±0.05%FS" },
          { label: "電壓精度", value: "±0.05%FS" },
          { label: "通道數", value: "8 通道" },
          { label: "能量回饋", value: "是" },
          { label: "安全保護", value: "過壓 / 過流 / 過溫 / 接線異常保護" },
          { label: "適用電池", value: "電池模組（Module）" }
        ]
      },
      {
        model: "CE-6001n-EOL-200V200A",
        name: "PACK 端線測試系統",
        spec: "200V / 200A / EOL",
        desc: "PACK 級端線測試（EOL），支援完整充放電循環、容量驗收與安全性功能測試。",
        image: "assets/images/products/CE-6001n-EOL-200V200A.jpg",
        specDetails: [
          { label: "電壓範圍", value: "0 ~ 200V" },
          { label: "電流範圍", value: "0 ~ 200A" },
          { label: "電流精度", value: "±0.05%FS" },
          { label: "電壓精度", value: "±0.05%FS" },
          { label: "測試功能", value: "EOL 端線品質驗收測試" },
          { label: "安全保護", value: "過壓 / 過流 / 過溫 / 短路保護" },
          { label: "適用電池", value: "電池組（Pack）" }
        ]
      }
    ]
  },
  {
    id: "chamber",
    solution: "battery",
    process: "environmental",
    appTags: ["coin","cylindrical","pouch","prismatic","module"],
    label: "環境試驗箱",
    description: "精確控制電池測試溫度環境，可與充放電測試系統串接使用。",
    products: [
      {
        model: "MHW-25-S-16CH",
        name: "桌面型恆溫試驗箱",
        spec: "25L / 半導體制冷 / 16CH",
        desc: "桌面小型恆溫箱，半導體無壓縮機制冷，搭配測試系統使用，適合實驗室扣式或小型電芯恆溫測試。",
        image: "assets/images/products/MHW-25-S-16CH.jpg",
        specDetails: [
          { label: "容積", value: "25L" },
          { label: "溫度範圍", value: "5°C ~ 60°C" },
          { label: "溫度精度", value: "±0.5°C" },
          { label: "制冷方式", value: "半導體制冷（無壓縮機）" },
          { label: "通道數", value: "16 通道（可與測試系統串接）" },
          { label: "適用", value: "扣式、小型軟包電芯恆溫測試" }
        ]
      },
      {
        model: "WHW2",
        name: "雙溫區恆溫試驗箱",
        spec: "200L / 雙溫區一體機",
        desc: "200L 大容量雙溫區設計，兩個獨立溫區可設定不同溫度，同時進行多組電芯測試。",
        image: "assets/images/products/WHW2.jpg",
        specDetails: [
          { label: "容積", value: "200L（雙溫區，各 100L）" },
          { label: "溫度範圍", value: "室溫 ~ 80°C（各溫區獨立設定）" },
          { label: "溫度精度", value: "±0.5°C" },
          { label: "溫區數", value: "2 個獨立溫區" },
          { label: "適用", value: "多組電芯同時恆溫測試" }
        ]
      },
      {
        model: "WGDW 系列",
        name: "高低溫複合試驗箱",
        spec: "一體機 / 分體機",
        desc: "高低溫交變複合測試，可與充放電測試系統串接，模擬電池在真實溫度環境下的性能表現。",
        image: "assets/images/products/WGDW.jpg",
        specDetails: [
          { label: "溫度範圍", value: "-40°C ~ +85°C（依型號）" },
          { label: "溫度精度", value: "±0.5°C" },
          { label: "機型", value: "一體機 / 分體機（依需求選配）" },
          { label: "串接功能", value: "可與充放電測試系統同步控制" },
          { label: "適用", value: "高低溫循環測試、環境模擬測試" }
        ]
      },
      {
        model: "MFB 系列",
        name: "防爆型恆溫試驗箱",
        spec: "防爆安全設計",
        desc: "防爆設計，符合高安全等級電池測試環境需求，適用於有爆炸風險的測試項目。",
        image: "assets/images/products/MFB.jpg",
        specDetails: [
          { label: "防爆等級", value: "符合相關防爆安全規範（依型號）" },
          { label: "溫度精度", value: "±0.5°C" },
          { label: "適用", value: "高安全等級電池測試、爆炸風險實驗環境" }
        ]
      }
    ]
  },
  {
    id: "fixture",
    solution: "battery",
    process: "assembly",
    appTags: ["coin","cylindrical","pouch","prismatic"],
    label: "夾治具與配件",
    description: "各型態電池的標準測試夾具與客製化治具，確保測試接觸穩定、量測結果可靠。",
    products: [
      {
        model: "Prismatic Fixture",
        name: "方形電池測試夾具",
        spec: "標準 / 客製化尺寸",
        desc: "適用方形鋰電芯，穩定低阻抗接觸設計，降低接觸阻抗對量測結果的影響。",
        image: "assets/images/products/fixture-prismatic.jpg",
        specDetails: [
          { label: "適用電池", value: "方形（Prismatic）鋰電芯" },
          { label: "接觸方式", value: "彈性壓合，穩定低阻抗接觸" },
          { label: "尺寸", value: "標準規格 / 可依電芯尺寸客製化" },
          { label: "材質", value: "工程塑膠 + 銅合金導電端子" }
        ]
      },
      {
        model: "Cylindrical Fixture",
        name: "圓柱電池測試夾具",
        spec: "18650 / 21700 / 客製化",
        desc: "適用 18650、21700 等主流圓柱型電芯，多規格型號可選，快速安裝拆卸。",
        image: "assets/images/products/fixture-cylindrical.jpg",
        specDetails: [
          { label: "適用電池", value: "18650 / 21700 / 26650 等圓柱型電芯" },
          { label: "連接方式", value: "彈簧壓接 / 螺絲鎖固（依型號）" },
          { label: "線材", value: "低電阻測試線材（依規格）" },
          { label: "尺寸", value: "多規格，可依電芯尺寸客製化" }
        ]
      },
      {
        model: "Pouch Cell Fixture",
        name: "軟包電池測試夾具",
        spec: "標準 / 含壓力控制版本",
        desc: "針對軟包電芯設計，均勻壓合確保接觸穩定；壓力感測版本可同步記錄膨脹壓力。",
        image: "assets/images/products/fixture-pouch.jpg",
        specDetails: [
          { label: "適用電池", value: "軟包（Pouch Cell）鋰電芯" },
          { label: "壓合方式", value: "均勻壓板壓合" },
          { label: "壓力感測", value: "選配（壓力感測版本）" },
          { label: "尺寸", value: "可依電芯尺寸客製化" }
        ]
      },
      {
        model: "Coin Cell Fixture",
        name: "扣式電池測試夾具",
        spec: "CR2032 / CR2016 等",
        desc: "扣式電池標準測試夾具，適用材料初步評估與半電池研究，接觸穩定、操作簡便。",
        image: "assets/images/products/fixture-coin.jpg",
        specDetails: [
          { label: "適用電池", value: "CR2032 / CR2016 / CR2025 等扣式電池" },
          { label: "接觸方式", value: "彈性壓合" },
          { label: "材質", value: "不鏽鋼 / 銅合金導電端子" },
          { label: "適用", value: "材料評估、半電池研究" }
        ]
      },
      {
        model: "Blade Cell Fixture",
        name: "刀片電池夾具",
        spec: "刀片型電芯適用",
        desc: "專為刀片型電芯設計，大面積均勻壓合接觸，確保高電流測試下的量測一致性。",
        image: "assets/images/products/fixture-blade.jpg",
        specDetails: [
          { label: "適用電池", value: "刀片型（Blade Cell）電芯" },
          { label: "壓合方式", value: "大面積均勻壓板" },
          { label: "適用電流", value: "大電流測試（依型號）" },
          { label: "尺寸", value: "可依電芯尺寸客製化" }
        ]
      },
      {
        model: "Pressure Clamp",
        name: "壓力感測夾具",
        spec: "含壓力感測器",
        desc: "在充放電測試過程中同步監測電池膨脹壓力，結合電化學數據進行安全性與老化分析。",
        image: "assets/images/products/fixture-pressure.jpg",
        specDetails: [
          { label: "功能", value: "充放電同步壓力監測" },
          { label: "感測器", value: "內嵌壓力感測器（輸出壓力數值）" },
          { label: "適用電池", value: "軟包 / 方形電芯（依型號）" },
          { label: "應用", value: "膨脹分析、老化研究、安全性評估" }
        ]
      }
    ]
  },
  {
    id: "assembly",
    solution: "battery",
    process: "assembly",
    appTags: ["coin","cylindrical","pouch"],
    label: "電池組裝設備",
    description: "扣式、軟包與圓柱電池研發型組裝製程設備，適用學研與研發單位。",
    products: [
      {
        model: "Coin Cell Assembly",
        name: "扣式電池組裝設備",
        spec: "手動 / 半自動",
        desc: "適用學研與研發單位的扣式電池組裝，操作簡便、安全可靠，可在手套箱內使用。",
        image: "assets/images/products/assembly-coin.jpg",
        specDetails: [
          { label: "操作方式", value: "手動 / 半自動（依型號）" },
          { label: "適用規格", value: "CR2032 / CR2016 / CR2025 等扣式電池殼" },
          { label: "手套箱相容", value: "是" },
          { label: "適用", value: "材料研發、學研單位扣式電池組裝" }
        ]
      },
      {
        model: "Pouch Assembly",
        name: "軟包電池封裝設備",
        spec: "頂封 / 側封 / 分體式",
        desc: "支援軟包電芯的頂封與側封，提供分體式設計選項，適用研發型試量產製程。",
        image: "assets/images/products/assembly-pouch.jpg",
        specDetails: [
          { label: "封裝方式", value: "頂封 / 側封（分體式）" },
          { label: "封口溫度", value: "可調（依型號）" },
          { label: "封口壓力", value: "可調（依型號）" },
          { label: "適用", value: "軟包電芯研發與試量產組裝" }
        ]
      },
      {
        model: "Cylindrical Assembly",
        name: "圓柱電池組裝設備",
        spec: "研發型",
        desc: "適用圓柱型電芯捲繞與組裝製程，可搭配測試系統進行從組裝到測試的全程評估。",
        image: "assets/images/products/assembly-cylindrical.jpg",
        specDetails: [
          { label: "適用規格", value: "18650 / 21700 / 其他圓柱型" },
          { label: "操作方式", value: "研發型手動 / 半自動" },
          { label: "適用", value: "圓柱電芯捲繞組裝、研發評估" }
        ]
      }
    ]
  },
  /* ─────────────── 液流電池研究治具 ─────────────── */
  {
    id: "flow-battery",
    solution: "flow",
    process: "research-fixture",
    appTags: ["flow"],
    label: "液流電池研究治具",
    description: "適用釩液流、鋅基液流、有機液流等多種體系，覆蓋材料評估、電池組裝到系統集成測試。",
    products: [
      {
        model: "FRS-GR-2.0-S",
        name: "可堆疊液流電池治具（2×2 cm）",
        spec: "2×2 cm 活性面積 / S 流道 / 可堆疊",
        desc: "石墨雙極板 S 蛇形流道設計，支援釩液流、有機液流等多體系；模組化可堆疊結構，可快速組裝多電池串並聯測試。",
        image: "assets/images/products/tising-frs-2-s.jpg",
        specDetails: [
          { label: "活性面積", value: "2×2 cm²" },
          { label: "流道類型", value: "S 蛇形流道" },
          { label: "典型電流密度", value: "200 mA/cm²（VFB 測試）" },
          { label: "庫倫效率 CE", value: "95%" },
          { label: "電壓效率 VE", value: "82%" },
          { label: "能量效率 EE", value: "80%" },
          { label: "容量保持率", value: "99.6%（100 mL/min 流速）" },
          { label: "最大測試電流密度", value: "280 mA/cm²" },
          { label: "典型內阻", value: "150 mΩ" },
          { label: "適用電解質體系", value: "釩液流（VFB）、有機液流、鹽水電池等" }
        ]
      },
      {
        model: "FRS-GR-3.0-S",
        name: "可堆疊液流電池治具（3×3 cm）",
        spec: "3×3 cm 活性面積 / 可堆疊",
        desc: "3×3 cm 中型面積版本，適合材料初期放大評估與化成測試，流道均勻性更佳。",
        image: "assets/images/products/tising-frs-3-s.jpg",
        specDetails: [
          { label: "活性面積", value: "3×3 cm²" },
          { label: "流道類型", value: "S 蛇形流道 / 斜對插流道（I）/ 平行 S 流道（PS）" },
          { label: "典型電流密度", value: "200 mA/cm²（VFB 測試）" },
          { label: "庫倫效率 CE", value: "95%" },
          { label: "電壓效率 VE", value: "82%" },
          { label: "能量效率 EE", value: "80%" },
          { label: "最大測試電流密度", value: "280 mA/cm²" },
          { label: "適用體系", value: "釩液流、有機液流、鹽水電池等" }
        ]
      },
      {
        model: "FRS-GR-5.0-S",
        name: "可堆疊液流電池治具（5×5 cm）",
        spec: "5×5 cm 活性面積 / 可堆疊",
        desc: "5×5 cm 大面積版本，適合中試規模材料驗證與電極優化研究，支援更高電流測試。",
        image: "assets/images/products/tising-frs-5-s.jpg",
        specDetails: [
          { label: "活性面積", value: "5×5 cm²" },
          { label: "流道類型", value: "S 蛇形 / 斜對插 / 平行 S（依型號）" },
          { label: "典型電流密度", value: "200 mA/cm²（VFB 測試）" },
          { label: "庫倫效率 CE", value: "95%" },
          { label: "電壓效率 VE", value: "82%" },
          { label: "能量效率 EE", value: "80%" },
          { label: "最大測試電流密度", value: "320 mA/cm²" },
          { label: "適用體系", value: "釩液流、有機液流、鹽水電池等" }
        ]
      },
      {
        model: "FRC-GR-2.0-S",
        name: "標準液流電池治具（2×2 cm）",
        spec: "2×2 cm / 石墨雙極板 / 多流道",
        desc: "經典型液流電池研究治具，石墨集流體設計，結構穩固、密封可靠，適合長期循環耐久性測試。",
        image: "assets/images/products/tising-frc-2-s.jpg",
        specDetails: [
          { label: "活性面積", value: "2×2 cm²" },
          { label: "流道選項", value: "S 蛇形（-S）/ 斜對插（-I）" },
          { label: "典型電流密度", value: "200 mA/cm²（VFB 測試）" },
          { label: "庫倫效率 CE", value: "95%" },
          { label: "電壓效率 VE", value: "82%" },
          { label: "能量效率 EE", value: "80%" },
          { label: "容量保持率", value: "99.6%（100 mL/min）" },
          { label: "最大電流密度", value: "280 mA/cm²" },
          { label: "材質", value: "石墨雙極板 + 碳布 / 碳紙電極" }
        ]
      },
      {
        model: "FRQ-GR-3.0",
        name: "快裝液流電池治具（3×3 cm）",
        spec: "3×3 cm / 快速拆裝設計",
        desc: "快裝設計，膜電極更換時間大幅縮短，適合高通量膜材篩選與電解液配方研究。",
        image: "assets/images/products/tising-frq-3.jpg",
        specDetails: [
          { label: "活性面積", value: "3×3 cm²" },
          { label: "設計特點", value: "快裝快拆，可在 5 分鐘內更換膜電極組件" },
          { label: "密封方式", value: "矽膠墊片壓合密封" },
          { label: "適用", value: "高通量膜材篩選、電極優化、電解液評估" }
        ]
      },
      {
        model: "ZIS-SS-PE-ORG-1.6",
        name: "鋅離子氣體擴散液流電池治具",
        spec: "1.6×1.6 cm / 氣體擴散結構",
        desc: "專為鋅空氣、鋅錳等氣體擴散型液流電池設計，支援氣液雙通道，適合鋅基二次電池研究。",
        image: "assets/images/products/tising-zis-1.6.jpg",
        specDetails: [
          { label: "活性面積", value: "1.6×1.6 cm²" },
          { label: "電極類型", value: "氣體擴散電極（GDE）" },
          { label: "通道設計", value: "氣液雙通道分離" },
          { label: "材質框架", value: "PEEK 工程塑膠，耐強鹼/強酸" },
          { label: "適用電池", value: "鋅空氣、鋅錳、鋅碘等鋅基液流電池" }
        ]
      },
      {
        model: "SES-TSS-PE-2.0",
        name: "固態電解質電池治具",
        spec: "2×2 cm / 不鏽鋼框架 / 適用固態電解質",
        desc: "不鏽鋼框架設計，適用固態與半固態電解質電池研究，可精確控制壓力以確保固態電解質與電極良好接觸。",
        image: "assets/images/products/tising-ses-2.jpg",
        specDetails: [
          { label: "活性面積", value: "2×2 cm²" },
          { label: "框架材質", value: "316L 不鏽鋼" },
          { label: "密封方式", value: "PTFE 墊片 + 螺絲預壓" },
          { label: "壓力控制", value: "可調式螺桿壓力施加" },
          { label: "適用體系", value: "固態電解質電池（SSB）、半固態 Li-S、固態鋰電池" }
        ]
      }
    ]
  },

  /* ─────────────── 電解槽與制氫設備 ─────────────── */
  {
    id: "electrolysis",
    solution: "hydrogen",
    process: "electrolysis",
    appTags: ["hydrogen"],
    label: "電解槽與制氫設備",
    description: "涵蓋實驗室級流動電解槽研究平台及 AEM 現場制氫系統，適用電化學合成、電解水制氫應用。",
    products: [
      {
        model: "FES-GR-PE-5.0",
        name: "流動電解槽（5×5 cm）",
        spec: "5×5 cm / 石墨電極 / PTFE 框架",
        desc: "石墨電極 + PTFE 框架流動電解槽，適用電化學有機合成、CO₂ 電催化還原、電解水等多種電化學反應研究。",
        image: "assets/images/products/tising-fes-5.jpg",
        specDetails: [
          { label: "活性面積", value: "5×5 cm²" },
          { label: "電極材質", value: "石墨 / 多孔碳紙（依需求）" },
          { label: "框架材質", value: "PTFE（可選：PEEK）" },
          { label: "適用電解質", value: "酸性 / 中性 / 鹼性水溶液" },
          { label: "流量範圍", value: "0.5～300 mL/min（推薦泵型搭配）" },
          { label: "適用研究", value: "電解水制氫、CO₂還原、有機電合成、氯鹼電解" }
        ]
      },
      {
        model: "FEQ-GR-PTFE-2.0",
        name: "快裝型流動電解槽（2×2 cm）",
        spec: "2×2 cm / 快裝設計 / PTFE",
        desc: "快裝嵌入式設計，膜電極更換便利；小面積高通量，適合膜材與催化劑快速篩選。",
        image: "assets/images/products/tising-feq-2.jpg",
        specDetails: [
          { label: "活性面積", value: "2×2 cm²（D2.0版本）" },
          { label: "框架材質", value: "PTFE" },
          { label: "密封", value: "FKM 氟橡膠墊片" },
          { label: "特點", value: "嵌入式快裝設計，更換 MEA 無需拆解整體框架" },
          { label: "適用", value: "膜材篩選、電催化劑評估、小批量電合成研究" }
        ]
      },
      {
        model: "ALK-CSS-系列",
        name: "鹼性隔膜電解槽",
        spec: "鹼性體系 / 可堆疊 / 多面積規格",
        desc: "鹼性 AEM/隔膜電解水制氫測試平台，支援多片堆疊，可進行膜材、催化劑與操作條件系統評估。",
        image: "assets/images/products/tising-alk.jpg",
        specDetails: [
          { label: "電解體系", value: "鹼性（KOH 溶液）/ AEM" },
          { label: "面積規格", value: "2×2 / 3×3 / 5×5 cm²（依型號）" },
          { label: "堆疊方式", value: "雙極板可堆疊，最多 N 片（依型號）" },
          { label: "電極材質", value: "不鏽鋼 / 鎳基合金（Ni foam）" },
          { label: "操作溫度", value: "20～80°C" },
          { label: "適用研究", value: "AEM 電解水膜材評估、OER/HER 電催化研究" }
        ]
      },
      {
        model: "WS-600L",
        name: "AEM 電解制氫系統（500 L/h）",
        spec: "500 L/h H₂ / AEM / 2.5 kW / AC220V",
        desc: "採用陰離子交換膜（AEM）電解技術，結合非貴金屬催化劑，低能耗高壽命；適用實驗室現場制氫及小型氫站應用。",
        image: "assets/images/products/ws-600l.jpg",
        specDetails: [
          { label: "額定氫氣產率", value: "500 L/h" },
          { label: "電解技術", value: "陰離子交換膜（AEM）" },
          { label: "額定功率", value: "2.5 kW" },
          { label: "電氣接口", value: "單相 AC220V / 16A" },
          { label: "氫氣輸出純度", value: "≥99.5%（乾燥後可達 99.995%）" },
          { label: "氫氣輸出壓力", value: "常壓（可選 0.2～1.6 MPa 訂製）" },
          { label: "耗水量", value: "約 0.6 L/h" },
          { label: "進水電導率", value: "< 20 μS/cm（純水）" },
          { label: "工作環境溫度", value: "0～50°C" },
          { label: "0→100% 啟動時間", value: "約 5 min（25°C）" },
          { label: "外型尺寸", value: "482×266×634 mm（標準機架）" },
          { label: "系統壽命", value: "10 年" }
        ]
      },
      {
        model: "WS-2000L",
        name: "AEM 電解制氫系統（2000 L/h）",
        spec: "2000 L/h H₂ / AEM / 10 kW / AC380V",
        desc: "大產能版本，三相供電，適合中型制氫站、風光配套儲氫及工業現場制氫應用，支援 SCADA 遠端監控。",
        image: "assets/images/products/ws-2000l.jpg",
        specDetails: [
          { label: "額定氫氣產率", value: "2000 L/h" },
          { label: "電解技術", value: "陰離子交換膜（AEM）" },
          { label: "額定功率", value: "10 kW" },
          { label: "電氣接口", value: "三相 AC380V / 16A" },
          { label: "氫氣輸出純度", value: "≥99.5%（乾燥後可達 99.995%）" },
          { label: "耗水量", value: "約 2.3 L/h" },
          { label: "遠端監控", value: "TCP/IP，可接 SCADA 系統" },
          { label: "動態響應時間", value: "< 30 s（匹配可再生能源波動）" },
          { label: "工作環境溫度", value: "0～50°C" },
          { label: "系統壽命", value: "10 年" }
        ]
      },
      {
        model: "WS-HD10M",
        name: "氫氣乾燥機",
        spec: "出口純度 ≥99.995% / 雙罐切換",
        desc: "搭配 AEM 電解制氫系統使用，雙罐分子篩切換設計，將 99.5% 氫氣提純至 99.995% 以上，適用高純氫氣應用場景。",
        image: "assets/images/products/ws-hd10m.jpg",
        specDetails: [
          { label: "入口氫氣純度", value: "≥99.5%" },
          { label: "出口氫氣純度", value: "≥99.995%" },
          { label: "乾燥方式", value: "雙罐分子篩變溫吸附（TSA）" },
          { label: "露點監測", value: "出口端露點傳感器自動切換再生" },
          { label: "安裝方式", value: "可與制氫系統共用標準 600mm 深機架" },
          { label: "操作介面", value: "觸控屏 HMI，支援遠端監測" }
        ]
      }
    ]
  },

  /* ─────────────── 燃料電池研究設備 ─────────────── */
  {
    id: "fuel-cell",
    solution: "fuel",
    process: "research-fixture",
    appTags: ["fuel"],
    label: "燃料電池研究設備",
    description: "質子交換膜燃料電池（PEMFC）測試治具，適用 MEA 評估、電催化劑篩選與耐久性研究。",
    products: [
      {
        model: "PEMFC-CSS-5.0",
        name: "質子交換膜燃料電池治具（5×5 cm）",
        spec: "5×5 cm 活性面積 / 石墨雙極板 / PEMFC",
        desc: "適用 PEMFC 單電池研究，石墨雙極板加工精密，流道均一性高，可評估 MEA 性能與長期穩定性。",
        image: "assets/images/products/tising-pemfc-5.jpg",
        specDetails: [
          { label: "活性面積", value: "5×5 cm²" },
          { label: "電解質類型", value: "質子交換膜（PEM）" },
          { label: "雙極板材質", value: "石墨（耐腐蝕，低接觸電阻）" },
          { label: "流道設計", value: "直流道 / 蛇形流道（依需求）" },
          { label: "工作溫度", value: "60～80°C（搭配加熱系統）" },
          { label: "氣體通道", value: "陽極（H₂）/ 陰極（Air/O₂）分離通道" },
          { label: "壓力控制", value: "螺桿均勻施壓，可達設定夾緊力" },
          { label: "適用研究", value: "MEA 評估、催化劑篩選、耐久性測試" }
        ]
      },
      {
        model: "PEMFC-CSS-25.0",
        name: "質子交換膜燃料電池治具（25 cm²）",
        spec: "25 cm² 活性面積 / 多流道設計 / PEMFC",
        desc: "25 cm² 中型面積版本，電流分布更均勻，適合電池組件與系統整合前的性能驗證。",
        image: "assets/images/products/tising-pemfc-25.jpg",
        specDetails: [
          { label: "活性面積", value: "25 cm²（5×5 cm 框架）" },
          { label: "雙極板材質", value: "石墨或不鏽鋼鍍層" },
          { label: "密封方式", value: "矽膠 O 形圈壓合密封" },
          { label: "適用工作溫度", value: "至 90°C" },
          { label: "適用研究", value: "MEA 耐久性、多流道優化、系統整合前驗證" }
        ]
      },
      {
        model: "PEMFC-CSS-100.0",
        name: "質子交換膜燃料電池治具（100 cm²）",
        spec: "100 cm² 活性面積 / 大面積量產驗證",
        desc: "100 cm² 量產驗證等級，適合燃料電池組件量產前性能一致性驗證與批次抽樣測試。",
        image: "assets/images/products/tising-pemfc-100.jpg",
        specDetails: [
          { label: "活性面積", value: "100 cm²（10×10 cm 框架）" },
          { label: "雙極板材質", value: "石墨 / 金屬鍍層" },
          { label: "流道設計", value: "並聯蛇形（多流道均一化設計）" },
          { label: "密封方式", value: "精密平面壓合密封" },
          { label: "適用研究", value: "量產驗證、批次一致性測試、系統集成前評估" }
        ]
      }
    ]
  },

  /* ─────────────── 離子交換膜材料 ─────────────── */
  {
    id: "membrane",
    solution: "membrane",
    process: "materials",
    appTags: ["fuel","flow","hydrogen","industrial"],
    label: "離子交換膜材料",
    description: "涵蓋燃料電池、液流電池、電解水制氫及工業電解用多種質子/陰離子交換膜，提供從研發到量產的膜材解決方案。",
    products: [
      {
        model: "N-30 系列",
        name: "燃料電池用質子交換膜",
        spec: "8～15 μm / ePTFE 增強 / ≥0.15 S/cm",
        desc: "超薄 ePTFE 增強型質子交換膜，高電導率、低歐姆損耗，適用 PEMFC 和 PEM 電解水高電流密度操作。",
        image: "assets/images/products/kerun-n30.jpg",
        specDetails: [
          { label: "厚度", value: "8～15 μm" },
          { label: "增強層", value: "ePTFE" },
          { label: "拉伸強度", value: "≥46 MPa" },
          { label: "斷裂伸長率", value: "≥150%" },
          { label: "電導率", value: "≥0.15 S/cm（80°C, 90%RH）" },
          { label: "適用", value: "質子交換膜燃料電池（PEMFC）、PEM 電解水" }
        ]
      },
      {
        model: "N-21 系列",
        name: "液流儲能電池用質子交換膜",
        spec: "51 μm / 無增強層 / ≥0.13 S/cm",
        desc: "為液流電池儲能優化設計，低釩離子滲透率、高電導率，延長電池循環壽命並減少容量衰減。",
        image: "assets/images/products/kerun-n21.jpg",
        specDetails: [
          { label: "厚度", value: "51 μm（另有 62 μm 等規格）" },
          { label: "增強層", value: "無（均質膜）" },
          { label: "拉伸強度", value: "≥30 MPa" },
          { label: "斷裂伸長率", value: "≥120%" },
          { label: "電導率", value: "≥0.13 S/cm（23°C, 100%RH）" },
          { label: "適用", value: "全釩液流電池（VFB）、有機液流電池儲能" }
        ]
      },
      {
        model: "N-11 系列",
        name: "PEM 電解水制氫用質子交換膜",
        spec: "100～180 μm / 厚膜高強度 / ≥0.11 S/cm",
        desc: "PEM 電解水專用厚膜，耐高壓差、抗氣體滲透，支援高電流密度電解操作，系統壽命長。",
        image: "assets/images/products/kerun-n11.jpg",
        specDetails: [
          { label: "厚度", value: "100 / 125 / 180 μm" },
          { label: "增強層", value: "無（均質膜）" },
          { label: "拉伸強度", value: "≥35 MPa" },
          { label: "斷裂伸長率", value: "≥150%" },
          { label: "電導率", value: "≥0.11 S/cm（23°C, 100%RH）" },
          { label: "適用", value: "PEM 電解水制氫（PEMEL）設備" }
        ]
      },
      {
        model: "N-R 系列",
        name: "高強度增強型電解水膜",
        spec: "80～110 μm / PEEK 增強 / 含消氫層可選",
        desc: "PEEK 纖維增強，尺寸穩定性佳；可選消氫層設計，進一步降低氫氣滲透，提升系統安全性。",
        image: "assets/images/products/kerun-nr.jpg",
        specDetails: [
          { label: "厚度", value: "80 / 110 μm" },
          { label: "增強層", value: "PEEK 纖維" },
          { label: "拉伸強度", value: "≥40 MPa" },
          { label: "斷裂伸長率", value: "≥30%" },
          { label: "電導率", value: "≥0.12 S/cm（23°C, 100%RH）" },
          { label: "可選項", value: "含消氫層（降低 H₂ 滲透至陽極側）" },
          { label: "適用", value: "高壓 PEM 電解水、高電流密度制氫" }
        ]
      },
      {
        model: "N-41 / N-51 系列",
        name: "電解與水處理用複合離子交換膜",
        spec: "200～240 μm / PTFE 增強 / 工業電解",
        desc: "PTFE 增強複合離子交換膜，適用工業電解、高鹽廢水處理、電滲析及特殊化工應用。",
        image: "assets/images/products/kerun-n41.jpg",
        specDetails: [
          { label: "厚度", value: "N-41：200/240 μm；N-515：180 μm" },
          { label: "增強層", value: "PTFE" },
          { label: "拉伸強度", value: "≥42 MPa" },
          { label: "斷裂伸長率", value: "≥50%（N-41）/ ≥70%（N-51）" },
          { label: "適用", value: "工業電解製氯、蝕刻液回收銅、電滲析脫鹽、高鹽廢水處理" }
        ]
      },
      {
        model: "Thinkre-AEM-33",
        name: "陰離子交換膜（AEM 33 μm）",
        spec: "33 μm / AEM / 庫倫效率 98.5%",
        desc: "無 PFSA 成分的陰離子交換膜，非貴金屬相容性佳，適用液流電池和鹼性 AEM 電解水，循環壽命 1500+ 次（實測）。",
        image: "assets/images/products/thinkre-aem-33.jpg",
        specDetails: [
          { label: "膜厚度", value: "33 μm（±2 μm）" },
          { label: "膜類型", value: "陰離子交換膜（AEM），無 PFSA" },
          { label: "拉伸強度", value: "50 MPa（乾態）" },
          { label: "斷裂伸長率", value: "110%" },
          { label: "穿刺強度", value: "900 gf（濕態 >600 gf）" },
          { label: "庫倫效率 CE", value: "98.50%（150 mA/cm²，50°C）" },
          { label: "電壓效率 VE", value: "87.00%" },
          { label: "能量效率 EE", value: "86.00%" },
          { label: "循環壽命", value: "1500+ 次（單電池實測，持續提升中）" },
          { label: "安裝方式", value: "乾態直接組裝，無需預處理" },
          { label: "適用", value: "液流電池、鹼性 AEM 電解水制氫" }
        ]
      },
      {
        model: "Thinkre-AEM-65",
        name: "陰離子交換膜（AEM 65 μm）",
        spec: "65 μm / AEM / 循環壽命 2500+ 次",
        desc: "厚膜版本，氣體阻隔性更優，長期耐久性出色；實測 2500+ 次循環後 CE/EE 仍穩定。",
        image: "assets/images/products/thinkre-aem-65.jpg",
        specDetails: [
          { label: "膜厚度", value: "65 μm" },
          { label: "膜類型", value: "陰離子交換膜（AEM），無 PFSA" },
          { label: "循環壽命", value: "2500+ 次（單電池實測）" },
          { label: "氣體阻隔性", value: "優於 33 μm 版本" },
          { label: "適用", value: "液流電池長期耐久性測試、鹼性電解水" }
        ]
      }
    ]
  },

  /* ─────────────── 精密分析儀器 ─────────────── */
  {
    id: "instruments",
    solution: "instruments",
    process: "analysis",
    appTags: ["industrial","cylindrical","pouch","prismatic","flow","hydrogen"],
    label: "精密分析儀器",
    description: "在線密度濃度計、金屬離子濃度分析儀、孔隙率/密度測試儀，適用石化、新能源材料、半導體及製藥等製程監測。",
    products: [
      {
        model: "MAZ-Xf200",
        name: "在線金屬離子濃度分析儀",
        spec: "X 射線螢光 / 在線 / 無試劑",
        desc: "基於莫塞定律的軟 X 射線螢光分析，可在線定量多種金屬離子（Cu、Fe、Ni 等），無廢液排出，適合電鍍、電池材料及半導體製程監測。",
        image: "assets/images/products/mayzum-xf200.jpg",
        specDetails: [
          { label: "分析原理", value: "軟 X 射線螢光（XRF），莫塞定律定量" },
          { label: "適用金屬", value: "Cu、Fe、Ni、Co、Mn 等多種金屬離子" },
          { label: "試劑消耗", value: "無廢液/廢氣排出，無需化學試劑" },
          { label: "自清洗", value: "內建自清洗功能，確保量測精度" },
          { label: "通訊", value: "Modbus / 4-20mA / OPC-UA（依版本）" },
          { label: "適用場景", value: "電鍍槽液監控、電池材料製程、蝕刻液管控" }
        ]
      },
      {
        model: "MAZ-Ra300",
        name: "在線成分分析儀",
        spec: "光譜分析 / 多探頭 / 無試劑",
        desc: "多探頭光譜型在線成分分析儀，可同時監測多點濃度，支援酸鹼有機溶劑等複雜溶液成分分析。",
        image: "assets/images/products/mayzum-ra300.jpg",
        specDetails: [
          { label: "分析原理", value: "近紅外/中紅外光譜或折光率（依型號）" },
          { label: "探頭數量", value: "最多支援 6 個探頭（一台主機）" },
          { label: "安裝方式", value: "浸入式或非接觸式（部分工況）" },
          { label: "試劑消耗", value: "無需化學試劑" },
          { label: "適用成分", value: "硫酸、HF、NMP、DMF、酒精、雙氧水等" },
          { label: "通訊介面", value: "RS485 / 4-20mA / Modbus" }
        ]
      },
      {
        model: "MAY-2001",
        name: "振動法在線密度濃度計",
        spec: "振動管法 / 精度 ±0.001 g/cm³ / 在線",
        desc: "振動管共振頻率法測量液體密度，精度高、響應快；廣泛用於電池漿料、酸液、鹼液的在線濃度監控。",
        image: "assets/images/products/mayzum-may2001.jpg",
        specDetails: [
          { label: "測量原理", value: "振動管法（共振頻率）" },
          { label: "密度測量精度", value: "±0.001 g/cm³" },
          { label: "量程", value: "0.5～3.0 g/cm³（依工況）" },
          { label: "溫度補償", value: "內建溫度感測器，自動補償" },
          { label: "輸出", value: "密度值、對應濃度（可預設轉換曲線）" },
          { label: "適用場景", value: "電池漿料（NMP/PVDF/正負極材料）、硫酸/鹼液製程" }
        ]
      },
      {
        model: "MAY-6001",
        name: "高精度在線密度濃度計",
        spec: "高精度 / ±0.0005 g/cm³ / 在線",
        desc: "高精度版本，適用半導體/高純化學品精密濃度控制，精度達 ±0.0005 g/cm³，支援多種通訊協議。",
        image: "assets/images/products/mayzum-may6001.jpg",
        specDetails: [
          { label: "測量精度", value: "±0.0005 g/cm³" },
          { label: "重複性", value: "±0.0002 g/cm³" },
          { label: "溫度範圍", value: "0～150°C" },
          { label: "適用場景", value: "半導體清洗液、高純酸鹼、醫藥製程" }
        ]
      },
      {
        model: "MAYA 系列",
        name: "全自動密度與孔隙率測試儀",
        spec: "阿基米德法 / 全自動 / 密度 + 孔隙率",
        desc: "全自動阿基米德排液法測量固體密度和孔隙率，適用電極材料、靶材、粉末壓實件等固體樣品表征。",
        image: "assets/images/products/mayzum-maya.jpg",
        specDetails: [
          { label: "測量方法", value: "阿基米德排液法（固體密度 + 孔隙率）" },
          { label: "密度精度", value: "±0.001 g/cm³" },
          { label: "孔隙率範圍", value: "0.01%～99%（開孔 + 閉孔）" },
          { label: "自動化程度", value: "全自動測量，無人值守" },
          { label: "適用樣品", value: "電池電極片、燒結靶材、陶瓷粉末、多孔碳材料" },
          { label: "輸出", value: "密度值、開孔率、閉孔率、吸水率等" }
        ]
      }
    ]
  },

  /* ─────────────── 儲能與氫能系統 ─────────────── */
  {
    id: "energy-storage",
    solution: "storage",
    process: "storage-system",
    appTags: ["storage","flow","hydrogen"],
    label: "儲能與氫能系統",
    description: "大型儲能系統、制氫設備及電池安全測試設備，詳細規格請直接聯絡福盛科技洽詢。",
    products: [
      {
        model: "大力儲能系統",
        name: "大型液流儲能系統",
        spec: "大容量液流電池儲能（規格洽詢）",
        desc: "大型液流電池儲能系統解決方案，適用工業電力調峰、再生能源配套及大型儲能站，詳細規格請聯絡福盛科技取得完整資料。",
        image: "assets/images/products/cat-storage.svg",
        specDetails: [
          { label: "應用場景", value: "工業電力調峰、再生能源配套儲能、大型儲能站" },
          { label: "電池類型", value: "液流電池（詳細體系請洽詢）" },
          { label: "規格", value: "請聯絡福盛科技取得完整技術規格資料" }
        ]
      },
      {
        model: "氫能製程設備",
        name: "氫能製程設備",
        spec: "制氫 / 氫能應用（規格洽詢）",
        desc: "氫能設備解決方案，涵蓋電解制氫、氫氣儲運及氫能應用系統，詳細規格請聯絡福盛科技。",
        image: "assets/images/products/cat-hydrogen.svg",
        specDetails: [
          { label: "應用場景", value: "現場制氫、氫能儲運、氫燃料電池配套" },
          { label: "設備類型", value: "電解制氫設備、氫能應用周邊系統" },
          { label: "規格", value: "請聯絡福盛科技取得完整技術規格資料" }
        ]
      },
      {
        model: "電池安全檢測設備",
        name: "電池安全檢測設備",
        spec: "電池安全 / 過充/針刺/擠壓（規格洽詢）",
        desc: "電池安全性測試設備，涵蓋過充、針刺、擠壓、短路等多種安全測試項目，符合國際電池安全標準，詳情請洽詢。",
        image: "assets/images/products/cat-safety.svg",
        specDetails: [
          { label: "測試項目", value: "過充、針刺、擠壓、短路、高溫、振動等" },
          { label: "應用", value: "電池芯/模組/PACK 安全認證測試" },
          { label: "規格", value: "請聯絡福盛科技取得完整技術規格資料" }
        ]
      },
      {
        model: "新能源電池製程設備",
        name: "新能源電池製程設備",
        spec: "新能源設備（規格洽詢）",
        desc: "新能源相關設備與解決方案，詳細產品型號與技術規格請聯絡福盛科技取得完整資料。",
        image: "assets/images/products/cat-instruments.svg",
        specDetails: [
          { label: "規格", value: "請聯絡福盛科技取得完整技術規格資料" }
        ]
      }
    ]
  },

  /* ══════════════════════════════════════════════════════
     思邁達（SMIDA）混合 / 研磨 / 雷射 / 表面處理設備
     應用領域分類：依客戶製程場景做六大分組
  ══════════════════════════════════════════════════════ */

  /* ─────────────── 思邁達｜電池材料漿料混合脫泡 ─────────────── */
  {
    id: "smida-mixing-battery",
    solution: "smida",
    process: "smida-mixing-battery",
    appTags: ["smida-battery","smida-lab"],
    label: "電池漿料混合脫泡（思邁達）",
    description: "鋰電池正負極漿料、固態電解質、超級電容器電極漿料的真空脫泡與溫控均質混合，從研發小試到量產放大一站覆蓋。",
    products: [
      {
        model: "TMV-310TTC / 700TTC / 1500TTC / 2000TTC / 4000TTC",
        name: "溫控真空攪拌脫泡機（研發 / 小試）",
        spec: "300mL～4L｜溫控真空｜公自轉轉速比可調",
        desc: "中小容量溫控真空機型，公自轉轉速比可調，非接觸式攪拌，適合實驗室配方開發與鋰電漿料小試驗證，可對應多材料、多容器與多參數研發需求。",
        image: "assets/images/products/smida-mix-temp-vac.jpg",
        specDetails: [
          { label: "容積", value: "300 mL / 700 mL / 1500 mL / 2000 mL / 4000 mL（系列可選）" },
          { label: "攪拌方式", value: "非接觸式公自轉（Planetary）" },
          { label: "真空", value: "真空脫泡（標配）" },
          { label: "溫控", value: "水冷 / 加熱溫控（TTC 款）" },
          { label: "轉速比", value: "公自轉轉速比可調（高配版）" },
          { label: "主要應用", value: "鋰電池正負極漿料、固態電解質、導電劑分散、PVDF 溶液" },
          { label: "規格確認", value: "詳細參數依原廠正式規格書為準，請洽福盛科技" }
        ]
      },
      {
        model: "TMV-10000TTC / 15000TTC / 20000TTC",
        name: "高配版溫控真空攪拌脫泡機（中大型）",
        spec: "10L～20L｜溫控真空｜公自轉轉速比可調",
        desc: "10L～20L 級中大容量高配版機型，轉速比可調，適合研發放大至小量產；可調轉速比對漿料配方窗口較寬，適合對剪切、溫升與脫泡條件敏感的電池漿料製程。",
        image: "assets/images/products/smida-mix-temp-vac-large.jpg",
        specDetails: [
          { label: "容積", value: "10L / 15L / 20L（系列可選）" },
          { label: "攪拌方式", value: "非接觸式公自轉" },
          { label: "真空", value: "真空脫泡（標配）" },
          { label: "溫控", value: "水冷控溫（TTC 款）" },
          { label: "轉速比", value: "公自轉轉速比可調" },
          { label: "主要應用", value: "鋰電池漿料放大試驗、固態電解質制備、試量產批次" },
          { label: "規格確認", value: "詳細參數依原廠正式規格書為準，請洽福盛科技" }
        ]
      },
      {
        model: "TMV-50000TTC-R / TMV-70000TTC-R",
        name: "大容量量產型溫控真空攪拌脫泡機",
        spec: "36L～70L｜溫控真空｜自動上下料",
        desc: "36L（TMV-50000TTC-R）與 70L（TMV-70000TTC-R）量產機型，支援自動上下料，配備水冷控溫與高精度密封系統，適合正負極漿料量產製程；可降低人工上下料負擔並提升批次一致性。",
        image: "assets/images/products/smida-mix-large-batch.jpg",
        specDetails: [
          { label: "容積", value: "36L（-50000 款） / 70L（-70000 款）" },
          { label: "攪拌方式", value: "公自轉、真空、溫控、自動上下料" },
          { label: "溫控", value: "水冷控溫" },
          { label: "自動化", value: "自動上下料（R 型）" },
          { label: "主要應用", value: "大批量鋰電正負極漿料量產、高黏度材料均質脫泡" },
          { label: "規格確認", value: "詳細參數依原廠正式規格書為準，請洽福盛科技" }
        ]
      }
    ]
  },

  /* ─────────────── 思邁達｜電子封裝 / LED / 導電膠混合脫泡 ─────────────── */
  {
    id: "smida-mixing-elec",
    solution: "smida",
    process: "smida-mixing-elec",
    appTags: ["smida-led","smida-adhesive","smida-pcb"],
    label: "電子封裝 / LED / 導電膠混合脫泡（思邁達）",
    description: "LED 封裝膠、環氧樹脂、矽膠、銀膠、導電膠等膠材的真空脫泡與均質混合，消除氣泡缺陷，改善封裝與塗佈品質。",
    products: [
      {
        model: "TMV-310T / 700T / 1500T / 2000T / 4000T",
        name: "真空攪拌脫泡機（可調轉速比）",
        spec: "300mL～4L｜真空｜公自轉轉速比可調",
        desc: "通用型真空攪拌脫泡系列，公自轉轉速比可調，適合 LED 封裝膠、環氧樹脂、矽膠、膠黏劑等膠材混合後去除氣泡，有效降低透光、封裝與黏著缺陷。",
        image: "assets/images/products/smida-mix-vac-adj.jpg",
        specDetails: [
          { label: "容積", value: "300 mL / 700 mL / 1500 mL / 2000 mL / 4000 mL" },
          { label: "攪拌方式", value: "非接觸式公自轉" },
          { label: "真空", value: "真空脫泡（標配）" },
          { label: "溫控", value: "無（需要溫控請選 TTC 款）" },
          { label: "轉速比", value: "公自轉轉速比可調" },
          { label: "主要應用", value: "LED 封裝膠、環氧樹脂、矽膠、導電銀膠、導熱膏" },
          { label: "規格確認", value: "詳細參數依原廠正式規格書為準，請洽福盛科技" }
        ]
      },
      {
        model: "TMV-700TG",
        name: "超高速真空攪拌脫泡機",
        spec: "700mL｜真空｜超高速（最高約 3000 rpm）",
        desc: "超高速版機型，最高轉速可達約 3000 rpm，適合需要高轉速分散與破團聚的膠體材料，如銀膠、導電膠等需高分散效率的材料；高速下材料溫升請評估，必要時改選溫控款。",
        image: "assets/images/products/smida-mix-highspeed.jpg",
        specDetails: [
          { label: "容積", value: "700 mL" },
          { label: "攪拌方式", value: "非接觸式公自轉超高速" },
          { label: "真空", value: "真空脫泡" },
          { label: "最高轉速", value: "約 3000 rpm（請依原廠正式規格書確認）" },
          { label: "主要應用", value: "導電膠、銀膠、高填料膠材的快速分散與脫泡" },
          { label: "規格確認", value: "詳細參數依原廠正式規格書為準，請洽福盛科技" }
        ]
      },
      {
        model: "TM-310T",
        name: "非真空攪拌脫泡機（入門型）",
        spec: "310mL｜非真空｜高配版",
        desc: "非真空型入門機種，採高配版非接觸式攪拌，適合不需要真空脫泡的常規材料混合，如銀膠初期配方開發、矽膠均質、低氣泡敏感材料；導入成本較低，操作便利。",
        image: "assets/images/products/smida-mix-no-vac.jpg",
        specDetails: [
          { label: "容積", value: "310 mL" },
          { label: "攪拌方式", value: "非接觸式公自轉（高配版）" },
          { label: "真空", value: "無（非真空型）" },
          { label: "主要應用", value: "常規膠材混合、銀膠 / 矽膠配方開發、低氣泡敏感材料" },
          { label: "規格確認", value: "詳細參數依原廠正式規格書為準，請洽福盛科技" }
        ]
      }
    ]
  },

  /* ─────────────── 思邁達｜醫療食品 / 研發實驗室 ─────────────── */
  {
    id: "smida-mixing-lab",
    solution: "smida",
    process: "smida-mixing-lab",
    appTags: ["smida-medical","smida-lab","smida-adhesive"],
    label: "醫療食品 / 研發實驗室混合脫泡（思邁達）",
    description: "醫療器材、生物工程、食品 GMP 場景的非接觸式潔淨混合脫泡方案，以及研發端小樣本多配方快速測試設備。",
    products: [
      {
        model: "TMV-2000TTC / TMV-400TTC",
        name: "醫藥 / 食品級溫控真空攪拌脫泡機",
        spec: "400mL～2L｜GMP 潔淨｜316 不鏽鋼｜非接觸攪拌",
        desc: "專為醫療材料、生物工程與食品配方設計的潔淨機型，強調 GMP 環境適配、316 不鏽鋼容器可定制、非接觸式攪拌降低交叉污染風險；可對接後端灌裝設備，適合少量生產與配方驗證。",
        image: "assets/images/products/smida-mix-medical.jpg",
        specDetails: [
          { label: "容積", value: "400 mL / 2000 mL（系列可選）" },
          { label: "攪拌方式", value: "非接觸式公自轉（無葉片接觸）" },
          { label: "真空", value: "真空脫泡（標配）" },
          { label: "溫控", value: "水冷 / 加熱溫控（TTC 款）" },
          { label: "容器材質", value: "316 不鏽鋼（可定制）" },
          { label: "潔淨適配", value: "GMP / 無菌環境適配（請與原廠確認具體合規範疇）" },
          { label: "主要應用", value: "醫療材料、生物工程、食品配方、環氧 / 矽膠潔淨混合" },
          { label: "規格確認", value: "詳細參數依原廠正式規格書為準，GMP 合規條件請洽原廠確認" }
        ]
      },
      {
        model: "TM-310D",
        name: "單工位攪拌脫泡機（桌上型）",
        spec: "≤150mL｜單工位｜真空可選配",
        desc: "單工位小容量桌上型機種，真空功能可選配，最大容量約 150mL 級，適合學校、研究室、企業研發端小樣本多配方快速測試；佔地小、導入成本低，是研發實驗室的入門引流機型。",
        image: "assets/images/products/smida-mix-single.jpg",
        specDetails: [
          { label: "容積", value: "最大約 150 mL（依夾具）" },
          { label: "攪拌方式", value: "非接觸式公自轉（單工位）" },
          { label: "真空", value: "可選配" },
          { label: "主要應用", value: "研發端小樣本、多配方快速測試、導電漿料、結構膠、實驗室少量混合" },
          { label: "規格確認", value: "詳細參數依原廠正式規格書為準，請洽福盛科技" }
        ]
      },
      {
        model: "TMV-1000TT / 1500TT / 2000TT",
        name: "真空攪拌脫泡機（無溫控高配版）",
        spec: "1L～2L｜真空｜轉速比可調｜無溫控",
        desc: "高配版真空機型，公自轉轉速比可調，不含主動溫控，適合不需嚴格控溫但仍需真空脫泡與轉速條件調整的材料，如環氧、矽膠、膠黏劑等研發 / 試產場景；相對 TTC 款成本更可控。",
        image: "assets/images/products/smida-mix-vac-no-temp.jpg",
        specDetails: [
          { label: "容積", value: "1000 mL / 1500 mL / 2000 mL" },
          { label: "攪拌方式", value: "非接觸式公自轉（高配版）" },
          { label: "真空", value: "真空脫泡（標配）" },
          { label: "溫控", value: "無（不需要主動溫控場景）" },
          { label: "轉速比", value: "公自轉轉速比可調" },
          { label: "主要應用", value: "膠黏劑、環氧樹脂、矽膠研發，不需控溫的材料混合" },
          { label: "規格確認", value: "詳細參數依原廠正式規格書為準，請洽福盛科技" }
        ]
      }
    ]
  },

  /* ─────────────── 思邁達｜三輥研磨機 ─────────────── */
  {
    id: "smida-grind",
    solution: "smida",
    process: "smida-grind",
    appTags: ["smida-battery","smida-adhesive","smida-led","smida-lab"],
    label: "三輥研磨機（思邁達）",
    description: "高精密三輥研磨機，適用高黏度漿料的細化、分散與均質，可與攪拌脫泡機形成「先分散、再脫泡」的完整製程方案。",
    products: [
      {
        model: "TRM-50 / TRM-50EP",
        name: "高精密三輥研磨機（50mm 輥）",
        spec: "50mm 輥｜可選氧化鋁 / 氧化鋯 / 碳化矽 / 不鏽鋼輥",
        desc: "50mm 桌上型高精密三輥研磨機，輥輪材料可依需求選配（氧化鋁、氧化鋯、碳化矽或不鏽鋼），可用於高黏度材料的顆粒細化與均勻分散，改善塗佈 / 印刷品質。EP 款具強化型設計。",
        image: "assets/images/products/smida-grind-50.jpg",
        specDetails: [
          { label: "輥徑", value: "50 mm" },
          { label: "輥輪材料", value: "氧化鋁 / 氧化鋯 / 碳化矽 / 不鏽鋼（可選）" },
          { label: "間隙調節", value: "精密間隙調節（高精密版）" },
          { label: "主要應用", value: "新能電池導電材料、導電膠、膠黏劑、醫療材料、電子元器件膠、化妝品、油墨" },
          { label: "規格確認", value: "詳細參數依原廠正式規格書為準，請洽福盛科技" }
        ]
      },
      {
        model: "TRM-65EP",
        name: "高精密三輥研磨機（65mm 輥）",
        spec: "65mm 輥｜更高處理量｜精密間隙調節",
        desc: "65mm 加大型三輥研磨機，比 50mm 款具更高處理能力，適合研發放大至小批量；延續高精密間隙調節、壓力 / 速度控制與多輥輪材料選配，適合金屬漿料、電子膠與油墨等高黏度材料研磨分散。",
        image: "assets/images/products/smida-grind-65.jpg",
        specDetails: [
          { label: "輥徑", value: "65 mm" },
          { label: "輥輪材料", value: "依需求選配（請洽原廠）" },
          { label: "間隙調節", value: "高精密版（EP 款）" },
          { label: "主要應用", value: "新能電池漿料、金屬漿料、電子元器件膠、化妝品、油墨、膠黏劑放大批次" },
          { label: "規格確認", value: "詳細參數依原廠正式規格書為準，請洽福盛科技" }
        ]
      }
    ]
  },

  /* ─────────────── 思邁達｜雷射打標 / 切割 / 分板 ─────────────── */
  {
    id: "smida-laser",
    solution: "smida",
    process: "smida-laser",
    appTags: ["smida-pcb","smida-led","smida-lab"],
    label: "雷射打標 / 切割 / 分板（思邁達）",
    description: "PCB / SMT / FPC 雷射打標、切割與分板設備，整合視覺定位、OCR 智能檢測與 MES 追溯，適合電子製造批量化標識與精密薄材加工。",
    products: [
      {
        model: "CS-60DV-H / CS-75DV-H",
        name: "高精密全自動雷射打標機",
        spec: "高精密版｜OCR 智能檢測｜MES 整合｜CCD 視覺",
        desc: "高精密全自動打標機，強調高精度校正、OCR 智能檢測、CCD 視覺定位與 MES 整合，適合需條碼、序號、OCR 與品質追溯的電子製造製程；可應用於 PPA、EMC、PCI、燈條、鋁基板與陶瓷基板。",
        image: "assets/images/products/smida-laser-mark-h.jpg",
        specDetails: [
          { label: "打標方式", value: "全自動雷射打標（高精密 H 版）" },
          { label: "功能", value: "OCR 智能檢測、MES 資料整合、CCD 視覺定位、高速掃描" },
          { label: "標識類型", value: "二維碼、條碼、序號、字符、圖案" },
          { label: "雷射源", value: "依材料選擇 UV / 光纖 / CO₂（請洽原廠確認）" },
          { label: "主要應用", value: "PPA、EMC、PCI、燈條、鋁基板、陶瓷基板追溯標識" },
          { label: "規格確認", value: "詳細參數依原廠正式規格書為準，請洽福盛科技" }
        ]
      },
      {
        model: "CS-60DV / CS-75DV",
        name: "全自動雷射打標機（通用型）",
        spec: "全自動｜CCD 視覺定位｜掃碼 / OCR 檢測",
        desc: "通用型全自動打標機，主打效率、精準、品質與操作便利，可搭配 CCD 視覺定位與掃碼 / OCR 檢測，適合常規自動化標識與追溯系統，應用於 FPC、EMC、燈條、鋁基板與陶瓷基板等。",
        image: "assets/images/products/smida-laser-mark.jpg",
        specDetails: [
          { label: "打標方式", value: "全自動雷射打標" },
          { label: "功能", value: "CCD 視覺定位、掃碼 / OCR 檢測" },
          { label: "標識類型", value: "二維碼、條碼、字符、圖案" },
          { label: "主要應用", value: "FPC、EMC、燈條、鋁基板、陶瓷基板批量標識與追溯" },
          { label: "規格確認", value: "詳細參數依原廠正式規格書為準，請洽福盛科技" }
        ]
      },
      {
        model: "CS-450SMT",
        name: "PCB / SMT 在線式自動雷射打標機",
        spec: "SMT / PCB 在線式｜光纖 / CO₂ / UV｜MES 串接",
        desc: "PCB / SMT 在線式打標機，可使用光纖、CO₂ 或 UV 雷射，支援線體進出與上下游設備串接，建立板件序號、追蹤碼與 MES 資料閉環，適合電子製造生產履歷與自動化追溯流程。",
        image: "assets/images/products/smida-laser-smt.jpg",
        specDetails: [
          { label: "安裝方式", value: "在線式（SMT 產線串接）" },
          { label: "雷射源", value: "光纖 / CO₂ / UV（可選）" },
          { label: "標識類型", value: "二維碼、一維碼、OCR 標識" },
          { label: "上下游整合", value: "支援線體進出、MES 資料串接" },
          { label: "主要應用", value: "PCB、FPC、鋁基板、硬板、電子元件在線追溯標識" },
          { label: "規格確認", value: "詳細參數依原廠正式規格書為準，請洽福盛科技" }
        ]
      },
      {
        model: "CT-5050 / CT-8080",
        name: "雷射切割機",
        spec: "FPC / 薄膜 / 板材精密切割｜高速振鏡｜吸塵防護",
        desc: "適用 FPC、覆蓋膜、薄膜開關、PCB / PCBA、遮罩 / 銅箔等精密薄材的雷射切割機，採高速掃描振鏡與聚焦光路，搭配吸塵與安全光柵，適合少量多樣與高精度切割、打孔與開窗製程。",
        image: "assets/images/products/smida-laser-cut.jpg",
        specDetails: [
          { label: "工作面積", value: "500×500mm / 800×800mm（CT-5050 / CT-8080）" },
          { label: "加工方式", value: "高速掃描振鏡雷射切割" },
          { label: "防護", value: "吸塵裝置、安全光柵" },
          { label: "主要應用", value: "FPC、覆蓋膜、薄膜開關、PCB / PCBA、遮罩 / 銅箔切割打孔" },
          { label: "規格確認", value: "詳細參數依原廠正式規格書為準，請洽福盛科技" }
        ]
      },
      {
        model: "CT-MiniC1 / CT-MiniC2",
        name: "雷射分板機",
        spec: "PCB / 薄材低應力分板｜光學視覺 / 自動對位",
        desc: "電路板與精密薄材分板機，使用光纖或 UV 雷射，具光學視覺、自動對位與 CCD 掃描，降低機械應力與模具成本，適合精密板件、異形板與小批量多樣分板需求。",
        image: "assets/images/products/smida-laser-split.jpg",
        specDetails: [
          { label: "雷射源", value: "光纖 / UV（可選）" },
          { label: "視覺定位", value: "CCD 光學視覺、自動對位" },
          { label: "特色", value: "低機械應力、無刀具磨損、可切異形板" },
          { label: "主要應用", value: "裸板、環氧板、鋼片、電子板、薄膜精密分板" },
          { label: "規格確認", value: "詳細參數依原廠正式規格書為準，請洽福盛科技" }
        ]
      }
    ]
  },

  /* ─────────────── 思邁達｜表面處理 / 製程前處理 ─────────────── */
  {
    id: "smida-surface",
    solution: "smida",
    process: "smida-surface",
    appTags: ["smida-pcb","smida-led","smida-adhesive","smida-medical"],
    label: "表面處理 / 製程前處理（思邁達）",
    description: "Plasma 等離子清洗與表面活化設備，改善材料表面能，去除有機污染與弱邊界層，提升點膠、印刷、塗佈、貼合與封裝前處理的附著品質與良率。",
    products: [
      {
        model: "OCP-850",
        name: "Plasma 清洗機（等離子表面處理）",
        spec: "等離子表面清潔 / 活化｜在線式｜均勻改性",
        desc: "等離子（Plasma）清洗機，可進行材料表面清潔與活化，去除弱邊界層與有機污染，均勻改善表面能；作為點膠、印刷、塗佈、鍍膜、貼合與封裝前處理，提高界面附著與製程良率，可配置在線式處理。",
        image: "assets/images/products/smida-plasma.jpg",
        specDetails: [
          { label: "處理方式", value: "等離子（Plasma）表面清洗 / 活化" },
          { label: "安裝方式", value: "在線式（可配置）" },
          { label: "功能", value: "去除有機污染、弱邊界層活化、表面能改善" },
          { label: "主要應用", value: "點膠、印刷、塗佈、鍍膜、貼合、封裝前處理；醫療器械、光學 / 電子 / 金屬 / 高分子表面改質" },
          { label: "規格確認", value: "詳細參數依原廠正式規格書為準，請依材料、節拍、處理寬度與氣體需求配置" }
        ]
      },
      {
        model: "HWC-1 / HWC-2",
        name: "全自動熱測機（含雷射標識）",
        spec: "恆流測試｜紅外熱像｜30W 光纖雷射標識｜MES 串接",
        desc: "全自動熱測機，整合高精度恆流電源、紅外相機熱像測試、資料判定與 30W 光纖雷射標識，可在 15 分鐘內快速切換機種，連接 MES 實現測試、判定、標識與資料上傳自動化，適合產品熱特性快篩與可靠性篩選。",
        image: "assets/images/products/smida-auto-thermal.jpg",
        specDetails: [
          { label: "測試功能", value: "高精度恆流電源、紅外相機熱像" },
          { label: "標識功能", value: "30W 光纖雷射標識" },
          { label: "MES 整合", value: "支援測試、判定、標識與資料上傳" },
          { label: "機種切換", value: "15 分鐘內快速切換（HWC-1 / HWC-2 依規格選型）" },
          { label: "主要應用", value: "產品熱測、可靠性篩選、標識追溯" },
          { label: "規格確認", value: "詳細參數依原廠正式規格書為準，請洽福盛科技" }
        ]
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════
     福盛科技代理品牌 — FUSC 電池製造設備
     涵蓋漿料制備 → 塗布 → 輥壓 → 分切 → 卷繞疊片 → 組裝封裝 → 注液 → 化成 → 乾燥
     ═══════════════════════════════════════════════════════════════ */

  /* ─────────────── FUSC 漿料制備設備 ─────────────── */
  {
    id: "fusc-slurry",
    solution: "fusc",
    process: "fusc-slurry",
    appTags: ["fusc-cylindrical","fusc-pouch","fusc-prismatic","fusc-coin","fusc-solid"],
    label: "漿料制備設備（FUSC）",
    description: "涵蓋行星真空攪拌機、離心混料脫泡機、漿料過濾機及供料系統，適用正負極漿料、固態電解質制備，從實驗室 500mL 到量產 5L 全系列。",
    products: [
      {
        model: "FUSC-PVM-5L",
        name: "雙行星真空攪拌機（5L）",
        spec: "5L｜雙行星｜真空脫泡｜分散轉速 6900rpm",
        desc: "公轉 70rpm、自轉 112rpm、分散盤 6900rpm 三軸行星驅動，真空度 -0.098MPa，SUS304 料缸，5kW 電機，適合電極漿料研發及小試量產。",
        image: "assets/images/products/fusc-pvm-5l.jpg",
        specDetails: [
          { label: "容積", value: "5L" },
          { label: "公轉轉速", value: "≤ 70 rpm" },
          { label: "自轉轉速", value: "≤ 112 rpm" },
          { label: "分散轉速", value: "≤ 6900 rpm" },
          { label: "真空度", value: "-0.098 MPa" },
          { label: "電機功率", value: "5 kW" },
          { label: "料缸材質", value: "SUS304 不銹鋼" }
        ]
      },
      {
        model: "FUSC-PVM-2L",
        name: "雙行星真空分散攪拌機（2L）",
        spec: "2L｜雙行星＋分散｜真空",
        desc: "2L 實驗室規格行星真空攪拌機，整合高速分散盤，適合小批量電極漿料分散與均質，快速驗證配方。",
        image: "assets/images/products/fusc-pvm-2l.jpg",
        specDetails: [
          { label: "容積", value: "2L" },
          { label: "攪拌方式", value: "雙行星（公轉＋自轉）＋高速分散" },
          { label: "真空度", value: "≤ -0.09 MPa" },
          { label: "適用", value: "實驗室正負極漿料、電解質漿料" }
        ]
      },
      {
        model: "FUSC-PVM-500mL",
        name: "行星真空攪拌機（500mL）",
        spec: "500mL｜行星真空｜實驗室",
        desc: "桌上型 500mL 行星真空攪拌機，操作便利，適合扣式電池及小型研究用電極漿料制備。",
        image: "assets/images/products/fusc-pvm-500ml.jpg",
        specDetails: [
          { label: "容積", value: "500 mL" },
          { label: "攪拌方式", value: "行星（公轉＋自轉）" },
          { label: "真空功能", value: "支援" },
          { label: "適用", value: "扣式電池、微型研究電池漿料" }
        ]
      },
      {
        model: "FUSC-PVMC-300ml",
        name: "行星式真空離心混料脫泡機（300mL）",
        spec: "300mL｜離心混料｜真空脫泡",
        desc: "行星離心原理，無葉片接觸，混料同步脫泡，料缸快拆設計，適合導電漿料、LED 封裝膠及電極漿料的均質脫泡。",
        image: "assets/images/products/fusc-pvmc-300ml.jpg",
        specDetails: [
          { label: "容積", value: "300 mL" },
          { label: "原理", value: "行星離心（無葉片接觸）" },
          { label: "真空度", value: "≤ -0.09 MPa" },
          { label: "適用材料", value: "電極漿料、封裝膠、導電銀膠" }
        ]
      },
      {
        model: "FUSC-FTM-5L",
        name: "漿料除鐵過濾機（5L）",
        spec: "5L｜磁力除鐵｜漿料過濾",
        desc: "強磁過濾器，有效去除漿料中金屬雜質，保護塗布頭不受划傷，提高電極極片品質與一致性。",
        image: "assets/images/products/fusc-ftm-5l.jpg",
        specDetails: [
          { label: "容積", value: "5L" },
          { label: "過濾功能", value: "磁力除鐵＋機械過濾" },
          { label: "適用", value: "正負極漿料除雜、固體顆粒過濾" }
        ]
      }
    ]
  },

  /* ─────────────── FUSC 塗布設備 ─────────────── */
  {
    id: "fusc-coating",
    solution: "fusc",
    process: "fusc-coating",
    appTags: ["fusc-cylindrical","fusc-pouch","fusc-prismatic","fusc-coin"],
    label: "塗布設備（FUSC）",
    description: "間歇塗佈機、狹縫擠壓塗膜機、自動塗膜烘乾機等完整塗布產線設備，適用正負極極片塗布，幅寬 100～800mm 覆蓋研發至量產需求。",
    products: [
      {
        model: "FUSC-RTCA-300",
        name: "間歇塗佈機（300mm）",
        spec: "300mm 幅寬｜間歇塗布｜Panasonic PLC",
        desc: "300mm 幅寬間歇塗布，Panasonic PLC 控制、威綸 HMI、匯川伺服電機，塗膜精度高，適合研發及中試級電極極片塗布。",
        image: "assets/images/products/fusc-rtca-300.jpg",
        specDetails: [
          { label: "塗布幅寬", value: "300 mm" },
          { label: "塗布方式", value: "間歇式狹縫擠壓" },
          { label: "控制系統", value: "Panasonic PLC ＋ 威綸 HMI" },
          { label: "伺服電機", value: "匯川伺服" },
          { label: "適用", value: "正負極極片、隔膜塗布" }
        ]
      },
      {
        model: "FUSC-RTCA-300-2",
        name: "間歇式雙溫區塗佈機",
        spec: "300mm｜雙溫區烘乾｜正反面塗布",
        desc: "雙溫區獨立烘乾段設計，溫度分段精控，支援正反面連續塗布，提升烘乾效率與極片一致性。",
        image: "assets/images/products/fusc-rtca-300-2.jpg",
        specDetails: [
          { label: "塗布幅寬", value: "300 mm" },
          { label: "烘乾區段", value: "雙溫區獨立控溫" },
          { label: "塗布面", value: "正面 / 反面均可" },
          { label: "適用", value: "正負極極片研發塗布" }
        ]
      },
      {
        model: "FUSC-VCH800",
        name: "自動塗膜烘乾機（800mm）",
        spec: "800mm｜自動收放卷｜烘乾一體",
        desc: "800mm 幅寬自動塗膜烘乾一體機，配備自動收放卷系統，適合中試至量產級極片連續塗布烘乾。",
        image: "assets/images/products/fusc-vch800.jpg",
        specDetails: [
          { label: "幅寬", value: "800 mm" },
          { label: "功能", value: "塗膜＋烘乾一體" },
          { label: "收放卷", value: "自動" },
          { label: "適用", value: "量產級電極極片塗布" }
        ]
      },
      {
        model: "FUSC-EFC-300",
        name: "狹縫擠壓塗膜機套（300mm）",
        spec: "300mm｜狹縫擠壓｜高精度塗布",
        desc: "精密狹縫擠壓模頭，塗膜厚度均一，適合高黏度漿料塗布，搭配供料泵可實現連續穩定的極片塗膜。",
        image: "assets/images/products/fusc-efc-300.jpg",
        specDetails: [
          { label: "幅寬", value: "300 mm" },
          { label: "塗布原理", value: "狹縫擠壓（Slot Die）" },
          { label: "適用漿料", value: "高黏度正負極漿料" },
          { label: "配套", value: "可搭配 EFP 擠壓供料泵" }
        ]
      },
      {
        model: "FUSC-FA-100",
        name: "100mm 寬塗膜器",
        spec: "100mm｜手動塗膜｜實驗室",
        desc: "桌上型 100mm 寬塗膜器，操作簡單，適合實驗室小面積極片塗膜與配方驗證。",
        image: "assets/images/products/fusc-fa-100.jpg",
        specDetails: [
          { label: "幅寬", value: "100 mm" },
          { label: "操作", value: "手動 / 半自動" },
          { label: "適用", value: "實驗室極片塗膜、配方快速驗證" }
        ]
      }
    ]
  },

  /* ─────────────── FUSC 輥壓設備 ─────────────── */
  {
    id: "fusc-rolling",
    solution: "fusc",
    process: "fusc-rolling",
    appTags: ["fusc-cylindrical","fusc-pouch","fusc-prismatic","fusc-coin"],
    label: "輥壓設備（FUSC）",
    description: "電動立式 / 臥式對輥機、加熱對輥機、液壓平衡對輥機及連續式輥壓一體機，壓實密度精控，適合各類型電極極片輥壓。",
    products: [
      {
        model: "FUSC-HRPE-200",
        name: "加熱電動立式對輥機（200mm）",
        spec: "200mm｜加熱對輥｜電動伺服",
        desc: "電動伺服驅動，200mm 輥寬，加熱功能提升漿料流動性，壓力穩定可控，適合高密度電極極片熱壓輥壓。",
        image: "assets/images/products/fusc-hrpe-200.jpg",
        specDetails: [
          { label: "輥寬", value: "200 mm" },
          { label: "驅動", value: "電動伺服" },
          { label: "加熱功能", value: "支援（可選溫度範圍）" },
          { label: "間隙調整", value: "精密電動調整" },
          { label: "適用", value: "正負極極片熱壓輥壓" }
        ]
      },
      {
        model: "FUSC-HPRP-300",
        name: "液壓平衡電動對輥機（300mm）",
        spec: "300mm｜液壓平衡｜高精度",
        desc: "液壓平衡系統保持雙側均等壓力，300mm 輥寬，適合寬幅電極極片輥壓，壓實一致性優異。",
        image: "assets/images/products/fusc-hprp-300.jpg",
        specDetails: [
          { label: "輥寬", value: "300 mm" },
          { label: "壓力平衡", value: "液壓平衡系統" },
          { label: "適用", value: "寬幅正負極極片精密輥壓" }
        ]
      },
      {
        model: "FUSC-CRPE-200",
        name: "電動立式對輥機（200mm）",
        spec: "200mm｜電動立式｜精密間隙",
        desc: "電動驅動立式對輥，間隙數位顯示精確調整，適合研發及小批量生產的極片壓延輥壓。",
        image: "assets/images/products/fusc-crpe-200.jpg",
        specDetails: [
          { label: "輥寬", value: "200 mm" },
          { label: "驅動方式", value: "電動（無加熱）" },
          { label: "間隙調整", value: "精密電動＋數位顯示" },
          { label: "適用", value: "研發 / 小批量電極極片輥壓" }
        ]
      },
      {
        model: "FUSC-HRPER-300",
        name: "連續液壓對輥一體機（300mm）",
        spec: "300mm｜連續輥壓｜液壓＋加熱",
        desc: "連續式卷對卷輥壓，液壓驅動配合加熱系統，適合量產級連續極片輥壓，生產效率高。",
        image: "assets/images/products/fusc-hrper-300.jpg",
        specDetails: [
          { label: "輥寬", value: "300 mm" },
          { label: "模式", value: "連續卷對卷" },
          { label: "驅動", value: "液壓＋加熱" },
          { label: "適用", value: "量產級連續極片輥壓" }
        ]
      },
      {
        model: "FUSC-LHRPE200-3A",
        name: "乾法電極成膜機（200mm）",
        spec: "200mm｜乾法電極｜成膜輥壓",
        desc: "專為乾法電極工藝設計，無溶劑塗布，直接將活性材料＋PTFE 纖維化後輥壓成膜，適合下一代固態 / 乾法電池研發。",
        image: "assets/images/products/fusc-lhrpe200-3a.jpg",
        specDetails: [
          { label: "輥寬", value: "200 mm" },
          { label: "工藝", value: "乾法電極（無溶劑）" },
          { label: "適用", value: "固態電池、乾法電極研發" }
        ]
      }
    ]
  },

  /* ─────────────── FUSC 分條裁切設備 ─────────────── */
  {
    id: "fusc-slitting",
    solution: "fusc",
    process: "fusc-slitting",
    appTags: ["fusc-cylindrical","fusc-pouch","fusc-prismatic","fusc-coin"],
    label: "分條裁切設備（FUSC）",
    description: "電動分條機、卷對卷連續分條機、自動模切機等，適用電極極片、隔膜、金屬箔材的精密分切裁切。",
    products: [
      {
        model: "FUSC-CSER-300",
        name: "卷對卷連續分條機（300mm）",
        spec: "300mm｜卷對卷｜連續分條",
        desc: "卷對卷連續分條，多刀同時切割，切面平整無毛刺，適合量產級圓柱、方形電池極片連續分條。",
        image: "assets/images/products/fusc-cser-300.jpg",
        specDetails: [
          { label: "幅寬", value: "300 mm" },
          { label: "模式", value: "卷對卷連續" },
          { label: "切割方式", value: "多刀並列圓刀切割" },
          { label: "適用", value: "量產極片連續分條" }
        ]
      },
      {
        model: "FUSC-CSE-300",
        name: "電動分條機（300mm）",
        spec: "300mm｜電動｜精密分條",
        desc: "電動驅動分條機，300mm 幅寬，間距精確調整，切面整齊，適合研發及中試級極片分條。",
        image: "assets/images/products/fusc-cse-300.jpg",
        specDetails: [
          { label: "幅寬", value: "300 mm" },
          { label: "驅動", value: "電動" },
          { label: "適用", value: "研發 / 中試極片分條" }
        ]
      },
      {
        model: "FUSC-PDCA-350",
        name: "全自動極片模切機（350mm）",
        spec: "350mm｜全自動｜模切",
        desc: "全自動極片模切，伺服驅動精確定位，適合軟包電池、固態電池極片的高精度模切成型。",
        image: "assets/images/products/fusc-pdca-350.jpg",
        specDetails: [
          { label: "模切幅寬", value: "≤ 350 mm" },
          { label: "自動化", value: "全自動伺服定位" },
          { label: "適用", value: "軟包電池、固態電池極片模切" }
        ]
      },
      {
        model: "FUSC-ARSC-300",
        name: "自動橫切機（300mm）",
        spec: "300mm｜自動橫切｜定長裁切",
        desc: "伺服控制定長橫切，切面平整，適合電極片、隔膜等卷材的自動橫向定長裁切。",
        image: "assets/images/products/fusc-arsc-300.jpg",
        specDetails: [
          { label: "幅寬", value: "300 mm" },
          { label: "控制", value: "伺服定長橫切" },
          { label: "適用", value: "極片 / 隔膜定長裁切" }
        ]
      },
      {
        model: "FUSC-HPM-24",
        name: "沖片機（φ24mm）",
        spec: "φ24mm｜沖壓成型｜扣式電池",
        desc: "扣式電池電極片沖壓成型，圓形沖頭精確，邊緣整齊，適合扣式電池及研究型小電池電極制備。",
        image: "assets/images/products/fusc-hpm-24.jpg",
        specDetails: [
          { label: "沖片直徑", value: "φ 24 mm（可依需求更換）" },
          { label: "適用", value: "扣式電池電極片沖壓" }
        ]
      }
    ]
  },

  /* ─────────────── FUSC 卷繞疊片設備 ─────────────── */
  {
    id: "fusc-winding",
    solution: "fusc",
    process: "fusc-winding",
    appTags: ["fusc-cylindrical","fusc-pouch","fusc-prismatic"],
    label: "卷繞疊片設備（FUSC）",
    description: "手動 / 自動圓柱 / 方形捲繞機、全自動疊片機，適用圓柱、方形、軟包電池電芯制備，從實驗室到量產全覆蓋。",
    products: [
      {
        model: "FUSC-AWS-35",
        name: "自動圓柱捲繞機（18650/21700）",
        spec: "18650 / 21700｜自動捲繞｜張力控制",
        desc: "自動圓柱電池捲繞，支援 18650、21700 等規格，伺服張力控制，捲繞整齊均一，適合圓柱電池研發及中試生產。",
        image: "assets/images/products/fusc-aws-35.jpg",
        specDetails: [
          { label: "適用電池", value: "18650 / 21700 圓柱" },
          { label: "自動化", value: "自動捲繞＋張力控制" },
          { label: "適用", value: "圓柱電池電芯研發 / 中試" }
        ]
      },
      {
        model: "FUSC-AWS-100",
        name: "自動方形捲繞機",
        spec: "方形電芯｜自動捲繞｜伺服控制",
        desc: "伺服驅動方形電芯自動捲繞，捲芯尺寸可調，適合方形電池及刀片電池電芯的捲繞制備。",
        image: "assets/images/products/fusc-aws-100.jpg",
        specDetails: [
          { label: "適用電池", value: "方形 / 刀片電芯" },
          { label: "驅動", value: "伺服自動捲繞" },
          { label: "適用", value: "方形電池研發 / 中試" }
        ]
      },
      {
        model: "FUSC-SKMA-200",
        name: "全自動疊片機（200mm）",
        spec: "200mm｜全自動疊片｜高精度",
        desc: "全自動 Z 型疊片，伺服精確定位，疊片對齊精度高，適合軟包及方形電池電芯的自動疊片生產。",
        image: "assets/images/products/fusc-skma-200.jpg",
        specDetails: [
          { label: "疊片幅寬", value: "≤ 200 mm" },
          { label: "疊片方式", value: "Z 型疊片（全自動）" },
          { label: "適用", value: "軟包 / 方形電芯疊片" }
        ]
      },
      {
        model: "FUSC-SKMG-150",
        name: "自動疊片機（150mm）",
        spec: "150mm｜自動疊片｜研發 / 小批量",
        desc: "150mm 幅寬自動疊片機，操作便捷，適合研發及小批量軟包電池電芯疊片。",
        image: "assets/images/products/fusc-skmg-150.jpg",
        specDetails: [
          { label: "疊片幅寬", value: "≤ 150 mm" },
          { label: "適用", value: "研發 / 小批量軟包電芯疊片" }
        ]
      },
      {
        model: "FUSC-WMC",
        name: "手動捲繞機",
        spec: "手動｜圓柱 / 方形｜實驗室",
        desc: "手動操作捲繞機，結構簡單耐用，適合實驗室電池研究電芯的手動捲繞制備。",
        image: "assets/images/products/fusc-wmc.jpg",
        specDetails: [
          { label: "操作方式", value: "手動" },
          { label: "適用電池", value: "圓柱 / 方形 / 軟包（研究用）" }
        ]
      }
    ]
  },

  /* ─────────────── FUSC 電池組裝封裝設備 ─────────────── */
  {
    id: "fusc-assembly",
    solution: "fusc",
    process: "fusc-assembly",
    appTags: ["fusc-cylindrical","fusc-pouch","fusc-prismatic","fusc-coin"],
    label: "電池組裝封裝設備（FUSC）",
    description: "圓柱封口機、鈕扣電池封裝機、軟包頂側封裝機、真空預封機及超音波點焊機，覆蓋多種電池格式的組裝封裝需求。",
    products: [
      {
        model: "FUSC-SMC-18 / ASMC-18",
        name: "圓柱電池封口機（18mm）",
        spec: "18mm｜氣動 / 自動封口｜圓柱電池",
        desc: "18mm 圓柱電池封口，氣動精確壓力控制，適合 18650、21700 等圓柱電池電芯的封口組裝。",
        image: "assets/images/products/fusc-smc-18.jpg",
        specDetails: [
          { label: "適用電池", value: "18650 / 21700 圓柱" },
          { label: "封口方式", value: "氣動封口" },
          { label: "自動化", value: "手動（SMC-18）/ 自動（ASMC-18）" }
        ]
      },
      {
        model: "FUSC-HS-200",
        name: "頂側封裝機（軟包電池）",
        spec: "200mm｜頂封＋側封｜軟包電池",
        desc: "軟包電池頂側兩段封裝，熱封溫度與壓力精確控制，封口氣密性優異，適合軟包電池注液前封裝。",
        image: "assets/images/products/fusc-hs-200.jpg",
        specDetails: [
          { label: "封裝幅寬", value: "≤ 200 mm" },
          { label: "封裝方式", value: "頂封＋側封" },
          { label: "適用", value: "軟包電池封裝" }
        ]
      },
      {
        model: "FUSC-VHS-200",
        name: "真空預封裝機（軟包）",
        spec: "200mm｜真空預封｜防氧化",
        desc: "真空環境下進行軟包電池預封裝，防止電芯氧化，適合注液前的軟包電池真空預封工序。",
        image: "assets/images/products/fusc-vhs-200.jpg",
        specDetails: [
          { label: "封裝幅寬", value: "≤ 200 mm" },
          { label: "真空功能", value: "支援真空預封" },
          { label: "適用", value: "軟包電池注液前預封" }
        ]
      },
      {
        model: "FUSC-CCM-20 / CCMP-20",
        name: "鈕扣電池封口機（20mm）",
        spec: "φ20mm｜氣動 / 電動封口｜扣式電池",
        desc: "專用於 CR2032 等扣式電池封口，氣動或電動精確壓力，結構緊湊，適合研究及小批量扣式電池組裝。",
        image: "assets/images/products/fusc-ccm-20.jpg",
        specDetails: [
          { label: "適用電池", value: "CR2025 / CR2032 扣式電池" },
          { label: "封口方式", value: "氣動（CCMP-20）/ 電動（CCM-20）" },
          { label: "適用", value: "研究 / 小批量扣式電池封口" }
        ]
      },
      {
        model: "FUSC-UMW-1000 / UMW-2000",
        name: "超音波金屬點焊機",
        spec: "超音波點焊｜極耳焊接｜低熱影響",
        desc: "超音波震動金屬點焊，焊接界面潔淨，熱影響區極小，適合電池極耳、鋁箔、銅箔的可靠焊接連接。",
        image: "assets/images/products/fusc-umw-1000.jpg",
        specDetails: [
          { label: "焊接方式", value: "超音波金屬焊接" },
          { label: "型號", value: "UMW-1000（標準）/ UMW-2000（加強）" },
          { label: "適用材料", value: "鋁極耳、銅極耳、鋁箔、銅箔" }
        ]
      }
    ]
  },

  /* ─────────────── FUSC 注液設備 ─────────────── */
  {
    id: "fusc-filling",
    solution: "fusc",
    process: "fusc-filling",
    appTags: ["fusc-cylindrical","fusc-pouch","fusc-prismatic","fusc-coin"],
    label: "注液設備（FUSC）",
    description: "真空注液靜置一體機、精密注液系統及注液靜置預封一體機，適用圓柱、軟包、方形電池的精密電解液注入工序。",
    products: [
      {
        model: "FUSC-REIP-100",
        name: "雙注液靜置一體機",
        spec: "雙工位｜注液＋靜置｜一體化",
        desc: "雙工位同步注液＋靜置，電解液計量精準，適合研發及中試圓柱、軟包電池的高效注液工序。",
        image: "assets/images/products/fusc-reip-100.jpg",
        specDetails: [
          { label: "工位", value: "雙工位" },
          { label: "功能", value: "注液＋靜置一體化" },
          { label: "計量精度", value: "精密計量注液" },
          { label: "適用", value: "圓柱 / 軟包電池注液" }
        ]
      },
      {
        model: "FUSC-REIP-35",
        name: "真空注液靜置一體機",
        spec: "真空注液｜靜置一體｜防漏液",
        desc: "真空環境注液，消除氣泡確保電解液充分浸潤，注液後即時靜置，工藝更穩定，適合研發型電池注液。",
        image: "assets/images/products/fusc-reip-35.jpg",
        specDetails: [
          { label: "注液環境", value: "真空" },
          { label: "功能", value: "注液＋靜置一體" },
          { label: "適用", value: "研發型圓柱 / 軟包 / 方形電池注液" }
        ]
      },
      {
        model: "FUSC-RPP-50",
        name: "陶瓷注塞精密注液系統",
        spec: "陶瓷注塞｜精密計量｜耐腐蝕",
        desc: "陶瓷注塞計量泵，精確計量電解液，耐腐蝕性優異，適合高精度、小批量電池電解液精密注入。",
        image: "assets/images/products/fusc-rpp-50.jpg",
        specDetails: [
          { label: "計量方式", value: "陶瓷注塞泵" },
          { label: "特性", value: "耐腐蝕、精密計量" },
          { label: "適用", value: "高精度小批量電解液注液" }
        ]
      },
      {
        model: "FUSC-EDP-300",
        name: "真空注液靜置機（300mm）",
        spec: "300mm｜真空注液｜靜置",
        desc: "300mm 規格真空注液靜置機，適合中試及量產軟包電池注液靜置工序。",
        image: "assets/images/products/fusc-edp-300.jpg",
        specDetails: [
          { label: "規格", value: "300 mm" },
          { label: "功能", value: "真空注液＋靜置" },
          { label: "適用", value: "中試 / 量產軟包電池注液" }
        ]
      }
    ]
  },

  /* ─────────────── FUSC 化成測試設備 ─────────────── */
  {
    id: "fusc-formation",
    solution: "fusc",
    process: "fusc-formation",
    appTags: ["fusc-cylindrical","fusc-pouch","fusc-prismatic","fusc-coin"],
    label: "化成 / 測試設備（FUSC）",
    description: "臥式熱壓化成機、電芯熱壓測試機及熱壓整形機，適用軟包電池的化成夾具、微短路測試及外形整形等關鍵工序。",
    products: [
      {
        model: "FUSC-W16-5V12A",
        name: "臥式熱壓化成機（16槽）",
        spec: "16槽｜5V12A｜熱壓化成",
        desc: "16 槽位臥式熱壓化成，電壓 5V 電流 12A，精確壓力與溫度控制，適合軟包電池化成激活工序，提升電池首次充放電效率。",
        image: "assets/images/products/fusc-w16-formation.jpg",
        specDetails: [
          { label: "槽位數", value: "16 槽" },
          { label: "電壓", value: "5V" },
          { label: "電流", value: "12A" },
          { label: "方向", value: "臥式（水平）" },
          { label: "功能", value: "熱壓＋化成" },
          { label: "適用", value: "軟包電池化成激活" }
        ]
      },
      {
        model: "FUSC-HATE-200",
        name: "電芯熱壓微短路測試機",
        spec: "熱壓｜微短路測試｜品質篩選",
        desc: "熱壓狀態下進行電芯微短路絕緣測試，精確識別隱性短路缺陷，適合軟包電池化成後品質篩選。",
        image: "assets/images/products/fusc-hate-200.jpg",
        specDetails: [
          { label: "測試功能", value: "熱壓微短路 / 絕緣測試" },
          { label: "適用", value: "軟包電池化成後品質篩選" }
        ]
      },
      {
        model: "FUSC-HA-200",
        name: "熱壓整形機",
        spec: "熱壓整形｜極片平整｜軟包電池",
        desc: "對電芯施加均勻熱壓力，消除電極膨脹與翹曲，提升電芯外形一致性，適合軟包電池化成後整形。",
        image: "assets/images/products/fusc-ha-200.jpg",
        specDetails: [
          { label: "功能", value: "熱壓整形（消除膨脹 / 翹曲）" },
          { label: "適用", value: "軟包電池化成後外形整形" }
        ]
      }
    ]
  },

  /* ─────────────── FUSC 乾燥設備 ─────────────── */
  {
    id: "fusc-drying",
    solution: "fusc",
    process: "fusc-drying",
    appTags: ["fusc-cylindrical","fusc-pouch","fusc-prismatic","fusc-coin","fusc-solid"],
    label: "乾燥 / 溶劑回收設備（FUSC）",
    description: "真空乾燥箱、三門大容量真空乾燥箱及 NMP 溶劑回收處理系統，適用電極極片注液前乾燥除水及 NMP 廢氣環保回收處理。",
    products: [
      {
        model: "FUSC-KZ50L",
        name: "真空乾燥箱（50L）",
        spec: "50L｜真空乾燥｜電極片除水",
        desc: "50L 真空乾燥箱，均勻加熱至設定溫度，高效去除電極片及電芯中殘餘水分，為注液前乾燥必備設備。",
        image: "assets/images/products/fusc-kz50l.jpg",
        specDetails: [
          { label: "容積", value: "50L" },
          { label: "功能", value: "真空加熱乾燥" },
          { label: "適用", value: "電極片注液前乾燥除水" }
        ]
      },
      {
        model: "FUSC-ZKKX-3",
        name: "三門真空乾燥箱",
        spec: "三門｜大容量｜量產乾燥",
        desc: "三門式大容量真空乾燥箱，可同時進行多批次電極片乾燥，適合中試及量產規模的電極片除水乾燥。",
        image: "assets/images/products/fusc-zkkx-3.jpg",
        specDetails: [
          { label: "門數", value: "三門" },
          { label: "功能", value: "大容量真空乾燥" },
          { label: "適用", value: "量產電極片批量乾燥除水" }
        ]
      },
      {
        model: "FUSC-NMP-2 / NMP-3",
        name: "溶劑回收處理系統（NMP）",
        spec: "NMP 回收｜廢氣處理｜環保",
        desc: "冷凝回收塗布烘乾段揮發的 NMP 溶劑，回收率高，減少廢氣排放，符合環保法規並降低 NMP 使用成本。",
        image: "assets/images/products/fusc-nmp-2.jpg",
        specDetails: [
          { label: "回收溶劑", value: "NMP（N-甲基吡咯烷酮）" },
          { label: "功能", value: "冷凝回收＋廢氣處理" },
          { label: "型號", value: "NMP-2（2 管路）/ NMP-3（3 管路）" },
          { label: "適用", value: "塗布機烘乾段 NMP 廢氣回收" }
        ]
      }
    ]
  }

];
