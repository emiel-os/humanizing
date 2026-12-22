const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const name = 'humanize-writer';
const dist = path.resolve(__dirname, '../dist');
fs.mkdirSync(dist, { recursive: true });
const staging = fs.mkdtempSync(path.join(dist, '.bundle-'));
try {
  const zip = path.join(staging, name + '.zip');
  const skillsDir = path.resolve(__dirname, '../skills');
  const licensePath = path.resolve(__dirname, '../LICENSE');
  const files = [
    'SKILL.md',
    'references/library.md',
    'references/checks.md',
    'references/evidence.md',
    'references/lift-and-trim-methodology.md',
    'bin/human-span-check.cjs',
    'bin/feedback.cjs',
  ];
  for (const file of files) {
    fs.accessSync(path.join(skillsDir, name, file), fs.constants.R_OK);
  }
  fs.accessSync(licensePath, fs.constants.R_OK);
  execFileSync('zip', ['-qX', zip, ...files.map(file => name + '/' + file)], { cwd: skillsDir });
  const stagedSkill = path.join(staging, name);
  fs.mkdirSync(stagedSkill, { recursive: true });
  fs.copyFileSync(licensePath, path.join(stagedSkill, 'LICENSE'));
  execFileSync('zip', ['-qX', zip, name + '/LICENSE'], { cwd: staging });
  fs.renameSync(zip, path.join(dist, name + '.zip'));
} finally {
  fs.rmSync(staging, { recursive: true, force: true });
}
