(function () {
  'use strict';

  const STORAGE_PROGRESS_KEY = 'visual_eng_lab_progress_v1';
  const STORAGE_PREFS_KEY = 'visual_eng_lab_prefs_v1';

  const VOCAB = window.VEL_VOCAB || {};
  const SCENARIOS = window.VEL_SCENARIOS || [];
  const BUILDER_TEMPLATES = window.VEL_BUILDER_TEMPLATES || [];
  const DIAGRAMS = window.VEL_DIAGRAMS || [];
  const parseTokens = window.VEL_PARSE_TOKENS;
  const plainText = window.VEL_PLAIN_TEXT;

  // 應用程式狀態
  const state = {
    activeModule: 'scenario',
    activeScenarioId: SCENARIOS[0]?.id || '',
    activeStepId: SCENARIOS[0]?.steps[0]?.id || '',
    activeBuilderId: BUILDER_TEMPLATES[0]?.id || '',
    builderSelection: {},
    activeDiagramId: DIAGRAMS[0]?.id || '',
    activeHotspotId: DIAGRAMS[0]?.hotspots[0]?.id || '',
    activeVocabCategory: '全部',
    reviewOnly: false,
    speechRate: 1,
    activePopoverVocabId: null,
    speakingKey: null,
    progress: {}
  };

  // 初始化組句器預設選取
  BUILDER_TEMPLATES.forEach((tpl) => {
    state.builderSelection[tpl.id] = {
      opening: tpl.columns[0].cards[0].id,
      point: tpl.columns[1].cards[0].id,
      reason: tpl.columns[2].cards[0].id,
      next: tpl.columns[3].cards[0].id
    };
  });

  // 安全讀寫 localStorage
  function loadStorage() {
    try {
      const savedProgress = localStorage.getItem(STORAGE_PROGRESS_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (parsed && typeof parsed === 'object') {
          state.progress = parsed;
        }
      }
      const savedPrefs = localStorage.getItem(STORAGE_PREFS_KEY);
      if (savedPrefs) {
        const prefs = JSON.parse(savedPrefs);
        if (prefs && (prefs.speechRate === 1 || prefs.speechRate === 0.85)) {
          state.speechRate = prefs.speechRate;
        }
      }
    } catch (_err) {
      state.progress = {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(state.progress));
    } catch (_err) {
      showToast('瀏覽器目前無法寫入本機儲存空間');
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_PREFS_KEY, JSON.stringify({ speechRate: state.speechRate }));
    } catch (_err) {
      // 忽略私密瀏覽限制
    }
  }

  function getStatus(itemId) {
    return state.progress[itemId] || null;
  }

  function toggleStatus(itemId, targetStatus) {
    if (state.progress[itemId] === targetStatus) {
      delete state.progress[itemId];
    } else {
      state.progress[itemId] = targetStatus;
    }
    saveProgress();
    updateProgressUI();
    renderActiveModule();
    if (state.activePopoverVocabId) {
      renderPopoverFooter(state.activePopoverVocabId);
    }
  }

  // 計算所有可追蹤項目的總數與進度
  function getAllTrackableIds() {
    const ids = [];
    SCENARIOS.forEach((sc) => {
      sc.steps.forEach((st) => {
        st.phrases.forEach((p) => ids.push('phrase:' + p.id));
      });
    });
    BUILDER_TEMPLATES.forEach((tpl) => {
      ids.push('builder:' + tpl.id);
    });
    DIAGRAMS.forEach((dg) => {
      dg.hotspots.forEach((h) => ids.push('hotspot:' + h.id));
    });
    Object.keys(VOCAB).forEach((vid) => {
      ids.push('vocab:' + vid);
    });
    // 若使用者標記了特定組句組合也一併統計
    Object.keys(state.progress).forEach((key) => {
      if (!ids.includes(key)) {
        ids.push(key);
      }
    });
    return ids;
  }

  function updateProgressUI() {
    const allIds = getAllTrackableIds();
    let mastered = 0;
    let review = 0;
    allIds.forEach((id) => {
      const s = state.progress[id];
      if (s === 'mastered') mastered += 1;
      if (s === 'review') review += 1;
    });
    const pct = allIds.length > 0 ? Math.round((mastered / allIds.length) * 100) : 0;

    document.getElementById('statMastered').innerHTML = `已熟 <strong>${mastered}</strong>`;
    document.getElementById('statReview').innerHTML = `待加強 <strong>${review}</strong>`;
    document.getElementById('statPercent').textContent = `${pct}%`;

    const fill = document.getElementById('progressFill');
    const track = document.getElementById('progressTrack');
    fill.style.width = `${pct}%`;
    track.setAttribute('aria-valuenow', String(pct));
  }

  // HTML 轉義與高亮詞彙渲染
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderRichEnglish(template) {
    const parts = parseTokens(template);
    return parts
      .map((part) => {
        if (part.type === 'text') {
          return escapeHtml(part.text);
        }
        const vocabExists = Boolean(VOCAB[part.id]);
        if (!vocabExists) {
          return escapeHtml(part.label);
        }
        return `<button type="button" class="kw-chip" data-vocab-id="${escapeHtml(part.id)}" title="點擊查看詳解與語氣差異">${escapeHtml(part.label)}</button>`;
      })
      .join('');
  }

  function speakerIconSvg() {
    return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`;
  }

  function renderStatusButtons(itemId) {
    const st = getStatus(itemId);
    return `
      <div class="status-group" role="group" aria-label="學習狀態標記">
        <button type="button" class="status-btn ${st === 'mastered' ? 'is-mastered' : ''}" data-status-item="${escapeHtml(itemId)}" data-status-val="mastered" aria-pressed="${st === 'mastered'}">已熟</button>
        <button type="button" class="status-btn ${st === 'review' ? 'is-review' : ''}" data-status-item="${escapeHtml(itemId)}" data-status-val="review" aria-pressed="${st === 'review'}">待加強</button>
      </div>
    `;
  }

  // Web Speech API 發音（僅手動點擊播放，絕不自動播放）
  function pickEnglishVoice() {
    if (!('speechSynthesis' in window) || typeof window.speechSynthesis.getVoices !== 'function') {
      return null;
    }
    const voices = window.speechSynthesis.getVoices();
    if (!voices || !voices.length) return null;
    return (
      voices.find((v) => /^en-US/i.test(v.lang) && /Samantha|Google US English|Alex|Daniel/i.test(v.name)) ||
      voices.find((v) => /^en-US/i.test(v.lang)) ||
      voices.find((v) => /^en/i.test(v.lang)) ||
      null
    );
  }

  function updateSpeakingButtons() {
    document.querySelectorAll('[data-speak-key]').forEach((btn) => {
      const isActive = btn.getAttribute('data-speak-key') === state.speakingKey;
      btn.classList.toggle('is-speaking', isActive);
    });
    const popBtn = document.getElementById('popoverSpeakBtn');
    if (popBtn) {
      popBtn.classList.toggle('is-speaking', state.speakingKey === 'popover-word');
    }
  }

  function speakText(text, key) {
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      showToast('此瀏覽器不支援 Web Speech 語音合成，已保持靜音模式');
      return;
    }
    try {
      const synth = window.speechSynthesis;
      if (state.speakingKey === key && synth.speaking) {
        synth.cancel();
        state.speakingKey = null;
        updateSpeakingButtons();
        return;
      }
      synth.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = state.speechRate;
      const voice = pickEnglishVoice();
      if (voice) {
        utter.voice = voice;
      }
      state.speakingKey = key;
      updateSpeakingButtons();

      const clearSpeaking = () => {
        if (state.speakingKey === key) {
          state.speakingKey = null;
          updateSpeakingButtons();
        }
      };
      utter.onend = clearSpeaking;
      utter.onerror = clearSpeaking;
      synth.speak(utter);
    } catch (_err) {
      state.speakingKey = null;
      updateSpeakingButtons();
      showToast('語音播放暫時無法使用');
    }
  }

  // Toast 提示
  let toastTimer = null;
  function showToast(msg) {
    const region = document.getElementById('toastRegion');
    region.innerHTML = `<div class="toast">${escapeHtml(msg)}</div>`;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      region.innerHTML = '';
    }, 2400);
  }

  // ===== 模組 1：情境流程地圖 =====
  function renderScenarioModule() {
    const root = document.getElementById('scenarioRoot');
    const scenario = SCENARIOS.find((s) => s.id === state.activeScenarioId) || SCENARIOS[0];
    let step = scenario.steps.find((st) => st.id === state.activeStepId) || scenario.steps[0];
    state.activeStepId = step.id;

    // 情境切換卡片
    const selectorHtml = SCENARIOS.map((sc) => {
      let masteredCnt = 0;
      let totalCnt = 0;
      sc.steps.forEach((st) => {
        st.phrases.forEach((p) => {
          totalCnt += 1;
          if (getStatus('phrase:' + p.id) === 'mastered') masteredCnt += 1;
        });
      });
      const active = sc.id === scenario.id;
      return `
        <button type="button" class="selector-card ${active ? 'is-active' : ''}" data-select-scenario="${escapeHtml(sc.id)}" aria-pressed="${active}">
          <div class="selector-top">
            <span class="selector-tag">${escapeHtml(sc.tag)}</span>
            <span class="selector-count">${masteredCnt}/${totalCnt} 已熟</span>
          </div>
          <div class="selector-title">${escapeHtml(sc.title)}</div>
          <div class="selector-en">${escapeHtml(sc.enTitle)}</div>
        </button>
      `;
    }).join('');

    // 4 步流程圖
    const flowHtml = scenario.steps
      .map((st, idx) => {
        const active = st.id === step.id;
        const dots = st.phrases
          .map((p) => {
            const ps = getStatus('phrase:' + p.id);
            const cls = ps === 'mastered' ? 'is-mastered' : ps === 'review' ? 'is-review' : '';
            return `<span class="step-dot ${cls}"></span>`;
          })
          .join('');
        const arrow =
          idx < scenario.steps.length - 1
            ? `<div class="flow-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="13 6 19 12 13 18"></polyline></svg></div>`
            : '';
        return `
          <button type="button" class="flow-node ${active ? 'is-active' : ''}" data-select-step="${escapeHtml(st.id)}" aria-pressed="${active}">
            <div class="flow-node-top">
              <span class="step-badge">STEP ${escapeHtml(st.stepNum)}</span>
              <span class="step-dots" aria-hidden="true">${dots}</span>
            </div>
            <div class="flow-node-title">${escapeHtml(st.title)}</div>
            <div class="flow-node-en">${escapeHtml(st.enLabel)}</div>
          </button>
          ${arrow}
        `;
      })
      .join('');

    // 若開啟「只看待加強」，列出此情境（或當前步驟）待加強句型
    let phrasesToRender = step.phrases.map((p) => ({ ...p, stepLabel: `${step.stepNum} ${step.title}` }));
    let detailHeading = `STEP ${step.stepNum} · ${step.title}`;
    let detailSummary = step.summary;

    if (state.reviewOnly) {
      phrasesToRender = [];
      scenario.steps.forEach((st) => {
        st.phrases.forEach((p) => {
          if (getStatus('phrase:' + p.id) === 'review') {
            phrasesToRender.push({ ...p, stepLabel: `STEP ${st.stepNum} · ${st.title}` });
          }
        });
      });
      detailHeading = `待加強篩選 · ${scenario.title}`;
      detailSummary = `目前顯示此情境中標記為「待加強」的 ${phrasesToRender.length} 個句型。`;
    }

    const phrasesHtml =
      phrasesToRender.length > 0
        ? `<div class="phrase-list">${phrasesToRender
            .map((p) => {
              const itemId = 'phrase:' + p.id;
              const st = getStatus(itemId);
              const rawEn = plainText(p.en);
              const speakKey = 'speak-' + itemId;
              return `
                <article class="phrase-card ${st ? 'status-' + st : ''}">
                  ${state.reviewOnly ? `<div class="box-micro-label">${escapeHtml(p.stepLabel)}</div>` : ''}
                  <p class="phrase-en">${renderRichEnglish(p.en)}</p>
                  <p class="phrase-zh">${escapeHtml(p.zh)}</p>
                  <p class="phrase-when"><strong>使用時機：</strong>${escapeHtml(p.when)}</p>
                  <div class="phrase-actions">
                    <button type="button" class="action-btn" data-speak-text="${escapeHtml(rawEn)}" data-speak-key="${escapeHtml(speakKey)}">
                      ${speakerIconSvg()}
                      <span>朗讀句型</span>
                    </button>
                    ${renderStatusButtons(itemId)}
                  </div>
                </article>
              `;
            })
            .join('')}</div>`
        : `<div class="empty-filter-state">
            <p>這個情境目前沒有標記為「待加強」的句型。</p>
            <button type="button" class="action-btn" data-clear-review-filter="1">顯示全部句型</button>
          </div>`;

    root.innerHTML = `
      <div class="selector-grid">${selectorHtml}</div>
      <div class="scenario-stage">
        <p class="stage-intro">${escapeHtml(scenario.subtitle)}</p>
        <div class="flow-track" aria-label="情境流程步驟">${flowHtml}</div>
        <div class="step-detail-header">
          <div>
            <h3 class="step-detail-title">${escapeHtml(detailHeading)}</h3>
            <p class="step-detail-summary">${escapeHtml(detailSummary)}</p>
          </div>
        </div>
        ${phrasesHtml}
      </div>
    `;
    updateSpeakingButtons();
  }

  // ===== 模組 3：視覺積木組句器 =====
  function getCurrentBuilderParts(tpl) {
    const sel = state.builderSelection[tpl.id];
    const opening = tpl.columns[0].cards.find((c) => c.id === sel.opening) || tpl.columns[0].cards[0];
    const point = tpl.columns[1].cards.find((c) => c.id === sel.point) || tpl.columns[1].cards[0];
    const reason = tpl.columns[2].cards.find((c) => c.id === sel.reason) || tpl.columns[2].cards[0];
    const next = tpl.columns[3].cards.find((c) => c.id === sel.next) || tpl.columns[3].cards[0];
    return { opening, point, reason, next };
  }

  function renderBuilderModule() {
    const root = document.getElementById('builderRoot');
    const tpl = BUILDER_TEMPLATES.find((t) => t.id === state.activeBuilderId) || BUILDER_TEMPLATES[0];
    const parts = getCurrentBuilderParts(tpl);
    const comboItemId = `builder:${tpl.id}`;
    const fullPlainEn = [parts.opening.en, parts.point.en, parts.reason.en, parts.next.en]
      .map((s) => plainText(s))
      .join(' ');
    const fullZh = `${parts.opening.zh}${parts.point.zh}${parts.reason.zh}${parts.next.zh}`;

    const visibleTemplates = state.reviewOnly
      ? BUILDER_TEMPLATES.filter((t) => getStatus(`builder:${t.id}`) === 'review')
      : BUILDER_TEMPLATES;

    const selectorHtml = BUILDER_TEMPLATES.map((t) => {
      const active = t.id === tpl.id;
      const st = getStatus(`builder:${t.id}`);
      const badge = st === 'mastered' ? '已熟' : st === 'review' ? '待加強' : '4 欄 × 4 卡';
      return `
        <button type="button" class="selector-card ${active ? 'is-active' : ''}" data-select-builder="${escapeHtml(t.id)}" aria-pressed="${active}">
          <div class="selector-top">
            <span class="selector-tag">${escapeHtml(badge)}</span>
            <span class="selector-count">模板</span>
          </div>
          <div class="selector-title">${escapeHtml(t.title)}</div>
          <div class="selector-en">${escapeHtml(t.enTitle)}</div>
        </button>
      `;
    }).join('');

    if (state.reviewOnly && visibleTemplates.length === 0) {
      root.innerHTML = `
        <div class="selector-grid selector-grid-3">${selectorHtml}</div>
        <div class="empty-filter-state">
          <p>目前沒有標記為「待加強」的積木組句模板。</p>
          <button type="button" class="action-btn" data-clear-review-filter="1">顯示全部模板</button>
        </div>
      `;
      return;
    }

    const colColors = {
      opening: 'var(--seg-opening)',
      point: 'var(--seg-point)',
      reason: 'var(--seg-reason)',
      next: 'var(--seg-next)'
    };

    const colsHtml = tpl.columns
      .map((col) => {
        const selectedId = state.builderSelection[tpl.id][col.key];
        const cardsHtml = col.cards
          .map((card) => {
            const isSel = card.id === selectedId;
            return `
              <button type="button" class="brick-card ${isSel ? 'is-selected' : ''}" data-brick-col="${escapeHtml(col.key)}" data-brick-id="${escapeHtml(card.id)}" aria-pressed="${isSel}">
                <span class="brick-en">${escapeHtml(plainText(card.en))}</span>
                <span class="brick-zh">${escapeHtml(card.zh)}</span>
                <span class="brick-tone">${escapeHtml(card.tone)}</span>
              </button>
            `;
          })
          .join('');
        return `
          <div class="builder-col">
            <div class="builder-col-header">
              <div class="builder-col-title">
                <span class="legend-dot" style="background:${colColors[col.key]}"></span>
                <span>${escapeHtml(col.label)}</span>
              </div>
              <span class="builder-col-en">${escapeHtml(col.enLabel)}</span>
            </div>
            ${cardsHtml}
          </div>
        `;
      })
      .join('');

    root.innerHTML = `
      <div class="selector-grid selector-grid-3">${selectorHtml}</div>

      <div class="builder-preview" id="builderPreview">
        <div class="builder-preview-top">
          <div class="builder-legend">
            <span class="legend-item"><span class="legend-dot" style="background:var(--seg-opening)"></span>開場</span>
            <span class="legend-item"><span class="legend-dot" style="background:var(--seg-point)"></span>觀點</span>
            <span class="legend-item"><span class="legend-dot" style="background:var(--seg-reason)"></span>原因</span>
            <span class="legend-item"><span class="legend-dot" style="background:var(--seg-next)"></span>下一步</span>
          </div>
          <span class="box-micro-label">點擊句中藍色關鍵字可看詳解</span>
        </div>

        <p class="builder-sentence" id="builderOutputEn">
          <span class="seg-span seg-opening">${renderRichEnglish(parts.opening.en)}</span>
          <span class="seg-span seg-point">${renderRichEnglish(parts.point.en)}</span>
          <span class="seg-span seg-reason">${renderRichEnglish(parts.reason.en)}</span>
          <span class="seg-span seg-next">${renderRichEnglish(parts.next.en)}</span>
        </p>
        <p class="builder-zh" id="builderOutputZh">${escapeHtml(fullZh)}</p>

        <div class="builder-toolbar">
          <div class="builder-toolbar-left">
            <button type="button" class="action-btn" data-speak-text="${escapeHtml(fullPlainEn)}" data-speak-key="speak-builder" id="builderSpeakBtn">
              ${speakerIconSvg()}
              <span>朗讀完整句</span>
            </button>
            <button type="button" class="action-btn" id="builderCopyBtn" data-copy-text="${escapeHtml(fullPlainEn)}">
              <span>複製句子</span>
            </button>
            <button type="button" class="action-btn" id="builderRandomBtn">
              <span>隨機組合</span>
            </button>
          </div>
          ${renderStatusButtons(comboItemId)}
        </div>
      </div>

      <div class="builder-columns">${colsHtml}</div>
    `;
    updateSpeakingButtons();
  }

  // ===== 模組 4：通用工程簡圖點選學英文 =====
  function renderDiagramModule() {
    const root = document.getElementById('diagramRoot');
    const diagram = DIAGRAMS.find((d) => d.id === state.activeDiagramId) || DIAGRAMS[0];
    const visibleHotspots = state.reviewOnly
      ? diagram.hotspots.filter((h) => getStatus('hotspot:' + h.id) === 'review')
      : diagram.hotspots;

    let activeHotspot = visibleHotspots.find((h) => h.id === state.activeHotspotId) || visibleHotspots[0] || null;
    if (activeHotspot) {
      state.activeHotspotId = activeHotspot.id;
    }

    const selectorHtml = DIAGRAMS.map((dg) => {
      const active = dg.id === diagram.id;
      const masteredCount = dg.hotspots.filter((h) => getStatus('hotspot:' + h.id) === 'mastered').length;
      return `
        <button type="button" class="selector-card ${active ? 'is-active' : ''}" data-select-diagram="${escapeHtml(dg.id)}" aria-pressed="${active}">
          <div class="selector-top">
            <span class="selector-tag">${dg.hotspots.length} 個熱點</span>
            <span class="selector-count">${masteredCount}/${dg.hotspots.length} 已熟</span>
          </div>
          <div class="selector-title">${escapeHtml(dg.title)}</div>
          <div class="selector-en">${escapeHtml(dg.enTitle)}</div>
        </button>
      `;
    }).join('');

    // SVG 熱點標記（附 r=24 透明觸控放大命中區）
    const svgHotspots = visibleHotspots
      .map((h) => {
        const isSel = activeHotspot && h.id === activeHotspot.id;
        const st = getStatus('hotspot:' + h.id);
        const fillColor = isSel ? '#5AC8FA' : st === 'mastered' ? '#30D158' : st === 'review' ? '#FF9F0A' : '#1E2A3D';
        const textColor = isSel || st === 'mastered' || st === 'review' ? '#091018' : '#F5F5F7';
        const strokeColor = isSel ? '#E0F7FF' : 'rgba(255,255,255,0.65)';
        return `
          <g class="hotspot-group" tabindex="0" role="button" aria-label="熱點 ${h.num}: ${escapeHtml(h.nameEn)} ${escapeHtml(h.nameZh)}" data-select-hotspot="${escapeHtml(h.id)}">
            ${isSel ? `<circle class="hotspot-ring" cx="${h.x}" cy="${h.y}" r="20" fill="rgba(90,200,250,0.22)" stroke="#5AC8FA" stroke-width="1.5"/>` : ''}
            <circle cx="${h.x}" cy="${h.y}" r="24" fill="transparent"/>
            <circle class="hotspot-core" cx="${h.x}" cy="${h.y}" r="13" fill="${fillColor}" stroke="${strokeColor}" stroke-width="1.8"/>
            <text x="${h.x}" y="${h.y + 4}" text-anchor="middle" fill="${textColor}" font-size="11.5" font-weight="700" font-family="ui-monospace, monospace" pointer-events="none">${h.num}</text>
          </g>
        `;
      })
      .join('');

    const pillsHtml = visibleHotspots
      .map((h) => {
        const isSel = activeHotspot && h.id === activeHotspot.id;
        const st = getStatus('hotspot:' + h.id);
        return `
          <button type="button" class="hotspot-pill ${isSel ? 'is-active' : ''} ${st ? 'status-' + st : ''}" data-select-hotspot="${escapeHtml(h.id)}" aria-pressed="${isSel}">
            <span class="hotspot-pill-num">${h.num}</span>
            <span>${escapeHtml(h.nameEn)}</span>
          </button>
        `;
      })
      .join('');

    let detailHtml = '';
    if (activeHotspot) {
      const itemId = 'hotspot:' + activeHotspot.id;
      const rawSentence = plainText(activeHotspot.sentence);
      detailHtml = `
        <div class="diagram-detail-card" id="diagramDetailCard">
          <span class="hotspot-role-badge">#${activeHotspot.num} · ${escapeHtml(activeHotspot.role)}</span>
          <div class="hotspot-title-row">
            <div>
              <h3 class="hotspot-en" id="hotspotTitleEn">${escapeHtml(activeHotspot.nameEn)}</h3>
              <p class="hotspot-zh" id="hotspotTitleZh">${escapeHtml(activeHotspot.nameZh)}</p>
            </div>
            <button type="button" class="icon-speak-btn" data-speak-text="${escapeHtml(activeHotspot.nameEn)}" data-speak-key="speak-term-${escapeHtml(activeHotspot.id)}" aria-label="朗讀部件英文名稱" title="朗讀部件名稱">
              ${speakerIconSvg()}
            </button>
          </div>

          <p class="hotspot-summary">${escapeHtml(activeHotspot.summary)}</p>

          <div class="hotspot-sentence-box">
            <span class="box-micro-label">工程會議常用描述句（點擊藍字看詳解）</span>
            <p class="phrase-en">${renderRichEnglish(activeHotspot.sentence)}</p>
            <p class="phrase-zh">${escapeHtml(activeHotspot.sentenceZh)}</p>
            <div class="phrase-actions">
              <button type="button" class="action-btn" data-speak-text="${escapeHtml(rawSentence)}" data-speak-key="speak-sent-${escapeHtml(activeHotspot.id)}">
                ${speakerIconSvg()}
                <span>朗讀例句</span>
              </button>
              ${renderStatusButtons(itemId)}
            </div>
          </div>
        </div>
      `;
    } else {
      detailHtml = `
        <div class="empty-filter-state">
          <p>這張簡圖目前沒有標記為「待加強」的熱點。</p>
          <button type="button" class="action-btn" data-clear-review-filter="1">顯示全部熱點</button>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="selector-grid selector-grid-3">${selectorHtml}</div>
      <div class="diagram-layout">
        <div class="diagram-canvas-card">
          <p class="stage-intro">${escapeHtml(diagram.subtitle)}</p>
          <div class="diagram-svg-wrap">
            <svg class="diagram-svg" viewBox="${escapeHtml(diagram.viewBox)}" role="img" aria-label="${escapeHtml(diagram.title)} ${escapeHtml(diagram.enTitle)}">
              ${diagram.svgContent}
              ${svgHotspots}
            </svg>
          </div>
          <div class="hotspot-pills" aria-label="快速點選熱點清單">${pillsHtml}</div>
        </div>
        ${detailHtml}
      </div>
    `;
    updateSpeakingButtons();
  }

  // ===== 模組 2 延伸：高頻詞彙與語氣庫 =====
  function renderVocabModule() {
    const root = document.getElementById('vocabRoot');
    const allVocab = Object.values(VOCAB);
    const categories = ['全部', ...Array.from(new Set(allVocab.map((v) => v.category)))];

    const filtered = allVocab.filter((v) => {
      if (state.activeVocabCategory !== '全部' && v.category !== state.activeVocabCategory) {
        return false;
      }
      if (state.reviewOnly && getStatus('vocab:' + v.id) !== 'review') {
        return false;
      }
      return true;
    });

    const catHtml = categories
      .map((cat) => {
        const active = cat === state.activeVocabCategory;
        return `<button type="button" class="cat-pill ${active ? 'is-active' : ''}" data-vocab-cat="${escapeHtml(cat)}" aria-pressed="${active}">${escapeHtml(cat)}</button>`;
      })
      .join('');

    const gridHtml =
      filtered.length > 0
        ? `<div class="vocab-grid">${filtered
            .map((v) => {
              const itemId = 'vocab:' + v.id;
              const st = getStatus(itemId);
              return `
                <article class="vocab-card ${st ? 'status-' + st : ''}">
                  <div class="vocab-card-head">
                    <div>
                      <h3 class="vocab-card-word">${escapeHtml(v.word)}</h3>
                      <div class="vocab-card-meta">${escapeHtml(v.pos)} · ${escapeHtml(v.phonetic)}</div>
                    </div>
                    <button type="button" class="icon-speak-btn" data-speak-text="${escapeHtml(v.word)}" data-speak-key="speak-vocab-${escapeHtml(v.id)}" aria-label="朗讀 ${escapeHtml(v.word)}">
                      ${speakerIconSvg()}
                    </button>
                  </div>
                  <p class="vocab-card-zh">${escapeHtml(v.zh)}</p>
                  <p class="vocab-card-nuance">${escapeHtml(v.nuanceTitle)}</p>
                  <div class="vocab-card-actions">
                    <button type="button" class="action-btn" data-vocab-id="${escapeHtml(v.id)}">查看語氣詳解</button>
                    ${renderStatusButtons(itemId)}
                  </div>
                </article>
              `;
            })
            .join('')}</div>`
        : `<div class="empty-filter-state">
            <p>目前篩選條件下沒有符合的詞彙。</p>
            <button type="button" class="action-btn" data-clear-review-filter="1">顯示全部詞彙</button>
          </div>`;

    root.innerHTML = `
      <div class="vocab-filter-bar" aria-label="詞彙分類篩選">${catHtml}</div>
      ${gridHtml}
    `;
    updateSpeakingButtons();
  }

  // ===== 模組 2：點字詳解 Popover / Bottom Sheet =====
  function renderPopoverFooter(vocabId) {
    const footer = document.getElementById('popoverStatusActions');
    footer.innerHTML = `
      <span class="box-micro-label">標記此詞彙熟練度</span>
      ${renderStatusButtons('vocab:' + vocabId)}
    `;
  }

  function openVocabPopover(vocabId, anchorEl) {
    const entry = VOCAB[vocabId];
    if (!entry) return;

    state.activePopoverVocabId = vocabId;
    document.getElementById('popoverWord').textContent = entry.word;
    document.getElementById('popoverPos').textContent = entry.pos;
    document.getElementById('popoverPhonetic').textContent = entry.phonetic;
    document.getElementById('popoverCategory').textContent = entry.category;
    document.getElementById('popoverZh').textContent = entry.zh;
    document.getElementById('popoverNuanceTitle').textContent = entry.nuanceTitle;

    document.getElementById('popoverNuanceList').innerHTML = entry.nuance
      .map(
        (n) => `<li class="nuance-item"><span class="nuance-term">${escapeHtml(n.term)}</span>${escapeHtml(n.desc)}</li>`
      )
      .join('');

    document.getElementById('popoverAltList').innerHTML = entry.alternatives
      .map(
        (alt) => `
          <button type="button" class="alt-chip" data-speak-text="${escapeHtml(alt.word)}" data-speak-key="speak-alt-${escapeHtml(alt.word)}" title="點擊朗讀可替換詞">
            <span>${escapeHtml(alt.word)}</span>
            <span class="alt-chip-zh">${escapeHtml(alt.zh)}</span>
          </button>
        `
      )
      .join('');

    renderPopoverFooter(vocabId);

    const backdrop = document.getElementById('popoverBackdrop');
    const pop = document.getElementById('vocabPopover');
    backdrop.hidden = false;
    pop.hidden = false;

    // 桌機模式智慧定位（確保不超出視窗邊界）；手機端交給 CSS Bottom Sheet
    if (window.innerWidth > 768 && anchorEl) {
      pop.style.left = '0px';
      pop.style.top = '0px';
      const rect = anchorEl.getBoundingClientRect();
      const popRect = pop.getBoundingClientRect();
      const margin = 12;

      let left = rect.left + rect.width / 2 - popRect.width / 2;
      left = Math.max(margin, Math.min(left, window.innerWidth - popRect.width - margin));

      let top = rect.bottom + 10;
      if (top + popRect.height > window.innerHeight - margin) {
        top = rect.top - popRect.height - 10;
      }
      top = Math.max(margin, Math.min(top, window.innerHeight - popRect.height - margin));

      pop.style.left = `${Math.round(left)}px`;
      pop.style.top = `${Math.round(top)}px`;
    } else {
      pop.style.left = '';
      pop.style.top = '';
    }
    updateSpeakingButtons();
  }

  function closeVocabPopover() {
    state.activePopoverVocabId = null;
    document.getElementById('popoverBackdrop').hidden = true;
    document.getElementById('vocabPopover').hidden = true;
  }

  // ===== 模組切換 =====
  function switchModule(moduleName) {
    state.activeModule = moduleName;
    closeVocabPopover();

    document.querySelectorAll('.nav-tab').forEach((tab) => {
      const isActive = tab.getAttribute('data-module') === moduleName;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    document.querySelectorAll('.module-panel').forEach((panel) => {
      const isActive = panel.id === `panel-${moduleName}`;
      panel.classList.toggle('is-active', isActive);
      panel.hidden = !isActive;
    });

    renderActiveModule();
  }

  function renderActiveModule() {
    if (state.activeModule === 'scenario') renderScenarioModule();
    else if (state.activeModule === 'builder') renderBuilderModule();
    else if (state.activeModule === 'diagram') renderDiagramModule();
    else if (state.activeModule === 'vocab') renderVocabModule();
  }

  // 複製文字（支援 Clipboard API 與 fallback）
  async function copyToClipboard(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast('已複製英文句子到剪貼簿');
        return;
      }
    } catch (_err) {
      // 降級處理
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('已複製英文句子到剪貼簿');
    } catch (_e) {
      showToast('複製失敗，請手動選取文字複製');
    }
    document.body.removeChild(ta);
  }

  // ===== 全域事件綁定 =====
  function bindEvents() {
    // 模組分頁切換
    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        switchModule(tab.getAttribute('data-module'));
      });
    });

    // 語速切換
    document.querySelectorAll('.speed-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rate = parseFloat(btn.getAttribute('data-rate'));
        state.speechRate = rate === 0.85 ? 0.85 : 1;
        savePrefs();
        syncSpeedButtons();
        showToast(state.speechRate === 0.85 ? '語音速度已切換為 0.85x（慢速清晰）' : '語音速度已切換為 1.0x（正常）');
      });
    });

    // 只看待加強篩選
    document.getElementById('reviewFilterBtn').addEventListener('click', () => {
      state.reviewOnly = !state.reviewOnly;
      syncReviewFilterButton();
      renderActiveModule();
    });

    // 重設進度二次確認
    const resetBackdrop = document.getElementById('resetModalBackdrop');
    document.getElementById('resetProgressBtn').addEventListener('click', () => {
      resetBackdrop.hidden = false;
    });
    document.getElementById('resetCancelBtn').addEventListener('click', () => {
      resetBackdrop.hidden = true;
    });
    resetBackdrop.addEventListener('click', (e) => {
      if (e.target === resetBackdrop) resetBackdrop.hidden = true;
    });
    document.getElementById('resetConfirmBtn').addEventListener('click', () => {
      state.progress = {};
      saveProgress();
      state.reviewOnly = false;
      syncReviewFilterButton();
      updateProgressUI();
      renderActiveModule();
      resetBackdrop.hidden = true;
      showToast('已重設所有學習進度');
    });

    // 詳解彈窗事件
    document.getElementById('popoverCloseBtn').addEventListener('click', closeVocabPopover);
    document.getElementById('popoverBackdrop').addEventListener('click', closeVocabPopover);
    document.getElementById('popoverSpeakBtn').addEventListener('click', () => {
      if (!state.activePopoverVocabId) return;
      const entry = VOCAB[state.activePopoverVocabId];
      if (entry) speakText(entry.word, 'popover-word');
    });

    // Esc 關閉彈窗或 Modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!resetBackdrop.hidden) {
          resetBackdrop.hidden = true;
        } else if (state.activePopoverVocabId) {
          closeVocabPopover();
        }
      }
    });

    // 視窗縮放時若 Popover 開著則重新對齊或關閉避免跑位
    window.addEventListener('resize', () => {
      if (state.activePopoverVocabId && window.innerWidth > 768) {
        closeVocabPopover();
      }
    });

    // 鍵盤操作 SVG 熱點
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const hotspotEl = e.target.closest && e.target.closest('[data-select-hotspot]');
        if (hotspotEl) {
          e.preventDefault();
          state.activeHotspotId = hotspotEl.getAttribute('data-select-hotspot');
          renderDiagramModule();
        }
      }
    });

    // 主事件委託
    document.addEventListener('click', (e) => {
      const target = e.target;

      // 1. 點擊高亮詞彙開詳解
      const vocabBtn = target.closest('[data-vocab-id]');
      if (vocabBtn) {
        e.stopPropagation();
        openVocabPopover(vocabBtn.getAttribute('data-vocab-id'), vocabBtn);
        return;
      }

      // 2. 點擊發音按鈕
      const speakBtn = target.closest('[data-speak-text]');
      if (speakBtn) {
        speakText(speakBtn.getAttribute('data-speak-text'), speakBtn.getAttribute('data-speak-key') || 'generic');
        return;
      }

      // 3. 點擊已熟／待加強
      const statusBtn = target.closest('[data-status-item]');
      if (statusBtn) {
        toggleStatus(statusBtn.getAttribute('data-status-item'), statusBtn.getAttribute('data-status-val'));
        return;
      }

      // 4. 清除待加強篩選
      if (target.closest('[data-clear-review-filter]')) {
        state.reviewOnly = false;
        syncReviewFilterButton();
        renderActiveModule();
        return;
      }

      // 5. 模組 1：切換情境 / 步驟
      const scBtn = target.closest('[data-select-scenario]');
      if (scBtn) {
        const scId = scBtn.getAttribute('data-select-scenario');
        state.activeScenarioId = scId;
        const sc = SCENARIOS.find((s) => s.id === scId);
        if (sc) state.activeStepId = sc.steps[0].id;
        renderScenarioModule();
        return;
      }
      const stepBtn = target.closest('[data-select-step]');
      if (stepBtn) {
        state.activeStepId = stepBtn.getAttribute('data-select-step');
        renderScenarioModule();
        return;
      }

      // 6. 模組 3：切換模板 / 點選積木 / 複製 / 隨機
      const builderTplBtn = target.closest('[data-select-builder]');
      if (builderTplBtn) {
        state.activeBuilderId = builderTplBtn.getAttribute('data-select-builder');
        renderBuilderModule();
        return;
      }
      const brickBtn = target.closest('[data-brick-col]');
      if (brickBtn) {
        const colKey = brickBtn.getAttribute('data-brick-col');
        const brickId = brickBtn.getAttribute('data-brick-id');
        state.builderSelection[state.activeBuilderId][colKey] = brickId;
        renderBuilderModule();
        return;
      }
      const copyBtn = target.closest('[data-copy-text]');
      if (copyBtn) {
        copyToClipboard(copyBtn.getAttribute('data-copy-text'));
        return;
      }
      if (target.closest('#builderRandomBtn')) {
        const tpl = BUILDER_TEMPLATES.find((t) => t.id === state.activeBuilderId);
        if (tpl) {
          tpl.columns.forEach((col) => {
            const randCard = col.cards[Math.floor(Math.random() * col.cards.length)];
            state.builderSelection[tpl.id][col.key] = randCard.id;
          });
          renderBuilderModule();
        }
        return;
      }

      // 7. 模組 4：切換簡圖 / 點選熱點
      const dgBtn = target.closest('[data-select-diagram]');
      if (dgBtn) {
        const dgId = dgBtn.getAttribute('data-select-diagram');
        state.activeDiagramId = dgId;
        const dg = DIAGRAMS.find((d) => d.id === dgId);
        if (dg && dg.hotspots[0]) state.activeHotspotId = dg.hotspots[0].id;
        renderDiagramModule();
        return;
      }
      const hsBtn = target.closest('[data-select-hotspot]');
      if (hsBtn) {
        state.activeHotspotId = hsBtn.getAttribute('data-select-hotspot');
        renderDiagramModule();
        return;
      }

      // 8. 模組 2 詞庫分類切換
      const catBtn = target.closest('[data-vocab-cat]');
      if (catBtn) {
        state.activeVocabCategory = catBtn.getAttribute('data-vocab-cat');
        renderVocabModule();
      }
    });
  }

  function syncSpeedButtons() {
    document.querySelectorAll('.speed-btn').forEach((btn) => {
      const active = parseFloat(btn.getAttribute('data-rate')) === state.speechRate;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function syncReviewFilterButton() {
    const btn = document.getElementById('reviewFilterBtn');
    btn.classList.toggle('is-active', state.reviewOnly);
    btn.setAttribute('aria-pressed', String(state.reviewOnly));
  }

  // 啟動初始化
  function init() {
    loadStorage();
    syncSpeedButtons();
    syncReviewFilterButton();
    updateProgressUI();
    bindEvents();
    renderActiveModule();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
