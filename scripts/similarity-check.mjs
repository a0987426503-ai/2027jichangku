#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

function extractVisibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, '')
    .trim();
}

function ngrams(str, n = 10) {
  const set = new Set();
  for (let i = 0; i <= str.length - n; i++) set.add(str.slice(i, i + n));
  return set;
}

function overlapRate(aStr, bStr) {
  const a = ngrams(aStr, 10);
  const b = ngrams(bStr, 10);
  if (!a.size || !b.size) return 0;
  let hit = 0;
  for (const g of a) if (b.has(g)) hit++;
  return (hit / Math.min(a.size, b.size)) * 100;
}

function main() {
  const tokensCss = fs.readFileSync(path.join(ROOT, 'src/styles/tokens.css'), 'utf8');
  const compCss = fs.readFileSync(path.join(ROOT, 'src/styles/components.css'), 'utf8');
  for (const forbidden of ['--zn-', '--zh-', '--jt-', '.zn-', '.zh-', '.jt-']) {
    if (tokensCss.includes(forbidden) || compCss.includes(forbidden)) {
      throw new Error(`CSS namespace leakage detected: ${forbidden}`);
    }
  }

  const homeTxt = extractVisibleText(fs.readFileSync(path.join(DIST, 'index.html'), 'utf8'));
  const peersDir = path.resolve(ROOT, '..');
  const peers = [
    { name: 'tiziznz2027.mom', path: path.join(peersDir, 'tiziznz2027.mom', 'dist', 'index.html') },
    { name: 'tizizhijia2027.click', path: path.join(peersDir, 'tizizhijia2027.click', 'dist', 'index.html') },
    { name: 'jichangtu2027.top', path: path.join(peersDir, 'jichangtu2027.top', 'dist', 'index.html') },
    { name: '2027kexueshangwang.homes', path: path.join(peersDir, '2027kexueshangwang.homes', 'dist', 'index.html') },
  ];

  const report = [];
  for (const peer of peers) {
    if (!fs.existsSync(peer.path)) continue;
    const peerTxt = extractVisibleText(fs.readFileSync(peer.path, 'utf8'));
    const rate = overlapRate(homeTxt, peerTxt);
    report.push(`${peer.name}: ${rate.toFixed(2)}%`);
    if (rate >= 5.0) {
      throw new Error(`Homepage 10-gram similarity vs ${peer.name} too high: ${rate.toFixed(2)}%`);
    }
  }

  console.log(`verify:similarity PASSED — --jk-* isolated; homepage 10-gram vs peers: ${report.join(' | ')}`);
}

main();
