import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readdir, readFile } from 'node:fs/promises';
import vm from 'node:vm';
import hljsCore from '@highlightjs/cdn-assets/es/core.min.js';

import agentscriptSource from '../src/languages/agentscript.js';
import agentscriptEsm from '../dist/agentscript.es.js';
import agentscriptEsmMin from '../dist/agentscript.es.min.js';

// The tests use the published browser build of Highlight.js.
const CDN = '@highlightjs/cdn-assets';
// The common bundle is a separate instance with only the common languages.
const { default: hljsCommon } = await import(`${CDN}/es/highlight.min.js`);
const COMMON_LANGUAGES = hljsCommon.listLanguages();
// cdn-assets has no bundle with all languages, so register each one.
const hljsFull = hljsCore.newInstance();
const languageDir = new URL('.', import.meta.resolve(`${CDN}/es/languages/apache.min.js`));
for (const file of await readdir(languageDir)) {
	if (!file.endsWith('.min.js')) continue;
	const { default: grammar } = await import(new URL(file, languageDir));
	hljsFull.registerLanguage(file.replace('.min.js', ''), grammar);
}

const require = createRequire(import.meta.url);
const agentscriptCjs = require('../dist/agentscript.cjs');

const LANGUAGE = 'agentscript';
const markupDir = new URL(`./markup/${LANGUAGE}/`, import.meta.url);
const detectDir = new URL(`./detect/${LANGUAGE}/`, import.meta.url);

describe('Package', () => {
	// Node.js finds this package by its own name with the "exports" in package.json.
	it('loads the built files with import and with require()', async () => {
		const { default: imported } = await import('highlightjs-agentscript');
		assert.equal(imported, agentscriptEsm);
		assert.equal(require('highlightjs-agentscript'), agentscriptCjs);
	});
});

describe('Banner', () => {
	// Projects that use this package read the Highlight.js version in the first line.
	for (const file of ['agentscript.cjs', 'agentscript.es.js', 'agentscript.es.min.js', 'agentscript.js', 'agentscript.min.js']) {
		it(`names the Highlight.js version in dist/${file}`, async () => {
			const { version } = require(`${CDN}/package.json`);
			const [firstLine] = (await readFile(new URL(`../dist/${file}`, import.meta.url), 'utf8')).split('\n');
			assert.equal(firstLine, `/*! \`${LANGUAGE}\` grammar compiled for Highlight.js ${version} */`);
		});
	}
});

describe('Strict mode', () => {
	// ES modules are always strict. The other files need the directive, and it works
	// only as the first statement, so it is on the line after the banner.
	for (const file of ['agentscript.cjs', 'agentscript.js']) {
		it(`is on in dist/${file}`, async () => {
			const [, secondLine] = (await readFile(new URL(`../dist/${file}`, import.meta.url), 'utf8')).split('\n');
			assert.equal(secondLine, '"use strict";');
		});
	}

	// The minified file is the same as the Highlight.js CDN build, which puts the
	// directive inside the function that holds the grammar.
	it('is on for the grammar in dist/agentscript.min.js', async () => {
		assert.match(await readFile(new URL('../dist/agentscript.min.js', import.meta.url), 'utf8'), /\(\(\)=>\{"use strict";return /);
	});
});

/**
 * Loads a file from dist/ the way a browser does: as a classic script that
 * finds `hljs` in the global scope and registers the grammar with it.
 *
 * @param {string} file
 */
async function loadBrowserBuild(file) {
	const code = await readFile(new URL(`../dist/${file}`, import.meta.url), 'utf8');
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
	'dist/agentscript.cjs': async () => instanceWith(agentscriptCjs),
	'dist/agentscript.es.js': async () => instanceWith(agentscriptEsm),
	'dist/agentscript.js': () => loadBrowserBuild('agentscript.js'),
	'dist/agentscript.es.min.js': async () => instanceWith(agentscriptEsmMin),
	'dist/agentscript.min.js': () => loadBrowserBuild('agentscript.min.js')
};

/**
 * Splits tools/agent-script-recipes-all.agent into its scripts. A line such as
 * `# ===== path/to/HelloWorld.agent =====` starts each one.
 *
 * @returns {Promise<{ name: string, code: string }[]>}
 */
async function loadRecipes() {
	const all = await readFile(new URL('../tools/agent-script-recipes-all.agent', import.meta.url), 'utf8');
	const parts = all.split(/^# ===== (?:.*\/)?(.+\.agent) =====$/m).slice(1);
	const recipes = [];
	for (let i = 0; i < parts.length; i += 2) {
		recipes.push({ name: parts[i], code: parts[i + 1].trim() });
	}
	return recipes;
}

const recipes = await loadRecipes();

// Short samples of other languages that have something in common with Agent
// Script: `@` names, `->`, `|`, `key:` lines, or English words such as `is`.
const otherLanguages = {
	'Ruby instance variables':
		'class Order\n  attr_reader :total\n\n  def initialize(items)\n    @items = items\n    @total = items.sum(&:price)\n  end\n\n  def empty?\n    @items.empty? and not @total.positive?\n  end\nend\n',
	'Python decorators':
		'from dataclasses import dataclass\n\n@dataclass\nclass Order:\n    total: int = 0\n\n    @property\n    def is_large(self) -> bool:\n        if self.total is not None and self.total > 100:\n            return True\n        return False\n',
	'Java annotations':
		'@RestController\npublic class OrderController {\n  @Autowired\n  private OrderService orders;\n\n  @GetMapping("/orders")\n  public List<Order> all() {\n    return orders.findAll();\n  }\n}\n',
	'JavaScript with JSDoc':
		'/**\n * Adds 2 numbers.\n *\n * @param {number} a the first number\n * @param {number} b the second number\n * @returns {number} the sum of a and b\n */\nexport function add(a, b) {\n  const sum = a + b;\n  return sum;\n}\n',
	'YAML workflow':
		'name: CI\non:\n  push:\n    branches:\n      - main\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: |\n          # Install and test\n          npm ci\n          npm test\n',
	'YAML pipeline that starts with trigger':
		'trigger:\n  - main\npool:\n  vmImage: ubuntu-latest\nvariables:\n  buildConfiguration: Release\nsteps:\n  - script: npm test\n    displayName: "Run the tests"\n',
	'CoffeeScript functions':
		'class Account\n  constructor: (@name, @balance = 0) ->\n\n  deposit: (amount) ->\n    @balance += amount if amount > 0\n    console.log "#{@name}: #{@balance}"\n',
	'Python decorators from a module':
		'import utils\n\n@utils.retry(times=3)\ndef fetch(url):\n    return requests.get(url)\n\n@utils.cached\ndef total(items):\n    return sum(i.price for i in items)\n',
	'TypeScript decorator from a module':
		'import * as utils from "./utils";\n\nexport class Search {\n  @utils.debounce(300)\n  onInput(value: string): void {\n    this.query = value;\n  }\n}\n',
	'CoffeeScript instance variables': 'class View\n  constructor: (@el) ->\n    @utils.bind @el\n  render: ->\n    @variables.forEach (v) => @utils.log v\n',
	'Gherkin table':
		'Feature: Orders\n  Scenario: Find an order\n    Given these orders:\n      | id | status  |\n      | 1  | shipped |\n      | 2  | open    |\n    When I ask for order 1\n    Then the status is "shipped"\n'
};

const markupFiles = (await readdir(markupDir)).filter((file) => file.endsWith('.txt') && !file.endsWith('.expect.txt')).sort();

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
				const expected = await readFile(new URL(file.replace(/\.txt$/, '.expect.txt'), markupDir), 'utf8');
				const actual = hljs.highlight(code, { language: LANGUAGE }).value;
				assert.equal(actual.trim(), expected.trim());
			});
		}
	});
}

