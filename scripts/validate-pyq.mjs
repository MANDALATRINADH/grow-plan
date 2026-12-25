import fs from 'node:fs';
import path from 'node:path';

const ALLOWED_SUBJECTS = new Set([
  'Mathematics',
  'Reasoning',
  'General Intelligence & Reasoning',
  'General Science',
  'General Awareness'
]);

const targets = process.argv.slice(2);
if (targets.length === 0) {
  console.error('Usage: node scripts/validate-pyq.mjs <file-or-folder.json> [...]');
  process.exit(1);
}

function collectJsonFiles(target) {
  const resolved = path.resolve(target);
  if (!fs.existsSync(resolved)) return [resolved];
  const stat = fs.statSync(resolved);
  if (stat.isDirectory()) {
    return fs
      .readdirSync(resolved)
      .filter((name) => name.toLowerCase().endsWith('.json'))
      .map((name) => path.join(resolved, name));
  }
  return [resolved];
}

function validateFile(filePath) {
  const errors = [];
  const warnings = [];

  if (!fs.existsSync(filePath)) {
    return { filePath, errors: ['File does not exist'], warnings };
  }

  let data;
  try {
    const raw = fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, '');
    data = JSON.parse(raw);
  } catch (err) {
    return { filePath, errors: [`Invalid JSON: ${err.message}`], warnings };
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { filePath, errors: ['Root must be a JSON object'], warnings };
  }

  for (const field of ['source', 'year', 'shift']) {
    if (typeof data[field] !== 'string' || !data[field].trim()) {
      errors.push(`Missing or non-string metadata field "${field}"`);
    }
  }

  if (!Array.isArray(data.questions) || data.questions.length === 0) {
    errors.push('"questions" must be a non-empty array');
    return { filePath, errors, warnings };
  }

  const seenIds = new Set();
  data.questions.forEach((q, idx) => {
    const label = `questions[${idx}]`;
    if (!q || typeof q !== 'object') {
      errors.push(`${label} must be an object`);
      return;
    }

    if (typeof q.id !== 'string' || !q.id.trim()) {
      errors.push(`${label}.id must be a non-empty string`);
    } else if (seenIds.has(q.id)) {
      errors.push(`Duplicate question id "${q.id}" at ${label}`);
    } else {
      seenIds.add(q.id);
    }

    if (typeof q.subject !== 'string' || !q.subject.trim()) {
      errors.push(`${label}.subject is required`);
    } else if (!ALLOWED_SUBJECTS.has(q.subject)) {
      warnings.push(`${label}.subject "${q.subject}" is outside standard NTPC/Group D labels`);
    }

    if (typeof q.question !== 'string' || !q.question.trim()) {
      errors.push(`${label}.question must be a non-empty string`);
    }

    if (!Array.isArray(q.options) || q.options.length !== 4 || q.options.some((o) => typeof o !== 'string' || !o.trim())) {
      errors.push(`${label}.options must be an array of 4 non-empty strings`);
    }

    if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex > 3) {
      errors.push(`${label}.correctIndex must be an integer from 0 to 3`);
    }

    if (typeof q.explanation !== 'string' || !q.explanation.trim()) {
      warnings.push(`${label}.explanation is empty`);
    }
  });

  return { filePath, questionCount: data.questions.length, errors, warnings };
}

let hasFailure = false;
for (const target of targets) {
  for (const filePath of collectJsonFiles(target)) {
    const result = validateFile(filePath);
    if (result.errors.length > 0) {
      hasFailure = true;
      console.error(`FAIL  ${result.filePath}`);
      result.errors.forEach((e) => console.error(`  - ${e}`));
    } else {
      console.log(`PASS  ${result.filePath} (${result.questionCount} questions)`);
    }
    result.warnings.forEach((w) => console.warn(`  ! ${w}`));
  }
}

process.exit(hasFailure ? 1 : 0);