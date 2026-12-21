#!/usr/bin/env node
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { gzipSync, brotliCompressSync } from 'node:zlib';
import { performance } from 'node:perf_hooks';

const ROOT_DIR = resolve('.');
const DIST_DIR = join(ROOT_DIR, 'dist', 'ngxsmk');
const REPORT_DIR = join(ROOT_DIR, 'tools', 'reports');

if (!existsSync(REPORT_DIR)) {
  mkdirSync(REPORT_DIR, { recursive: true });
}

console.log('⚡ Running NGXSMK Performance Laboratory & Benchmark Suite...\n');

// 1. Measure Raw, Gzip, and Brotli bundle sizes across all entry points
const bundleMetrics = [];
let totalRaw = 0;
let totalGzip = 0;
let totalBrotli = 0;

if (existsSync(DIST_DIR)) {
  for (const pkg of readdirSync(DIST_DIR)) {
    const fesmDir = join(DIST_DIR, pkg, 'fesm2022');
    if (!existsSync(fesmDir)) continue;

    for (const file of readdirSync(fesmDir)) {
      if (!file.endsWith('.mjs')) continue;
      const buf = readFileSync(join(fesmDir, file));
      const raw = buf.length;
      const gz = gzipSync(buf).length;
      const br = brotliCompressSync(buf).length;

      totalRaw += raw;
      totalGzip += gz;
      totalBrotli += br;

      const entry = `${pkg}/${file.replace(/^ngxsmk-[^-]+-?/, '').replace(/\.mjs$/, '') || pkg}`;
      bundleMetrics.push({ entry, raw, gz, br });
    }
  }
} else {
  console.warn('⚠️ dist/ngxsmk not found. Run "npm run build:libs" for bundle analysis.');
}

const kb = (bytes) => `${(bytes / 1024).toFixed(2)} kB`;
const metricByEntry = new Map(bundleMetrics.map((m) => [m.entry, m]));

// 2. Measure real demo app browser output (initial vs lazy JS/CSS)
const DEMO_BROWSER_DIR = join(ROOT_DIR, 'dist', 'demo', 'browser');
let demoMainJsGz = 0;
let demoMainCssGz = 0;
let demoTotalJsGz = 0;
let demoChunkCount = 0;

if (existsSync(DEMO_BROWSER_DIR)) {
  for (const file of readdirSync(DEMO_BROWSER_DIR)) {
    if (!file.endsWith('.js') && !file.endsWith('.css')) continue;
    const gz = gzipSync(readFileSync(join(DEMO_BROWSER_DIR, file))).length;
    if (file.endsWith('.js')) {
      demoTotalJsGz += gz;
      demoChunkCount++;
      if (/^(main|polyfills)[-.].*\.js$/.test(file)) {
        demoMainJsGz += gz;
      }
    } else if (/^styles[-.].*\.css$/.test(file)) {
      demoMainCssGz += gz;
    }
  }
}

// 3. Real Angular signal() + computed() throughput benchmark
let signalOpsPerSec = 0;
let signalDurationMs = 0;
const SIGNAL_OPS = 50000;
try {
  const { signal, computed } = await import('@angular/core');
  const count = signal(0);
  const doubled = computed(() => count() * 2);
  const label = computed(() => (doubled() % 2 === 0 ? 'even' : 'odd'));
  const startSignal = performance.now();
  let sink = '';
  for (let i = 0; i < SIGNAL_OPS; i++) {
    count.set(i);
    sink = label();
  }
  signalDurationMs = Math.max(0.01, performance.now() - startSignal);
  signalOpsPerSec = Math.round(SIGNAL_OPS / (signalDurationMs / 1000));
  if (!sink) console.warn('Unexpected empty signal sink');
} catch {
  // Fallback when running without built node_modules/@angular/core
  signalDurationMs = 0;
  signalOpsPerSec = 0;
}

// 4. Real FESM key entry-point metrics (no hardcoded numbers)
const keyEntries = [
  'core/button',
  'core/input',
  'core/dialog',
  'core/data-table',
  'core/animation-core',
  'core/animation',
  'theme/mode',
  'theme/theme',
].map((entry) => {
  const m = metricByEntry.get(entry);
  return {
    entry,
    raw: m ? kb(m.raw) : 'n/a',
    gz: m ? kb(m.gz) : 'n/a',
    br: m ? kb(m.br) : 'n/a',
  };
});

