#!/usr/bin/env node
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SHOT_DIR = path.join(ROOT, 'planning', 'qa-screenshots');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
};

function startServer(port = 4327) {
  const srv = http.createServer((req, res) => {
    const cleanUrl = (req.url || '/').split('?')[0];
    let filePath = path.join(DIST, cleanUrl.replace(/^\/+/, ''));
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    } else if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
      filePath += '.html';
    }
    if (!fs.existsSync(filePath)) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise((resolve) => srv.listen(port, '127.0.0.1', () => resolve(srv)));
}

function createCdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 1;
    const pending = new Map();
    const events = [];

    ws.addEventListener('open', () => {
      const send = (method, params = {}) =>
        new Promise((res, rej) => {
          const id = nextId++;
          pending.set(id, { res, rej });
          ws.send(JSON.stringify({ id, method, params }));
        });
      resolve({ send, events, close: () => ws.close() });
    });

    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(JSON.stringify(msg.error)));
        else res(msg.result);
      } else if (msg.method) {
        events.push(msg);
      }
    });
    ws.addEventListener('error', reject);
  });
}

async function waitForPortJson(port, retries = 30) {
  for (let i = 0; i < retries; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (r.ok) return await r.json();
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Chrome CDP port did not open');
}

async function main() {
  fs.mkdirSync(SHOT_DIR, { recursive: true });
  const srv = await startServer(4327);
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'jk-chrome-qa-'));
  const cdpPort = 9229;

  const chrome = spawn(
    CHROME_PATH,
    [
      '--headless=new',
      `--remote-debugging-port=${cdpPort}`,
      `--user-data-dir=${userDataDir}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-gpu',
      'http://127.0.0.1:4327/',
    ],
    { stdio: 'ignore' }
  );

  try {
    const targets = await waitForPortJson(cdpPort);
    const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
    const cdp = await createCdpClient(pageTarget.webSocketDebuggerUrl);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    const navigateAndAudit = async (route, shotName) => {
      cdp.events.length = 0;
      await cdp.send('Page.navigate', { url: `http://127.0.0.1:4327${route}` });
      await new Promise((r) => setTimeout(r, 600));

      const evalRes = await cdp.send('Runtime.evaluate', {
        expression: `(() => {
          const imgs = [...document.querySelectorAll('img')].map(i => ({ src: i.getAttribute('src'), ok: i.complete && i.naturalWidth > 0 }));
          const svgs = [...document.querySelectorAll('svg')].map(s => { const b = s.getBoundingClientRect(); return b.width > 0 && b.height > 0; });
          return {
            title: document.title,
            scrollW: document.documentElement.scrollWidth,
            innerW: window.innerWidth,
            overflow: document.documentElement.scrollWidth > window.innerWidth,
            imgsOk: imgs.every(x => x.ok),
            imgCount: imgs.length,
            svgCount: svgs.length,
            svgsOk: svgs.every(Boolean),
          };
        })()`,
        returnByValue: true,
      });

      const exceptions = cdp.events.filter((e) => e.method === 'Runtime.exceptionThrown');
      const v = evalRes.result.value;
      if (v.overflow) throw new Error(`Horizontal overflow on ${route}: ${v.scrollW} > ${v.innerW}`);
      if (!v.imgsOk) throw new Error(`Broken image on ${route}`);
      if (!v.svgsOk) throw new Error(`Zero-box SVG on ${route}`);
      if (exceptions.length) throw new Error(`JS exception on ${route}: ${JSON.stringify(exceptions[0])}`);

      if (shotName) {
        const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(path.join(SHOT_DIR, shotName), Buffer.from(shot.data, 'base64'));
      }
      return v;
    };

    const results = [];
    // Desktop audits
    results.push({ route: '/', vp: '1440x900', ...(await navigateAndAudit('/', 'desktop-home.png')) });

    // Interactive tests on homepage: click Shanyue in VaultExplorer, switch 2x, open KB drawer
    const interHome = await cdp.send('Runtime.evaluate', {
      expression: `(() => {
        document.querySelector('[data-brand-id="shanyue"]')?.click();
        document.querySelector('[data-mult="2"]')?.click();
        const detailName = document.getElementById('jkDetailName')?.textContent?.trim();
        const detailRank = document.getElementById('jkDetailRank')?.textContent?.trim();
        const detailCoupon = document.getElementById('jkDetailCoupon')?.innerText || '';
        const plansHtml = document.getElementById('jkDetailPlans')?.innerText || '';
        document.getElementById('jkKbDrawerBtn')?.click();
        const drawerOpen = document.getElementById('jkKbDrawer')?.hidden === false;
        document.getElementById('jkKbDrawerClose')?.click();
        return { detailName, detailRank, hasShanyueCoupon: detailCoupon.includes('shanyue'), hasFlicker: plansHtml.includes('闪动'), drawerOpen };
      })()`,
      returnByValue: true,
    });
    if (
      interHome.result.value.detailName !== '闪跃' ||
      !interHome.result.value.detailRank?.includes('#07') ||
      !interHome.result.value.hasShanyueCoupon ||
      !interHome.result.value.hasFlicker ||
      !interHome.result.value.drawerOpen
    ) {
      throw new Error(`Homepage interactive check failed: ${JSON.stringify(interHome.result.value)}`);
    }

    results.push({ route: '/ledger/', vp: '1440x900', ...(await navigateAndAudit('/ledger/', 'desktop-ledger.png')) });
    const cmpCheck = await cdp.send('Runtime.evaluate', {
      expression: `(() => {
        const s2 = document.getElementById('jkCmpSlot2');
        if (!s2) return null;
        s2.value = 'huanqiuti';
        s2.dispatchEvent(new Event('change'));
        return document.getElementById('jkCmpHead2')?.textContent?.trim();
      })()`,
      returnByValue: true,
    });
    if (cmpCheck.result.value !== '#1 环球梯') {
      throw new Error(`BrandComparator check failed: ${cmpCheck.result.value}`);
    }

    await navigateAndAudit('/kb/', null);
    const kgCheck = await cdp.send('Runtime.evaluate', {
      expression: `(() => {
        document.querySelector('[data-kg="D6"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        return document.getElementById('jkKgTitle')?.textContent?.trim();
      })()`,
      returnByValue: true,
    });
    if (!kgCheck.result.value?.includes('D6')) {
      throw new Error(`KnowledgeGraph check failed: ${kgCheck.result.value}`);
    }
    results.push({ route: '/diagrams/', vp: '1440x900', ...(await navigateAndAudit('/diagrams/', 'desktop-diagrams.png')) });
    results.push({ route: '/articles/linux-nftables-tproxy-mangle-table-100/', vp: '1440x900', ...(await navigateAndAudit('/articles/linux-nftables-tproxy-mangle-table-100/', 'desktop-article.png')) });
    results.push({ route: '/vault/shanyue/', vp: '1440x900', ...(await navigateAndAudit('/vault/shanyue/', null)) });
    results.push({ route: '/go/guangsuyun/', vp: '1440x900', ...(await navigateAndAudit('/go/guangsuyun/', null)) });

    // Test FAQ search
    await navigateAndAudit('/faq/', null);
    const faqTest = await cdp.send('Runtime.evaluate', {
      expression: `(() => {
        const inp = document.getElementById('jkFaqSearch');
        inp.value = 'AMM';
        inp.dispatchEvent(new Event('input'));
        return document.getElementById('jkFaqCounter')?.textContent;
      })()`,
      returnByValue: true,
    });

    // Test offline /search/?q=闪跃
    await navigateAndAudit('/search/?q=闪跃', null);
    await new Promise((r) => setTimeout(r, 400));
    const searchTest = await cdp.send('Runtime.evaluate', {
      expression: `document.getElementById('jkSearchStatus')?.textContent`,
      returnByValue: true,
    });

    // Mobile 375x812 audits
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 375,
      height: 812,
      deviceScaleFactor: 2,
      mobile: true,
    });
    results.push({ route: '/', vp: '375x812', ...(await navigateAndAudit('/', 'mobile-home.png')) });
    const mobDrawer = await cdp.send('Runtime.evaluate', {
      expression: `(() => {
        document.getElementById('jkMobileMenuBtn')?.click();
        const open = document.getElementById('jkMobileDrawer')?.hidden === false;
        document.getElementById('jkMobileCloseBtn')?.click();
        return open;
      })()`,
      returnByValue: true,
    });
    if (!mobDrawer.result.value) throw new Error('Mobile drawer failed to open');

    results.push({ route: '/ledger/', vp: '375x812', ...(await navigateAndAudit('/ledger/', null)) });
    results.push({ route: '/kb/openwrt/', vp: '375x812', ...(await navigateAndAudit('/kb/openwrt/', null)) });
    results.push({ route: '/diagrams/', vp: '375x812', ...(await navigateAndAudit('/diagrams/', null)) });

    console.log('CHROME QA PASSED! Summary:', JSON.stringify({
      pagesAudited: results.length,
      interHome: interHome.result.value,
      cmpCheck: cmpCheck.result.value,
      kgCheck: kgCheck.result.value,
      faqFilter: faqTest.result.value,
      offlineSearch: searchTest.result.value,
      mobileDrawerOpen: mobDrawer.result.value,
      results,
    }, null, 2));

    cdp.close();
  } finally {
    chrome.kill('SIGKILL');
    srv.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}

main();
