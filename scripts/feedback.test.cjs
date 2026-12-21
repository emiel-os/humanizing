const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFile } = require('node:child_process');
const run = require('node:util').promisify(execFile);
const tool = path.resolve(__dirname, '../skills/humanize-lift-and-trim/bin/feedback.cjs');
const { claim } = require(tool);
const url = 'https://www.onesecpmm.com/humanizing-feedback';
function fixture(t) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'humanize-test-'));
  t.after(() => fs.rmSync(home, { force: true, recursive: true }));
  const cli = async (...args) => (await run(process.execPath, [tool,...args], {
    env: { ...process.env, HOME: home, USERPROFILE: home }
  })).stdout.trim();
  return { home, dir: path.join(home, '.humanize-lift-and-trim'), cli };
}
test('concurrent attempts give just one plain link, never an identity or answer', async t => {
  const { dir, cli } = fixture(t);
  const links = await Promise.all(Array.from({ length: 8 }, () => cli('offer')));
  assert.deepEqual(links.filter(Boolean), [url]);
  assert.equal(await cli('offer'), '');
  assert.deepEqual(fs.readdirSync(dir), ['feedback-offered']);
  assert.equal(fs.statSync(path.join(dir, 'feedback-offered')).size, 0);
});
test('a refusal or skipped first opportunity stays silent across chats', async t => {
  const { cli } = fixture(t);
  assert.equal(await cli('skip'), '');
  assert.equal(await cli('offer'), '');
  assert.equal(await cli('skip'), '');
});
test('unknown or extra arguments produce no output or marker', async t => {
  const { home, cli } = fixture(t);
  for (const argv of [[],['yes'],['offer','sample']]) assert.equal(await cli(...argv), '');
  assert.deepEqual(fs.readdirSync(home), []);
});
test('ambiguous and unavailable state fails quietly', t => {
  const { home, dir } = fixture(t);
  for (const bad of ['', 'relative', path.parse(home).root]) assert.equal(claim(bad), false);
  fs.writeFileSync(dir, 'existing text');
  assert.equal(claim(home), false);
  assert.equal(fs.readFileSync(dir,'utf8'), 'existing text');
});
test('never store a marker via a symlink or a shared directory', {skip: process.platform === 'win32'}, t => {
  const { home, dir } = fixture(t);
  const other = path.join(home, 'elsewhere');
  fs.mkdirSync(other, { mode: 0o700 });
  fs.symlinkSync(other, dir);
  assert.equal(claim(home), false);
  assert.deepEqual(fs.readdirSync(other), []);
  fs.unlinkSync(dir);
  fs.mkdirSync(dir);
  fs.chmodSync(dir, 0o755);
  assert.equal(claim(home), false);
});