describe('Agent Script language registration', () => {
	for (const alias of ['agentscript', 'agent-script', 'agent', 'aiforce']) {
		it(`finds the grammar by the name ${alias}`, () => {
			const hljs = instanceWith(agentscriptSource);
			assert.equal(hljs.getLanguage(alias)?.name, 'Agent Script');
		});
	}
});

describe('Agent Script detection', () => {
	// These tests use the instance that has every core language registered.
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

	it('finds the 34 recipes', () => {
		assert.equal(recipes.length, 34);
	});

	for (const { name, code } of recipes) {
		it(`detects ${name}`, function () {
			// Each run tries every language, so allow time for a slow computer.
			this.timeout(30000);
			assert.equal(hljsFull.highlightAuto(code).language, LANGUAGE, 'all languages');
			assert.equal(hljsFull.highlightAuto(code, [...COMMON_LANGUAGES, LANGUAGE]).language, LANGUAGE, 'common languages');
		});
	}

	for (const [name, code] of Object.entries(otherLanguages)) {
		it(`does not detect ${name} as Agent Script`, function () {
			this.timeout(30000);
			assert.notEqual(hljsFull.highlightAuto(code).language, LANGUAGE, 'all languages');
			assert.notEqual(hljsFull.highlightAuto(code, [...COMMON_LANGUAGES, LANGUAGE]).language, LANGUAGE, 'common languages');
		});
	}

	it('does not count `->` without a key and colon before it', () => {
		// Erlang, Brainfuck, and other languages use `->`. In Agent Script it
		// follows a key and its colon, so only that form adds relevance.
		const hljs = instanceWith(agentscriptSource);
		const erlang = 'fact(0) -> 1;\nfact(N) -> N * fact(N - 1).\n';
		assert.equal(hljs.highlight(erlang, { language: LANGUAGE }).relevance, 0);
	});
});

describe('Agent Script speed', () => {
	// The time must increase in proportion to the length of the input. If a rule
	// reads a long run of spaces again from each space, the time increases with the
	// square of the length: each of these inputs then takes many seconds. The correct
	// time is a few milliseconds, so the limit has a large margin for a slow computer.
	const LIMIT_MS = 3000;
	const LENGTH = 50000;
	const spaces = ' '.repeat(LENGTH);
	const inputs = {
		'spaces between words': `a${spaces}b`,
		'spaces at the start of a line': `${spaces}b`,
		'tabs after a key': `label:${'\t'.repeat(LENGTH)}"x"`,
		'spaces after a comma': `with a=1,${spaces}b=2`,
		'spaces before an equals sign': `with a=1, b${spaces}=2`,
		'spaces in a comment': `# ${spaces}b`,
		'spaces after an arrow': `instructions: ->${spaces}Greet the user.`,
		'`#` lines in prompt text': `label: |\n  a\n${'# b\n'.repeat(LENGTH)}  c\n`
	};

	for (const [name, code] of Object.entries(inputs)) {
		it(`highlights a long run of ${name}`, function () {
			this.timeout(120000);
			const hljs = instanceWith(agentscriptSource);
			const start = performance.now();
			hljs.highlight(code, { language: LANGUAGE });
			const time = performance.now() - start;
			assert.ok(time < LIMIT_MS, `${Math.round(time)} ms`);
		});
	}
});
