#!/usr/bin/env node
/**
 * PostToolUse hook: format the edited file with Prettier, then lint it with ESLint.
 * Runs only for files inside this project and only for code/JSON extensions.
 * Exit code 2 sends the tool output back to Claude as blocking feedback.
 */
import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const ROOT = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const CODE_EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs']);
const FORMAT_EXTENSIONS = new Set([...CODE_EXTENSIONS, '.json', '.css']);
const SKIP_DIRS = new Set([
  '.git',
  '.expo',
  'dist',
  'web-build',
  'node_modules',
]);

function readHookInput() {
  try {
    const raw = readFileSync(0, 'utf8').trim();
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

const input = readHookInput();
const rawPath =
  input.tool_input?.file_path ?? input.tool_input?.notebook_path ?? '';
if (!rawPath) {
  process.exit(0);
}

const absolutePath = path.resolve(ROOT, rawPath);
const relativePath = path.relative(ROOT, absolutePath);

if (
  relativePath.startsWith('..') ||
  path.isAbsolute(relativePath) ||
  relativePath.split(path.sep).some((part) => SKIP_DIRS.has(part)) ||
  relativePath === 'package-lock.json'
) {
  process.exit(0);
}

const extension = path.extname(absolutePath).toLowerCase();
if (
  !FORMAT_EXTENSIONS.has(extension) ||
  !existsSync(absolutePath) ||
  relativePath.endsWith('.min.js')
) {
  process.exit(0);
}

const failures = [];

function runNodeScript(script, args, label) {
  if (!existsSync(script)) {
    failures.push(`${label}: not found at ${path.relative(ROOT, script)}`);
    return;
  }
  const result = spawnSync(process.execPath, [script, ...args], {
    cwd: ROOT,
    encoding: 'utf8',
  });
  if (result.status !== 0) {
    const output = `${result.stdout ?? ''}${result.stderr ?? ''}`.trim();
    failures.push(
      `${label} failed for ${relativePath}${output ? `:\n${output}` : ''}`,
    );
  }
}

runNodeScript(
  path.join(ROOT, 'node_modules', 'prettier', 'bin', 'prettier.cjs'),
  ['--write', absolutePath],
  'Prettier',
);

if (CODE_EXTENSIONS.has(extension)) {
  runNodeScript(
    path.join(ROOT, 'node_modules', 'eslint', 'bin', 'eslint.js'),
    [absolutePath],
    'ESLint',
  );
}

if (failures.length > 0) {
  process.stderr.write(`${failures.join('\n\n')}\n`);
  process.exit(2);
}
