#!/usr/bin/env node
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 4331;
const BASE_URL = `http://127.0.0.1:${PORT}`;

function createCdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 1;
    const pending = new Map();
    const exceptions = [];
    const httpErrors = [];
    const failedReqs = [];

    ws.addEventListener('open', () => {
      const send = (method, params = {}) =>
        new Promise((res, rej) => {
          const id = nextId++;
          pending.set(id, { res, rej });
          ws.send(JSON.stringify({ id, method, params }));
        });
      resolve({ send, exceptions, httpErrors, failedReqs, close: () => ws.close() });
    });

    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(JSON.stringify(msg.error)));
        else res(msg.result);
      } else if (msg.method === 'Runtime.exceptionThrown') {
        exceptions.push(msg.params?.exceptionDetails?.text || 'exception');
      } else if (msg.method === 'Network.responseReceived' && msg.params?.response?.status >= 400) {
        httpErrors.push({ url: msg.params.response.url, status: msg.params.response.status });
      } else if (msg.method === 'Network.loadingFailed') {
        failedReqs.push(msg.params?.errorText || 'failed');
      }
    });
    ws.addEventListener('error', reject);
  });
}

async function waitForPreview(url, retries = 40) {
  for (let i = 0; i < retries; i++) {
    try {
      const r = await fetch(url);
      if (r.status === 200) return true;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('astro preview failed to start');
}

async function waitForCdp(port, retries = 30) {
  for (let i = 0; i < retries; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (r.ok) return await r.json();
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error('Chrome CDP port did not open');
}

async function main() {
  const registry = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/articles/registry.json'), 'utf8'));
  const faqs = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/faqs/faqs.json'), 'utf8'));

  const srv = spawn('npx.cmd', ['astro', 'preview', '--port', String(PORT), '--host', '127.0.0.1'], {
    cwd: ROOT,
    shell: true,
    stdio: 'pipe',
  });

  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'jk-e2e-'));
  let chrome;
  let cdp;

  try {
    await waitForPreview(`${BASE_URL}/`);

    // 1. Traverse ALL 250 article URLs + bare & directory forms via HTTP
    let art200 = 0;
    const artFailures = [];
    for (const art of registry) {
      const r = await fetch(`${BASE_URL}/articles/${art.slug}/`);
      if (r.status === 200) {
        const body = await r.text();
        if (body.includes(art.id) && body.includes('<h1')) art200++;
        else artFailures.push({ slug: art.slug, reason: 'missing content' });
      } else {
        artFailures.push({ slug: art.slug, status: r.status });
      }
    }
    if (art200 !== 250 || artFailures.length) {
      throw new Error(`250-article HTTP check failed: ${art200}/250, sample=${JSON.stringify(artFailures.slice(0, 5))}`);
    }

    const barePaths = [
      '/articles/',
      '/articles',
      `/articles/${registry[0].slug}`,
      `/articles/${registry[249].slug}`,
      '/faq/',
      '/faq',
      '/kb/',
      '/kb',
    ];
    const bareResults = {};
    for (const p of barePaths) {
      const r = await fetch(BASE_URL + p, { redirect: 'follow' });
      bareResults[p] = r.status;
      if (r.status !== 200) throw new Error(`Route ${p} returned HTTP ${r.status}`);
    }

    // 2. Real Chrome CDP interaction tests (HTTP + file:// offline preview)
    chrome = spawn(
      CHROME_PATH,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-first-run',
        '--no-default-browser-check',
        '--remote-debugging-port=9233',
        `--user-data-dir=${userDataDir}`,
        'about:blank',
      ],
      { stdio: 'ignore' }
    );

    const targets = await waitForCdp(9233);
    const wsUrl = targets.find((t) => t.type === 'page')?.webSocketDebuggerUrl;
    cdp = await createCdpClient(wsUrl);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');

    const ev = async (expr) => {
      const res = await cdp.send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
      return res.result?.value;
    };
    const nav = async (url, wait = 750) => {
      await cdp.send('Page.navigate', { url });
      await new Promise((r) => setTimeout(r, wait));
    };

    // 2a. HTTP click-through, direct open, reload, back/forward on Articles
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await nav(`${BASE_URL}/articles/`);
    const artDirCount = await ev(`document.querySelectorAll('.jk-art-item').length`);
    if (artDirCount !== 250) throw new Error(`Expected 250 article rows on /articles/, got ${artDirCount}`);

    // Click first article from /articles/
    await ev(`document.querySelector('.jk-art-item')?.click()`);
    await new Promise((r) => setTimeout(r, 850));
    const clickedArtPath = await ev(`location.pathname`);
    const clickedArtH1 = await ev(`document.querySelector('h1')?.textContent?.trim()`);
    if (!clickedArtPath.startsWith('/articles/') || clickedArtPath === '/articles/' || !clickedArtH1) {
      throw new Error(`Failed clicking article from /articles/: path=${clickedArtPath}`);
    }

    // Reload detail page
    await cdp.send('Page.reload', { ignoreCache: true });
    await new Promise((r) => setTimeout(r, 800));
    const reloadedH1 = await ev(`document.querySelector('h1')?.textContent?.trim()`);
    if (reloadedH1 !== clickedArtH1) throw new Error('Reload article detail failed');

    // Back -> /articles/, Forward -> article detail
    await ev(`history.back()`);
    await new Promise((r) => setTimeout(r, 700));
    const backPath = await ev(`location.pathname`);
    await ev(`history.forward()`);
    await new Promise((r) => setTimeout(r, 700));
    const fwdPath = await ev(`location.pathname`);
    if (backPath !== '/articles/' || fwdPath !== clickedArtPath) {
      throw new Error(`Back/Forward mismatch: back=${backPath}, fwd=${fwdPath}`);
    }

    // 2b. HTTP FAQ count (570), expand/collapse single + batch, domain filter, search, click tutorial link
    await nav(`${BASE_URL}/faq/`);
    const faqCheck = await ev(`(() => {
      const items = document.querySelectorAll('.jk-faq-item');
      const total = items.length;
      const counterInit = document.getElementById('jkFaqCounter')?.textContent?.trim();

      // Batch collapse -> all hidden
      document.getElementById('jkFaqCollapseAll')?.click();
      const collapsedCount = Array.from(items).filter(el => el.querySelector('.jk-faq-body')?.hidden === true).length;

      // Batch expand -> all visible
      document.getElementById('jkFaqExpandAll')?.click();
      const expandedCount = Array.from(items).filter(el => el.querySelector('.jk-faq-body')?.hidden === false).length;

      // Single toggle on FAQ-001
      const firstToggle = items[0]?.querySelector('.jk-faq-toggle');
      firstToggle?.click();
      const afterSingleCollapse = firstToggle?.getAttribute('aria-expanded');
      firstToggle?.click();
      const afterSingleExpand = firstToggle?.getAttribute('aria-expanded');

      // Category chip D7
      document.querySelector('#jkFaqChips [data-domain="D7"]')?.click();
      const d7Counter = document.getElementById('jkFaqCounter')?.textContent?.trim();

      // Back to ALL + search AMM
      document.querySelector('#jkFaqChips [data-domain="ALL"]')?.click();
      const inp = document.getElementById('jkFaqSearch');
      inp.value = 'AMM';
      inp.dispatchEvent(new Event('input'));
      const ammCounter = document.getElementById('jkFaqCounter')?.textContent?.trim();

      return { total, counterInit, collapsedCount, expandedCount, afterSingleCollapse, afterSingleExpand, d7Counter, ammCounter };
    })()`);
    if (
      faqCheck.total !== 570 ||
      faqCheck.collapsedCount !== 570 ||
      faqCheck.expandedCount !== 570 ||
      faqCheck.afterSingleCollapse !== 'false' ||
      faqCheck.afterSingleExpand !== 'true'
    ) {
      throw new Error(`HTTP FAQ check failed: ${JSON.stringify(faqCheck)}`);
    }

    // Click related article link from filtered FAQ
    await ev(`document.querySelector('.jk-faq-item[style*="block"] .jk-faq-body a')?.click()`);
    await new Promise((r) => setTimeout(r, 800));
    const faqLinkPath = await ev(`location.pathname`);

    // 2c. Multi-viewport responsive check: 1440px, 768px, 390px, 360px
    const viewports = [
      { w: 1440, h: 900, mob: false },
      { w: 768, h: 1024, mob: true },
      { w: 390, h: 844, mob: true },
      { w: 360, h: 780, mob: true },
    ];
    const vpRoutes = ['/', '/articles/', `/articles/${registry[0].slug}/`, '/faq/', '/kb/', '/kb/pricing-vault/'];
    const vpResults = [];
    for (const vp of viewports) {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: vp.w, height: vp.h, deviceScaleFactor: 1, mobile: vp.mob });
      for (const r of vpRoutes) {
        await nav(`${BASE_URL}${r}`, 450);
        const m = await ev(`(() => ({
          sw: document.documentElement.scrollWidth,
          iw: window.innerWidth,
          overflow: document.documentElement.scrollWidth > window.innerWidth
        }))()`);
        if (m.overflow) throw new Error(`Horizontal overflow at ${vp.w}px on ${r}: ${m.sw} > ${m.iw}`);
        vpResults.push({ w: vp.w, r, sw: m.sw, iw: m.iw });
      }
    }

    // 2d. Offline single-file 本地预览.html (file://) test: articles + FAQs + top nav + back
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    const offlineUrl = pathToFileURL(path.join(ROOT, '本地预览.html')).href;
    await nav(offlineUrl, 900);

    // Click top nav 问答库 in file://
    await ev(`document.querySelector('nav.jk-nav a[href="/faq/"]')?.click()`);
    await new Promise((r) => setTimeout(r, 500));
    const offFaq = await ev(`(() => {
      const items = document.querySelectorAll('#jkPvFaqList .jk-faq-item');
      const cnt = document.getElementById('jkPvFaqCounter')?.textContent?.trim();
      document.getElementById('jkPvFaqCollapseAll')?.click();
      const collapsed = Array.from(items).filter(x => x.querySelector('.jk-faq-body')?.hidden === true).length;
      document.getElementById('jkPvFaqExpandAll')?.click();
      const firstBtn = items[0]?.querySelector('.jk-faq-toggle');
      firstBtn?.click();
      const t1 = firstBtn?.getAttribute('aria-expanded');
      firstBtn?.click();
      const t2 = firstBtn?.getAttribute('aria-expanded');
      return { total: items.length, cnt, collapsed, t1, t2, proto: location.protocol };
    })()`);
    if (offFaq.total !== faqs.length || offFaq.collapsed !== faqs.length || offFaq.t1 !== 'false' || offFaq.t2 !== 'true') {
      throw new Error(`Offline file:// FAQ failed: ${JSON.stringify(offFaq)}`);
    }

    // Click 250篇文章全库 tab, click an article row, verify full content opens
    await ev(`document.querySelector('#jkPvTabs [data-pv="articles"]')?.click()`);
    await new Promise((r) => setTimeout(r, 400));
    const offArtCount = await ev(`document.querySelectorAll('#jkPvArtBody a').length`);
    await ev(`document.querySelector('#jkPvArtBody a')?.click()`);
    await new Promise((r) => setTimeout(r, 400));
    const offArtDetail = await ev(`({
      h1: document.querySelector('#jkPvOverlay h1')?.textContent?.trim(),
      hasSections: document.querySelectorAll('#jkPvOverlay section').length,
      hasCodeOrContent: document.querySelector('#jkPvOverlay .jk-prose')?.innerText?.length || 0
    })`);
    if (offArtCount !== 250 || !offArtDetail.h1 || offArtDetail.hasSections < 3) {
      throw new Error(`Offline file:// article reader failed: links=${offArtCount}, detail=${JSON.stringify(offArtDetail)}`);
    }

    // Back in file:// hash history
    await ev(`history.back()`);
    await new Promise((r) => setTimeout(r, 400));
    const offAfterBackCount = await ev(`document.querySelectorAll('#jkPvArtBody a').length`);
    if (offAfterBackCount !== 250) throw new Error(`Offline file:// history.back() failed: ${offAfterBackCount}`);

    if (cdp.exceptions.length || cdp.httpErrors.length || cdp.failedReqs.length) {
      throw new Error(`Runtime/Network errors detected: exc=${JSON.stringify(cdp.exceptions)}, http=${JSON.stringify(cdp.httpErrors)}, failed=${JSON.stringify(cdp.failedReqs)}`);
    }

    console.log('E2E ARTICLES & FAQ REPAIR VERIFICATION PASSED!', JSON.stringify({
      articlesHttp200: `${art200}/250`,
      bareResults,
      clickedArtPath,
      backPath,
      fwdPath,
      faqCheck,
      faqLinkPath,
      viewportsChecked: vpResults.length,
      offlineFileFaqTotal: offFaq.total,
      offlineFileArtLinks: offArtCount,
      offlineFileArtOpened: offArtDetail.h1,
      offlineBackRestoredLinks: offAfterBackCount,
      consoleErrors: cdp.exceptions.length,
      httpErrors: cdp.httpErrors.length,
      failedReqs: cdp.failedReqs.length,
    }, null, 2));
  } finally {
    try { cdp?.close(); } catch {}
    try { chrome?.kill('SIGKILL'); } catch {}
    if (srv?.pid) {
      try {
        spawnSync('taskkill', ['/PID', String(srv.pid), '/T', '/F'], { stdio: 'ignore' });
      } catch {}
    }
    await new Promise((r) => setTimeout(r, 400));
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
  process.exit(0);
}

main();
