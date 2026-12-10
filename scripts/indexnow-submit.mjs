#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '../dist');
const SITE = (process.env.SITE_ORIGIN || 'https://2027jichangku.homes').replace(/\/+$/, '');
const DEFAULT_KEY = 'fe78334c8164c6fb198abb3fa76fbfe2';

function resolveKey() {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY.trim();
  if (fs.existsSync(DIST)) {
    const found = fs.readdirSync(DIST).find((f) => /^[0-9a-f]{32}\.txt$/i.test(f));
    if (found) return found.replace(/\.txt$/i, '');
  }
  return DEFAULT_KEY;
}

function collectSitemapUrls() {
  const urls = [];
  const seen = new Set();
  const addUrl = (u) => {
    const clean = u.trim();
    if (clean && !seen.has(clean)) {
      seen.add(clean);
      urls.push(clean);
    }
  };

  // Support Astro sitemap-index.xml + child sitemaps (sitemap-0.xml...) as well as flat sitemap.xml
  const xmlFiles = [];
  const flatSitemap = path.join(DIST, 'sitemap.xml');
  if (fs.existsSync(flatSitemap)) xmlFiles.push(flatSitemap);

  const indexSitemap = path.join(DIST, 'sitemap-index.xml');
  if (fs.existsSync(indexSitemap)) {
    const idxXml = fs.readFileSync(indexSitemap, 'utf8');
    for (const m of idxXml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      try {
        const childName = path.basename(new URL(m[1].trim()).pathname);
        const childPath = path.join(DIST, childName);
        if (fs.existsSync(childPath) && !xmlFiles.includes(childPath)) {
          xmlFiles.push(childPath);
        }
      } catch {}
    }
  }

  for (const f of fs.readdirSync(DIST)) {
    if (f.startsWith('sitemap-') && f.endsWith('.xml') && f !== 'sitemap-index.xml') {
      const full = path.join(DIST, f);
      if (!xmlFiles.includes(full)) xmlFiles.push(full);
    }
  }

  for (const file of xmlFiles) {
    const xml = fs.readFileSync(file, 'utf8');
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      addUrl(m[1]);
    }
  }
  return urls;
}

async function submitBatch(host, key, urlList) {
  const payload = {
    host,
    key,
    keyLocation: `${SITE}/${key}.txt`,
    urlList,
  };
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  const text = await res.text().catch(() => '');
  return { status: res.status, statusText: res.statusText, body: text, count: urlList.length };
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes('--if-ci') && process.env.CI !== 'true' && process.env.INDEXNOW_AUTO_PUSH !== '1') {
    console.log('IndexNow postbuild skipped in local dev (set CI=true or INDEXNOW_AUTO_PUSH=1, or run npm run indexnow:submit).');
    return;
  }

  if (!fs.existsSync(DIST)) {
    throw new Error('dist/ directory not found. Run build first.');
  }

  const key = resolveKey();
  const keyFile = path.join(DIST, `${key}.txt`);
  if (!fs.existsSync(keyFile)) {
    throw new Error(`IndexNow verification file missing in dist/: ${key}.txt`);
  }

  const host = new URL(SITE).host;
  const urlArgIdx = args.indexOf('--url');
  const urls = urlArgIdx !== -1 && args[urlArgIdx + 1] ? [args[urlArgIdx + 1]] : collectSitemapUrls();

  if (urls.length === 0) {
    throw new Error('No URLs discovered from dist sitemap files.');
  }

  if (args.includes('--dry-run')) {
    console.log(`IndexNow dry-run: ${urls.length} URLs ready for ${host} (key=${key}, keyLocation=${SITE}/${key}.txt).`);
    return;
  }

  const BATCH_SIZE = 10000;
  for (let i = 0; i < urls.length; i += BATCH_SIZE) {
    const batch = urls.slice(i, i + BATCH_SIZE);
    const result = await submitBatch(host, key, batch);
    console.log(
      `IndexNow POST batch [${i + 1}-${i + batch.length}/${urls.length}] -> HTTP ${result.status} ${result.statusText}` +
        (result.body ? ` | ${result.body}` : '')
    );
    if (result.status !== 200 && result.status !== 202) {
      if (args.includes('--allow-pending-host')) {
        console.warn('Warning: Non-200/202 status received (host/key file must be publicly reachable on live domain).');
      } else {
        process.exitCode = 1;
      }
    }
  }
}

main();
