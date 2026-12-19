// 模組 4：通用工程簡圖點選學英文（3 張深色通用工程 SVG 向量示意圖，純通用設計、無任何廠商標記）
window.VEL_DIAGRAMS = [
  {
    id: 'server-rack',
    title: '通用伺服器機櫃',
    enTitle: 'Server Rack Architecture',
    subtitle: '資料中心標準機櫃前後氣流、配電、理線與安裝介面示意圖。點擊任一編號熱點查看英文說法與開會例句。',
    viewBox: '0 0 640 420',
    svgContent: `
      <defs>
        <linearGradient id="rackBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1E2534"/>
          <stop offset="100%" stop-color="#121620"/>
        </linearGradient>
        <linearGradient id="coldAir" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.15"/>
          <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.85"/>
        </linearGradient>
        <linearGradient id="hotAir" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#FB923C" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#FB923C" stop-opacity="0.15"/>
        </linearGradient>
      </defs>
      <!-- 背景參考標籤 -->
      <text x="58" y="34" fill="#5AC8FA" font-size="11" font-weight="600" letter-spacing="1.2">COLD AISLE · INTAKE</text>
      <text x="458" y="34" fill="#FB923C" font-size="11" font-weight="600" letter-spacing="1.2">HOT AISLE · EXHAUST</text>

      <!-- 進風箭頭 -->
      <g stroke="url(#coldAir)" stroke-width="2.5" fill="none" stroke-linecap="round">
        <path d="M46 126 H128"/><path d="M120 120 L130 126 L120 132"/>
        <path d="M46 210 H128"/><path d="M120 204 L130 210 L120 216"/>
        <path d="M46 294 H128"/><path d="M120 288 L130 294 L120 300"/>
      </g>
      <!-- 排風箭頭 -->
      <g stroke="url(#hotAir)" stroke-width="2.5" fill="none" stroke-linecap="round">
        <path d="M512 126 H594"/><path d="M586 120 L596 126 L586 132"/>
        <path d="M512 210 H594"/><path d="M586 204 L596 210 L586 216"/>
        <path d="M512 294 H594"/><path d="M586 288 L596 294 L586 300"/>
      </g>

      <!-- 機櫃外框 -->
      <rect x="150" y="50" width="340" height="330" rx="12" fill="url(#rackBody)" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
      <!-- 底座腳輪 -->
      <rect x="172" y="380" width="36" height="12" rx="4" fill="#2A3244" stroke="rgba(255,255,255,0.12)"/>
      <rect x="432" y="380" width="36" height="12" rx="4" fill="#2A3244" stroke="rgba(255,255,255,0.12)"/>

      <!-- 高開孔率前門邊條 -->
      <rect x="150" y="64" width="14" height="302" rx="4" fill="#192231" stroke="#5AC8FA" stroke-opacity="0.45" stroke-dasharray="3 3"/>

      <!-- 安裝滑軌 Mounting Rails -->
      <rect x="174" y="66" width="12" height="298" rx="3" fill="#252E42" stroke="rgba(255,255,255,0.16)"/>
      <rect x="404" y="66" width="12" height="298" rx="3" fill="#252E42" stroke="rgba(255,255,255,0.16)"/>

      <!-- 頂部交換器 ToR Switch (2U) -->
      <rect x="192" y="72" width="206" height="38" rx="5" fill="#1C2A3E" stroke="#5AC8FA" stroke-opacity="0.5"/>
      <g fill="#5AC8FA" fill-opacity="0.55">
        <rect x="204" y="84" width="12" height="8" rx="1.5"/>
        <rect x="220" y="84" width="12" height="8" rx="1.5"/>
        <rect x="236" y="84" width="12" height="8" rx="1.5"/>
        <rect x="252" y="84" width="12" height="8" rx="1.5"/>
        <rect x="268" y="84" width="12" height="8" rx="1.5"/>
        <rect x="284" y="84" width="12" height="8" rx="1.5"/>
      </g>
      <text x="312" y="95" fill="#C7D2E5" font-size="10" font-family="monospace">ToR SWITCH</text>

      <!-- 運算節點 1 -->
      <rect x="192" y="120" width="206" height="46" rx="5" fill="#19202E" stroke="rgba(255,255,255,0.14)"/>
      <line x1="204" y1="136" x2="342" y2="136" stroke="rgba(255,255,255,0.14)" stroke-width="2" stroke-dasharray="8 4"/>
      <line x1="204" y1="150" x2="342" y2="150" stroke="rgba(255,255,255,0.10)" stroke-width="2" stroke-dasharray="8 4"/>
      <circle cx="380" cy="143" r="4" fill="#30D158"/>

      <!-- 盲板 Blanking Panel (密封空槽防熱回流) -->
      <rect x="192" y="176" width="206" height="38" rx="5" fill="#111622" stroke="#FF9F0A" stroke-opacity="0.45" stroke-dasharray="6 4"/>
      <text x="295" y="199" text-anchor="middle" fill="#D5DBE7" font-size="10.5" font-family="monospace">BLANKING PANEL (2U)</text>

      <!-- 運算節點 2 & 3 -->
      <rect x="192" y="224" width="206" height="58" rx="5" fill="#19202E" stroke="rgba(255,255,255,0.14)"/>
      <rect x="204" y="236" width="52" height="34" rx="3" fill="#232C3F" stroke="rgba(255,255,255,0.1)"/>
      <rect x="264" y="236" width="52" height="34" rx="3" fill="#232C3F" stroke="rgba(255,255,255,0.1)"/>
      <rect x="324" y="236" width="52" height="34" rx="3" fill="#232C3F" stroke="rgba(255,255,255,0.1)"/>

      <rect x="192" y="292" width="206" height="66" rx="5" fill="#171E2B" stroke="rgba(255,255,255,0.14)"/>
      <text x="295" y="329" text-anchor="middle" fill="#8C96AA" font-size="10" font-family="monospace">COMPUTE / STORAGE BAY</text>

      <!-- 垂直理線槽 Cable Management -->
      <rect x="424" y="68" width="22" height="294" rx="4" fill="#1B2334" stroke="rgba(255,255,255,0.16)"/>
      <path d="M435 84 C431 124, 439 164, 435 204 C431 244, 439 284, 435 344" stroke="#5AC8FA" stroke-opacity="0.55" stroke-width="2" fill="none"/>

      <!-- 機櫃配電單元 Vertical Rack PDU -->
      <rect x="454" y="68" width="24" height="294" rx="4" fill="#222532" stroke="#FF9F0A" stroke-opacity="0.5"/>
      <g fill="#FF9F0A" fill-opacity="0.55">
        <rect x="460" y="88" width="12" height="10" rx="2"/>
        <rect x="460" y="112" width="12" height="10" rx="2"/>
        <rect x="460" y="136" width="12" height="10" rx="2"/>
        <rect x="460" y="160" width="12" height="10" rx="2"/>
        <rect x="460" y="220" width="12" height="10" rx="2"/>
        <rect x="460" y="244" width="12" height="10" rx="2"/>
        <rect x="460" y="268" width="12" height="10" rx="2"/>
        <rect x="460" y="292" width="12" height="10" rx="2"/>
      </g>
    `,
    hotspots: [
      {
        id: 'rack-airflow',
        num: 1,
        x: 92,
        y: 210,
        nameEn: 'Intake & Exhaust Airflow',
        nameZh: '冷熱通道進排氣氣流',
        role: '散熱路徑',
        summary: '冷空氣由前方冷通道進入機櫃穿過發熱元件，再由後方熱通道排出，避免冷熱混合。',
        sentence: 'To protect our [[thermal margin|thermal margin]], we must separate cold intake [[airflow|airflow]] from rear exhaust recirculation.',
        sentenceZh: '為了守住散熱餘裕，我們必須把前方冷進風氣流與後方熱排氣回流隔離開來。'
      },
      {
        id: 'rack-tor',
        num: 2,
        x: 295,
        y: 91,
        nameEn: 'Top-of-Rack (ToR) Switch',
        nameZh: '機櫃頂部交換器',
        role: '網路骨幹',
        summary: '安裝於機櫃最上方，負責彙整整櫃伺服器的高速網路連線並縮短跳線長度。',
        sentence: 'Before locking the top bay, let us [[clarify|clarify]] whether the ToR switch uses front-to-back [[airflow|airflow]].',
        sentenceZh: '在凍結頂部槽位前，我們先釐清一下機櫃頂部交換器是否採用前吸後吹的氣流方向。'
      },
      {
        id: 'rack-blanking',
        num: 3,
        x: 295,
        y: 195,
        nameEn: 'Blanking Panel',
        nameZh: '盲板／擋風板',
        role: '氣流隔離',
        summary: '封住未安裝伺服器的空 U 數槽位，阻斷熱風從機櫃後方繞回前側進風口。',
        sentence: 'Adding snap-in blanking panels is a [[feasible|feasible]] step to [[mitigate|mitigate]] hot-air bypass across empty slots.',
        sentenceZh: '加裝卡扣式盲板是一個可行作法，能有效緩解空槽處的熱風旁通回流。'
      },
      {
        id: 'rack-rail',
        num: 4,
        x: 180,
        y: 268,
        nameEn: 'Sliding Mounting Rail',
        nameZh: '滑軌安裝支架',
        role: '機構支撐',
        summary: '承載伺服器重量的左右滑軌，支援拉出機箱進行熱插拔檢修。',
        sentence: 'We should check the mounting rail [[tolerance|tolerance]] stack-up to ensure smooth tool-less [[serviceability|serviceability]].',
        sentenceZh: '我們應該檢查安裝滑軌的公差累積，以確保流暢且免工具的可維護性。'
      },
      {
        id: 'rack-door',
        num: 5,
        x: 157,
        y: 136,
        nameEn: 'Perforated Front Door',
        nameZh: '高開孔率前門',
        role: '氣流與防護',
        summary: '兼顧實體門禁保護與低風阻進氣，開孔率通常需達 75% 以上以降低壓降。',
        sentence: 'A lower perforation ratio on the front door increases [[pressure drop|pressure drop]] and becomes an airflow [[bottleneck|bottleneck]].',
        sentenceZh: '前門開孔率過低會拉高壓降，並成為整體氣流的瓶頸。'
      },
      {
        id: 'rack-cable',
        num: 6,
        x: 435,
        y: 245,
        nameEn: 'Vertical Cable Management',
        nameZh: '垂直理線槽',
        role: '走線整理',
        summary: '集中收納電源線與光纖跳線，避免雜亂線束阻擋後側排風口與妨礙抽換零件。',
        sentence: 'I have a small [[concern|concern]] that dense vertical cabling could block rear [[clearance|clearance]] during module swaps.',
        sentenceZh: '我有一點疑慮，過密的垂直理線可能會在抽換模組時擋住後側淨空。'
      },
      {
        id: 'rack-pdu',
        num: 7,
        x: 466,
        y: 168,
        nameEn: 'Rack PDU (Power Distribution Unit)',
        nameZh: '機櫃配電單元',
        role: '電力分配',
        summary: '垂直配置於機櫃後側兩旁（常採 A/B 雙迴路冗餘），為整櫃設備分配穩定電力。',
        sentence: 'Dual vertical PDUs give us A/B power [[redundancy|redundancy]] without taking up valuable compute U-space.',
        sentenceZh: '雙側垂直配電單元能提供 A/B 雙路電力冗餘，同時不佔用寶貴的運算 U 數空間。'
      }
    ]
  },
  {
    id: 'liquid-cooling',
    title: '通用液冷／散熱模組',
    enTitle: 'Liquid Cooling & Thermal Module',
    subtitle: '高功耗運算節點常見的液氣混合散熱迴路結構，涵蓋液冷板、歧管、快拆接頭與風扇模組。',
    viewBox: '0 0 640 420',
    svgContent: `
      <defs>
        <linearGradient id="moduleChassis" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1B2230"/>
          <stop offset="100%" stop-color="#11151E"/>
        </linearGradient>
      </defs>
      <!-- 外框 -->
      <rect x="42" y="42" width="556" height="336" rx="14" fill="url(#moduleChassis)" stroke="rgba(255,255,255,0.16)" stroke-width="1.5"/>
      <text x="64" y="68" fill="#8C96AA" font-size="11" font-family="monospace">GENERIC HYBRID LIQUID-AIR THERMAL ARCHITECTURE</text>

      <!-- 冷卻液分配歧管 Manifold -->
      <rect x="68" y="92" width="44" height="252" rx="8" fill="#182738" stroke="#5AC8FA" stroke-width="1.6"/>
      <rect x="78" y="106" width="10" height="224" rx="4" fill="#38BDF8" fill-opacity="0.35"/>
      <rect x="94" y="106" width="10" height="224" rx="4" fill="#FB923C" fill-opacity="0.35"/>
      <text x="90" y="362" text-anchor="middle" fill="#9BB3CC" font-size="10" font-family="monospace">MANIFOLD</text>

      <!-- 快拆接頭 QDC -->
      <g>
        <rect x="122" y="138" width="38" height="20" rx="5" fill="#253145" stroke="#5AC8FA" stroke-width="1.4"/>
        <line x1="141" y1="138" x2="141" y2="158" stroke="#F5F5F7" stroke-width="1.5"/>
        <rect x="122" y="254" width="38" height="20" rx="5" fill="#2A2633" stroke="#FB923C" stroke-width="1.4"/>
        <line x1="141" y1="254" x2="141" y2="274" stroke="#F5F5F7" stroke-width="1.5"/>
      </g>

      <!-- 進液冷管 (藍) -->
      <path d="M112 148 H122 M160 148 H234 V178" stroke="#38BDF8" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- 回液熱管 (橘) -->
      <path d="M352 224 V264 H160 M122 264 H112" stroke="#FB923C" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- 往熱交換器分支管路 -->
      <path d="M352 190 H436 V142" stroke="#FB923C" stroke-width="3.5" fill="none" stroke-dasharray="6 4"/>
      <path d="M436 286 V264 H352" stroke="#38BDF8" stroke-width="3.5" fill="none" stroke-dasharray="6 4"/>

      <!-- 流量感測器 Flow Sensor -->
      <circle cx="242" cy="264" r="18" fill="#1C2434" stroke="#5AC8FA" stroke-width="1.5"/>
      <path d="M233 264 H251 M245 258 L251 264 L245 270" stroke="#5AC8FA" stroke-width="1.8" fill="none" stroke-linecap="round"/>

      <!-- 晶片 + TIM + 液冷板堆疊示意 -->
      <!-- 基板 PCB -->
      <rect x="210" y="138" width="166" height="106" rx="8" fill="#151C28" stroke="rgba(255,255,255,0.12)"/>
      <!-- 導熱介面材料 TIM 層 -->
      <rect x="234" y="216" width="118" height="12" rx="3" fill="#FF9F0A" fill-opacity="0.35" stroke="#FF9F0A" stroke-opacity="0.8"/>
      <text x="293" y="225" text-anchor="middle" fill="#FFD38A" font-size="8.5" font-family="monospace">TIM INTERFACE LAYER</text>
      <!-- 液冷板 Cold Plate -->
      <rect x="230" y="156" width="126" height="54" rx="7" fill="#1E3046" stroke="#5AC8FA" stroke-width="1.6"/>
      <path d="M244 170 H342 M244 183 H342 M244 196 H342" stroke="#5AC8FA" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round"/>
      <text x="293" y="150" text-anchor="middle" fill="#C9D8EB" font-size="10" font-family="monospace">COLD PLATE</text>

      <!-- 熱交換器 Heat Exchanger -->
      <rect x="412" y="102" width="76" height="222" rx="8" fill="#192334" stroke="rgba(255,255,255,0.22)" stroke-width="1.4"/>
      <g stroke="#5AC8FA" stroke-opacity="0.35" stroke-width="1.5">
        <line x1="422" y1="120" x2="478" y2="120"/>
        <line x1="422" y1="138" x2="478" y2="138"/>
        <line x1="422" y1="156" x2="478" y2="156"/>
        <line x1="422" y1="174" x2="478" y2="174"/>
        <line x1="422" y1="192" x2="478" y2="192"/>
        <line x1="422" y1="210" x2="478" y2="210"/>
        <line x1="422" y1="228" x2="478" y2="228"/>
        <line x1="422" y1="246" x2="478" y2="246"/>
        <line x1="422" y1="264" x2="478" y2="264"/>
        <line x1="422" y1="282" x2="478" y2="282"/>
        <line x1="422" y1="300" x2="478" y2="300"/>
      </g>
      <text x="450" y="344" text-anchor="middle" fill="#9BB3CC" font-size="10" font-family="monospace">HEAT EXCHANGER</text>

      <!-- 冗餘風扇模組 Fan Tray -->
      <rect x="506" y="102" width="66" height="222" rx="8" fill="#1A2130" stroke="rgba(255,255,255,0.2)"/>
      <g stroke="rgba(255,255,255,0.26)" stroke-width="1.4" fill="#121722">
        <circle cx="539" cy="146" r="22"/>
        <circle cx="539" cy="213" r="22"/>
        <circle cx="539" cy="280" r="22"/>
      </g>
      <g fill="#5AC8FA" fill-opacity="0.7">
        <circle cx="539" cy="146" r="5"/>
        <circle cx="539" cy="213" r="5"/>
        <circle cx="539" cy="280" r="5"/>
      </g>
      <text x="539" y="344" text-anchor="middle" fill="#9BB3CC" font-size="10" font-family="monospace">FAN TRAY</text>
    `,
    hotspots: [
      {
        id: 'lc-coldplate',
        num: 1,
        x: 293,
        y: 183,
        nameEn: 'Cold Plate',
        nameZh: '液冷板',
        role: '核心吸熱元件',
        summary: '緊貼高發熱晶片表面，內部具微流道結構，透過循環冷卻液快速帶走集中熱量。',
        sentence: 'The cold plate micro-channels help eliminate the [[hotspot|hotspot]], but we must keep [[pressure drop|pressure drop]] in check.',
        sentenceZh: '液冷板微流道有助於消除局部高溫熱點，但我們必須把流阻壓降控制在合理範圍內。'
      },
      {
        id: 'lc-manifold',
        num: 2,
        x: 90,
        y: 210,
        nameEn: 'Coolant Distribution Manifold',
        nameZh: '冷卻液分配歧管',
        role: '分流匯流總管',
        summary: '將進水冷卻液均勻分配至各節點，並集中回收加熱後的回水送往冷卻端。',
        sentence: 'We [[propose|propose]] balancing the manifold branches so every node receives uniform flow and [[thermal margin|thermal margin]].',
        sentenceZh: '我們提議平衡歧管的各個支路，讓每個節點都能獲得均勻流量與散熱餘裕。'
      },
      {
        id: 'lc-qdc',
        num: 3,
        x: 141,
        y: 148,
        nameEn: 'Quick-Disconnect Coupling (QDC)',
        nameZh: '無滴漏快拆接頭',
        role: '維運快拆介面',
        summary: '允許在系統運作或現場抽換模組時快速斷開液冷管路，避免冷卻液外漏。',
        sentence: 'Selecting a drip-free QDC improves [[serviceability|serviceability]], though the [[trade-off|trade-off]] is slightly higher hydraulic impedance.',
        sentenceZh: '選用無滴漏快拆接頭能提升可維護性，不過取捨是液冷阻抗會稍微增加。'
      },
      {
        id: 'lc-tim',
        num: 4,
        x: 293,
        y: 222,
        nameEn: 'Thermal Interface Material (TIM)',
        nameZh: '導熱介面材料',
        role: '界面導熱填充',
        summary: '填補晶片表面與液冷板間的微觀空隙（如導熱膏、導熱墊片或相變材料），降低接觸熱阻。',
        sentence: 'The [[root cause|root cause]] of the temperature spread looks like uneven TIM compression across the die.',
        sentenceZh: '溫度分佈不均的根本原因，看起來是晶片表面上導熱介面材料的壓合程度不一致。'
      },
      {
        id: 'lc-hx',
        num: 5,
        x: 450,
        y: 210,
        nameEn: 'Heat Exchanger',
        nameZh: '熱交換器',
        role: '熱量移轉核心',
        summary: '將液體迴路攜帶的熱能傳遞至空氣側或二次冷卻水迴路，完成散熱循環。',
        sentence: 'We need to [[validate|validate]] the heat exchanger efficiency under worst-case ambient conditions.',
        sentenceZh: '我們需要在最嚴苛的環境溫度條件下，驗證熱交換器的換熱效率。'
      },
      {
        id: 'lc-fantray',
        num: 6,
        x: 539,
        y: 213,
        nameEn: 'Redundant Fan Tray',
        nameZh: '冗餘風扇模組',
        role: '氣流驅動與備援',
        summary: '以 N+1 模組化設計驅動氣流穿過熱交換器與周邊元件，單顆故障時可熱插拔更換。',
        sentence: 'Our fan tray maintains full N+1 [[redundancy|redundancy]] while keeping front-access [[serviceability|serviceability]].',
        sentenceZh: '我們的風扇模組在維持完整 N+1 冗餘能力的同時，也保有前方檢修的可維護性。'
      },
      {
        id: 'lc-sensor',
        num: 7,
        x: 242,
        y: 264,
        nameEn: 'Flow & Pressure Sensor',
        nameZh: '流量與壓差感測器',
        role: '迴路健康監控',
        summary: '即時監測冷卻液流量與壓降變化，提早偵測濾網堵塞、氣泡或泵浦異常。',
        sentence: 'Adding an inline sensor lets us [[flag|flag]] any cooling [[bottleneck|bottleneck]] long before thermal throttling kicks in.',
        sentenceZh: '加裝管內感測器能讓我們在降頻保護觸發前，提早標記並發現冷卻瓶頸。'
      }
    ]
  },
  {
    id: 'power-enclosure',
    title: '通用電源／機構機箱',
    enTitle: 'Power & Enclosure Module',
    subtitle: '通用機架式機箱的鈑金結構、電磁屏蔽、匯流排、熱插拔電源與導風罩配置。',
    viewBox: '0 0 640 420',
    svgContent: `
      <defs>
        <linearGradient id="chassisGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1E2432"/>
          <stop offset="100%" stop-color="#131722"/>
        </linearGradient>
      </defs>
      <!-- 鈑金機箱外殼 Sheet Metal Chassis -->
      <rect x="52" y="48" width="536" height="324" rx="12" fill="url(#chassisGrad)" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
      <!-- 頂部與前側 EMI 屏蔽襯墊框線 -->
      <rect x="58" y="54" width="524" height="312" rx="9" fill="none" stroke="#30D158" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="5 4"/>
      <text x="74" y="76" fill="#8C96AA" font-size="11" font-family="monospace">GENERIC SHEET-METAL POWER &amp; ENCLOSURE LAYOUT</text>

      <!-- 防脫落螺絲與卡扣 Captive Screw / Latch -->
      <g>
        <rect x="44" y="106" width="18" height="44" rx="4" fill="#2A3448" stroke="#5AC8FA" stroke-width="1.4"/>
        <circle cx="53" cy="128" r="4.5" fill="#5AC8FA"/>
        <rect x="44" y="272" width="18" height="44" rx="4" fill="#2A3448" stroke="#5AC8FA" stroke-width="1.4"/>
        <circle cx="53" cy="294" r="4.5" fill="#5AC8FA"/>
      </g>

      <!-- 熱插拔電源模組 PSU Bay (左側雙冗餘) -->
      <rect x="86" y="104" width="154" height="96" rx="8" fill="#1A2233" stroke="#FF9F0A" stroke-opacity="0.6" stroke-width="1.5"/>
      <text x="163" y="146" text-anchor="middle" fill="#F5F5F7" font-size="11.5" font-weight="600" font-family="monospace">PSU MODULE A</text>
      <text x="163" y="166" text-anchor="middle" fill="#A1A8B8" font-size="9.5" font-family="monospace">HOT-SWAP · N+1</text>

      <rect x="86" y="214" width="154" height="96" rx="8" fill="#1A2233" stroke="#FF9F0A" stroke-opacity="0.45" stroke-width="1.5"/>
      <text x="163" y="256" text-anchor="middle" fill="#F5F5F7" font-size="11.5" font-weight="600" font-family="monospace">PSU MODULE B</text>
      <text x="163" y="276" text-anchor="middle" fill="#A1A8B8" font-size="9.5" font-family="monospace">REDUNDANT UNIT</text>

      <!-- 盲插背板連接器 Blind-Mate Backplane -->
      <rect x="256" y="114" width="24" height="186" rx="5" fill="#232D42" stroke="#5AC8FA" stroke-opacity="0.7" stroke-width="1.5"/>
      <g fill="#5AC8FA" fill-opacity="0.75">
        <rect x="262" y="132" width="12" height="14" rx="2"/>
        <rect x="262" y="158" width="12" height="14" rx="2"/>
        <rect x="262" y="226" width="12" height="14" rx="2"/>
        <rect x="262" y="252" width="12" height="14" rx="2"/>
      </g>

      <!-- 大電流匯流排 Busbar -->
      <rect x="280" y="148" width="260" height="18" rx="4" fill="#D97706" fill-opacity="0.35" stroke="#FF9F0A" stroke-width="1.5"/>
      <rect x="280" y="176" width="260" height="14" rx="4" fill="#64748B" fill-opacity="0.35" stroke="#94A3B8" stroke-width="1.2"/>
      <text x="410" y="161" text-anchor="middle" fill="#FFE0A6" font-size="9.5" font-family="monospace">HIGH-CURRENT BUSBAR (+ / RTN)</text>

      <!-- 內部導風罩 Air Baffle -->
      <path d="M308 214 H536 L512 316 H332 Z" fill="#18263A" fill-opacity="0.82" stroke="#5AC8FA" stroke-width="1.6" stroke-dasharray="7 4"/>
      <text x="422" y="262" text-anchor="middle" fill="#CFE8FF" font-size="11" font-family="monospace">INTERNAL AIR BAFFLE</text>
      <path d="M356 286 H488 M478 280 L488 286 L478 292" stroke="#5AC8FA" stroke-width="2" fill="none" stroke-linecap="round"/>

      <!-- 主板/負載區標籤 -->
      <rect x="308" y="100" width="232" height="34" rx="6" fill="#171D2A" stroke="rgba(255,255,255,0.12)"/>
      <text x="424" y="121" text-anchor="middle" fill="#8C96AA" font-size="10" font-family="monospace">POWER DISTRIBUTION &amp; CONTROL BOARD</text>
    `,
    hotspots: [
      {
        id: 'pe-chassis',
        num: 1,
        x: 540,
        y: 86,
        nameEn: 'Sheet Metal Chassis',
        nameZh: '鈑金機箱結構',
        role: '結構骨架',
        summary: '以折彎鈑金提供整體結構剛性、接地基準與抗震保護，同時定義組裝基準面。',
        sentence: 'To avoid a full sheet metal redesign, we can [[retrofit|retrofit]] an inner stiffening bracket instead.',
        sentenceZh: '為了避免整組鈑金機箱重新設計，我們可以改採內部加裝補強支架的就地改裝方式。'
      },
      {
        id: 'pe-emi',
        num: 2,
        x: 240,
        y: 54,
        nameEn: 'EMI Shielding Gasket',
        nameZh: '電磁干擾屏蔽襯墊',
        role: 'EMI 抑制作法',
        summary: '貼附於機箱門縫或上蓋交界處的導電泡棉或簧片，封堵縫隙以抑制電磁輻射外洩。',
        sentence: 'Maintaining steady compression on the EMI gasket is key to reliable [[shielding|shielding]] across production [[tolerance|tolerances]].',
        sentenceZh: '在量產公差範圍內維持電磁屏蔽襯墊的穩定壓縮量，是確保屏蔽可靠性的關鍵。'
      },
      {
        id: 'pe-latch',
        num: 3,
        x: 53,
        y: 128,
        nameEn: 'Captive Screw & Tool-less Latch',
        nameZh: '防脫落螺絲與免工具卡扣',
        role: '快拆固定件',
        summary: '防止螺絲拆裝時掉落至帶電主機板造成短路，並加快現場維護抽換速度。',
        sentence: 'Switching to captive thumbscrews and latches noticeably improves rack-side [[serviceability|serviceability]].',
        sentenceZh: '改用防脫落手轉螺絲與卡扣，能顯著提升機櫃現場的可維護性。'
      },
      {
        id: 'pe-psu',
        num: 4,
        x: 163,
        y: 152,
        nameEn: 'Hot-Swap Power Supply Unit (PSU)',
        nameZh: '熱插拔電源模組',
        role: '冗餘供電',
        summary: '支援不斷電抽換的模組化電源，透過 N+1 配置確保單顆故障時系統不中斷。',
        sentence: 'Our dual PSU bays ensure N+1 [[redundancy|redundancy]], so we can swap a faulty unit without downtime.',
        sentenceZh: '雙電源槽位設計能確保 N+1 冗餘能力，讓我們可以在不停機的情況下更換故障電源。'
      },
      {
        id: 'pe-backplane',
        num: 5,
        x: 268,
        y: 207,
        nameEn: 'Blind-Mate Backplane Connector',
        nameZh: '盲插背板連接器',
        role: '模組對接介面',
        summary: '免手動插拔線材，將模組推入槽位即可自動完成大電流與控制訊號對接。',
        sentence: 'We must check the float range on the blind-mate connector to prevent [[tolerance|tolerance]] stack-up binding.',
        sentenceZh: '我們必須檢核盲插連接器的浮動補償範圍，以避免公差累積導致插合卡滯。'
      },
      {
        id: 'pe-busbar',
        num: 6,
        x: 410,
        y: 157,
        nameEn: 'High-Current Busbar',
        nameZh: '大電流匯流排',
        role: '低阻抗配電',
        summary: '以高導電金屬排取代粗重線束傳輸大電流，減少壓降、節省空間並改善散熱。',
        sentence: 'Routing a solid busbar saves space, but we still need adequate electrical [[clearance|clearance]] to the chassis wall.',
        sentenceZh: '採用實體匯流排能節省空間，但我們仍需確保它與機箱壁之間保有足夠的電氣淨空。'
      },
      {
        id: 'pe-baffle',
        num: 7,
        x: 422,
        y: 262,
        nameEn: 'Internal Air Baffle',
        nameZh: '內部導風罩',
        role: '精準導流',
        summary: '引導機箱內部氣流集中吹過高發熱區（如電源元件或變壓器），防止氣流走捷徑旁通。',
        sentence: 'I [[propose|propose]] extending the air baffle by 15 millimeters to direct [[airflow|airflow]] over the rear [[hotspot|hotspot]].',
        sentenceZh: '我提議將導風罩延伸 15 毫米，把氣流更準確地導向後側局部高溫熱點。'
      }
    ]
  }
];
