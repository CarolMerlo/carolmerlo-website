import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const mainJs = readFileSync(new URL('../assets/js/main.js', import.meta.url), 'utf8');

test('shared site script starts one GA4 tag for carolmerlo.com', () => {
  const requestedScripts = [];
  const browserWindow = {};
  const browserDocument = {
    head: { appendChild(node) { requestedScripts.push(node); } },
    createElement() { return {}; },
    addEventListener() {},
  };

  runInNewContext(mainJs, {
    window: browserWindow,
    document: browserDocument,
    Date,
    encodeURIComponent,
  }, { filename: 'assets/js/main.js' });

  assert.equal(typeof browserWindow.gtag, 'function');
  assert.equal(requestedScripts.length, 1);
  assert.equal(requestedScripts[0].async, true);
  assert.equal(requestedScripts[0].src,
    'https://www.googletagmanager.com/gtag/js?id=G-PL27Q84J9J');
  assert.equal(browserWindow.dataLayer.length, 2);
  assert.equal(browserWindow.dataLayer[0][0], 'js');
  assert.equal(browserWindow.dataLayer[1][0], 'config');
  assert.equal(browserWindow.dataLayer[1][1], 'G-PL27Q84J9J');
});
