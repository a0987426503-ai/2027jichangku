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

async function checkPublicDns(host) {
  const types = ['A', 'AAAA', 'CNAME'];
  const answers = [];
  for (const t of types) {
    try {
      const res = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(host)}&type=${t}`, {
        signal: AbortSignal.timeout(6000),
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.Answer)) {
          answers.push(...data.Answer.map((a) => `${t}:${a.data}`));
        }
      }
    } catch {}
  }
  return answers;
}

async function verifyLiveKey(host, key) {
  const keyLocation = `${SITE}/${key}.txt`;
  const dnsAnswers = await checkPublicDns(host);
  if (dnsAnswers.length === 0) {
    return {
      ok: false,
      category: 'DNS_NOT_CONFIGURED',
      reason: `Authoritative public DNS for ${host} returned 0 A/AAAA/CNAME records (NODATA/NXDOMAIN). Bind Cloudflare Pages custom domain & DNS before submitting.`,
      dnsAnswers,
    };
  }

  try {
    const res = await fetch(keyLocation, { signal: AbortSignal.timeout(8000) });
    const body = (await res.text()).trim();
    if (res.status !== 200) {
      return {
        ok: false,
        category: 'KEY_FILE_HTTP_ERROR',
        reason: `Live key check ${keyLocation} returned HTTP ${res.status} (expected 200). Ensure Cloudflare Pages deployed latest dist/.`,
        dnsAnswers,
      };
    }
    if (body !== key) {
      return {
        ok: false,
        category: 'KEY_BODY_MISMATCH',
        reason: `Live key body mismatch at ${keyLocation}: expected "${key}", got "${body.slice(0, 80)}".`,
        dnsAnswers,
      };
    }
    return { ok: true, category: 'READY', dnsAnswers, keyLocation };
  } catch (err) {
    return {
      ok: false,
      category: 'LIVE_TLS_OR_ORIGIN_UNREACHABLE',
      reason: `Live HTTPS check failed for ${keyLocation}: ${err?.cause?.code || err?.message || err}`,
      dnsAnswers,
    };
  }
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
  if (!/^[0-9a-f]{32}$/i.test(key)) {
    throw new Error(`Invalid IndexNow key "${key}": standard 32-char hexadecimal key required.`);
  }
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

  // Pre-flight check: NEVER spam 289 URLs if DNS / live key file is not yet reachable & verified
  if (!args.includes('--skip-preflight')) {
    const preflight = await verifyLiveKey(host, key);
    if (!preflight.ok) {
      console.error(`IndexNow PREFLIGHT BLOCKED [${preflight.category}]: ${preflight.reason}`);
      console.error(`Batch submission of ${urls.length} URLs was aborted to prevent HTTP 403 SiteVerificationNotCompleted.`);
      process.exitCode = 1;
      return;
    }
    console.log(`IndexNow preflight OK: ${preflight.keyLocation} returned HTTP 200 (DNS=${preflight.dnsAnswers.join(',')}).`);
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
      process.exitCode = 1;
    }
  }
}

main();