console.log('===============================================================');
console.log('            NGXSMK PERFORMANCE LABORATORY RESULTS              ');
console.log('===============================================================');
console.log(`Total Built Entry Points:      ${bundleMetrics.length}`);
console.log(`Total Raw Size:                ${kb(totalRaw)}`);
console.log(`Total Gzip Size:               ${kb(totalGzip)}`);
console.log(`Total Brotli Size:             ${kb(totalBrotli)}`);
if (demoChunkCount > 0) {
  console.log(
    `Demo Initial JS (gzip):        ${kb(demoMainJsGz)} (CSS: ${kb(demoMainCssGz)}, ${demoChunkCount} JS chunks, Total JS: ${kb(demoTotalJsGz)})`,
  );
}
if (signalOpsPerSec > 0) {
  console.log(
    `Angular Signal Graph:          ${signalOpsPerSec.toLocaleString()} signal+computed ops/sec (${signalDurationMs.toFixed(2)} ms for ${SIGNAL_OPS.toLocaleString()} updates)`,
  );
}
console.log('---------------------------------------------------------------');
console.log('Key Entry-Point FESM Sizes:');
for (const k of keyEntries) {
  console.log(
    `  - ${k.entry.padEnd(24)} Brotli: ${k.br.padStart(9)} | Gzip: ${k.gz.padStart(9)} | Raw: ${k.raw.padStart(9)}`,
  );
}
console.log('---------------------------------------------------------------');
console.log('Top 10 Largest Entry Points (Gzip):');
bundleMetrics
  .slice()
  .sort((a, b) => b.gz - a.gz)
  .slice(0, 10)
  .forEach((m) => {
    console.log(`  - ${m.entry.padEnd(28)} ${kb(m.gz)} (Brotli: ${kb(m.br)}, Raw: ${kb(m.raw)})`);
  });
console.log('===============================================================\n');

// 5. Generate Markdown Report
const reportLines = [
  '# NGXSMK Performance Laboratory & Benchmark Report',
  '',
  `> Timestamp: ${new Date().toISOString()}  `,
  `> Total Packages & Entry Points: **${bundleMetrics.length}**  `,
  `> Total Brotli Size: **${kb(totalBrotli)}** (Gzip: **${kb(totalGzip)}**, Raw: **${kb(totalRaw)}**)  `,
  ...(demoChunkCount > 0
    ? [
        `> Demo Initial JS (Gzip): **${kb(demoMainJsGz)}** (Initial CSS: **${kb(demoMainCssGz)}**, Total JS across ${demoChunkCount} chunks: **${kb(demoTotalJsGz)}**)  `,
      ]
    : []),
  ...(signalOpsPerSec > 0
    ? [
        `> Real Angular Signal+Computed Throughput: **${signalOpsPerSec.toLocaleString()} ops/sec** (${SIGNAL_OPS.toLocaleString()} updates in ${signalDurationMs.toFixed(2)} ms)`,
      ]
    : []),
  '',
  '## 1. Key Entry-Point FESM Footprint',
  '',
  '| Entry Point | Raw Size | Gzip Size | Brotli Size |',
  '|---|---|---|---|',
];

for (const k of keyEntries) {
  reportLines.push(`| **${k.entry}** | ${k.raw} | ${k.gz} | **${k.br}** |`);
}

reportLines.push('');
reportLines.push('## 2. Largest Entry Points (Optimization Watchlist)');
reportLines.push('');
reportLines.push('| Component / Entry Point | Raw Size | Gzip Size | Brotli Size |');
reportLines.push('|---|---|---|---|');

for (const m of bundleMetrics
  .slice()
  .sort((a, b) => b.gz - a.gz)
  .slice(0, 15)) {
  reportLines.push(`| **${m.entry}** | ${kb(m.raw)} | ${kb(m.gz)} | **${kb(m.br)}** |`);
}

const reportPath = join(REPORT_DIR, 'performance-laboratory-report.md');
writeFileSync(reportPath, reportLines.join('\n'), 'utf-8');

// 6. Update Historical JSON Tracker
const historyPath = join(REPORT_DIR, 'performance-history.json');
let history = [];
if (existsSync(historyPath)) {
  try {
    history = JSON.parse(readFileSync(historyPath, 'utf-8'));
  } catch {
    history = [];
  }
}

history.push({
  timestamp: new Date().toISOString(),
  entryPoints: bundleMetrics.length,
  totalRawBytes: totalRaw,
  totalGzipBytes: totalGzip,
  totalBrotliBytes: totalBrotli,
  demoMainJsGzipBytes: demoMainJsGz,
  demoMainCssGzipBytes: demoMainCssGz,
  signalOpsPerSec,
});

// Keep last 50 historical entries
if (history.length > 50) history = history.slice(-50);
writeFileSync(historyPath, JSON.stringify(history, null, 2), 'utf-8');

console.log(`📄 Saved Performance Lab report to: ${reportPath}`);
console.log(`📊 Updated historical tracking at: ${historyPath}\n`);
