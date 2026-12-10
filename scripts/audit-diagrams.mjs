#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

async function main() {
  const tsMod = await import(pathToFileURL(path.join(ROOT, 'node_modules/typescript/lib/typescript.js')).href);
  const ts = tsMod.default || tsMod;

  const loadTs = async (rel) => {
    const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    const out = ts.transpileModule(src, {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    }).outputText;
    return await import('data:text/javascript;base64,' + Buffer.from(out).toString('base64'));
  };

  const modA = await loadTs('src/lib/svg-renderers-a.ts');
  const modB = await loadTs('src/lib/svg-renderers-b.ts');

  const signatures = new Set();
  for (let i = 1; i <= 34; i++) {
    const id = `JK-SVG-${String(i).padStart(2, '0')}`;
    const svg = modA.renderSvgPartA(id) ?? modB.renderSvgPartB(id);
    if (!svg || !svg.includes('<svg') || !svg.includes('role="img"')) {
      throw new Error(`Invalid or missing bespoke SVG for ${id}`);
    }
    // Verify structural diversity: strip text content and check shape geometry signature
    const geomSig = svg.replace(/>[^<]+</g, '><').replace(/\s+/g, ' ').trim();
    if (signatures.has(geomSig)) {
      throw new Error(`Template clone detected on ${id} — geometry identical to another diagram`);
    }
    signatures.add(geomSig);
  }
  console.log(`verify:diagrams PASSED — all 34 SVGs have unique non-cloned geometry & accessibility attributes.`);
}

main();
