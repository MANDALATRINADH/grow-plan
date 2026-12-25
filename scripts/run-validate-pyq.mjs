import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const targets = process.argv.slice(2);
const scanTargets = targets.length > 0 ? targets : [path.join(root, 'pyq-imports')];
const reportPath = path.join(root, 'scripts', 'pyq-validation-report.txt');

const files = [];
for (const target of scanTargets) {
  const resolved = path.resolve(root, target);
  if (!fs.existsSync(resolved)) {
    files.push({ label: target, exists: false, fullPath: resolved });
    continue;
  }
  const stat = fs.statSync(resolved);
  if (stat.isDirectory()) {
    const entries = fs
      .readdirSync(resolved)
      .filter((name) => name.toLowerCase().endsWith('.json'))
      .sort((a, b) => a.localeCompare(b));
    for (const name of entries) {
      files.push({ label: name, exists: true, fullPath: path.join(resolved, name) });
    }
  } else {
    files.push({ label: path.basename(resolved), exists: true, fullPath: resolved });
  }
}

let passed = 0;
let failed = 0;
const lines = [];

if (files.length === 0) {
  lines.push(`No .json files found in: ${scanTargets.join(', ')}`);
} else {
  for (const item of files) {
    if (!item.exists) {
      failed += 1;
      lines.push(`[FAIL] ${item.label}`);
      lines.push(`    Path does not exist: ${item.fullPath}`);
      continue;
    }

    const res = spawnSync(
      process.execPath,
      [path.join(root, 'scripts', 'validate-pyq.mjs'), item.fullPath],
      { encoding: 'utf8' }
    );
    const ok = res.status === 0;
    if (ok) passed += 1;
    else failed += 1;

    lines.push(`[${ok ? 'PASS' : 'FAIL'}] ${item.label}`);
    const combined = `${res.stdout || ''}${res.stderr || ''}`.trim();
    if (combined) {
      for (const line of combined.split(/\r?\n/)) {
        lines.push(`    ${line}`);
      }
    }
  }
}

const summary = [
  `PYQ Validation Summary (${new Date().toISOString()})`,
  `Targets: ${scanTargets.join(', ')}`,
  `Total: ${files.length} | Passed: ${passed} | Failed: ${failed}`,
  '----------------------------------------',
  ...lines,
  ''
].join('\n');

fs.mkdirSync(path.dirname(reportPath), { recursive: true });
fs.writeFileSync(reportPath, summary, 'utf8');
process.stdout.write(summary);
process.exit(failed > 0 ? 1 : 0);