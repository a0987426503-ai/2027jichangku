#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '../dist');

function walkHtml(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkHtml(full, out);
    else if (e.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function targetExists(href) {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return fs.existsSync(path.join(DIST, 'index.html'));
  const rel = clean.replace(/^\/+/, '').replace(/\/+$/, '');
  if (fs.existsSync(path.join(DIST, rel))) return true;
  if (fs.existsSync(path.join(DIST, rel, 'index.html'))) return true;
  if (fs.existsSync(path.join(DIST, `${rel}.html`))) return true;
  return false;
}

function main() {
  const htmlFiles = walkHtml(DIST);
  const broken = [];
  let checked = 0;

  for (const f of htmlFiles) {
    const rel = path.relative(DIST, f).replace(/\\/g, '/');
    const html = fs.readFileSync(f, 'utf8').replace(/<script[\s\S]*?<\/script>/gi, ' ');
    for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      const url = m[1];
      if (url.startsWith('//')) continue;
      checked++;
      if (!targetExists(url)) {
        broken.push(`${rel} -> ${url}`);
      }
    }
  }

  if (broken.length) {
    console.error('Broken internal links:\n' + broken.slice(0, 25).join('\n'));
    process.exit(1);
  }
  console.log(`verify:links PASSED — checked ${checked} internal references across ${htmlFiles.length} pages (0 broken links).`);
}

main();
