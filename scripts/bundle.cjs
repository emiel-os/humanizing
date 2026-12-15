const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const name = 'humanize-lift-and-trim';
const dist = path.resolve(__dirname, '../dist');
fs.mkdirSync(dist, { recursive: true });
const staging = fs.mkdtempSync(path.join(dist, '.bundle-'));
try {
  const zip = path.join(staging, name + '.zip');
  const files = ['SKILL.md', 'references/lift-and-trim-methodology.md', 'bin/human-span-check.cjs'];
  execFileSync('zip', ['-qX', zip, ...files.map(file => name + '/' + file)], { cwd: path.resolve(__dirname, '../skills') });
  fs.renameSync(zip, path.join(dist, name + '.zip'));
} finally {
  fs.rmSync(staging, { recursive: true, force: true });
}
