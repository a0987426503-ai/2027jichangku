#!/usr/bin/env node
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SOURCE_DIR = 'D:\\公司赞助\\jichangtu2027.top\\src\\data\\core';
const TARGET_DIR = path.join(ROOT, 'src', 'data', 'core');

const EXPECTED_HASHES = {
  'providers.json': 'fa387276268a4f435086bef9517301ecb4ac2a27de9f3dded9e76e8deabe0eb1',
  'plans.json': 'cf72bdaee894476cb9eca2879a3502976185156f4e5243441ededd051a42c56c',
  'aff-links.json': 'c0c93c8a7cc6f8457f297b6b1beb4f14ad1f4af71f9a70b6d4b4dcd49d722a60',
  'raw-aff-links.json': 'ec889b8f51d95075d44b7a612da729d10909292bdf76cd8897856ecb8f745f8e',
  'coupons.json': '582500954bc57512926e3dcb264a911318529362b52860bcd10194abf7624598',
  'data-issues-ledger.json': '88b19bdb7c8b507159a8a20e5065b7e170a07dd7389fb2500406b2a9305471f1',
};

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function main() {
  if (!fs.existsSync(SOURCE_DIR)) {
    throw new Error(`Read-only source directory not found: ${SOURCE_DIR}`);
  }
  fs.mkdirSync(TARGET_DIR, { recursive: true });

  const checksums = {};
  for (const [file, expected] of Object.entries(EXPECTED_HASHES)) {
    const src = path.join(SOURCE_DIR, file);
    const dst = path.join(TARGET_DIR, file);
    const buf = fs.readFileSync(src);
    const actual = sha256(buf);
    if (actual !== expected) {
      throw new Error(`Upstream SHA-256 mismatch for ${file}: got ${actual}, expected ${expected}`);
    }
    fs.writeFileSync(dst, buf);
    checksums[file] = {
      file: `src/data/core/${file}`,
      sha256: actual,
      bytes: buf.length,
    };
  }

  const manifest = {
    schemaVersion: '1.0.0',
    project: '2027机场库 (2027jichangku.homes)',
    importMode: 'read_only_core_20_snapshot',
    lockedAt: '2026-12-10T20:40:00.000Z',
    upstreamOrigin: SOURCE_DIR,
    officialProvidersCount: 20,
    plansCount: 61,
    flagshipRank1Id: 'huanqiuti',
    shanyuePlansCount: 4,
    shanyueLockedAffUrl: 'https://pps123.flashleapaff.com/#/?code=bXTk7wDp',
    guangsuyunCouponLock: {
      code: 'AMM',
      benefit: '新人注册8折',
      verificationStatus: 'recorded_pending_checkout',
    },
    excludedCandidatePoolCount: 3,
    checksums,
  };

  fs.writeFileSync(
    path.join(TARGET_DIR, 'sync-manifest.json'),
    JSON.stringify(manifest, null, 2) + '\n',
    'utf8'
  );

  console.log('Core-20 snapshot imported read-only and SHA-256 verified.');
}

main();
