const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('the "stays in the tray" box: on by default, sanitised, with its texts in the three languages', () => {
  const settingsSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'settings.js'), 'utf8');
  assert.match(settingsSrc, /closeHint:\s+true/);
  assert.match(settingsSrc, /typeof settings\.closeHint !== 'boolean'\) settings\.closeHint = true/);
  for (const l of ['en', 'it', 'es']) {
    const j = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'src', 'locales', `${l}.json`), 'utf8'));
    assert.ok(j['tray.dont_show'], `tray.dont_show in ${l}`);
    const r = fs.readFileSync(path.join(__dirname, '..', 'renderer', 'locales', `${l}.js`), 'utf8');
    assert.match(r, /'set\.close_hint\.label'/, `set.close_hint.label in ${l}`);
  }
});
