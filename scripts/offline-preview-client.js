(() => {
  const PV_DATA = window.__JK_PV_DATA__;
  if (!PV_DATA) return;

  const tabs = document.querySelectorAll('#jkPvTabs [data-pv]');
  const mainEl = document.getElementById('jk-main-content');
  const workbench = document.querySelector('.jk-workbench');
  if (!mainEl) return;

  let overlay = document.getElementById('jkPvOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'jkPvOverlay';
    overlay.style.display = 'none';
    mainEl.insertBefore(overlay, mainEl.firstChild);
  }

  const artBySlug = Object.fromEntries(PV_DATA.articles.map((a) => [a.slug, a]));
  const diagById = Object.fromEntries(PV_DATA.diagrams.map((d) => [d.id, d]));
  const provById = Object.fromEntries(PV_DATA.providers.map((p) => [p.id, p]));
  const domBySlug = Object.fromEntries(PV_DATA.domains.map((d) => [d.slug, d]));

  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[c]));
  }

  function setTabActive(tabKey) {
    tabs.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-pv') === tabKey));
  }

  function showHome() {
    setTabActive('home');
    Array.from(mainEl.children).forEach((ch) => {
      if (ch !== overlay) ch.style.display = '';
    });
    overlay.style.display = 'none';
    overlay.innerHTML = '';
    if (workbench) workbench.style.display = '';
    window.scrollTo({ top: 0 });
  }

  function showOverlay(html, tabKey = '') {
    setTabActive(tabKey);
    Array.from(mainEl.children).forEach((ch) => {
      if (ch !== overlay) ch.style.display = 'none';
    });
    overlay.style.display = 'block';
    overlay.innerHTML = html;
    window.scrollTo({ top: 0 });
  }

  function renderArticlesList(filterDomain = 'ALL', initialQ = '') {
    const html = `
      <div class="jk-panel jk-panel-pad">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
          <h1 style="margin:0;font-size:1.35rem;color:var(--jk-ink);">250 篇全栈工程文章总目录</h1>
          <a href="/" class="jk-btn">← 返回首页工作台</a>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:12px;">
          <input id="jkPvArtQ" class="jk-input" style="flex:1;min-width:220px;max-width:440px;" value="${esc(initialQ)}" placeholder="输入关键词过滤 250 篇文章（如 nftables / HomeProxy / 闪跃 / AMM）...">
          <span class="jk-mono" id="jkPvArtCount" style="font-size:0.8rem;color:var(--jk-ink-muted);">显示 ${PV_DATA.articles.length} / ${PV_DATA.articles.length} 篇</span>
        </div>
        <div class="jk-chip-row" id="jkPvArtDoms" style="margin-bottom:14px;">
          <button type="button" class="jk-chip ${filterDomain === 'ALL' ? 'is-active' : ''}" data-dom="ALL">全部 (${PV_DATA.articles.length})</button>
          ${PV_DATA.domains.map((d) => `<button type="button" class="jk-chip ${filterDomain === d.code ? 'is-active' : ''}" data-dom="${esc(d.code)}">${esc(d.code)} · ${esc(d.shortName)}</button>`).join('')}
        </div>
        <div class="jk-panel" id="jkPvArtBody"></div>
      </div>`;
    showOverlay(html, 'articles');

    let curDom = filterDomain;
    const qInput = document.getElementById('jkPvArtQ');
    const body = document.getElementById('jkPvArtBody');
    const cntEl = document.getElementById('jkPvArtCount');
    const chips = document.querySelectorAll('#jkPvArtDoms [data-dom]');

    const draw = () => {
      const s = (qInput.value || '').trim().toLowerCase();
      const rows = PV_DATA.articles.filter((a) => {
        const dOk = curDom === 'ALL' || a.domainCode === curDom;
        const tOk = !s || `${a.id} ${a.title} ${a.primaryKeyword} ${a.searchIntent} ${a.domainName}`.toLowerCase().includes(s);
        return dOk && tOk;
      });
      cntEl.textContent = `显示 ${rows.length} / ${PV_DATA.articles.length} 篇`;
      body.innerHTML =
        rows
          .map(
            (a) => `
          <a href="/articles/${esc(a.slug)}/" class="jk-domain-row">
            <span class="jk-domain-badge">${esc(a.id)}</span>
            <div>
              <div style="font-weight:700;color:var(--jk-ink);">${esc(a.title)}</div>
              <div style="font-size:0.8rem;color:var(--jk-ink-muted);margin-top:2px;">${esc(a.domainCode)} · ${esc(a.primaryKeyword)} — ${esc(a.searchIntent)}</div>
            </div>
            <span class="jk-pill jk-pill-cobalt">${esc(a.articleType)}</span>
          </a>`
          )
          .join('') || '<div style="padding:20px;text-align:center;color:var(--jk-ink-muted);">无匹配文章</div>';
    };

    chips.forEach((btn) =>
      btn.addEventListener('click', () => {
        curDom = btn.getAttribute('data-dom') || 'ALL';
        chips.forEach((c) => c.classList.toggle('is-active', c === btn));
        draw();
      })
    );
    qInput.addEventListener('input', draw);
    draw();
  }

  function renderArticleDetail(slug) {
    const a = artBySlug[slug];
    if (!a) {
      renderArticlesList('ALL', '');
      return;
    }
    const diag = diagById[a.diagramId];
    const relBrands = a.relatedBrands.map((id) => provById[id]).filter(Boolean);
    const relFaqs = PV_DATA.faqs
      .filter((f) => f.relatedHref === `/articles/${a.slug}/` || f.domainCode === a.domainCode)
      .slice(0, 4);
    const html = `
      <nav style="font-size:0.82rem;color:var(--jk-ink-muted);margin-bottom:12px;">
        <a href="/">首页</a> / <a href="/articles/">全部 250 篇文章</a> / <a href="${esc(a.hubPath)}">${esc(a.domainCode)} · ${esc(a.domainName)}</a> / <strong>${esc(a.id)}</strong>
      </nav>
      <div class="jk-panel jk-panel-pad jk-prose">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center;margin-bottom:10px;">
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <span class="jk-sec-code">${esc(a.id)}</span>
            <span class="jk-pill jk-pill-cobalt">${esc(a.articleType)}</span>
            <span class="jk-pill jk-pill-verdigris">关键词: ${esc(a.primaryKeyword)}</span>
          </div>
          <a href="/articles/" class="jk-btn" style="padding:5px 10px;font-size:0.8rem;">← 返回文章列表</a>
        </div>
        <h1 style="margin:0 0 10px;font-size:1.5rem;color:var(--jk-ink);">${esc(a.title)}</h1>
        <p style="font-size:0.94rem;color:var(--jk-ink-muted);background:var(--jk-surface-alt);padding:12px 14px;border-left:4px solid var(--jk-verdigris);">
          <strong>摘要与搜索意图：</strong>${esc(a.summary)}（${esc(a.searchIntent)}）
        </p>
        ${diag ? `<div class="jk-svg-frame" style="margin:14px 0;"><div style="font-size:12px;font-weight:700;margin-bottom:6px;">${esc(diag.id)} · ${esc(diag.title)}</div>${diag.svg}</div>` : ''}
        ${a.sections
          .map(
            (s, idx) => `
          <section id="pv-sec-${idx + 1}">
            <h2>${esc(s.heading)}</h2>
            ${s.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}
            ${s.bullets && s.bullets.length ? `<ul>${s.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
            ${
              s.codeBlock
                ? `<div class="jk-code-block">
                     <div class="jk-code-head"><span>${esc(s.codeBlock.caption || '配置示例')}</span><span>${esc(s.codeBlock.lang)}</span></div>
                     <pre><code>${esc(s.codeBlock.code)}</code></pre>
                   </div>`
                : ''
            }
          </section>`
          )
          .join('')}
        <section style="margin-top:20px;padding:14px 16px;background:var(--jk-cobalt-soft);border:1px solid var(--jk-cobalt-ring);border-radius:var(--jk-radius-sm);">
          <h2 style="margin:0 0 8px;border:none;padding:0;font-size:1rem;color:var(--jk-cobalt-deep);">工程要点核对清单</h2>
          <ul style="margin:0;">${a.keyTakeaways.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>
        </section>
        ${
          relBrands.length
            ? `<div style="margin-top:16px;">
                 <strong>关联核心品牌：</strong>
                 ${relBrands.map((b) => `<a href="/vault/${esc(b.id)}/" class="jk-chip" style="margin-right:6px;">#${b.rankReference} ${esc(b.name)} (¥${b.minMonthlyPrice}起)</a>`).join('')}
               </div>`
            : ''
        }
        ${
          relFaqs.length
            ? `<div style="margin-top:18px;border-top:1px solid var(--jk-border);padding-top:14px;">
                 <h2 style="margin-top:0;">本主题高频问答</h2>
                 ${relFaqs.map((f) => `<div style="padding:8px 0;border-bottom:1px solid var(--jk-border);"><strong>${esc(f.id)} · ${esc(f.question)}</strong><p style="margin:4px 0 0;font-size:0.86rem;">${esc(f.answer)}</p></div>`).join('')}
               </div>`
            : ''
        }
      </div>`;
    showOverlay(html, 'articles');
  }

  function renderFaqsList(filterDomain = 'ALL', initialQ = '') {
    const html = `
      <div class="jk-panel jk-panel-pad">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
          <h1 style="margin:0;font-size:1.35rem;color:var(--jk-ink);">${PV_DATA.faqs.length} 条全站结构化工程问答库</h1>
          <a href="/" class="jk-btn">← 返回首页工作台</a>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:12px;">
          <input id="jkPvFaqQ" class="jk-input" style="flex:1;min-width:220px;max-width:420px;" value="${esc(initialQ)}" placeholder="检索全部 ${PV_DATA.faqs.length} 条 FAQ 关键词（如 闪跃 / AMM / Fake-IP / TProxy）...">
          <button type="button" id="jkPvFaqExpandAll" class="jk-btn" style="padding:7px 12px;font-size:0.8rem;">全部展开</button>
          <button type="button" id="jkPvFaqCollapseAll" class="jk-btn" style="padding:7px 12px;font-size:0.8rem;">全部收起</button>
          <span class="jk-mono" id="jkPvFaqCounter" style="font-size:0.8rem;color:var(--jk-ink-muted);">显示 ${PV_DATA.faqs.length} / ${PV_DATA.faqs.length} 条</span>
        </div>
        <div class="jk-chip-row" id="jkPvFaqDoms" style="margin-bottom:14px;">
          <button type="button" class="jk-chip ${filterDomain === 'ALL' ? 'is-active' : ''}" data-dom="ALL">全部 (${PV_DATA.faqs.length})</button>
          ${PV_DATA.domains.map((d) => `<button type="button" class="jk-chip ${filterDomain === d.code ? 'is-active' : ''}" data-dom="${esc(d.code)}">${esc(d.code)} · ${esc(d.shortName)}</button>`).join('')}
        </div>
        <div class="jk-panel" id="jkPvFaqList">
          ${PV_DATA.faqs
            .map(
              (f) => `
            <article class="jk-faq-item" data-dom="${esc(f.domainCode)}" data-s="${esc(`${f.id} ${f.question} ${f.answer} ${f.category} ${f.relatedLabel}`.toLowerCase())}">
              <button type="button" class="jk-faq-toggle" aria-expanded="true">
                <span class="jk-faq-qwrap">
                  <span class="jk-mono" style="color:var(--jk-cobalt-deep);margin-right:6px;">${esc(f.id)}</span>
                  <span>${esc(f.question)}</span>
                </span>
                <span class="jk-faq-meta">
                  <span class="jk-pill jk-pill-neutral">${esc(f.domainCode)} · ${esc(f.category)}</span>
                  <span class="jk-faq-arrow jk-mono">收起 ▲</span>
                </span>
              </button>
              <div class="jk-faq-body">
                <p style="margin:6px 0 8px;font-size:0.87rem;color:var(--jk-ink-body);">${esc(f.answer)}</p>
                <a href="${esc(f.relatedHref)}" style="font-size:0.81rem;font-weight:700;">关联教程：${esc(f.relatedLabel)} →</a>
              </div>
            </article>`
            )
            .join('')}
        </div>
      </div>`;
    showOverlay(html, 'faqs');

    let curDom = filterDomain;
    const qInput = document.getElementById('jkPvFaqQ');
    const counter = document.getElementById('jkPvFaqCounter');
    const items = document.querySelectorAll('#jkPvFaqList .jk-faq-item');
    const chips = document.querySelectorAll('#jkPvFaqDoms [data-dom]');

    const setEx = (item, open) => {
      const btn = item.querySelector('.jk-faq-toggle');
      const body = item.querySelector('.jk-faq-body');
      const arrow = item.querySelector('.jk-faq-arrow');
      if (btn) btn.setAttribute('aria-expanded', String(open));
      if (body) body.hidden = !open;
      if (arrow) arrow.textContent = open ? '收起 ▲' : '展开 ▼';
    };

    items.forEach((it) => {
      it.querySelector('.jk-faq-toggle')?.addEventListener('click', () => {
        const cur = it.querySelector('.jk-faq-toggle')?.getAttribute('aria-expanded') !== 'false';
        setEx(it, !cur);
      });
    });

    document.getElementById('jkPvFaqExpandAll')?.addEventListener('click', () => {
      items.forEach((it) => {
        if (it.style.display !== 'none') setEx(it, true);
      });
    });
    document.getElementById('jkPvFaqCollapseAll')?.addEventListener('click', () => {
      items.forEach((it) => {
        if (it.style.display !== 'none') setEx(it, false);
      });
    });

    const filter = () => {
      const s = (qInput.value || '').trim().toLowerCase();
      let shown = 0;
      items.forEach((it) => {
        const dOk = curDom === 'ALL' || it.getAttribute('data-dom') === curDom;
        const tOk = !s || (it.getAttribute('data-s') || '').includes(s);
        const vis = dOk && tOk;
        it.style.display = vis ? 'block' : 'none';
        if (vis) shown++;
      });
      counter.textContent = `显示 ${shown} / ${items.length} 条`;
    };

    chips.forEach((btn) =>
      btn.addEventListener('click', () => {
        curDom = btn.getAttribute('data-dom') || 'ALL';
        chips.forEach((c) => c.classList.toggle('is-active', c === btn));
        filter();
      })
    );
    qInput.addEventListener('input', filter);
    if (filterDomain !== 'ALL' || initialQ) filter();
  }

  function renderCoupons(brandFilter = '') {
    const html = `
      <div class="jk-panel jk-panel-pad">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <h1 style="margin:0;font-size:1.35rem;">核心 20 家锁定序列与优惠码核验台账（#1 环球梯唯一主推 · #7 闪跃普通展示）</h1>
          <a href="/" class="jk-btn">← 返回首页</a>
        </div>
        <div class="jk-scroll-box">
          <table class="jk-table">
            <thead><tr><th>排名</th><th>品牌档案</th><th>线路/协议</th><th>最低月付</th><th>优惠码</th><th>核验状态</th><th>官方 AFF</th></tr></thead>
            <tbody>
              ${PV_DATA.providers
                .filter((p) => !brandFilter || p.id === brandFilter)
                .map(
                  (p) => `
                <tr>
                  <td class="jk-mono"><strong>#${String(p.rankReference).padStart(2, '0')}</strong></td>
                  <td><a href="/vault/${esc(p.id)}/"><strong>${esc(p.name)}</strong></a> <span class="jk-mono" style="font-size:12px;color:#64748B;">(${esc(p.id)})</span></td>
                  <td>${esc(p.lineTypeRaw)} · ${esc(p.protocolsRaw)}</td>
                  <td class="jk-mono">¥${p.minMonthlyPrice}</td>
                  <td class="jk-mono"><strong>${esc(p.discountCode || '—')}</strong></td>
                  <td>${esc(p.discountStatusLabel)}</td>
                  <td class="jk-mono" style="font-size:11px;word-break:break-all;"><a href="${esc(p.affiliateUrl)}" target="_blank" rel="sponsored noopener noreferrer">${esc(p.affiliateUrl)}</a></td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>`;
    showOverlay(html, 'coupons');
  }

  function renderPlans() {
    const html = `
      <div class="jk-panel jk-panel-pad">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <h1 style="margin:0;font-size:1.35rem;">全部 ${PV_DATA.plans.length} 款核定套餐与保守单 GB 精算表</h1>
          <a href="/" class="jk-btn">← 返回首页</a>
        </div>
        <div class="jk-scroll-box">
          <table class="jk-table">
            <thead><tr><th>排名/品牌</th><th>套餐</th><th>周期</th><th>价格</th><th>流量</th><th>口径</th><th>1× 单GB</th></tr></thead>
            <tbody>
              ${PV_DATA.plans
                .map((pl) => {
                  const b = provById[pl.brandId];
                  const tot = pl.period === 'year' ? (pl.dataPeriod === 'annual_total' ? pl.dataGb : pl.dataGb * 12) : pl.dataGb;
                  const unit = (pl.price / tot).toFixed(3);
                  const pUnit = pl.period === 'year' ? '/年' : pl.period === 'month' ? '/月' : '';
                  const qTxt = pl.dataGb === 1024 && pl.dataPeriod === 'annual_total' ? '1TB/年' : pl.dataPeriod === 'annual_total' ? `${pl.dataGb}GB/年` : pl.period === 'one_time' ? `${pl.dataGb}GB` : `${pl.dataGb}GB/月`;
                  return `<tr>
                    <td class="jk-mono"><a href="/vault/${esc(pl.brandId)}/">#${b?.rankReference} ${esc(b?.name)}</a></td>
                    <td><strong>${esc(pl.name)}</strong></td>
                    <td class="jk-mono">${esc(pl.period)}</td>
                    <td class="jk-mono">¥${pl.price}${pUnit}</td>
                    <td class="jk-mono">${qTxt}</td>
                    <td class="jk-mono">${esc(pl.dataPeriod)}</td>
                    <td class="jk-mono"><strong>¥${unit}/GB</strong></td>
                  </tr>`;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      </div>`;
    showOverlay(html, 'plans');
  }

  function renderDiagrams() {
    const html = `
      <div class="jk-panel jk-panel-pad">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <h1 style="margin:0;font-size:1.35rem;">34 张独立绘制工程原理 SVG 图鉴</h1>
          <a href="/" class="jk-btn">← 返回首页</a>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(440px,100%),1fr));gap:16px;">
          ${PV_DATA.diagrams
            .map(
              (d) => `
            <div class="jk-panel jk-panel-pad">
              <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
                <span class="jk-sec-code">${esc(d.id)}</span>
                <span class="jk-pill jk-pill-cobalt">${esc(d.domainCode)}</span>
              </div>
              <strong style="display:block;margin-bottom:4px;">${esc(d.title)}</strong>
              <div style="font-size:12px;color:#64748B;margin-bottom:8px;">${esc(d.subtitle)}</div>
              <div class="jk-svg-frame">${d.svg}</div>
              <div style="margin-top:8px;"><a href="/articles/${esc(d.relatedArticleSlug)}/" style="font-size:0.82rem;font-weight:700;">阅读对应教程 →</a></div>
            </div>`
            )
            .join('')}
        </div>
      </div>`;
    showOverlay(html, 'diagrams');
  }

  function renderSearch(initialQ = '') {
    const html = `
      <div class="jk-panel jk-panel-pad">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <h1 style="margin:0;font-size:1.35rem;">全站离线即时检索引擎（20家 · 250篇 · 570 FAQ · 34图）</h1>
          <a href="/" class="jk-btn">← 返回首页</a>
        </div>
        <input id="jkPvSearchBox" class="jk-input" style="max-width:520px;margin-bottom:10px;" value="${esc(initialQ)}" placeholder="输入关键词搜索全站（如 闪跃 / AMM / nftables / Fake-IP）...">
        <div id="jkPvSearchStatus" class="jk-mono" style="font-size:0.8rem;color:var(--jk-ink-muted);margin-bottom:12px;"></div>
        <div class="jk-panel" id="jkPvSearchList"></div>
      </div>`;
    showOverlay(html, '');
    const inp = document.getElementById('jkPvSearchBox');
    const st = document.getElementById('jkPvSearchStatus');
    const out = document.getElementById('jkPvSearchList');
    const allItems = [
      ...PV_DATA.providers.map((p) => ({
        k: '品牌',
        t: `#${p.rankReference} ${p.name} (${p.id}) · ¥${p.minMonthlyPrice}起`,
        href: `/vault/${p.id}/`,
        s: p.plansSummary,
        hay: `${p.name} ${p.id} ${p.discountCode || ''} ${p.plansSummary}`.toLowerCase(),
      })),
      ...PV_DATA.articles.map((a) => ({
        k: '文章',
        t: `${a.id} · ${a.title}`,
        href: `/articles/${a.slug}/`,
        s: a.summary,
        hay: `${a.id} ${a.title} ${a.primaryKeyword} ${a.summary}`.toLowerCase(),
      })),
      ...PV_DATA.faqs.map((f) => ({
        k: 'FAQ',
        t: `${f.id} · ${f.question}`,
        href: f.relatedHref,
        s: f.answer,
        hay: `${f.id} ${f.question} ${f.answer} ${f.category}`.toLowerCase(),
      })),
      ...PV_DATA.diagrams.map((d) => ({
        k: 'SVG图',
        t: `${d.id} · ${d.title}`,
        href: `/articles/${d.relatedArticleSlug}/`,
        s: d.subtitle,
        hay: `${d.id} ${d.title} ${d.subtitle}`.toLowerCase(),
      })),
    ];
    const run = () => {
      const toks = (inp.value || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
      const hits = allItems.filter((it) => !toks.length || toks.every((t) => it.hay.includes(t)));
      st.textContent = `索引总计 ${allItems.length} 条 · 命中 ${hits.length} 条（展示前 80 条）`;
      out.innerHTML =
        hits
          .slice(0, 80)
          .map(
            (it) => `
          <a href="${esc(it.href)}" class="jk-domain-row">
            <span class="jk-domain-badge">${esc(it.k)}</span>
            <div><div style="font-weight:700;color:var(--jk-ink);">${esc(it.t)}</div><div style="font-size:0.8rem;color:var(--jk-ink-muted);">${esc(it.s)}</div></div>
            <span class="jk-mono" style="font-size:0.78rem;color:var(--jk-cobalt);">打开 →</span>
          </a>`
          )
          .join('') || '<div style="padding:20px;text-align:center;">未匹配到条目</div>';
    };
    inp.addEventListener('input', run);
    run();
  }

  function routeTo(pathWithQuery, pushHash = true) {
    if (pushHash && location.protocol === 'file:') {
      history.pushState({ route: pathWithQuery }, '', '#route=' + encodeURIComponent(pathWithQuery));
    }
    const [rawPath, qs] = pathWithQuery.split('?');
    const p = rawPath.replace(/#.*$/, '');
    const sp = new URLSearchParams(qs || '');

    if (p === '/' || p === '') return showHome();
    if (p.startsWith('/articles/')) {
      const slug = p.slice('/articles/'.length).replace(/\/+$/, '');
      if (slug) return renderArticleDetail(slug);
      return renderArticlesList('ALL', '');
    }
    if (p === '/articles') return renderArticlesList('ALL', '');
    if (p.startsWith('/faq')) return renderFaqsList((sp.get('domain') || 'ALL').toUpperCase(), sp.get('q') || '');
    if (p === '/kb' || p === '/kb/') return renderArticlesList('ALL', '');
    if (p.startsWith('/kb/')) {
      const domSlug = p.slice('/kb/'.length).replace(/\/+$/, '');
      const dom = domBySlug[domSlug];
      return renderArticlesList(dom ? dom.code : 'ALL', '');
    }
    if (p === '/vault' || p === '/vault/') return renderCoupons('');
    if (p.startsWith('/vault/')) return renderCoupons(p.slice('/vault/'.length).replace(/\/+$/, ''));
    if (p.startsWith('/ledger')) return renderPlans();
    if (p.startsWith('/diagrams')) return renderDiagrams();
    if (p.startsWith('/search')) return renderSearch(sp.get('q') || '');
    return showHome();
  }

  tabs.forEach((btn) =>
    btn.addEventListener('click', () => {
      const pv = btn.getAttribute('data-pv');
      if (pv === 'home') routeTo('/');
      else if (pv === 'coupons') routeTo('/vault/');
      else if (pv === 'plans') routeTo('/ledger/');
      else if (pv === 'articles') routeTo('/articles/');
      else if (pv === 'diagrams') routeTo('/diagrams/');
      else if (pv === 'faqs') routeTo('/faq/');
    })
  );

  if (location.protocol === 'file:') {
    document.addEventListener('click', (e) => {
      const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (href.startsWith('/go/')) {
        e.preventDefault();
        const bid = href.slice(4).replace(/\/+$/, '');
        const b = provById[bid];
        if (b && b.affiliateUrl) window.open(b.affiliateUrl, '_blank', 'noopener,noreferrer');
        return;
      }
      if (href.startsWith('/#sec-')) {
        showHome();
        return;
      }
      if (href.startsWith('/') && !href.startsWith('//')) {
        e.preventDefault();
        const kbDrawer = document.getElementById('jkKbDrawer');
        if (kbDrawer && !kbDrawer.hidden) kbDrawer.hidden = true;
        routeTo(href);
      }
    });

    document.querySelectorAll('form[action="/search/"]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = form.querySelector('input[name="q"]');
        routeTo('/search/?q=' + encodeURIComponent(inp?.value || ''));
      });
    });

    window.addEventListener('popstate', () => {
      const m = location.hash.match(/#route=([^&]+)/);
      routeTo(m ? decodeURIComponent(m[1]) : '/', false);
    });

    const initMatch = location.hash.match(/#route=([^&]+)/);
    if (initMatch) {
      routeTo(decodeURIComponent(initMatch[1]), false);
    }
  }
})();
