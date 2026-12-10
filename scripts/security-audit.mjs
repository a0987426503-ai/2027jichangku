#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

function walk(dir, ext, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, ext, out);
    else if (!ext || e.name.endsWith(ext)) out.push(full);
  }
  return out;
}

function main() {
  const issues = [];
  const srcFiles = [...walk(path.join(ROOT, 'src'), '.astro'), ...walk(path.join(ROOT, 'src'), '.ts')];
  for (const f of srcFiles) {
    const txt = fs.readFileSync(f, 'utf8');
    const rel = path.relative(ROOT, f);
    if (/eval\s*\(|new Function\s*\(/.test(txt)) issues.push(`${rel}: unsafe dynamic code execution`);
    if (/sk-[a-zA-Z0-9]{20,}|ghp_[a-zA-Z0-9]{20,}/.test(txt)) issues.push(`${rel}: hardcoded secret pattern`);
  }

  const htmlFiles = walk(DIST, '.html');
  for (const f of htmlFiles) {
    const rel = path.relative(DIST, f);
    const html = fs.readFileSync(f, 'utf8');
    for (const m of html.matchAll(/<a\b([^>]*target="_blank"[^>]*)>/gi)) {
      if (!/noopener/i.test(m[1])) issues.push(`${rel}: target="_blank" without rel="noopener"`);
    }
    if (rel.startsWith('go' + path.sep) && !html.includes('sponsored')) {
      issues.push(`${rel}: AFF gateway missing rel="sponsored"`);
    }
  }

  if (issues.length) {
    console.error('Security audit failed:\n' + issues.slice(0, 20).join('\n'));
    process.exit(1);
  }
  console.log(`verify:security PASSED — scanned ${srcFiles.length} source files and ${htmlFiles.length} built HTML pages (0 vulnerabilities).`);
}

main();
