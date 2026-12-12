#!/usr/bin/env node
/**
 * Stop hook: run the unit suite when code changed since the last green run,
 * then run the e2e script if the project defines one.
 * Exit code 2 blocks the stop and feeds the failure back to Claude.
 */
import {
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const ROOT = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const MARKER = path.join(ROOT, '.claude', 'hooks', '.tests-signature');
const WATCHED_EXTENSIONS = new Set([
  '.ts',
  '.tsx',
  '.js',
  '.jsx',
  '.mjs',
  '.cjs',
]);
const WATCHED_ROOTS = ['src', '__tests__'];
const WATCHED_FILES = [
  'App.tsx',
  'index.ts',
  'package.json',
  'tsconfig.json',
  'eslint.config.js',
  '.prettierrc.json',
];

function collectFiles(dir) {
  if (!existsSync(dir)) {
    return [];
  }
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectFiles(full));
    } else if (
      entry.isFile() &&
      WATCHED_EXTENSIONS.has(path.extname(entry.name))
    ) {
      files.push(full);
    }
  }
  return files;
}

function signature() {
  const files = WATCHED_ROOTS.map((root) => path.join(ROOT, root))
    .flatMap(collectFiles)
    .concat(
      WATCHED_FILES.map((file) => path.join(ROOT, file)).filter(existsSync),
    )
    .sort();

  const hash = createHash('sha1');
  for (const file of files) {
    const stat = statSync(file);
    hash.update(`${path.relative(ROOT, file)}:${stat.mtimeMs}:${stat.size}\n`);
  }
  return hash.digest('hex');
}

function run(command, args, options = {}) {
  return spawnSync(command, args, {
    cwd: ROOT,
    encoding: 'utf8',
    timeout: 180_000,
    ...options,
  });
}

function report(failure) {
  process.stderr.write(`${failure}\n`);
  process.exit(2);
}

const current = signature();
const previous = existsSync(MARKER) ? readFileSync(MARKER, 'utf8').trim() : '';
if (current === previous) {
  process.exit(0);
}

const jest = path.join(ROOT, 'node_modules', 'jest', 'bin', 'jest.js');
if (!existsSync(jest)) {
  report('Jest is not installed. Run `npm install` before stopping.');
}

const unit = run(process.execPath, [jest, '--runInBand', '--silent']);
if (unit.status !== 0) {
  const output = `${unit.stdout ?? ''}${unit.stderr ?? ''}`.trim();
  report(`Unit tests failed${output ? `:\n${output}` : '.'}`);
}

const pkg = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const e2eScript = ['test:e2e', 'e2e'].find((name) => pkg.scripts?.[name]);
if (e2eScript) {
  const e2e = run('npm', ['run', e2eScript], { shell: true, timeout: 300_000 });
  if (e2e.status !== 0) {
    const output = `${e2e.stdout ?? ''}${e2e.stderr ?? ''}`.trim();
    report(`E2E tests failed (${e2eScript})${output ? `:\n${output}` : '.'}`);
  }
}

writeFileSync(MARKER, current);
process.stdout.write('Unit tests passed.\n');
