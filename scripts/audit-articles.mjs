#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const LOCKED_IDS = new Set([
  'huanqiuti', 'dalaoyun', 'yunjixiexian', 'shenxingjiasu', 'liulianyuan',
  'shandianshu', 'jilian', 'guangsuyun', 'yinxingren', 'feiv',
  'shanyue', 'lingdongyun', 'tiziyun', 'muguangjiasu', 'langwang',
  'guangnianti', 'kexin', 'sujie', 'bianyuan', 'kuaili',
]);

async function main() {
  const tsMod = await import(pathToFileURL(path.join(ROOT, 'node_modules/typescript/lib/typescript.js')).href);
  const ts = tsMod.default || tsMod;

  const files = [
    'batch-d1.ts', 'batch-d2.ts', 'batch-d3.ts', 'batch-d4.ts',
    'batch-d5.ts', 'batch-d6.ts', 'batch-d7.ts', 'batch-d8.ts',
  ];

  const all = [];
  for (const f of files) {
    const src = fs.readFileSync(path.join(ROOT, 'src/data/articles', f), 'utf8');
    const out = ts.transpileModule(src, {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    }).outputText;
    const mod = await import('data:text/javascript;base64,' + Buffer.from(out).toString('base64'));
    const arr = Object.values(mod).find((v) => Array.isArray(v));
    all.push(...arr);
  }

  if (all.length !== 250) throw new Error(`Expected 250 articles, got ${all.length}`);

  const openingParagraphs = new Set();
  const codeBlocks = new Set();
  for (const a of all) {
    if (!a.sections || a.sections.length < 3) throw new Error(`${a.id}: expected >= 3 sections`);
    if (!a.keyTakeaways || a.keyTakeaways.length < 2) throw new Error(`${a.id}: expected >= 2 takeaways`);
    if (!/^JK-SVG-\d{2}$/.test(a.diagramId)) throw new Error(`${a.id}: invalid diagramId ${a.diagramId}`);
    for (const b of a.relatedBrands) {
      if (!LOCKED_IDS.has(b)) throw new Error(`${a.id}: unauthorized brandId ${b}`);
    }
    const firstPara = a.sections[0]?.paragraphs?.[0];
    if (firstPara) openingParagraphs.add(firstPara.trim());
    for (const s of a.sections) {
      if (s.codeBlock?.code) codeBlocks.add(s.codeBlock.code.trim());
    }
  }
  if (openingParagraphs.size !== 250) {
    throw new Error(`Expected 250 unique opening paragraphs across 250 articles, got ${openingParagraphs.size}`);
  }
  if (codeBlocks.size < 245) {
    throw new Error(`Expected >= 245 unique code blocks across 250 articles, got ${codeBlocks.size}`);
  }
  console.log(`verify:articles PASSED — audited 250 articles (250 unique openings, ${codeBlocks.size} unique code blocks, valid diagrams, Core-20 brand lock intact).`);
}

main();
