#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '../dist');

const FORBIDDEN_PATTERNS = [
  /机场妈妈/,
  /云图机场/,
  /鲲鹏加速/,
  /瞬云/,
  /亲测跑满\s*\d+\s*M/i,
  /实测晚高峰延迟\s*\d+\s*ms/i,
  /自费购买实测/,
];

function walkHtml(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkHtml(full, out);
    else if (e.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function main() {
  const htmlFiles = walkHtml(DIST);
  const violations = [];
  for (const f of htmlFiles) {
    const rel = path.relative(DIST, f).replace(/\\/g, '/');
    const txt = fs.readFileSync(f, 'utf8').replace(/<script[\s\S]*?<\/script>/gi, ' ');
    for (const pat of FORBIDDEN_PATTERNS) {
      if (pat.test(txt)) {
        violations.push(`${rel}: matched forbidden pattern ${pat}`);
      }
    }
  }
  if (violations.length) {
    console.error('Copy compliance failed:\n' + violations.slice(0, 20).join('\n'));
    process.exit(1);
  }
  console.log(`verify:copy PASSED — audited ${htmlFiles.length} HTML files (0 forbidden brands or fabricated speedtests).`);
}

main();
