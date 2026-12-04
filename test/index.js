import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readdir, readFile } from 'node:fs/promises';
import vm from 'node:vm';
import hljsCore from 'highlight.js/lib/core';
import hljsFull from 'highlight.js';

import agentscriptSource from '../src/languages/agentscript.js';
import agentscriptEsm from '../dist/agentscript.es.min.js';

const require = createRequire(import.meta.url);
const agentscriptCjs = require('../dist/agentscript.cjs');

const LANGUAGE = 'agentscript';
const markupDir = new URL(`./markup/${LANGUAGE}/`, import.meta.url);
const detectDir = new URL(`./detect/${LANGUAGE}/`, import.meta.url);

/**
 * Loads dist/agentscript.min.js the way a browser does: as a classic script
 * that finds `hljs` in the global scope and registers the grammar with it.
 */
async function loadBrowserBuild() {
  const code = await readFile(
    new URL(`../dist/${LANGUAGE}.min.js`, import.meta.url),
    'utf8'
  );
  const hljs = hljsCore.newInstance();
  vm.runInNewContext(code, { hljs });
  return hljs;
}

/** @param {Function} grammar */
function instanceWith(grammar) {
  const hljs = hljsCore.newInstance();
  hljs.registerLanguage(LANGUAGE, grammar);
  return hljs;
}

const builds = {
  'src/languages/agentscript.js': async () => instanceWith(agentscriptSource),
  'dist/agentscript.es.min.js': async () => instanceWith(agentscriptEsm),
  'dist/agentscript.cjs': async () => instanceWith(agentscriptCjs),
  'dist/agentscript.min.js': loadBrowserBuild
};

const markupFiles = (await readdir(markupDir))
  .filter((file) => file.endsWith('.txt') && !file.endsWith('.expect.txt'))
  .sort();

for (const [buildName, load] of Object.entries(builds)) {
  describe(`Agent Script markup (${buildName})`, () => {
    let hljs;

    before(async () => {
      hljs = await load();
      // Fail on grammar errors instead of falling back to plain text.
      hljs.debugMode();
    });

    for (const file of markupFiles) {
      it(`highlights ${file}`, async () => {
        const code = await readFile(new URL(file, markupDir), 'utf8');
        const expected = await readFile(
          new URL(file.replace(/\.txt$/, '.expect.txt'), markupDir),
          'utf8'
        );
        const actual = hljs.highlight(code, { language: LANGUAGE }).value;
        assert.equal(actual.trim(), expected.trim());
      });
    }
  });
}

describe('Agent Script language registration', () => {
  it('registers the agentscript and agent aliases', () => {
    const hljs = instanceWith(agentscriptSource);
    assert.equal(hljs.getLanguage('agentscript').name, 'Agent Script');
    assert.equal(hljs.getLanguage('agent').name, 'Agent Script');
  });
});

describe('Agent Script detection', () => {
  // `hljs.newInstance()` has no languages, so these tests use the default
  // instance, which has every core language registered.
  before(() => {
    hljsFull.registerLanguage(LANGUAGE, agentscriptSource);
  });

  after(() => {
    hljsFull.unregisterLanguage(LANGUAGE);
  });

  it('detects the samples in test/detect/agentscript', async () => {
    for (const file of await readdir(detectDir)) {
      const code = await readFile(new URL(file, detectDir), 'utf8');
      assert.equal(hljsFull.highlightAuto(code).language, LANGUAGE, file);
    }
  });

  it('does not count `->` without a key and colon before it', () => {
    // Erlang, Brainfuck, and other languages use `->`. In Agent Script it
    // follows a key and its colon, so only that form adds relevance.
    const hljs = instanceWith(agentscriptSource);
    const erlang = 'fact(0) -> 1;\nfact(N) -> N * fact(N - 1).\n';
    assert.equal(hljs.highlight(erlang, { language: LANGUAGE }).relevance, 0);
  });
});
