#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { pathToFileURL, fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const OUT_FILE = path.join(ROOT, '本地预览.html');

async function loadTsModule(ts, relPath) {
  const src = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  const out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  return await import('data:text/javascript;base64,' + Buffer.from(out).toString('base64'));
}

async function loadAllData() {
  const tsMod = await import(pathToFileURL(path.join(ROOT, 'node_modules/typescript/lib/typescript.js')).href);
  const ts = tsMod.default || tsMod;

  const modA = await loadTsModule(ts, 'src/lib/svg-renderers-a.ts');
  const modB = await loadTsModule(ts, 'src/lib/svg-renderers-b.ts');
  const modD = await loadTsModule(ts, 'src/lib/diagrams.ts');
  const modC = await loadTsModule(ts, 'src/lib/clusters.ts');

  const batchFiles = [
    'src/data/articles/batch-d1.ts',
    'src/data/articles/batch-d2.ts',
    'src/data/articles/batch-d3.ts',
    'src/data/articles/batch-d4.ts',
    'src/data/articles/batch-d5.ts',
    'src/data/articles/batch-d6.ts',
    'src/data/articles/batch-d7.ts',
    'src/data/articles/batch-d8.ts',
  ];
  const fullArticles = [];
  for (const bf of batchFiles) {
    const mod = await loadTsModule(ts, bf);
    const arr = Object.values(mod).find((v) => Array.isArray(v));
    if (arr) fullArticles.push(...arr);
  }
  fullArticles.sort((a, b) => a.id.localeCompare(b.id));

  return {
    domains: modC.KNOWLEDGE_DOMAINS,
    diagrams: modD.DIAGRAMS.map((d) => ({
      ...d,
      svg: modA.renderSvgPartA(d.id) ?? modB.renderSvgPartB(d.id) ?? '',
    })),
    articles: fullArticles,
  };
}

async function main() {
  let html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

  const cssParts = [];
  html = html.replace(/<link\s+rel="stylesheet"\s+href="(\/_astro\/[^"]+)"\s*\/?>/gi, (_m, href) => {
    const cssPath = path.join(DIST, href.replace(/^\/+/, ''));
    if (fs.existsSync(cssPath)) {
      cssParts.push(fs.readFileSync(cssPath, 'utf8'));
    }
    return '';
  });

  const logoSvg = fs.readFileSync(path.join(ROOT, 'public/assets/logo-jichangku.svg'), 'utf8');
  const logoDataUri = 'data:image/svg+xml;base64,' + Buffer.from(logoSvg).toString('base64');
  const favSvg = fs.readFileSync(path.join(ROOT, 'public/favicon.svg'), 'utf8');
  const favDataUri = 'data:image/svg+xml;base64,' + Buffer.from(favSvg).toString('base64');

  html = html
    .replace(/href="\/favicon\.svg"/g, () => `href="${favDataUri}"`)
    .replace(/src="\/assets\/logo-jichangku\.svg"/g, () => `src="${logoDataUri}"`);

  const providers = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/core/providers.json'), 'utf8'));
  const plans = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/core/plans.json'), 'utf8'));
  const coupons = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/core/coupons.json'), 'utf8'));
  const faqs = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/faqs/faqs.json'), 'utf8'));
  const { domains, diagrams, articles } = await loadAllData();

  const payload = JSON.stringify({ providers, plans, coupons, domains, articles, faqs, diagrams })
    .replace(/<\/script>/gi, '<\\/script>')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');

  const clientJs = fs.readFileSync(path.join(__dirname, 'offline-preview-client.js'), 'utf8');
  const combinedJs = `window.__JK_PV_DATA__ = ${payload};\n${clientJs}`;

  // Validate generated JS syntax before writing HTML
  new vm.Script(combinedJs);

  const offlineBanner = `
<div id="jkOfflineBar" style="background:#0D1520;color:#E2E8F0;border-bottom:2px solid #1D4ED8;padding:10px 18px;font-size:13px;position:relative;z-index:80;">
  <div style="max-width:1360px;margin:0 auto;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
    <div>
      <strong style="color:#5EEAD4;font-family:var(--jk-font-mono);">[离线单文件完整预览]</strong>
      <span>2027机场库 · 已内嵌 20 家(#1环球梯唯一主推 / #7闪跃)、63套餐、250篇完整正文、570条FAQ与34张SVG（站内所有文章/FAQ/导航均可直接点击打开）</span>
    </div>
    <div id="jkPvTabs" style="display:flex;flex-wrap:wrap;gap:6px;">
      <button type="button" class="jk-chip is-active" data-pv="home">首页工作台</button>
      <button type="button" class="jk-chip" data-pv="coupons">20家与优惠码</button>
      <button type="button" class="jk-chip" data-pv="plans">63款套餐算价</button>
      <button type="button" class="jk-chip" data-pv="articles">250篇文章全库</button>
      <button type="button" class="jk-chip" data-pv="diagrams">34张原创SVG</button>
      <button type="button" class="jk-chip" data-pv="faqs">570条FAQ交互</button>
    </div>
  </div>
</div>
`;

  html = html.replace('</head>', () => `<style>${cssParts.join('\n')}</style></head>`);
  html = html.replace('<body>', () => `<body>\n${offlineBanner}`);
  html = html.replace('</body>', () => `<script>${combinedJs}</script>\n</body>`);

  fs.writeFileSync(OUT_FILE, html, 'utf8');
  console.log(`Generated & syntax-verified offline preview file: ${OUT_FILE} (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB)`);
}

main();
