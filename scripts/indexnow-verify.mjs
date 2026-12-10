#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const KEY = process.env.INDEXNOW_KEY || 'fe78334c8164c6fb198abb3fa76fbfe2';

function main() {
  if (!/^[0-9a-f]{32}$/i.test(KEY)) {
    throw new Error(`Invalid IndexNow key format (expected 32 hex chars): ${KEY}`);
  }
  const keyPath = path.join(DIST, `${KEY}.txt`);
  if (!fs.existsSync(keyPath)) {
    throw new Error(`Missing IndexNow verification file in dist: ${KEY}.txt`);
  }
  const content = fs.readFileSync(keyPath, 'utf8').trim();
  if (content !== KEY) {
    throw new Error(`IndexNow key file mismatch: expected ${KEY}, got ${content}`);
  }
  const hasSitemap =
    fs.existsSync(path.join(DIST, 'sitemap-index.xml')) || fs.existsSync(path.join(DIST, 'sitemap.xml'));
  if (!hasSitemap) {
    throw new Error('Missing sitemap-index.xml or sitemap.xml for IndexNow URL discovery');
  }
  console.log(`verify:indexnow PASSED — 32-char hex key ${KEY}.txt verified in dist root alongside sitemap.`);
}

main();
