import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmdirSync, unlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const windows = process.platform === 'win32';
const venv = path.resolve(windows ? '.venv/Scripts/python.exe' : '.venv/bin/python');
const python = process.env.ITC_PYTHON || (existsSync(venv) ? venv : windows ? 'python' : 'python3');
const temp = mkdtempSync(path.join(tmpdir(), 'itc-encoding-'));
const cases = path.join(temp, 'cases.json');

function run(binary, args) {
  const result = spawnSync(binary, args, { stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${args[0]} fallito (${result.status ?? result.signal}).`);
}

try {
  run(process.execPath, ['build/gen-8086-encodings.mjs', cases]);
  run(python, ['build/test-8086-encoding.py', cases]);
} finally {
  if (existsSync(cases)) unlinkSync(cases);
  rmdirSync(temp);
}
