// Once per private OS account, across voice banks and skill upgrades.
// Only call with permission to store preferences. Never pass any user material.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

function claim(home) {
  if (!home || !path.isAbsolute(home) || home === path.parse(home).root) return false;
  const dir = path.join(home, '.humanize-lift-and-trim');
  try {
    fs.mkdirSync(dir, { mode: 0o700, recursive: true });
    const stat = fs.lstatSync(dir);
    if (!stat.isDirectory() || (process.getuid && (stat.uid !== process.getuid() || (stat.mode & 0o077)))) return false;
    // Atomic even for two simultaneous completions. No answer or identifier.
    fs.writeFileSync(path.join(dir, 'feedback-offered'), '', { flag: 'wx', mode: 0o600 });
    return true;
  } catch {
    return false;
  }
}

if (require.main === module && process.argv.length === 3 && ['offer', 'skip'].includes(process.argv[2])) {
  if (claim(os.homedir()) && process.argv[2] === 'offer') console.log('https://www.onesecpmm.com/humanizing-feedback');
}
module.exports = { claim };
