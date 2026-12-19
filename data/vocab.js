// 通用工程會議高頻詞彙與語氣差異庫（共 26 組）
window.VEL_VOCAB = {
  concern: {
    id: 'concern',
    word: 'concern',
    phonetic: '/kənˈsɜːrn/',
    pos: 'n.',
    zh: '疑慮、顧慮（偏向預防性提出風險）',
    category: '風險與討論',
    nuanceTitle: 'concern vs. issue vs. risk',
    nuance: [
      { term: 'concern', desc: '語氣最溫和委婉，用來表達「我覺得可能有隱憂，建議一起看一下」，最不具指責感。' },
      { term: 'issue', desc: '中性偏事實，指「已經發生、需要排解的問題」，常用於追蹤表與檢討會。' },
      { term: 'risk', desc: '較正式且偏評估，強調「發生的機率與潛在衝擊」，適合對管理層或排程評估使用。' }
    ],
    alternatives: [
      { word: 'reservation', zh: '保留意見（更客氣）' },
      { word: 'potential risk', zh: '潛在風險（偏評估）' },
      { word: 'watch item', zh: '持續觀察項目' }
    ]
  },
  propose: {
    id: 'propose',
    word: 'propose',
    phonetic: '/prəˈpoʊz/',
    pos: 'v.',
    zh: '提議、提出具體方案',
    category: '建議與決策',
    nuanceTitle: 'propose vs. suggest vs. recommend',
    nuance: [
      { term: 'propose', desc: '正式且有結構，通常後面會接著具體可行方案或修改方向，適合設計審查會。' },
      { term: 'suggest', desc: '語氣較輕鬆開放，適合丟出想法讓團隊腦力激盪，不強迫採納。' },
      { term: 'recommend', desc: '帶有專業背書意味，表示基於數據或測試結果「強烈建議」此選項。' }
    ],
    alternatives: [
      { word: 'suggest', zh: '建議（語氣較輕）' },
      { word: 'recommend', zh: '專業推薦（更有份量）' },
      { word: 'put forward', zh: '提出供討論' }
    ]
  },
  bottleneck: {
    id: 'bottleneck',
    word: 'bottleneck',
    phonetic: '/ˈbɑːtəlnek/',
    pos: 'n.',
    zh: '瓶頸、限制整體速度或效能的卡點',
    category: '問題與排程',
    nuanceTitle: 'bottleneck vs. constraint vs. blocker',
    nuance: [
      { term: 'bottleneck', desc: '指整個流程、氣流或產能中「最窄、拖慢整體」的環節，不一定是完全停擺。' },
      { term: 'constraint', desc: '客觀的「邊界條件與限制」（如機構空間、功耗上限、預算），通常難以直接移除。' },
      { term: 'blocker', desc: '語氣最強，指「完全卡死進度、不先解決就無法往下走」的阻礙。' }
    ],
    alternatives: [
      { word: 'constraint', zh: '限制條件（客觀）' },
      { word: 'limiting factor', zh: '關鍵限制因子' },
      { word: 'pinch point', zh: '流量或排程卡點' }
    ]
  },
  feasible: {
    id: 'feasible',
    word: 'feasible',
    phonetic: '/ˈfiːzəbl/',
    pos: 'adj.',
    zh: '技術或實務上可行的',
    category: '方案評估',
    nuanceTitle: 'feasible vs. viable vs. practical',
    nuance: [
      { term: 'feasible', desc: '聚焦「工程與技術上做不做得到」，不見得代表成本最划算。' },
      { term: 'viable', desc: '兼顧技術、成本與長期維運，指「商業與實務上撐得住、值得做」。' },
      { term: 'practical', desc: '強調「現場組裝、維修或排程上好不好執行」，偏務實角度。' }
    ],
    alternatives: [
      { word: 'viable', zh: '綜合評估可行的' },
      { word: 'workable', zh: '可運作的方案' },
      { word: 'doable', zh: '口語：辦得到的' }
    ]
  },
  thermal_margin: {
    id: 'thermal_margin',
    word: 'thermal margin',
    phonetic: '/ˈθɜːrməl ˈmɑːrdʒɪn/',
    pos: 'n. phr.',
    zh: '散熱餘裕、溫升安全空間',
    category: '散熱與機電',
    nuanceTitle: 'thermal margin vs. headroom vs. buffer',
    nuance: [
      { term: 'thermal margin', desc: '精準工程術語，指實測溫度距離元件上限還有多少安全度數（°C）。' },
      { term: 'headroom', desc: '更廣義的「餘量」，可用於散熱、電力、風扇轉速或頻寬上限。' },
      { term: 'buffer', desc: '多用於排程、庫存或公差預留的「緩衝量」。' }
    ],
    alternatives: [
      { word: 'thermal headroom', zh: '散熱空間餘量' },
      { word: 'temperature margin', zh: '溫度安全餘裕' },
      { word: 'safety margin', zh: '安全裕度' }
    ]
  },
  clarify: {
    id: 'clarify',
    word: 'clarify',
    phonetic: '/ˈklærəfaɪ/',
    pos: 'v.',
    zh: '釐清、把模糊點說清楚',
    category: '會議互動',
    nuanceTitle: 'clarify vs. double-check vs. align on',
    nuance: [
      { term: 'clarify', desc: '用於規格有歧義或聽不太確定時，禮貌請對方「再說明清楚一點」。' },
      { term: 'double-check', desc: '用於「再次核對數字、版本或細節」，顯得謹慎細心。' },
      { term: 'align on', desc: '強調讓所有與會者對結論「達成同一套共識」。' }
    ],
    alternatives: [
      { word: 'double-check', zh: '再次確認細節' },
      { word: 'confirm', zh: '正式確認' },
      { word: 'make sure we are on the same page', zh: '確認彼此認知一致' }
    ]
  },
  mitigate: {
    id: 'mitigate',
    word: 'mitigate',
    phonetic: '/ˈmɪtɪɡeɪt/',
    pos: 'v.',
    zh: '緩解、降低風險或衝擊',
    category: '風險與討論',
    nuanceTitle: 'mitigate vs. resolve vs. contain',
    nuance: [
      { term: 'mitigate', desc: '無法百分之百消除根因時，採取手段「大幅降低影響程度或發生機率」。' },
      { term: 'resolve', desc: '代表問題已「徹底解決、結案」，不再構成威脅。' },
      { term: 'contain', desc: '緊急「圍堵／止血」，防止問題擴散到其他批次或系統。' }
    ],
    alternatives: [
      { word: 'reduce the impact', zh: '降低影響（較口語）' },
      { word: 'alleviate', zh: '減輕（常用於溫升、壓降）' },
      { word: 'minimize', zh: '將風險降至最低' }
    ]
  },
  trade_off: {
    id: 'trade_off',
    word: 'trade-off',
    phonetic: '/ˈtreɪd ɔːf/',
    pos: 'n.',
    zh: '權衡取捨（得失交換）',
    category: '方案評估',
    nuanceTitle: 'trade-off vs. compromise',
    nuance: [
      { term: 'trade-off', desc: '高度客觀的工程用語，說明「提升散熱效能 vs. 降低噪音／成本」之間的物理取捨。' },
      { term: 'compromise', desc: '偏人際或談判讓步，在工程規格語境中偶爾帶「被迫犧牲品質」的負面感，建議優先用 trade-off。' }
    ],
    alternatives: [
      { word: 'balance between X and Y', zh: '在兩者間取得平衡' },
      { word: 'give-and-take', zh: '口語：互有取捨' },
      { word: 'design compromise', zh: '設計妥協（語氣較重）' }
    ]
  },
  alignment: {
    id: 'alignment',
    word: 'alignment',
    phonetic: '/əˈlaɪnmənt/',
    pos: 'n.',
    zh: '對齊共識；機構對位精度',
    category: '會議互動',
    nuanceTitle: 'alignment vs. consensus vs. sign-off',
    nuance: [
      { term: 'alignment', desc: '跨部門會議最常用！表示「大家對方向、介面與優先順序看法一致」（機構上也指對準）。' },
      { term: 'consensus', desc: '全體多數「達成一致同意」，語氣比 alignment 更強調集體決議。' },
      { term: 'sign-off', desc: '正式「簽核放行」，代表凍結規格或可進入下一階段。' }
    ],
    alternatives: [
      { word: 'shared understanding', zh: '共同理解' },
      { word: 'agreement', zh: '同意／協議' },
      { word: 'sync', zh: '快速同步（口語）' }
    ]
  },
  validate: {
    id: 'validate',
    word: 'validate',
    phonetic: '/ˈvælɪdeɪt/',
    pos: 'v.',
    zh: '驗證（確認設計滿足真實使用需求）',
    category: '測試與品質',
    nuanceTitle: 'validate vs. verify',
    nuance: [
      { term: 'validate', desc: '偏向「在真實工況或系統層級驗證它真的有效」，例如進熱風洞或機櫃實測。' },
      { term: 'verify', desc: '偏向「逐項核對是否符合圖面或規格書數字」，例如量測尺寸公差。' }
    ],
    alternatives: [
      { word: 'verify', zh: '核對規格符合度' },
      { word: 'confirm through testing', zh: '透過實測確認' },
      { word: 'characterize', zh: '量測特性曲線' }
    ]
  },
  clearance: {
    id: 'clearance',
    word: 'clearance',
    phonetic: '/ˈklɪrəns/',
    pos: 'n.',
    zh: '間隙、淨空距離（避免干涉或安規爬電）',
    category: '機構設計',
    nuanceTitle: 'clearance vs. tolerance vs. interference',
    nuance: [
      { term: 'clearance', desc: '兩個零件之間預留的「安全空隙」（如組裝淨空、氣流通道或電氣間隙）。' },
      { term: 'tolerance', desc: '製造允許的「尺寸誤差範圍（公差）」，常用 tolerance stack-up 表公差累積。' },
      { term: 'interference', desc: '零件彼此「干涉、撞件」或訊號干擾。' }
    ],
    alternatives: [
      { word: 'gap', zh: '縫隙（較口語）' },
      { word: 'keep-out zone', zh: '禁佈區／淨空區' },
      { word: 'headroom', zh: '上方預留空間' }
    ]
  },
  tolerance: {
    id: 'tolerance',
    word: 'tolerance',
    phonetic: '/ˈtɑːlərəns/',
    pos: 'n.',
    zh: '公差、允許偏差範圍',
    category: '機構設計',
    nuanceTitle: 'tight tolerance vs. tolerance stack-up',
    nuance: [
      { term: 'tight tolerance', desc: '高精度、嚴格公差，通常會提高加工成本與良率風險。' },
      { term: 'tolerance stack-up', desc: '多個零件組裝後的「公差累積」，常是盲插或滑軌卡滯的真正原因。' }
    ],
    alternatives: [
      { word: 'dimensional margin', zh: '尺寸餘裕' },
      { word: 'manufacturing variance', zh: '製造變異' },
      { word: 'stack-up', zh: '簡稱：公差累積' }
    ]
  },
  airflow: {
    id: 'airflow',
    word: 'airflow',
    phonetic: '/ˈerfloʊ/',
    pos: 'n.',
    zh: '氣流、風道流量',
    category: '散熱與機電',
    nuanceTitle: 'airflow vs. bypass air vs. recirculation',
    nuance: [
      { term: 'airflow', desc: '中性總稱，指流經機櫃或散熱鰭片的空氣流量（常以 CFM 計）。' },
      { term: 'bypass air', desc: '「旁通漏風」，冷空氣從空隙溜走、沒有真正流過發熱元件。' },
      { term: 'recirculation', desc: '「熱回流」，排出的熱風又被吸回進風口，導致進風溫度飆高。' }
    ],
    alternatives: [
      { word: 'air distribution', zh: '氣流分佈' },
      { word: 'ventilation path', zh: '通風路徑' },
      { word: 'CFM', zh: '風量單位（立方英尺／分）' }
    ]
  },
  pressure_drop: {
    id: 'pressure_drop',
    word: 'pressure drop',
    phonetic: '/ˈpreʃər drɑːp/',
    pos: 'n. phr.',
    zh: '壓降、流阻損失（風阻或水阻）',
    category: '散熱與機電',
    nuanceTitle: 'pressure drop vs. flow impedance',
    nuance: [
      { term: 'pressure drop', desc: '開會最常講的實務詞，指氣流或冷卻液通過元件前後的壓力差（ΔP）。' },
      { term: 'flow impedance', desc: '較偏向系統阻力曲線（System Impedance Curve）分析時使用的專業詞。' }
    ],
    alternatives: [
      { word: 'ΔP (pressure diff)', zh: '口語簡稱：壓差' },
      { word: 'flow resistance', zh: '流動阻力' },
      { word: 'hydraulic impedance', zh: '液冷管路阻抗' }
    ]
  },
  root_cause: {
    id: 'root_cause',
    word: 'root cause',
    phonetic: '/ruːt kɔːz/',
    pos: 'n. phr.',
    zh: '根本原因',
    category: '問題與排程',
    nuanceTitle: 'root cause vs. symptom vs. contributing factor',
    nuance: [
      { term: 'root cause', desc: '導致故障的「最底層根本原因」，解決它才能防止再發。' },
      { term: 'symptom', desc: '「表面現象」（如溫度報警、漏液警報），只治標不治本。' },
      { term: 'contributing factor', desc: '「促成因子」，不是唯一主因但加劇了問題。' }
    ],
    alternatives: [
      { word: 'underlying cause', zh: '潛在根本原因' },
      { word: 'primary driver', zh: '主要成因' },
      { word: 'failure mechanism', zh: '失效機制' }
    ]
  },
  flag: {
    id: 'flag',
    word: 'flag',
    phonetic: '/flæɡ/',
    pos: 'v.',
    zh: '提前標記提醒、拉起注意訊號',
    category: '會議互動',
    nuanceTitle: 'flag vs. escalate vs. highlight',
    nuance: [
      { term: 'flag', desc: '日常開會超好用！語氣客觀不誇張，意思是「我先提早插個旗提醒大家注意這件事」。' },
      { term: 'escalate', desc: '語氣正式且嚴重，指「向上級或高階主管升級處理」，通常代表卡關需要資源拍板。' },
      { term: 'highlight', desc: '中性偏正面或重點整理，意思是「特別標出重點讓大家看到」。' }
    ],
    alternatives: [
      { word: 'call out', zh: '點出提醒' },
      { word: 'bring up', zh: '提出討論' },
      { word: 'raise early', zh: '提早提出' }
    ]
  },
  preliminary: {
    id: 'preliminary',
    word: 'preliminary',
    phonetic: '/prɪˈlɪmɪneri/',
    pos: 'adj.',
    zh: '初步的、尚未定案的（預留修正空間）',
    category: '問題與排程',
    nuanceTitle: 'preliminary vs. tentative vs. finalized',
    nuance: [
      { term: 'preliminary', desc: '常用於數據、模擬或設計初版，禮貌聲明「這是初步結果，後續還會收斂」。' },
      { term: 'tentative', desc: '常用於排程或日期，表示「暫定，隨時可能依條件調整」。' },
      { term: 'finalized', desc: '代表已定案凍結，不再變更。' }
    ],
    alternatives: [
      { word: 'initial', zh: '初期的' },
      { word: 'early-stage', zh: '早期階段的' },
      { word: 'tentative', zh: '暫定的（多指時程）' }
    ]
  },
  bandwidth: {
    id: 'bandwidth',
    word: 'bandwidth',
    phonetic: '/ˈbændwɪdθ/',
    pos: 'n.',
    zh: '人力餘裕、時間負荷能力（亦可指頻寬）',
    category: '會議互動',
    nuanceTitle: 'bandwidth vs. capacity',
    nuance: [
      { term: 'bandwidth', desc: '歐美工程會議高頻口語，常用於禮貌說明「個人或小團隊目前有沒有空檔接新任務」。' },
      { term: 'capacity', desc: '較正式，多指「產線產能、實驗室排程量能、或電力／散熱額定容量」。' }
    ],
    alternatives: [
      { word: 'availability', zh: '可用時間' },
      { word: 'capacity', zh: '整體承載量能' },
      { word: 'resource headroom', zh: '資源餘裕' }
    ]
  },
  redundancy: {
    id: 'redundancy',
    word: 'redundancy',
    phonetic: '/rɪˈdʌndənsi/',
    pos: 'n.',
    zh: '冗餘設計（如 N+1 備援容錯）',
    category: '散熱與機電',
    nuanceTitle: 'redundancy vs. backup vs. failover',
    nuance: [
      { term: 'redundancy', desc: '系統架構用語（如 N+1 風扇或電源），強調單點失效時系統仍持續滿載運作。' },
      { term: 'backup', desc: '一般備份或備用方案（如備案供應商或備用檔案）。' },
      { term: 'failover', desc: '指故障發生時「自動無縫切換至備援路徑」的動作。' }
    ],
    alternatives: [
      { word: 'N+1 configuration', zh: 'N+1 備援配置' },
      { word: 'fault tolerance', zh: '容錯能力' },
      { word: 'failover path', zh: '故障切換路徑' }
    ]
  },
  retrofit: {
    id: 'retrofit',
    word: 'retrofit',
    phonetic: '/ˈretroʊfɪt/',
    pos: 'v. / n.',
    zh: '就地改裝升級（在既有架構上加裝新部件）',
    category: '機構設計',
    nuanceTitle: 'retrofit vs. redesign vs. workaround',
    nuance: [
      { term: 'retrofit', desc: '不整機重做，直接讓新部件兼容並裝入「既有已部署的機櫃或機箱」。' },
      { term: 'redesign', desc: '重新設計結構或電路，變動幅度大、需重新開模或驗證。' },
      { term: 'workaround', desc: '臨時「權宜之計／繞路解」，先讓測試或現場能繼續跑，之後再根治。' }
    ],
    alternatives: [
      { word: 'drop-in upgrade', zh: '原位直上升級' },
      { word: 'field modification', zh: '現場修改' },
      { word: 'backward-compatible fix', zh: '向下相容修正' }
    ]
  },
  hotspot: {
    id: 'hotspot',
    word: 'hotspot',
    phonetic: '/ˈhɑːtspɑːt/',
    pos: 'n.',
    zh: '局部高溫熱點',
    category: '散熱與機電',
    nuanceTitle: 'hotspot vs. thermal throttling vs. ambient',
    nuance: [
      { term: 'hotspot', desc: '指板卡或機箱內「局部溫度明顯高於周圍」的區域，常因死角氣流或接觸不良造成。' },
      { term: 'thermal throttling', desc: '因過熱觸發的「降頻保護」，會直接拖慢運算效能。' },
      { term: 'ambient', desc: '周圍「環境溫度」（如機房進風室溫）。' }
    ],
    alternatives: [
      { word: 'localized heating', zh: '局部升溫' },
      { word: 'thermal pocket', zh: '積熱區' },
      { word: 'peak temperature zone', zh: '峰值高溫區' }
    ]
  },
  walk_through: {
    id: 'walk_through',
    word: 'walk through',
    phonetic: '/wɔːk θruː/',
    pos: 'v. phr.',
    zh: '帶大家一步步看過（簡報、圖面或數據）',
    category: '會議互動',
    nuanceTitle: 'walk through vs. recap vs. dive into',
    nuance: [
      { term: 'walk through', desc: '最自然的簡報開場動詞，表示「照順序帶大家看一遍」，語氣親切專業。' },
      { term: 'recap', desc: '會議尾聲或幫晚到者「快速重述重點摘要」。' },
      { term: 'dive into', desc: '針對某個特定技術細節「深入鑽研討論」。' }
    ],
    alternatives: [
      { word: 'go over', zh: '逐項檢視' },
      { word: 'step through', zh: '按步驟檢視' },
      { word: 'run through', zh: '快速帶過一遍' }
    ]
  },
  circle_back: {
    id: 'circle_back',
    word: 'circle back',
    phonetic: '/ˈsɜːrkl bæk/',
    pos: 'v. phr.',
    zh: '稍後再回頭確認／補上回覆（超實用緩衝詞）',
    category: '會議互動',
    nuanceTitle: 'circle back vs. follow up vs. take offline',
    nuance: [
      { term: 'circle back', desc: '當場沒有確切數據時超好用的救星！表示「我查證完再回來跟大家更新」。' },
      { term: 'follow up', desc: '會後「追蹤後續進度或寄出書面補充」，強調執行銜接。' },
      { term: 'take offline', desc: '某議題太細節、只跟少數人有關時，禮貌提議「會後另外拉小組討論」，不佔用全體時間。' }
    ],
    alternatives: [
      { word: 'get back to you', zh: '稍後回覆你' },
      { word: 'follow up offline', zh: '會後另外追蹤' },
      { word: 'revisit this later', zh: '之後再回來討論' }
    ]
  },
  serviceability: {
    id: 'serviceability',
    word: 'serviceability',
    phonetic: '/ˌsɜːrvɪsəˈbɪləti/',
    pos: 'n.',
    zh: '可維護性、現場拆換便利度',
    category: '機構設計',
    nuanceTitle: 'serviceability vs. reliability vs. manufacturability',
    nuance: [
      { term: 'serviceability', desc: '資料中心極重視！指現場工程師能否「快速、免工具、安全」抽換零件（如冷熱通道拆裝）。' },
      { term: 'reliability', desc: '「可靠度」，指系統長期運行不出故障的能力。' },
      { term: 'manufacturability', desc: '「可製造性（DFM）」，指工廠端開模、組裝的良率與效率。' }
    ],
    alternatives: [
      { word: 'maintainability', zh: '易維護性' },
      { word: 'tool-less access', zh: '免工具檢修性' },
      { word: 'field replacement ease', zh: '現場替換便利性' }
    ]
  },
  shielding: {
    id: 'shielding',
    word: 'shielding',
    phonetic: '/ˈʃiːldɪŋ/',
    pos: 'n.',
    zh: '電磁屏蔽（阻隔 EMI 干擾）',
    category: '機構設計',
    nuanceTitle: 'shielding vs. grounding vs. sealing',
    nuance: [
      { term: 'shielding', desc: '用導電材料或 EMI 襯墊「封住縫隙」，防止電磁波外洩或干擾。' },
      { term: 'grounding', desc: '「接地」，提供低阻抗回流路徑，確保安規與雜訊導出。' },
      { term: 'sealing', desc: '防塵、防水或氣密「密封」（如液冷接頭 O-ring 或機箱擋風密封）。' }
    ],
    alternatives: [
      { word: 'EMI containment', zh: '電磁干擾抑制作法' },
      { word: 'RF isolation', zh: '射頻隔離' },
      { word: 'conductive gasketing', zh: '導電襯墊屏蔽' }
    ]
  },
  scope: {
    id: 'scope',
    word: 'scope',
    phonetic: '/skoʊp/',
    pos: 'n.',
    zh: '負責範疇、工作邊界',
    category: '會議互動',
    nuanceTitle: 'scope vs. ownership vs. deliverable',
    nuance: [
      { term: 'scope', desc: '定義「這階段涵蓋與不涵蓋什麼」，用來避免需求無止境膨脹（scope creep）。' },
      { term: 'ownership', desc: '明確「誰負責推動與收尾」，跨部門開會釐清窗口必用。' },
      { term: 'deliverable', desc: '具體「交付產出物」（如 3D CAD、熱模擬報告、樣機）。' }
    ],
    alternatives: [
      { word: 'focus area', zh: '負責重點領域' },
      { word: 'responsibility', zh: '職責範圍' },
      { word: 'boundary', zh: '邊界定義' }
    ]
  }
};

// 工具函數：將含 [[vocabId|label]] 標記的句子解析為純文字或安全 HTML 片段
window.VEL_PARSE_TOKENS = function parseTokens(template) {
  const parts = [];
  const regex = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;
  let lastIndex = 0;
  let match;
  while ((match = regex.exec(template)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'text', text: template.slice(lastIndex, match.index) });
    }
    const normalizedId = match[1].trim().toLowerCase().replace(/[\s-]+/g, '_');
    parts.push({ type: 'vocab', id: normalizedId, label: match[2] });
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < template.length) {
    parts.push({ type: 'text', text: template.slice(lastIndex) });
  }
  return parts;
};

window.VEL_PLAIN_TEXT = function plainText(template) {
  return template.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1');
};
