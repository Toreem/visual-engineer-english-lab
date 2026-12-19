// 模組 1：情境流程地圖（4 個通用工程師開會情境 × 4 步流程圖 × 2-3 實用句型）
window.VEL_SCENARIOS = [
  {
    id: 'self-intro',
    title: '臨時被點名自我介紹',
    enTitle: 'Impromptu Self-Intro',
    subtitle: '跨部門或新專案會議突然被叫到名字，20 秒內俐落說清角色、負責範圍與今天參與重點。',
    tag: '破冰開場',
    steps: [
      {
        id: 'si-1',
        stepNum: '01',
        title: '微笑接球＋報上職稱',
        enLabel: 'Acknowledge & Role',
        summary: '先自然接過麥克風，一句話交代姓名與工程職能。',
        phrases: [
          {
            id: 'si-1-p1',
            en: 'Thanks for having me. I am a mechanical engineer focusing on enclosure design and [[serviceability|serviceability]].',
            zh: '謝謝邀請。我是機構工程師，主要負責機箱結構設計與現場可維護性。',
            when: '剛加入跨部門會議、與會者大多不認識你時最穩妥的開場。'
          },
          {
            id: 'si-1-p2',
            en: 'Hi everyone, happy to join. I handle rack-level [[airflow|airflow]] and thermal architecture for the system.',
            zh: '大家好，很高興加入。我負責系統的機櫃層級氣流與散熱架構。',
            when: '偏技術審查的線上會議，簡潔俐落、直接建立專業定位。'
          }
        ]
      },
      {
        id: 'si-2',
        stepNum: '02',
        title: '界定目前負責範疇',
        enLabel: 'Define Current Scope',
        summary: '讓大家知道哪些介面與議題可以直接找你對口。',
        phrases: [
          {
            id: 'si-2-p1',
            en: 'My main [[scope|scope]] covers sheet metal layout, [[tolerance|tolerance]] analysis, and hardware integration.',
            zh: '我目前的主要範疇涵蓋鈑金配置、公差分析與硬體整合。',
            when: '專案啟動會（Kick-off）需要明確分工窗口時使用。'
          },
          {
            id: 'si-2-p2',
            en: 'On this phase, I am working closely with the thermal team to [[validate|validate]] cooling performance under peak load.',
            zh: '在這個階段，我正與散熱團隊密切合作，驗證滿載工況下的冷卻效能。',
            when: '強調你與其他工程團隊的協作關聯，讓發言更有整體感。'
          }
        ]
      },
      {
        id: 'si-3',
        stepNum: '03',
        title: '點出今天關注重點',
        enLabel: 'State Today’s Goal',
        summary: '說明你今天來開會想對齊的議題，不讓自介流於空泛。',
        phrases: [
          {
            id: 'si-3-p1',
            en: 'Today, I am here to get [[alignment|alignment]] on the mechanical envelope and mounting [[clearance|clearance]].',
            zh: '今天參與主要是想就機構外框尺寸與安裝淨空對齊共識。',
            when: '跨單位介面討論前，先讓大家知道你會關注哪些決議。'
          },
          {
            id: 'si-3-p2',
            en: 'I mainly want to listen in and [[flag|flag]] any assembly or [[serviceability|serviceability]] risks early.',
            zh: '我今天主要是先聽取進度，並在早期標記任何組裝或維護上的風險。',
            when: '你是旁聽或顧問支援角色時，既謙虛又展現專業價值。'
          }
        ]
      },
      {
        id: 'si-4',
        stepNum: '04',
        title: '禮貌交棒給下一位',
        enLabel: 'Smooth Hand-off',
        summary: '收尾乾淨不冷場，自然把發言權交回主持人。',
        phrases: [
          {
            id: 'si-4-p1',
            en: 'Feel free to reach out if any mechanical [[bottleneck|constraint]] comes up. Back to you.',
            zh: '如果後續有任何機構限制需要討論，歡迎隨時找我。交回給你。',
            when: '快速結束輪流自我介紹，避免講完突然安靜尷尬。'
          },
          {
            id: 'si-4-p2',
            en: 'That is a quick overview from my side—happy to [[walk through|walk through]] details later if needed.',
            zh: '以上就是我這邊的簡短介紹，稍後若有需要很樂意進一步說明細節。',
            when: '預期待會簡報會輪到你補充技術細節時的銜接句。'
          }
        ]
      }
    ]
  },
  {
    id: 'mech-thermal',
    title: '發表機構／散熱意見',
    enTitle: 'Mechanical & Thermal Input',
    subtitle: '在設計審查會中不卑不亢地提出結構干涉、氣流壓降或散熱餘裕觀點，並附上工程取捨建議。',
    tag: '技術審查',
    steps: [
      {
        id: 'mt-1',
        stepNum: '01',
        title: '切入工程觀察角度',
        enLabel: 'Frame the Angle',
        summary: '先說明你從機構或散熱視角切入，讓意見聽起來客觀而非針對人。',
        phrases: [
          {
            id: 'mt-1-p1',
            en: 'From a mechanical standpoint, I have a small [[concern|concern]] about the cable routing [[clearance|clearance]].',
            zh: '從機構的角度來看，我對線束走線的淨空距離有一點疑慮。',
            when: '審查 3D 模型或佈局圖，發現空間偏緊但語氣想保持友善時。'
          },
          {
            id: 'mt-1-p2',
            en: 'Looking at the thermal side, this layout could create a local [[hotspot|hotspot]] near the rear power zone.',
            zh: '從散熱面來看，這個配置可能會在後側電源區附近形成局部高溫熱點。',
            when: '指出氣流死角或高發熱元件聚集的潛在隱憂。'
          }
        ]
      },
      {
        id: 'mt-2',
        stepNum: '02',
        title: '補充物理數據與影響',
        enLabel: 'Back Up with Physics',
        summary: '點出壓降、溫升餘裕或公差累積的具體後果，增加說服力。',
        phrases: [
          {
            id: 'mt-2-p1',
            en: 'If we restrict the intake path, [[pressure drop|pressure drop]] will rise and cut into our [[thermal margin|thermal margin]].',
            zh: '如果我們縮減進風路徑，風阻壓降會上升，進而壓縮我們的散熱餘裕。',
            when: '解釋為什麼開孔率或導風空間不能隨意被其他零件佔用。'
          },
          {
            id: 'mt-2-p2',
            en: 'With the current [[tolerance|tolerance]] stack-up, the latch could bind during blind-mate installation.',
            zh: '以目前的公差累積來看，卡扣在盲插安裝時可能會發生卡滯。',
            when: '提醒團隊單看標稱尺寸沒問題，但量產公差疊加後會出狀況。'
          },
          {
            id: 'mt-2-p3',
            en: 'We also need to maintain continuous [[shielding|shielding]] around the seam without blocking exhaust [[airflow|airflow]].',
            zh: '我們同時需要在接縫處維持連續的電磁屏蔽，且不能擋到排氣氣流。',
            when: '在 EMI 與散熱開孔需求衝突時，精準點出雙重限制。'
          }
        ]
      },
      {
        id: 'mt-3',
        stepNum: '03',
        title: '提出方案與權衡取捨',
        enLabel: 'Propose & Trade-off',
        summary: '不只提問題，順帶給出可行修改方向並主動說明取捨。',
        phrases: [
          {
            id: 'mt-3-p1',
            en: 'I would [[propose|propose]] adding a simple baffle to guide [[airflow|airflow]]—it is [[feasible|feasible]] without tooling changes.',
            zh: '我提議加裝一塊簡易導風罩來引導氣流，這在不動既有模具下是可行的。',
            when: '提出低成本、可快速導入的改善方案時特別加分。'
          },
          {
            id: 'mt-3-p2',
            en: 'The main [[trade-off|trade-off]] is slightly higher fan acoustics in exchange for better [[redundancy|redundancy]] under N+1 failure.',
            zh: '主要的權衡取捨是風扇噪音略增，以換取 N+1 失效工況下更佳的冗餘能力。',
            when: '幫決策者清楚攤開利弊，展現資深工程師的系統思維。'
          }
        ]
      },
      {
        id: 'mt-4',
        stepNum: '04',
        title: '對齊驗證下一步',
        enLabel: 'Align on Validation',
        summary: '收斂成可執行的模擬或打樣驗證動作。',
        phrases: [
          {
            id: 'mt-4-p1',
            en: 'We can run a quick [[preliminary|preliminary]] CFD check to [[validate|validate]] whether this gives us enough [[thermal margin|thermal margin]].',
            zh: '我們可以先跑一版初步 CFD 流場模擬，驗證這樣是否能提供足夠的散熱餘裕。',
            when: '用客觀模擬數據取代口頭爭論，快速推進會議結論。'
          },
          {
            id: 'mt-4-p2',
            en: 'If everyone is in [[alignment|alignment]], I will update the 3D envelope and share a [[retrofit|retrofit]] option by Friday.',
            zh: '如果大家都有共識，我會在週五前更新 3D 外框並分享一版就地改裝方案。',
            when: '確認決議並壓上清楚的交付時間點。'
          }
        ]
      }
    ]
  },
  {
    id: 'issues-status',
    title: '說明問題與進度',
    enTitle: 'Explaining Issues & Status',
    subtitle: '週會或專案進度檢討時，有條理地交代目前狀態、卡點根因、緩解做法與需求支援。',
    tag: '進度追蹤',
    steps: [
      {
        id: 'is-1',
        stepNum: '01',
        title: '先講結論：目前狀態',
        enLabel: 'Headline Status',
        summary: '開門見山報進度（順利／有風險／延遲），別讓主管等到最後才猜重點。',
        phrases: [
          {
            id: 'is-1-p1',
            en: 'Quick status update: prototype assembly is on track, but I want to [[flag|flag]] one thermal [[bottleneck|bottleneck]].',
            zh: '快速同步進度：樣機組裝符合排程，但我想先標記提醒一個散熱瓶頸。',
            when: '整體正常但有一項隱憂需要大家提前知悉時。'
          },
          {
            id: 'is-1-p2',
            en: 'Here are the [[preliminary|preliminary]] test results—most rails passed, though two channels ran hotter than expected.',
            zh: '這是初步測試結果：多數通道都通過了，不過有兩個通道的溫度比預期高。',
            when: '實驗尚未完全跑完，但要先回報階段性發現時。'
          }
        ]
      },
      {
        id: 'is-2',
        stepNum: '02',
        title: '說清根因或排查現況',
        enLabel: 'Explain Root Cause',
        summary: '區分「已確認根因」與「仍在收斂假說」，避免把猜測說成定論。',
        phrases: [
          {
            id: 'is-2-p1',
            en: 'The [[root cause|root cause]] appears to be uneven contact pressure on the cold plate interface.',
            zh: '根本原因看起來是液冷板接觸面的壓合壓力分佈不均。',
            when: '已有高度證據指向原因，用 appears to be 保留最終複測空間。'
          },
          {
            id: 'is-2-p2',
            en: 'We have narrowed the [[bottleneck|bottleneck]] down to elevated [[pressure drop|pressure drop]] across the quick-disconnect loop.',
            zh: '我們已將瓶頸縮小範圍至快拆接頭迴路上的壓降過高。',
            when: '展現團隊已經系統性排除無關變數、鎖定關鍵點。'
          }
        ]
      },
      {
        id: 'is-3',
        stepNum: '03',
        title: '說明緩解方案與備案',
        enLabel: 'Mitigation Plan',
        summary: '同步給出短期止血與長期根治方向，讓與會者安心。',
        phrases: [
          {
            id: 'is-3-p1',
            en: 'To [[mitigate|mitigate]] the risk right away, we are testing a higher-compliance pad while keeping the housing unchanged.',
            zh: '為了立即緩解風險，我們在不改動殼體的前提下，正測試更柔順的導熱墊片。',
            when: '說明低衝擊的快速改善對策。'
          },
          {
            id: 'is-3-p2',
            en: 'If that option is not [[feasible|feasible]] for mass production, our fallback is a minor bracket [[retrofit|retrofit]].',
            zh: '如果這個選項不適合量產，我們的備案是微調支架做就地改裝。',
            when: '主動備妥 Plan B，大幅降低被追問的壓力。'
          }
        ]
      },
      {
        id: 'is-4',
        stepNum: '04',
        title: '明確交付與支援請求',
        enLabel: 'Next Steps & Ask',
        summary: '點出下一步驗證時間，或誠實說明目前人力／實驗室資源需求。',
        phrases: [
          {
            id: 'is-4-p1',
            en: 'We will [[validate|validate]] the fix in the chamber tomorrow and [[circle back|circle back]] with updated numbers.',
            zh: '我們明天會在溫控箱驗證修正結果，並帶著更新後的數據回來同步。',
            when: '給出明確的下次更新時點與驗證方式。'
          },
          {
            id: 'is-4-p2',
            en: 'Given our current [[bandwidth|bandwidth]], we may need lab support to keep the verification schedule intact.',
            zh: '考量到我們目前的人力負荷，可能需要實驗室支援才能守住驗證時程。',
            when: '不硬撐、專業地提出資源協助請求。'
          }
        ]
      }
    ]
  },
  {
    id: 'polite-interrupt',
    title: '禮貌插話／爭取思考緩衝',
    enTitle: 'Polite Interruption & Buying Time',
    subtitle: '外國同事語速快、討論偏離重點，或突然被問到一時想不起細節的問題時，優雅切入並爭取思考空間。',
    tag: '即時應對',
    steps: [
      {
        id: 'pi-1',
        stepNum: '01',
        title: '自然切入、不打斷氣氛',
        enLabel: 'Polite Entry',
        summary: '利用簡短緩衝語禮貌舉手切入，不必等到完全沒機會講話。',
        phrases: [
          {
            id: 'pi-1-p1',
            en: 'Sorry to jump in—could I quickly [[flag|flag]] one mechanical detail before we move on?',
            zh: '不好意思插一句，在我們往下個議題前，我可以快速提醒一個機構細節嗎？',
            when: '討論快要切到下個主題、但關鍵介面點還沒講到時。'
          },
          {
            id: 'pi-1-p2',
            en: 'Before we lock that in, may I add a quick point from the thermal perspective?',
            zh: '在我們拍板定案之前，我可以從散熱角度補充一小點嗎？',
            when: '聽到即將定案的決議有風險，需要禮貌煞車補充意見。'
          }
        ]
      },
      {
        id: 'pi-2',
        stepNum: '02',
        title: '釐清問題或確認聽懂',
        enLabel: 'Clarify & Paraphrase',
        summary: '聽不太清楚或有歧義時，用自己的話重述一遍，邊確認邊爭取思考秒數。',
        phrases: [
          {
            id: 'pi-2-p1',
            en: 'Just to [[clarify|clarify]], are we assuming steady-state load or peak transient power here?',
            zh: '我想釐清一下，這裡我們假設的是穩態負載還是瞬時峰值功耗？',
            when: '對方沒把前提條件說清楚，反問定義既專業又幫自己爭取時間。'
          },
          {
            id: 'pi-2-p2',
            en: 'Let me make sure I caught that right—your main [[concern|concern]] is rear [[serviceability|serviceability]], correct?',
            zh: '讓我確認一下我有正確理解：你最主要顧慮的是後側的可維護性，對嗎？',
            when: '遇到連珠炮長句，先用一句話抓核心複述確認。'
          }
        ]
      },
      {
        id: 'pi-3',
        stepNum: '03',
        title: '優雅爭取思考緩衝',
        enLabel: 'Buy Thinking Time',
        summary: '被突襲提問時不用慌張硬答，先肯定問題再給出精簡思考時間。',
        phrases: [
          {
            id: 'pi-3-p1',
            en: 'That is a fair point. Give me a second to think through the [[trade-off|trade-off]] on [[clearance|clearance]].',
            zh: '這是個很好的觀點。給我幾秒鐘想一下這對間隙空間的取捨影響。',
            when: '需要 5 到 10 秒整理邏輯，坦率說出來反而顯得沉著。'
          },
          {
            id: 'pi-3-p2',
            en: 'Off the top of my head, I want to give a [[preliminary|preliminary]] view rather than an exact number.',
            zh: '就我目前直覺來看，我想先提供一個初步看法，而不是精確數字。',
            when: '手邊沒開報表，先給大方向原則、避免隨口報錯數字。'
          }
        ]
      },
      {
        id: 'pi-4',
        stepNum: '04',
        title: '延後查證或轉線下',
        enLabel: 'Defer & Follow Up',
        summary: '確實需要查圖或跑數據時，乾脆約定會後回覆，守住專業可信度。',
        phrases: [
          {
            id: 'pi-4-p1',
            en: 'I do not have the exact [[tolerance|tolerance]] sheet open right now—let me check and [[circle back|circle back]] after this call.',
            zh: '我手邊現在沒開這份確切公差表，讓我查完後在會議結束後馬上回覆你。',
            when: '需要開 CAD 或量測紀錄查證時，最專業的延後回覆句型。'
          },
          {
            id: 'pi-4-p2',
            en: 'Since this gets into detailed routing, shall we take it offline and [[walk through|walk through]] the 3D model together?',
            zh: '因為這牽涉到較細的走線細節，我們要不要會後另外約，一起看 3D 模型逐項確認？',
            when: '討論越陷越深、佔用不相關與會者時間時，展現控場能力。'
          }
        ]
      }
    ]
  }
];
