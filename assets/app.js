/* BCS501 SEPM Workbench — Interactive Application Controller */
(function () {
  'use strict';

  const SEPM = window.SEPM || {};
  const MODULES = (SEPM.modules || []).sort((a, b) => a.number - b.number);
  const DIAGRAMS = SEPM.diagrams || {};
  const PYQS = SEPM.pyqs || [];

  const STORAGE_REVISED = 'sepm_bcs501_revised_v1';
  const STORAGE_THEME = 'sepm_bcs501_theme_v2';

  const ROMAN = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V' };

  const ICON_CHECK_OPEN = `<svg class="topic-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/></svg>`;
  const ICON_CHECK_DONE = `<svg class="topic-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
  const ICON_CHECK_SQ = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`;
  const ICON_PEN = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>`;
  const ICON_EXPAND = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`;

  const state = {
    view: 'guide', // 'guide' | 'pyq' | 'atlas' | 'syllabus' | 'search'
    topicId: MODULES[0]?.topics[0]?.id || '',
    sidebarFilter: 'all', // 'all' | 'pyq' | 'diagrams'
    sidebarCollapsed: false,
    pyqPaper: 'all',
    pyqModule: 'all',
    pyqOpen: {},
    atlasModule: 'all',
    searchQuery: '',
    revised: loadRevised(),
    theme: localStorage.getItem(STORAGE_THEME) || 'dark'
  };

  function loadRevised() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_REVISED) || '{}');
    } catch (_) {
      return {};
    }
  }

  function saveRevised() {
    try {
      localStorage.setItem(STORAGE_REVISED, JSON.stringify(state.revised));
    } catch (_) {}
  }

  function allTopics() {
    const list = [];
    MODULES.forEach(m => {
      m.topics.forEach(t => list.push({ module: m, topic: t }));
    });
    return list;
  }

  function findTopic(id) {
    for (const m of MODULES) {
      for (const t of m.topics) {
        if (t.id === id) return { module: m, topic: t };
      }
    }
    return { module: MODULES[0], topic: MODULES[0].topics[0] };
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ==================== THEME ==================== */
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const lbl = document.getElementById('themeLabel');
    if (lbl) lbl.textContent = state.theme === 'dark' ? 'Light' : 'Dark';
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(STORAGE_THEME, state.theme); } catch (_) {}
    applyTheme();
  }

  /* ==================== RENDER HELPERS ==================== */
  function renderTable(tbl) {
    return `
      <div class="table-wrap">
        <table class="exam-table">
          <thead><tr>${tbl.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
          <tbody>
            ${tbl.rows.map(r => `<tr>${r.map((c, idx) => `<td>${idx === 0 ? `<strong>${esc(c)}</strong>` : esc(c)}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }

  function renderBlocks(blocks) {
    return (blocks || []).map(b => `
      <section class="ans-block">
        <h3>${esc(b.heading)}</h3>
        ${b.text ? `<p class="ans-intro">${esc(b.text)}</p>` : ''}
        ${b.intro ? `<p class="ans-intro">${esc(b.intro)}</p>` : ''}
        ${b.points ? `
          <ol class="ans-points">
            ${b.points.map((p, idx) => `
              <li>
                <span class="pt-num">${idx + 1}</span>
                <div class="pt-body"><strong>${esc(p[0])}:</strong> ${esc(p[1])}</div>
              </li>`).join('')}
          </ol>` : ''}
        ${b.table ? renderTable(b.table) : ''}
      </section>
    `).join('');
  }

  function renderDiagramCard(diagId, compact) {
    const d = DIAGRAMS[diagId];
    if (!d) return '';
    const hasSteps = d.drawSteps && d.drawSteps.length > 0;
    const tagText = (d.questions && d.questions.length) ? d.questions[0] : '';

    const asideHtml = hasSteps ? `
      <aside class="diag-aside">
        <div class="diag-aside-title">
          ${ICON_CHECK_SQ}
          <span>Labels examiners look for when grading this diagram:</span>
        </div>
        <ul>${d.drawSteps.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
        ${compact && tagText ? `<div style="font-size:11.5px; color:var(--ink-muted); padding-top:4px; border-top:1px solid var(--border);"><strong>Exam tag:</strong> ${esc(d.questions.join(' · '))}</div>` : ''}
      </aside>` : '';

    return `
      <figure class="diag-card" data-diag-id="${esc(diagId)}">
        <div class="diag-head">
          <div class="diag-title-group">
            <span class="diag-badge">${ICON_PEN} Draw in Exam</span>
            <span class="diag-fig">${esc(d.fig)}</span>
            <span class="diag-title">${esc(d.title)}</span>
          </div>
          <div class="diag-actions">
            ${!compact && tagText ? `<span class="pill pill-pyq">${esc(tagText)}</span>` : ''}
            <button type="button" class="diag-btn" data-action="recall" data-diag="${esc(diagId)}" title="Hide labels to test yourself">Practice recall</button>
            <button type="button" class="diag-btn" data-action="zoom" data-diag="${esc(diagId)}" title="Expand diagram">${ICON_EXPAND}</button>
          </div>
        </div>
        <div class="diag-body ${hasSteps ? '' : 'no-guide'}">
          <div class="diag-canvas">${d.svg}</div>
          ${asideHtml}
        </div>
        <div class="recall-hint">Practice Recall active — hover or click any faded label inside the blueprint to check your memory.</div>
      </figure>`;
  }

  /* ==================== SIDEBAR ==================== */
  function renderSidebar() {
    const sb = document.getElementById('sidebar');
    if (!sb) return;

    const flat = allTopics();
    const revisedCount = flat.filter(x => state.revised[x.topic.id]).length;
    const pct = flat.length ? Math.round((revisedCount / flat.length) * 100) : 0;
    const activeMod = findTopic(state.topicId).module.number;

    const filterMatch = (t) => {
      if (state.sidebarFilter === 'pyq') return t.pyqs && t.pyqs.some(p => /SEE|IA-/i.test(p));
      if (state.sidebarFilter === 'diagrams') return t.diagrams && t.diagrams.length > 0;
      return true;
    };

    sb.innerHTML = `
      <div class="progress-box">
        <div class="progress-top">
          <span>Exam Readiness</span>
          <span>${revisedCount}/${flat.length} (${pct}%)</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        <p class="progress-sub">Check off each topic as you master its theory, diagrams, and PYQs.</p>
      </div>

      <div class="sidebar-filters" role="group" aria-label="Filter topics">
        <button type="button" class="filter-chip ${state.sidebarFilter === 'all' ? 'active' : ''}" data-sfilter="all">All</button>
        <button type="button" class="filter-chip ${state.sidebarFilter === 'pyq' ? 'active' : ''}" data-sfilter="pyq">PYQ hit</button>
        <button type="button" class="filter-chip ${state.sidebarFilter === 'diagrams' ? 'active' : ''}" data-sfilter="diagrams">Diagrams</button>
      </div>

      ${MODULES.map(m => {
        const visible = m.topics.filter(filterMatch);
        if (!visible.length) return '';
        const modDone = m.topics.filter(t => state.revised[t.id]).length;
        const isModActive = state.view === 'guide' && activeMod === m.number;
        return `
          <div class="mod-group">
            <button type="button" class="mod-header ${isModActive ? 'active-mod' : ''}" data-open-topic="${esc(m.topics[0].id)}">
              <span>Module ${ROMAN[m.number]}: ${esc(m.title.split('&')[0].trim())}</span>
              <span class="mod-frac">${modDone}/${m.topics.length}</span>
            </button>
            <ul class="mod-topic-list">
              ${visible.map(t => {
                const done = !!state.revised[t.id];
                return `
                  <li>
                    <button type="button" class="topic-link ${state.view === 'guide' && state.topicId === t.id ? 'active' : ''} ${done ? 'done' : ''}" data-open-topic="${esc(t.id)}">
                      ${done ? ICON_CHECK_DONE : ICON_CHECK_OPEN}
                      <span><span class="topic-sec">${esc(t.section)}</span>${esc(t.title)}</span>
                    </button>
                  </li>`;
              }).join('')}
            </ul>
          </div>`;
      }).join('')}
    `;
  }

  /* ==================== GUIDE VIEW ==================== */
  function renderGuideView() {
    const { module: m, topic: t } = findTopic(state.topicId);
    const flat = allTopics();
    const idx = flat.findIndex(x => x.topic.id === t.id);
    const prev = idx > 0 ? flat[idx - 1] : null;
    const next = idx < flat.length - 1 ? flat[idx + 1] : null;
    const isRev = !!state.revised[t.id];

    const relatedPyqs = PYQS.filter(q => q.linkedTopic === t.id);

    return `
      <article class="sheet">
        <div class="topic-hero">
          <div>
            <div class="sheet-meta">
              <span class="pill pill-accent">Module ${ROMAN[m.number]}</span>
              <span class="pill">Sommerville Sec. ${esc(t.section)}</span>
              <span class="pill">Weight: ${esc(t.marks)}</span>
              ${t.diagrams.length ? `<span class="pill">${t.diagrams.length} exam diagram${t.diagrams.length > 1 ? 's' : ''}</span>` : ''}
              ${isRev ? `<span class="pill pill-done">Mastered</span>` : ''}
            </div>
            <h1 class="sheet-title">${esc(t.title)}</h1>
            ${t.pyqs && t.pyqs.length ? `
              <div class="pyq-strip">
                ${t.pyqs.map(p => `<span class="pill pill-pyq">${esc(p)}</span>`).join('')}
              </div>` : ''}
          </div>
          <button type="button" class="revise-btn ${isRev ? 'revised' : ''}" data-toggle-revised="${esc(t.id)}">
            ${isRev ? 'Mastered ✓' : 'Mark as revised'}
          </button>
        </div>

        <div class="def-box">
          <div class="def-label">Exam definition (write verbatim to open your answer)</div>
          <p>${esc(t.definition)}</p>
        </div>

        ${t.diagrams && t.diagrams.length ? `
          <div class="diag-section">
            ${t.diagrams.map(id => renderDiagramCard(id, false)).join('')}
          </div>` : ''}

        ${renderBlocks(t.blocks)}

        ${relatedPyqs.length ? `
          <section class="ans-block">
            <h3>Solved Past Questions Linked to This Topic (${relatedPyqs.length})</h3>
            <div class="pyq-linked-grid">
              ${relatedPyqs.map(q => `
                <button type="button" class="search-hit" style="text-align:left; width:100%;" data-open-pyq="${esc(q.id)}">
                  <div class="pyq-qtop">
                    <span class="pill pill-pyq">${esc(q.paper)} ${esc(q.qno)}</span>
                    <span class="pill">${esc(q.marks)}</span>
                    <span class="pill">${esc(q.bloom)}</span>
                  </div>
                  <h3>${esc(q.question)}</h3>
                </button>
              `).join('')}
            </div>
          </section>` : ''}

        ${t.examTip ? `
          <div class="tip-box">
            <div class="tip-title">Examiner scoring checklist</div>
            <p>${esc(t.examTip)}</p>
          </div>` : ''}

        <nav class="sheet-footer" aria-label="Topic navigation">
          ${prev
            ? `<button type="button" class="pager-btn" data-open-topic="${esc(prev.topic.id)}"><span class="pager-dir">← Previous topic</span>M${prev.module.number} (${esc(prev.topic.section)}) ${esc(prev.topic.title)}</button>`
            : '<span></span>'}
          ${next
            ? `<button type="button" class="pager-btn" style="text-align:right;" data-open-topic="${esc(next.topic.id)}"><span class="pager-dir">Next topic →</span>M${next.module.number} (${esc(next.topic.section)}) ${esc(next.topic.title)}</button>`
            : '<span></span>'}
        </nav>
      </article>`;
  }

  /* ==================== PYQ SOLVED BANK VIEW ==================== */
  function renderPyqView() {
    const papers = ['all', 'SEE Feb 2025', 'IA-I Nov 2024', 'IA-II Jan 2025'];
    const filtered = PYQS.filter(q => {
      if (state.pyqPaper !== 'all' && q.paper !== state.pyqPaper) return false;
      if (state.pyqModule !== 'all' && String(q.module) !== String(state.pyqModule)) return false;
      return true;
    });

    return `
      <div class="view-header">
        <h1>Solved Past Question Bank (2024–25 BMSIT&amp;M Papers)</h1>
        <p>Every in-syllabus question from SEE (18 Feb 2025), IA-I (25 Nov 2024), and IA-II (20 Jan 2025) solved in exact marks-wise exam format — including all application case studies and worked Gantt/Staff charts.</p>
        <div class="guard-note">2026–27 Syllabus Guard active: Out-of-syllabus 2024 topics removed in 2026–27 (Sec. 7.3–7.4 &amp; test automation) are strictly excluded.</div>
      </div>

      <div class="filter-bar">
        ${papers.map(p => `
          <button type="button" class="filter-pill ${state.pyqPaper === p ? 'active' : ''}" data-pyq-paper="${esc(p)}">
            ${p === 'all' ? `All papers (${PYQS.length})` : esc(p)}
          </button>
        `).join('')}
        <span style="width:10px;"></span>
        <button type="button" class="filter-pill ${state.pyqModule === 'all' ? 'active' : ''}" data-pyq-mod="all">All modules</button>
        ${[1, 2, 3, 4, 5].map(n => `
          <button type="button" class="filter-pill ${String(state.pyqModule) === String(n) ? 'active' : ''}" data-pyq-mod="${n}">M${n}</button>
        `).join('')}
        <button type="button" class="icon-btn" style="margin-left:auto;" data-action="expand-all-pyq">Expand all</button>
      </div>

      ${filtered.map(q => {
        const isOpen = !!state.pyqOpen[q.id];
        return `
          <article class="pyq-item" id="pyq-${esc(q.id)}">
            <button type="button" class="pyq-qhead" data-toggle-pyq="${esc(q.id)}" aria-expanded="${isOpen}">
              <div class="pyq-qtop">
                <span class="pill pill-pyq">${esc(q.paper)}</span>
                <span class="pill pill-accent">${esc(q.qno)}</span>
                <span class="pill">Module ${ROMAN[q.module]}</span>
                <span class="pill">${esc(q.marks)}</span>
                <span class="pill">Bloom ${esc(q.bloom)}</span>
                ${q.diagrams && q.diagrams.length ? `<span class="pill">Includes diagram</span>` : ''}
                <span style="margin-left:auto; font-size:12.5px; color:var(--accent); font-weight:600;">${isOpen ? 'Hide answer' : 'Read full answer'}</span>
              </div>
              <div class="pyq-qtext">${esc(q.question)}</div>
            </button>
            ${isOpen ? `
              <div class="pyq-body">
                ${q.diagrams && q.diagrams.length ? `<div class="diag-section" style="margin-top:0;">${q.diagrams.map(id => renderDiagramCard(id, false)).join('')}</div>` : ''}
                ${renderBlocks(q.answer)}
                ${q.linkedTopic ? `<button type="button" class="jump-link" data-open-topic="${esc(q.linkedTopic)}">Open complete Module ${ROMAN[q.module]} notes for this topic →</button>` : ''}
              </div>` : ''}
          </article>`;
      }).join('') || '<p>No past questions match the selected filter.</p>'}
    `;
  }

  /* ==================== DIAGRAM ATLAS VIEW ==================== */
  function renderAtlasView() {
    const entries = Object.entries(DIAGRAMS).filter(([, d]) =>
      state.atlasModule === 'all' || String(d.module) === String(state.atlasModule)
    );

    return `
      <div class="view-header">
        <h1>Exam Blueprint Diagram Atlas (${Object.keys(DIAGRAMS).length} Diagrams)</h1>
        <p>Every diagram required across Modules I–V and PYQs in one full-width gallery. Use <strong>Practice recall</strong> on any diagram to fade out labels and test your sketching memory before the exam.</p>
      </div>

      <div class="filter-bar">
        <button type="button" class="filter-pill ${state.atlasModule === 'all' ? 'active' : ''}" data-atlas-mod="all">All modules (${Object.keys(DIAGRAMS).length})</button>
        ${[1, 2, 3, 4, 5].map(n => {
          const cnt = Object.values(DIAGRAMS).filter(d => d.module === n).length;
          return `<button type="button" class="filter-pill ${String(state.atlasModule) === String(n) ? 'active' : ''}" data-atlas-mod="${n}">Module ${ROMAN[n]} (${cnt})</button>`;
        }).join('')}
      </div>

      <div class="atlas-grid">
        ${entries.map(([id]) => renderDiagramCard(id, true)).join('')}
      </div>
    `;
  }

  /* ==================== OVERVIEW / SYLLABUS VIEW ==================== */
  function renderSyllabusView() {
    const flat = allTopics();
    const revisedCount = flat.filter(x => state.revised[x.topic.id]).length;

    return `
      <div class="view-header">
        <h1>BCS501 Official 2026–27 Syllabus &amp; Exam Overview</h1>
        <p>B.E. Computer Science / ISE / AIML — Semester V (2022 Scheme, Effective Academic Year 2026–27). Primary textbook: Ian Sommerville, <em>Software Engineering</em>, 10th Edition, Pearson Education, 2021.</p>
      </div>

      <div class="syllabus-card">
        <h2 style="margin-top:0;">Exam Structure &amp; Marking Format</h2>
        <div class="table-wrap" style="margin-bottom:0;">
          <table class="exam-table">
            <thead><tr><th>Assessment</th><th>Marks &amp; Duration</th><th>Question Paper Pattern</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>SEE (Semester End Exam)</strong></td>
                <td>100 Marks (scaled to 50) / 3 Hours</td>
                <td>Answer 5 full questions (20M each), choosing 1 full question (OR pair) from each of the 5 modules. Sub-questions carry 5M, 6M, 7M, 8M, 10M, or 12M.</td>
              </tr>
              <tr>
                <td><strong>Internal Assessments (IA-I &amp; IA-II)</strong></td>
                <td>40 Marks each / 90 Minutes</td>
                <td>4 OR pairs (10M each — single 10M application question or 5+5 / 4+6 split).</td>
              </tr>
              <tr>
                <td><strong>How to Write Full-Marks Answers</strong></td>
                <td>Readiness: ${revisedCount}/${flat.length} mastered</td>
                <td>Open with a crisp 2-line definition, draw the labeled diagram whenever applicable, write numbered points with bold headings, and include a concise real-world example or comparison table.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="overview-grid">
        ${MODULES.map(m => {
          const done = m.topics.filter(t => state.revised[t.id]).length;
          return `
            <div class="syllabus-card" style="margin-bottom:0;">
              <div class="sheet-meta">
                <span class="pill pill-accent">Module ${ROMAN[m.number]}</span>
                <span class="pill">${esc(m.hours)}</span>
                <span class="pill">${done}/${m.topics.length} mastered</span>
              </div>
              <h2>${esc(m.title)}</h2>
              <p style="margin:0 0 8px; font-size:13px; color:var(--ink-2);"><strong>${esc(m.textbook)}</strong></p>
              <p style="margin:0 0 8px; font-size:13.5px;">${esc(m.syllabusText)}</p>
              <p style="margin:0; font-size:12.5px; color:var(--ink-muted);">${esc(m.co)}</p>
              <div class="mod-jump-list">
                ${m.topics.map(t => `
                  <button type="button" class="filter-pill" data-open-topic="${esc(t.id)}">
                    ${state.revised[t.id] ? '✓ ' : ''}${esc(t.section)} ${esc(t.title.split('—')[0].trim())}
                  </button>
                `).join('')}
              </div>
            </div>`;
        }).join('')}
      </div>
    `;
  }

  /* ==================== GLOBAL SEARCH VIEW ==================== */
  function renderSearchView() {
    const q = state.searchQuery.trim().toLowerCase();
    const topicHits = [];
    MODULES.forEach(m => {
      m.topics.forEach(t => {
        const blob = [t.title, t.section, t.definition, ...(t.pyqs || []), JSON.stringify(t.blocks)].join(' ').toLowerCase();
        if (blob.includes(q)) topicHits.push({ module: m, topic: t });
      });
    });

    const pyqHits = PYQS.filter(p =>
      [p.question, p.paper, p.qno, JSON.stringify(p.answer)].join(' ').toLowerCase().includes(q)
    );

    const diagHits = Object.entries(DIAGRAMS).filter(([, d]) =>
      [d.title, d.fig, ...(d.questions || [])].join(' ').toLowerCase().includes(q)
    );

    return `
      <div class="search-banner">
        <span>Search results for <strong>"${esc(state.searchQuery)}"</strong> — ${topicHits.length} topics, ${pyqHits.length} solved PYQs, ${diagHits.length} diagrams</span>
        <button type="button" class="icon-btn" data-action="clear-search">Clear search</button>
      </div>

      ${topicHits.length ? `<h2 style="font-family:var(--font-display); font-size:17px; margin:14px 0 10px; border-left:3.5px solid var(--accent-line); padding-left:10px;">Study Guide Topics (${topicHits.length})</h2>
        <div class="pyq-linked-grid" style="margin-bottom:20px;">
        ${topicHits.map(({ module: m, topic: t }) => `
          <div class="search-hit" data-open-topic="${esc(t.id)}">
            <span class="pill pill-accent">Module ${ROMAN[m.number]} · Sec. ${esc(t.section)}</span>
            <h3>${esc(t.title)}</h3>
            <p>${esc(t.definition)}</p>
          </div>`).join('')}</div>` : ''}

      ${pyqHits.length ? `<h2 style="font-family:var(--font-display); font-size:17px; margin:20px 0 10px; border-left:3.5px solid var(--accent-line); padding-left:10px;">Solved Past Questions (${pyqHits.length})</h2>
        <div class="pyq-linked-grid" style="margin-bottom:20px;">
        ${pyqHits.map(p => `
          <div class="search-hit" data-open-pyq="${esc(p.id)}">
            <span class="pill pill-pyq">${esc(p.paper)} ${esc(p.qno)} (${esc(p.marks)})</span>
            <h3>${esc(p.question)}</h3>
          </div>`).join('')}</div>` : ''}

      ${diagHits.length ? `<h2 style="font-family:var(--font-display); font-size:17px; margin:20px 0 10px; border-left:3.5px solid var(--accent-line); padding-left:10px;">Diagrams (${diagHits.length})</h2>
        <div class="atlas-grid">${diagHits.map(([id]) => renderDiagramCard(id, true)).join('')}</div>` : ''}

      ${(!topicHits.length && !pyqHits.length && !diagHits.length) ? '<p>No matching topics, PYQs, or diagrams found within the 2026–27 BCS501 syllabus.</p>' : ''}
    `;
  }

  /* ==================== MAIN RENDER ==================== */
  function render() {
    const shell = document.getElementById('shell');
    const main = document.getElementById('mainContent');
    if (!shell || !main) return;

    shell.classList.toggle('full-width', state.view !== 'guide');
    shell.classList.toggle('sidebar-collapsed', state.sidebarCollapsed && state.view === 'guide');

    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === state.view);
    });

    if (state.view === 'guide') {
      renderSidebar();
      main.innerHTML = renderGuideView();
    } else if (state.view === 'pyq') {
      main.innerHTML = renderPyqView();
    } else if (state.view === 'atlas') {
      main.innerHTML = renderAtlasView();
    } else if (state.view === 'syllabus') {
      main.innerHTML = renderSyllabusView();
    } else if (state.view === 'search') {
      main.innerHTML = renderSearchView();
    }
  }

  /* ==================== LIGHTBOX ==================== */
  function openLightbox(diagId) {
    const d = DIAGRAMS[diagId];
    const lb = document.getElementById('lightbox');
    const inner = document.getElementById('lightboxInner');
    if (!d || !lb || !inner) return;
    inner.innerHTML = `
      <div class="diag-head">
        <div class="diag-title-group">
          <span class="diag-badge">${ICON_PEN} Draw in Exam</span>
          <span class="diag-fig">${esc(d.fig)}</span>
          <span class="diag-title">${esc(d.title)}</span>
        </div>
        <div class="diag-actions">
          <button type="button" class="diag-btn" data-action="lb-recall">Practice recall</button>
          <button type="button" class="diag-btn" data-action="lb-close">Close</button>
        </div>
      </div>
      <div class="diag-canvas" style="padding:24px;">${d.svg}</div>
      <div class="recall-hint">Practice Recall active — hover or click any faded label to verify your memory.</div>
      ${d.drawSteps ? `
        <aside class="diag-aside" style="border-left:none; border-top:1px solid var(--border);">
          <div class="diag-aside-title">${ICON_CHECK_SQ}<span>Labels examiners look for when grading this diagram:</span></div>
          <ul>${d.drawSteps.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
        </aside>` : ''}
    `;
    inner.classList.remove('recall-mode');
    lb.classList.add('open');
  }

  function closeLightbox() {
    const lb = document.getElementById('lightbox');
    if (lb) lb.classList.remove('open');
  }

  /* ==================== EVENTS ==================== */
  function bindEvents() {
    document.addEventListener('click', (e) => {
      const lbl = e.target.closest('.bp-svg .lbl');
      if (lbl && lbl.closest('.recall-mode')) {
        lbl.classList.toggle('revealed');
        return;
      }

      const tab = e.target.closest('[data-view]');
      if (tab) {
        state.view = tab.dataset.view;
        render();
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }

      const openTopic = e.target.closest('[data-open-topic]');
      if (openTopic) {
        state.view = 'guide';
        state.topicId = openTopic.dataset.openTopic;
        document.getElementById('shell')?.classList.remove('sidebar-open');
        render();
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }

      const openPyq = e.target.closest('[data-open-pyq]');
      if (openPyq) {
        const id = openPyq.dataset.openPyq;
        state.view = 'pyq';
        state.pyqPaper = 'all';
        state.pyqModule = 'all';
        state.pyqOpen[id] = true;
        render();
        const el = document.getElementById('pyq-' + id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      const revBtn = e.target.closest('[data-toggle-revised]');
      if (revBtn) {
        const id = revBtn.dataset.toggleRevised;
        state.revised[id] = !state.revised[id];
        if (!state.revised[id]) delete state.revised[id];
        saveRevised();
        render();
        return;
      }

      const sfilter = e.target.closest('[data-sfilter]');
      if (sfilter) {
        state.sidebarFilter = sfilter.dataset.sfilter;
        renderSidebar();
        return;
      }

      const pyqPaper = e.target.closest('[data-pyq-paper]');
      if (pyqPaper) {
        state.pyqPaper = pyqPaper.dataset.pyqPaper;
        render();
        return;
      }

      const pyqMod = e.target.closest('[data-pyq-mod]');
      if (pyqMod) {
        state.pyqModule = pyqMod.dataset.pyqMod;
        render();
        return;
      }

      const togglePyq = e.target.closest('[data-toggle-pyq]');
      if (togglePyq) {
        const id = togglePyq.dataset.togglePyq;
        state.pyqOpen[id] = !state.pyqOpen[id];
        render();
        return;
      }

      const atlasMod = e.target.closest('[data-atlas-mod]');
      if (atlasMod) {
        state.atlasModule = atlasMod.dataset.atlasMod;
        render();
        return;
      }

      const act = e.target.closest('[data-action]');
      if (act) {
        const a = act.dataset.action;
        if (a === 'recall') {
          const card = act.closest('.diag-card');
          if (card) {
            const on = card.classList.toggle('recall-mode');
            act.classList.toggle('active', on);
            act.textContent = on ? 'Show labels' : 'Practice recall';
            card.querySelectorAll('.lbl.revealed').forEach(x => x.classList.remove('revealed'));
          }
        } else if (a === 'zoom') {
          openLightbox(act.dataset.diag);
        } else if (a === 'lb-recall') {
          const inner = document.getElementById('lightboxInner');
          const on = inner.classList.toggle('recall-mode');
          act.classList.toggle('active', on);
          act.textContent = on ? 'Show labels' : 'Practice recall';
        } else if (a === 'lb-close') {
          closeLightbox();
        } else if (a === 'expand-all-pyq') {
          const anyClosed = PYQS.some(q => !state.pyqOpen[q.id]);
          PYQS.forEach(q => { state.pyqOpen[q.id] = anyClosed; });
          render();
        } else if (a === 'clear-search') {
          const inp = document.getElementById('searchInput');
          if (inp) inp.value = '';
          state.searchQuery = '';
          state.view = 'guide';
          render();
        }
      }

      if (e.target.id === 'lightbox') closeLightbox();
    });

    document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
    document.getElementById('printBtn')?.addEventListener('click', () => window.print());
    document.getElementById('sidebarToggle')?.addEventListener('click', () => {
      const shell = document.getElementById('shell');
      if (window.innerWidth <= 880) {
        if (state.view !== 'guide') {
          state.view = 'guide';
          render();
        }
        shell?.classList.toggle('sidebar-open');
      } else {
        if (state.view !== 'guide') {
          state.view = 'guide';
          state.sidebarCollapsed = false;
        } else {
          state.sidebarCollapsed = !state.sidebarCollapsed;
        }
        render();
      }
    });

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        state.searchQuery = searchInput.value;
        if (state.searchQuery.trim().length >= 2) {
          state.view = 'search';
          render();
        } else if (state.view === 'search') {
          state.view = 'guide';
          render();
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
        document.getElementById('shell')?.classList.remove('sidebar-open');
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInput?.focus();
        searchInput?.select();
      }
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        searchInput?.focus();
      }
    });
  }

  /* ==================== INIT ==================== */
  document.addEventListener('DOMContentLoaded', () => {
    const pyqCnt = document.getElementById('pyqCount');
    const diagCnt = document.getElementById('diagCount');
    if (pyqCnt) pyqCnt.textContent = String(PYQS.length);
    if (diagCnt) diagCnt.textContent = String(Object.keys(DIAGRAMS).length);

    applyTheme();
    bindEvents();
    render();
  });
})();
