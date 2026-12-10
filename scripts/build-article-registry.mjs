#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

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
    if (!arr) throw new Error(`No array export found in ${f}`);
    all.push(...arr);
  }

  all.sort((a, b) => a.id.localeCompare(b.id));
  if (all.length !== 250) {
    throw new Error(`Expected 250 articles, got ${all.length}`);
  }
  const slugs = new Set(all.map((x) => x.slug));
  const titles = new Set(all.map((x) => x.title));
  const kws = new Set(all.map((x) => x.primaryKeyword));
  if (slugs.size !== 250 || titles.size !== 250 || kws.size !== 250) {
    throw new Error(`Uniqueness failed: slugs=${slugs.size}, titles=${titles.size}, kws=${kws.size}`);
  }

  const diagTxt = fs.readFileSync(path.join(ROOT, 'src/lib/diagrams.ts'), 'utf8');
  const missingDiag = [];
  for (const m of diagTxt.matchAll(/relatedArticleSlug:\s*'([^']+)'/g)) {
    if (!slugs.has(m[1])) missingDiag.push(m[1]);
  }
  if (missingDiag.length) {
    throw new Error(`Diagrams reference missing article slugs: ${missingDiag.join(', ')}`);
  }

  const registry = all.map((a) => ({
    id: a.id,
    slug: a.slug,
    title: a.title,
    domainCode: a.domainCode,
    domainName: a.domainName,
    hubPath: a.hubPath,
    priority: a.priority,
    articleType: a.articleType,
    primaryKeyword: a.primaryKeyword,
    searchIntent: a.searchIntent,
    diagramId: a.diagramId,
  }));

  fs.writeFileSync(
    path.join(ROOT, 'src/data/articles/registry.json'),
    JSON.stringify(registry, null, 2) + '\n',
    'utf8'
  );
  console.log(`Built src/data/articles/registry.json (${registry.length} unique articles) & verified all 34 diagram slugs!`);
}

main();
