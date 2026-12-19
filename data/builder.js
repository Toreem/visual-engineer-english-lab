// 模組 3：視覺積木組句器（3 種通用會議主題模板 × 4 欄 × 4 張積木卡）
window.VEL_BUILDER_TEMPLATES = [
  {
    id: 'raise-concern',
    title: '提出設計疑慮',
    enTitle: 'Raising a Design Concern',
    subtitle: '溫和切入、點出機構或散熱風險，並導向務實驗證。',
    columns: [
      {
        key: 'opening',
        label: '開場',
        enLabel: 'Opening',
        cards: [
          {
            id: 'rc-o1',
            en: 'Before we finalize the layout,',
            zh: '在我們把配置定案之前，',
            tone: '禮貌煞車'
          },
          {
            id: 'rc-o2',
            en: 'From a mechanical perspective,',
            zh: '從機構的角度來看，',
            tone: '客觀中立'
          },
          {
            id: 'rc-o3',
            en: 'Sorry to jump in, but',
            zh: '不好意思插一句，不過',
            tone: '即時切入'
          },
          {
            id: 'rc-o4',
            en: 'Just to [[clarify|clarify]] one detail,',
            zh: '我只是想釐清一個細節，',
            tone: '溫和詢問'
          }
        ]
      },
      {
        key: 'point',
        label: '觀點',
        enLabel: 'Point',
        cards: [
          {
            id: 'rc-p1',
            en: 'I want to [[flag|flag]] a potential [[concern|concern]] on mounting [[clearance|clearance]]',
            zh: '我想先標記提醒一個關於安裝淨空的潛在疑慮，',
            tone: '溫和提醒'
          },
          {
            id: 'rc-p2',
            en: 'this arrangement could create a localized [[hotspot|hotspot]]',
            zh: '這個排列方式可能會造成局部高溫熱點，',
            tone: '散熱觀察'
          },
          {
            id: 'rc-p3',
            en: 'we may run into a [[tolerance|tolerance]] stack-up issue',
            zh: '我們可能會遇到公差累積的問題，',
            tone: '機構評估'
          },
          {
            id: 'rc-p4',
            en: 'the current seam could weaken EMI [[shielding|shielding]]',
            zh: '目前的接縫設計可能會削弱電磁屏蔽效果，',
            tone: '安規與 EMI'
          }
        ]
      },
      {
        key: 'reason',
        label: '原因',
        enLabel: 'Reason',
        cards: [
          {
            id: 'rc-r1',
            en: 'because the restricted path increases [[pressure drop|pressure drop]] and reduces [[thermal margin|thermal margin]].',
            zh: '因為受限的路徑會拉高風阻壓降並壓縮散熱餘裕。',
            tone: '流場數據'
          },
          {
            id: 'rc-r2',
            en: 'since rear cables sit right next to the hot exhaust [[airflow|airflow]].',
            zh: '因為後側線束剛好緊貼著高溫排氣氣流。',
            tone: '空間配置'
          },
          {
            id: 'rc-r3',
            en: 'as field technicians need tool-less [[serviceability|serviceability]] in tight racks.',
            zh: '因為現場維護人員在狹窄機櫃中需要免工具的可維護性。',
            tone: '現場維運'
          },
          {
            id: 'rc-r4',
            en: 'given that the mating rails have minimal [[clearance|clearance]] under full load.',
            zh: '考量到對接滑軌在滿載承重下的預留間隙極小。',
            tone: '承重公差'
          }
        ]
      },
      {
        key: 'next',
        label: '下一步',
        enLabel: 'Next Step',
        cards: [
          {
            id: 'rc-n1',
            en: 'Can we [[walk through|walk through]] the 3D section view right after this?',
            zh: '我們可以在這之後一起看一遍 3D 剖面圖嗎？',
            tone: '現場核對'
          },
          {
            id: 'rc-n2',
            en: 'Let me run a quick check and [[circle back|circle back]] by tomorrow.',
            zh: '讓我快速檢核一下，並在明天前回來同步結果。',
            tone: '主動查證'
          },
          {
            id: 'rc-n3',
            en: 'I suggest we [[validate|validate]] this assumption with a [[preliminary|preliminary]] test.',
            zh: '我建議我們透過一項初步測試來驗證這個假設。',
            tone: '實驗驗證'
          },
          {
            id: 'rc-n4',
            en: 'Let us get [[alignment|alignment]] with the thermal team before locking tooling.',
            zh: '我們在凍結模具前先跟散熱團隊對齊共識吧。',
            tone: '跨組對齊'
          }
        ]
      }
    ]
  },
  {
    id: 'report-status',
    title: '回報進度與瓶頸',
    enTitle: 'Reporting Status & Bottleneck',
    subtitle: '清楚匯報階段進展、說清卡點原因與緩解動作，讓團隊快速掌握現況。',
    columns: [
      {
        key: 'opening',
        label: '開場',
        enLabel: 'Opening',
        cards: [
          {
            id: 'rs-o1',
            en: 'Quick status update from my side:',
            zh: '快速同步一下我這邊的進度：',
            tone: '俐落開場'
          },
          {
            id: 'rs-o2',
            en: 'Based on our [[preliminary|preliminary]] lab run,',
            zh: '根據我們初步的實驗室測試，',
            tone: '數據導向'
          },
          {
            id: 'rs-o3',
            en: 'Within our current [[scope|scope]],',
            zh: '在我們目前的負責範疇內，',
            tone: '界定邊界'
          },
          {
            id: 'rs-o4',
            en: 'Overall assembly is progressing well, though',
            zh: '整體組裝進展順利，不過',
            tone: '先報平安'
          }
        ]
      },
      {
        key: 'point',
        label: '觀點',
        enLabel: 'Point',
        cards: [
          {
            id: 'rs-p1',
            en: 'we hit a cooling [[bottleneck|bottleneck]] at maximum workload',
            zh: '我們在最大負載下遇到了一個冷卻瓶頸，',
            tone: '直指瓶頸'
          },
          {
            id: 'rs-p2',
            en: 'the fixture check [[flag|flagged]] a repeatable alignment drift',
            zh: '治具檢查標記出一個可重現的對位偏移，',
            tone: '量測發現'
          },
          {
            id: 'rs-p3',
            en: 'we have narrowed down the [[root cause|root cause]] of the temperature spike',
            zh: '我們已經鎖定這次溫升飆高的根本原因，',
            tone: '收斂排查'
          },
          {
            id: 'rs-p4',
            en: 'our test schedule is tight due to current lab [[bandwidth|bandwidth]]',
            zh: '受限於目前實驗室的量能負荷，我們的測試排程偏緊，',
            tone: '資源預警'
          }
        ]
      },
      {
        key: 'reason',
        label: '原因',
        enLabel: 'Reason',
        cards: [
          {
            id: 'rs-r1',
            en: 'because bypass [[airflow|airflow]] is leaking around the empty slots.',
            zh: '因為旁通氣流正從空槽周圍漏風。',
            tone: '氣流根因'
          },
          {
            id: 'rs-r2',
            en: 'since the manifold [[pressure drop|pressure drop]] exceeded our initial target.',
            zh: '因為歧管的流阻壓降超出了原先設定的目標。',
            tone: '液冷數據'
          },
          {
            id: 'rs-r3',
            en: 'as the stacked sheet-metal [[tolerance|tolerance]] shifts the connector center.',
            zh: '因為累積的鈑金公差讓連接器中心產生偏移。',
            tone: '公差分析'
          },
          {
            id: 'rs-r4',
            en: 'since we need extra runs to verify N+1 fan [[redundancy|redundancy]].',
            zh: '因為我們需要額外測試輪次來確認 N+1 風扇冗餘能力。',
            tone: '測試條件'
          }
        ]
      },
      {
        key: 'next',
        label: '下一步',
        enLabel: 'Next Step',
        cards: [
          {
            id: 'rs-n1',
            en: 'We are applying a sealing baffle to [[mitigate|mitigate]] it and will retest today.',
            zh: '我們正加裝密封導風板來緩解此問題，今天會重新測試。',
            tone: '立即緩解'
          },
          {
            id: 'rs-n2',
            en: 'I will share the full data deck and [[circle back|circle back]] at the next sync.',
            zh: '我會整理完整數據簡報，並在下次同步會回來更新。',
            tone: '定期回報'
          },
          {
            id: 'rs-n3',
            en: 'We will [[validate|validate]] the updated sample once the parts arrive on Thursday.',
            zh: '零件週四一到貨，我們就會驗證更新後的樣品。',
            tone: '鎖定時程'
          },
          {
            id: 'rs-n4',
            en: 'Could we align on priority if we need extra [[bandwidth|bandwidth]] this week?',
            zh: '如果這週需要額外資源支援，我們可以先對齊優先順序嗎？',
            tone: '尋求支援'
          }
        ]
      }
    ]
  },
  {
    id: 'propose-alt',
    title: '建議替代方案',
    enTitle: 'Proposing an Alternative',
    subtitle: '提出務實替代設計、清楚攤開工程取捨，加速團隊達成共識。',
    columns: [
      {
        key: 'opening',
        label: '開場',
        enLabel: 'Opening',
        cards: [
          {
            id: 'pa-o1',
            en: 'To keep the schedule on track,',
            zh: '為了守住專案排程，',
            tone: '目標導向'
          },
          {
            id: 'pa-o2',
            en: 'Looking at the cost and lead-time [[trade-off|trade-off]],',
            zh: '考量到成本與交期的權衡取捨，',
            tone: '務實分析'
          },
          {
            id: 'pa-o3',
            en: 'As a practical alternative,',
            zh: '作為一個務實的替代方案，',
            tone: '開放建議'
          },
          {
            id: 'pa-o4',
            en: 'To avoid a full chassis redesign,',
            zh: '為了避免整組機箱重新設計，',
            tone: '降低衝擊'
          }
        ]
      },
      {
        key: 'point',
        label: '觀點',
        enLabel: 'Point',
        cards: [
          {
            id: 'pa-p1',
            en: 'I would [[propose|propose]] a drop-in [[retrofit|retrofit]] using an angled manifold',
            zh: '我提議採用斜角歧管進行原位就地改裝，',
            tone: '正式提議'
          },
          {
            id: 'pa-p2',
            en: 'we could switch to a higher-flow fan tray that is already [[feasible|feasible]]',
            zh: '我們可以改用現有技術上已可行的高風量風扇模組，',
            tone: '快速導入'
          },
          {
            id: 'pa-p3',
            en: 'adding a snap-in air baffle seems more [[feasible|feasible]] than moving the busbar',
            zh: '加裝卡扣式導風罩看起來比移動匯流排更可行，',
            tone: '比較取捨'
          },
          {
            id: 'pa-p4',
            en: 'we can add a conductive gasket to strengthen [[shielding|shielding]]',
            zh: '我們可以增加導電襯墊來強化電磁屏蔽，',
            tone: '局部強化'
          }
        ]
      },
      {
        key: 'reason',
        label: '原因',
        enLabel: 'Reason',
        cards: [
          {
            id: 'pa-r1',
            en: 'because it preserves rear [[serviceability|serviceability]] and adds 4°C of [[thermal margin|thermal margin]].',
            zh: '因為它保留了後側可維護性，同時多出 4°C 的散熱餘裕。',
            tone: '量化收益'
          },
          {
            id: 'pa-r2',
            en: 'since it cuts [[pressure drop|pressure drop]] without altering outer rack [[clearance|clearance]].',
            zh: '因為它能降低壓降，而且不會改變外部機櫃的淨空尺寸。',
            tone: '不改介面'
          },
          {
            id: 'pa-r3',
            en: 'as it keeps N+1 [[redundancy|redundancy]] intact with minimal tooling impact.',
            zh: '因為它在模具變動極小的情況下，完整保留了 N+1 冗餘能力。',
            tone: '低變動成本'
          },
          {
            id: 'pa-r4',
            en: 'since the [[trade-off|trade-off]] in extra weight stays well within our rail limit.',
            zh: '因為額外增加的重量取捨仍遠低於滑軌的承重上限。',
            tone: '安全邊界'
          }
        ]
      },
      {
        key: 'next',
        label: '下一步',
        enLabel: 'Next Step',
        cards: [
          {
            id: 'pa-n1',
            en: 'If we have [[alignment|alignment]], I can prepare a mock-up for review this week.',
            zh: '如果大家有共識，我這週就能準備一組樣件供審查。',
            tone: '推動決策'
          },
          {
            id: 'pa-n2',
            en: 'Happy to [[walk through|walk through]] both options side by side in a short follow-up.',
            zh: '很樂意在簡短的後續會議中把兩個方案並排帶大家看一遍。',
            tone: '方案比較'
          },
          {
            id: 'pa-n3',
            en: 'Let us [[validate|validate]] the airflow gain first before committing to the change.',
            zh: '我們在正式導入變更前，先驗證一下氣流改善幅度吧。',
            tone: '謹慎把關'
          },
          {
            id: 'pa-n4',
            en: 'Please [[flag|flag]] any interface [[concern|concerns]] by Wednesday so we can lock the drawing.',
            zh: '請在週三前標記任何介面疑慮，以便我們凍結圖面。',
            tone: '設定期限'
          }
        ]
      }
    ]
  }
];
